#!/usr/bin/env node
'use strict';

// Reuse the Grade 11 game engines while keeping Grade 11 content in topic data files.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const siteRoot = path.resolve(__dirname, '..');
const gamesRoot = path.join(siteRoot, 'Geography/Term-1/Grade-11/Games');
const templateRoot = path.join(siteRoot, 'Geography/Term-3/Grade-11/Games/Assessment Games/Trade Patterns');
const gameNames = ['spin1.html', 'jeopardy1.html', 'match1.html', 'millionaire1.html', 'snake1.html', 'drag1.html'];
const topics = [
    {
        "side": "Geography",
        "folder": "1. Earths Energy Balance",
        "title": "Earth’s Energy Balance",
        "landing": "EnergyBalance.html",
        "dataFile": "energy-balance-data.js",
        "subtitle": "Explore solar energy, Earth’s tilt, seasonal differences and the redistribution of heat."
    },
    {
        "side": "Geography",
        "folder": "2. Global Air Circulation",
        "title": "Global Air Circulation",
        "landing": "GlobalAir.html",
        "dataFile": "global-air-circulation-data.js",
        "subtitle": "Explore pressure belts, circulation cells, global winds, monsoons and local winds."
    },
    {
        "side": "Geography",
        "folder": "3. Africas Weather and Climate",
        "title": "Africa’s Weather and Climate",
        "landing": "AfricaClimate.html",
        "dataFile": "africa-weather-climate-data.js",
        "subtitle": "Explore African climate controls, ocean currents, pressure systems and seasonal weather patterns."
    },
    {
        "side": "Geography",
        "folder": "4. Drought and Desertification",
        "title": "Drought and Desertification",
        "landing": "DroughtDesert.html",
        "dataFile": "drought-desertification-data.js",
        "subtitle": "Explore drought, land degradation, their impacts and practical management strategies."
    }
];

function declaration(source, name) {
    const match = new RegExp('\\b(?:const|let|var)\\s+' + name + '\\s*=\\s*').exec(source);
    if (!match) throw new Error('Missing declaration: ' + name);
    const start = match.index + match[0].length;
    const stack = [];
    let quote = '', escaped = false;
    for (let index = start; index < source.length; index++) {
        const character = source[index];
        if (quote) {
            if (escaped) escaped = false;
            else if (character === '\\') escaped = true;
            else if (character === quote) quote = '';
        } else if (character === '"' || character === "'" || character === '`') quote = character;
        else if (character === '[' || character === '{') stack.push(character);
        else if (character === ']' || character === '}') {
            stack.pop();
            if (!stack.length) return { start, end: index + 1, literal: source.slice(start, index + 1) };
        }
    }
    throw new Error('Unclosed declaration: ' + name);
}

function readData(source, name) {
    return JSON.parse(JSON.stringify(vm.runInNewContext('(' + declaration(source, name).literal + ')', Object.create(null), { timeout: 1000 })));
}

function replaceData(source, name, expression) {
    const location = declaration(source, name);
    return source.slice(0, location.start) + expression + source.slice(location.end);
}

function text(value) {
    return String(value).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function categoryLabels(source) {
    return Object.fromEntries([...source.matchAll(/<button[^>]*onclick="(?:selectCategory|startGame)\('([^']+)'[^\"]*"[^>]*>([\s\S]*?)<\/button>/g)].map(match => [match[1], text(match[2])]));
}

function clean(value) {
    if (typeof value === 'string') return value.replace(/\[cite:\s*[^\]]*\]/g, '').replace(/\s+([.,;?!])/g, '$1').replace(/^(?:MCQ|DEFINITION|TRUE OR FALSE):\s*/i, '').trim();
    if (Array.isArray(value)) return value.map(clean);
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)]));
    return value;
}

function plainOption(option) { return String(option).replace(/^[A-D][).]\s*/, '').trim(); }

function standaloneQuestions(value) {
    if (Array.isArray(value)) return value.forEach(standaloneQuestions);
    if (!value || typeof value !== 'object') return;
    if (typeof value.a === 'string' && !value.options) value.a = value.a.replace(/^(?:What (?:is|are)|Who (?:is|are))\s+/i, '').replace(/\?\s*$/, '').trim();
    if (typeof value.q === 'string') {
        value.q = value.q.replace(/^According to (?:the document|the text|the chapter), what/i, 'What').replace(/ (?:mentioned|listed) in the (?:document|text)/gi, '').replace(/ according to the text/gi, '');
        if (/major greenhouse gas mentioned for its role in energy absorption/i.test(value.q)) value.q = 'Which of these gases is the gaseous form of water and absorbs infrared radiation?';
        if (/African region specifically mentioned as a victim of expanding desertification/i.test(value.q)) value.q = 'The semi-arid African belt immediately south of the Sahara, where desertification is a major concern.';
        if (/country mentioned for using water-efficient irrigation to mitigate drought effects/i.test(value.q)) value.q = 'The country whose capital is Canberra, where water-efficient irrigation is one strategy for managing dry conditions.';
        if (/Specific dam mentioned that suffered reduced power due to drought/i.test(value.q)) value.q = 'The major hydropower dam on the Zambezi River between Zambia and Zimbabwe, where drought can reduce electricity generation.';
        if (/significant 'absorber' of heat according to the energy balance diagram/i.test(value.q)) value.q = 'The gaseous form of water that absorbs outgoing infrared radiation.';
        if (/What percentage of energy is absorbed by the ocean according to the balance diagram/i.test(value.q)) {
            value.q = 'Approximately what share of the excess heat from planetary warming is absorbed by the ocean?';
            if (value.options) {
                value.options = ['A) About 3%', 'B) About 51%', 'C) About 90%', 'D) About 19%'];
                value.a = value.options[2];
            } else value.a = 'About 90%';
        }
        if (/What percentage of heat is stored in the oceans as part of Earth's energy balance/i.test(value.q)) {
            value.q = 'About what proportion of the excess heat caused by global warming has the ocean absorbed?';
            if (value.options) {
                value.options = ['About 3%', 'About 15%', 'About 50%', 'About 90%'];
                value.a = 3;
            } else value.a = 'About 90%';
        }
        if (/energy balance is achieved when insolation equals terrestrial radiation/i.test(value.q)) {
            value.q = 'Earth is in radiative balance when absorbed incoming solar energy equals outgoing thermal radiation.';
            value.exp = 'Reflected sunlight is not absorbed; balance requires absorbed solar energy to equal emitted thermal energy.';
        }
        if (value.q === 'Energy Balance') value.a = 'A balance between energy entering the Earth system and energy leaving it as reflected sunlight and emitted infrared radiation.';
    }
    Object.values(value).forEach(item => { if (item && typeof item === 'object') standaloneQuestions(item); });
}

function balanceOptions(records) {
    records.forEach((record, index) => {
        if (!record.options || record.options.length !== 4) return;
        const numeric = typeof record.a === 'number';
        const labelled = record.options.every(option => /^[A-D][).]\s/.test(option));
        const answer = numeric ? record.options[record.a] : record.a;
        const answerText = plainOption(answer).toLowerCase();
        let answerIndex = record.options.findIndex(option => plainOption(option).toLowerCase() === answerText);
        if (answerIndex < 0 && answerText.length > 8) {
            const matches = record.options.map((option, optionIndex) => plainOption(option).toLowerCase().includes(answerText) ? optionIndex : -1).filter(optionIndex => optionIndex >= 0);
            if (matches.length === 1) answerIndex = matches[0];
        }
        if (answerIndex < 0) throw new Error('Answer not in options: ' + record.q);
        const alternatives = record.options.filter((_, optionIndex) => optionIndex !== answerIndex).map(plainOption);
        alternatives.splice(index % 4, 0, plainOption(answer));
        record.options = alternatives.map((option, optionIndex) => labelled ? String.fromCharCode(65 + optionIndex) + ') ' + option : option);
        record.a = numeric ? index % 4 : record.options[index % 4];
    });
}

function normaliseTopic(data, config = {}) {
    data = clean(data);
    standaloneQuestions(data);
    balanceOptions(data.spin.multipleChoice);
    if (data.millionaire) balanceOptions(data.millionaire);
    Object.values(data.snake || {}).forEach(balanceOptions);
    // Balance the answers using reviewed statements from the same topic.
    const facts = data.spin.trueFalse;
    const targetTrue = Math.ceil(facts.length / 2);
    let trueCount = facts.filter(item => item.a === 'True').length;
    const balanceFacts = {
    "1. Earths Energy Balance": [
        [
            "If absorbed incoming radiation exceeds outgoing radiation over time, the Earth system cools.",
            "A persistent gain of energy warms the Earth system."
        ],
        [
            "Earth’s seasons are caused mainly by changes in its distance from the Sun.",
            "The main causes of the seasons are Earth’s axial tilt and its revolution around the Sun."
        ]
    ],
    "4. Drought and Desertification": [
        [
            "A drought automatically makes every affected area a desert.",
            "Drought is a period of water shortage; it does not automatically cause permanent land degradation."
        ],
        [
            "Rainwater harvesting increases the amount of rain that falls during a drought.",
            "Rainwater harvesting collects and stores rainfall; it does not create more rain."
        ]
    ]
};
    let replacementIndex = 0;
    while (trueCount !== targetTrue) {
        const needsTrue = trueCount < targetTrue;
        const record = facts.findLast(item => item.a === (needsTrue ? 'False' : 'True'));
        const replacement = balanceFacts[config.folder]?.[replacementIndex++];
        if (!replacement) throw new Error('Missing reviewed True/False replacement for ' + config.title);
        record.q = replacement[0];
        record.a = needsTrue ? 'True' : 'False';
        record.exp = replacement[1];
        trueCount += needsTrue ? 1 : -1;
    }
    for (const record of data.millionaire || []) {
        if (/\b(?:page\s*\d+|document|presentation|source)\b/i.test(record.hint || '')) {
            record.hint = 'Eliminate choices that do not fit the concept or event described in the question.';
        }
    }
    const candidates = [...data.jeopardy,
        ...data.spin.multipleChoice.map(item => ({ q: item.q, a: plainOption(item.a) })),
        ...data.spin.definitions.map(item => ({ q: 'Define ' + item.q + '.', a: item.a }))];
    const seen = new Set();
    data.jeopardy = candidates.filter(item => {
        const key = item.q.toLowerCase().replace(/\W/g, '');
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    }).slice(0, 40).map(item => ({ q: item.q, a: item.a }));
    if (data.jeopardy.length !== 40) throw new Error('Jeopardy needs forty distinct prompts');
    if (config.folder === '1. Earths Energy Balance') data.sourceNotes = { references: ['https://science.nasa.gov/earth/explore/earth-indicators/ocean-warming/', 'https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/'] };
    return data;
}

function loadTopic(config) {
    config.directory = path.join(gamesRoot, config.folder);
    const dataPath = path.join(config.directory, config.dataFile);
    if (fs.existsSync(dataPath)) {
        const sandbox = { window: {} };
        vm.runInNewContext(fs.readFileSync(dataPath, 'utf8'), sandbox, { timeout: 1000 });
        return normaliseTopic(sandbox.window.MayGrade11Term1Content, config);
    }
    const sources = Object.fromEntries(gameNames.map(file => [file, fs.readFileSync(path.join(config.directory, file), 'utf8')]));
    const jeopardySource = sources['jeopardy1.html'];
    const jeopardyVariables = /const historyCategories\s*=/.test(jeopardySource) ? ['historyCategories']
        : /const player1Cats\s*=/.test(jeopardySource) ? ['player1Cats', 'player2Cats', 'player3Cats', 'player4Cats']
            : ['p1Cats', 'p2Cats', 'p3Cats', 'p4Cats'];
    const literalJeopardyVariables = jeopardyVariables.filter(name => {
        const match = new RegExp('\\bconst\\s+' + name + '\\s*=\\s*').exec(jeopardySource);
        return match && ['[', '{'].includes(jeopardySource.slice(match.index + match[0].length).trimStart()[0]);
    });
    return normaliseTopic({
        spin: readData(sources['spin1.html'], 'gameData'),
        memory: readData(sources['match1.html'], 'gameData'),
        drag: readData(sources['drag1.html'], 'gameData'),
        dragTitles: readData(sources['drag1.html'], 'categoryTitles'),
        memoryTitles: categoryLabels(sources['match1.html']),
        snake: readData(sources['snake1.html'], 'questionDB'),
        snakeTitles: categoryLabels(sources['snake1.html']),
        millionaire: readData(sources['millionaire1.html'], 'questions'),
        jeopardy: literalJeopardyVariables.flatMap(name => readData(jeopardySource, name).flatMap(category => category.questions))
    }, config);
}

function commonTemplate(file, config, directory) {
    const prefix = path.relative(directory, siteRoot).split(path.sep).join('/') + '/';
    let result = fs.readFileSync(path.join(templateRoot, file), 'utf8').replace(/\r\n/g, '\n')
        .replaceAll('TradePatterns.html', config.landing)
        .replaceAll('Trade%20Patterns', encodeURIComponent(config.title))
        .replaceAll('Trade Patterns', escapeHtml(config.title))
        .replaceAll('TradePatterns', 'Grade11Term1' + config.side + config.title.replace(/\W/g, ''))
        .replaceAll('Grade 11 Geography', 'Grade 11 Geography')
        .replaceAll('Grade 11', 'Grade 11')
        .replaceAll('Term 3', 'Term 1')
        .replaceAll('../../../../../../', prefix)
        .replaceAll('../assessment-games.html', path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/'))
        .replaceAll('History Legend!', 'Challenge Complete!')
        .replaceAll('History takes practice.', 'Learning takes practice.')
        .replaceAll('Assessment Game', 'Content Game')
        .replaceAll('Assessment Activity', 'Learning Activity');
    result = result.replace(/<p class="game-subtitle">[^<]*<\/p>/, '<p class="game-subtitle">' + escapeHtml(config.subtitle) + '</p>');
    result = result.replace(/<p class="page-subtitle">[^<]*<\/p>/, '<p class="page-subtitle">' + escapeHtml(config.subtitle) + '</p>');
    result = result.replace(/(<meta (?:name|property)="(?:description|og:description)" content=")[^"]*(">)/g,
        '$1Grade 11 Geography Term 1 content games: ' + escapeHtml(config.title) + '.$2');
    const stylesheet = path.relative(directory, path.join(gamesRoot, 'content-games.css')).split(path.sep).join('/');
    result = result.replace('</head>', '<link rel="stylesheet" href="' + stylesheet + '">\n</head>');
    return result.replace(/[ \t]+$/gm, '');
}

function setButtons(source, call, titles) {
    return source.replace(/(<div class="cat-buttons">)[\s\S]*?(<\/div>)/,
        '$1\n' + Object.entries(titles).map(([key, label]) => '                <button class="cat-btn" onclick="' + call + '(\'' + key + '\', this)">' + escapeHtml(label) + '</button>').join('\n') + '\n            $2');
}

function dataScript(source, file) {
    const inlineStart = source.lastIndexOf('<script>');
    if (inlineStart < 0) throw new Error('Missing game script');
    return source.slice(0, inlineStart) + '<script src="' + file + '"></script>\n' + source.slice(inlineStart);
}

function gamePage(file, config, data, directory = config.directory, dataFile = config.dataFile) {
    let output = commonTemplate(file, config, directory);
    if (file === 'spin1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade11Term1Content.spin');
        output = output.replace('const totalQuestions = 10;', 'const totalQuestions = gameData.definitions.length;')
            .replace('Math.min(5, availableQuestions.terms.length)', 'Math.min(5, availableQuestions.terms.length + 1)')
            .replaceAll('10 questions remaining', data.spin.definitions.length + ' questions remaining')
            .replaceAll('0/10', '0/' + data.spin.definitions.length);
        output = output.replace(/function buildTermChoices\(correctAnswer\) \{[\s\S]*?\n        \}/, `function buildTermChoices(correctAnswer) {
            const remainingAnswers = [...new Set(availableQuestions.terms
                .map(index => gameData.terms[index].a)
                .filter(answer => answer !== correctAnswer))];
            const otherAnswers = [...new Set(gameData.terms.map(item => item.a))]
                .filter(answer => answer !== correctAnswer && !remainingAnswers.includes(answer));
            const optionCount = Math.max(1, Math.min(5, availableQuestions.terms.length + 1));
            const distractors = [...shuffleItems(remainingAnswers), ...shuffleItems(otherAnswers)]
                .slice(0, optionCount - 1);
            return shuffleItems([correctAnswer, ...distractors]);
        }`);
    } else if (file === 'match1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade11Term1Content.memory');
        output = setButtons(output, 'selectCategory', data.memoryTitles);
        output = output.replace('const gameKey = [', 'const gameKey = [currentCategory,')
            .replace("category: '10-Pair Memory Match',", "category: window.MayGrade11Term1Content.memoryTitles[currentCategory] + ' · ' + (gameData[currentCategory].length / 2) + ' Pairs',")
            .replace('return masteryAwards.find(award => elapsedMs <= award.maxTime && completedMoves <= award.maxMoves)',
                'const scale = gameData[currentCategory].length / 20;\n            return masteryAwards.find(award => elapsedMs <= award.maxTime * scale && completedMoves <= Math.ceil(award.maxMoves * scale))');
    } else if (file === 'jeopardy1.html') {
        output = replaceData(output, 'questionBank', 'window.MayGrade11Term1Content.jeopardy');
    } else if (file === 'drag1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade11Term1Content.drag');
        output = replaceData(output, 'categoryTitles', 'window.MayGrade11Term1Content.dragTitles');
        output = setButtons(output, 'selectCategory', data.dragTitles);
    } else if (file === 'millionaire1.html') {
        output = replaceData(output, 'questions', 'window.MayGrade11Term1Content.millionaire');
        const amounts = [100, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000, 100000, 125000, 150000, 200000, 250000, 350000, 500000, 650000, 800000, 1000000];
        output = replaceData(output, 'prizes', JSON.stringify(amounts.slice(0, data.millionaire.length).map(amount => 'R' + amount.toLocaleString('en-US'))));
        output = output.replace('let isWaiting = false;', 'let isWaiting = false;\n        let fiftyFiftyUsed = false;')
            .replace("let correctIdx = options.indexOf(correctText);", "let correctIdx = options.indexOf(correctText);\n            document.getElementById('btn5050').disabled = fiftyFiftyUsed || options.length < 4;")
            .replace('btn.innerText = options[i];', "btn.innerText = options[i] || '';\n                btn.style.display = i < options.length ? '' : 'none';")
            .replace("function use5050() {\n            if (isWaiting) return;", "function use5050() {\n            if (isWaiting || questions[currentLevel].options.length < 4) return;\n            fiftyFiftyUsed = true;")
            .replace('History Teacher Hint: ', 'Hint: ');
    } else if (file === 'snake1.html') {
        output = replaceData(output, 'questionDB', 'window.MayGrade11Term1Content.snake');
        output = replaceData(output, 'snakeCategoryTitles', 'window.MayGrade11Term1Content.snakeTitles');
        output = setButtons(output, 'startGame', data.snakeTitles);
        output = output.replace('Apples: <span id="appleCount">0</span> / 10', 'Questions: <span id="appleCount">0</span> / <span id="questionGoal">0</span>')
            .replace('You successfully ate 10 apples.', 'You completed this learning challenge.')
            .replace('if (applesEaten >= 10) {\n                clearInterval(gameLoop);\n                endGame(true);\n                return;\n            }', 'if (certificateShown) return;')
            .replace('if (applesEaten < 10)', 'if (currentTopic.length > 0)')
            .replace("document.getElementById('appleCount').innerText = applesEaten;", "document.getElementById('appleCount').innerText = totalQuestionsForGame - currentTopic.length;\n            document.getElementById('questionGoal').innerText = totalQuestionsForGame;");
    }
    return dataScript(output, dataFile);
}

function saveData(file, data) {
    fs.writeFileSync(file, '// Grade 11 Geography Term 1 content. Shared by this topic’s games.\nwindow.MayGrade11Term1Content = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8');
}

const loaded = topics.map(config => ({ config, data: loadTopic(config) }));
if (process.argv.includes('--check')) {
    for (const { config, data } of loaded) {
        console.log(JSON.stringify({ topic: config.title, memoryPairs: Object.values(data.memory).map(cards => cards.length / 2), spin: Object.values(data.spin).map(items => items.length), jeopardy: data.jeopardy.length }));
        for (const [key, value] of Object.entries(data)) {
            const records = Array.isArray(value) ? value : Object.values(value).flat();
            for (const record of records) if (/according to (?:the text|the document)|in the document|document example|page\s*\d+|(?:shown|labelled) in (?:the|this) (?:diagram|map)/i.test(record.q || '')) console.log('SOURCE DEPENDENCY ' + config.title + ' ' + key + ': ' + record.q);
        }
    }
    process.exit(0);
}

for (const { config, data } of loaded) {
    saveData(path.join(config.directory, config.dataFile), data);
    for (const file of gameNames) fs.writeFileSync(path.join(config.directory, file), gamePage(file, config, data), 'utf8');
    let landing = commonTemplate('TradePatterns.html', config, config.directory);
    landing = landing.replace('Grade 11 Term 1 Revision Games', 'Grade 11 Term 1 Content Games');
    fs.writeFileSync(path.join(config.directory, config.landing), landing, 'utf8');
    console.log('Updated six content games: ' + config.title);
}

function sampleTopics(groups, count) {
    const records = [];
    const seen = new Set();
    for (let index = 0; records.length < count; index++) {
        let found = false;
        for (const group of groups) {
            const record = group[index];
            if (!record) continue;
            found = true;
            const key = String(record.q).toLowerCase().replace(/\W/g, '');
            if (!seen.has(key)) {
                seen.add(key);
                records.push(JSON.parse(JSON.stringify(record)));
                if (records.length === count) break;
            }
        }
        if (!found) throw new Error('Not enough distinct revision questions');
    }
    return records;
}

const revisionData = normaliseTopic({
    spin: {
        ...Object.fromEntries(['definitions', 'terms', 'multipleChoice'].map(category => [category, sampleTopics(loaded.map(item => item.data.spin[category]), 20)])),
        trueFalse: [...sampleTopics(loaded.map(item => item.data.spin.trueFalse.filter(question => question.a === 'True')), 10), ...sampleTopics(loaded.map(item => item.data.spin.trueFalse.filter(question => question.a === 'False')), 10)]
    },
    jeopardy: sampleTopics(loaded.map(item => item.data.jeopardy), 40)
});
const revisionDirectory = path.join(gamesRoot, 'PowerPoint Games');
fs.mkdirSync(revisionDirectory, { recursive: true });
saveData(path.join(revisionDirectory, 'revision-games-data.js'), revisionData);
for (const [folder, filename, template] of [['Spin The Wheel', 'SpinTheWheel.html', 'spin1.html'], ['Jeopardy', 'Jeopardy.html', 'jeopardy1.html']]) {
    const directory = path.join(revisionDirectory, folder);
    fs.mkdirSync(directory, { recursive: true });
    const config = { side: 'Geography', title: 'Geography Term 1 Revision', subtitle: 'Revise all four Term 1 climate topics with sounds and a certificate on completion.', landing: path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/') };
    fs.writeFileSync(path.join(directory, filename), gamePage(template, config, revisionData, directory, '../revision-games-data.js'), 'utf8');
}
console.log('Updated Geography term revision: Spin the Wheel and Jeopardy');
const menuFile = path.join(gamesRoot, 'games.html');
let menu = fs.readFileSync(menuFile, 'utf8').replace(/\r\n/g, '\n')
    .replace('Grade 11 Geography Games</h1>', 'Grade 11 Geography Term 1 Content Games</h1>')
    .replace('Interactive Revision & Active Recall', 'Explore topics, practise through play and earn certificates')
    .replaceAll('https://mmayaya.github.io/mayhub/about', '../../../../about.html')
    .replaceAll('https://mmayaya.github.io/mayhub/suppdown', '../../../../suppdown.html')
    .replaceAll('https://mmayaya.github.io/mayhub/', '../../../../index.html');
fs.writeFileSync(menuFile, menu.replace(/[ \t]+$/gm, ''), 'utf8');
