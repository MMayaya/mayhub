#!/usr/bin/env node
'use strict';

// Reuse the Grade 11 game engines while keeping Grade 10 content in topic data files.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const siteRoot = path.resolve(__dirname, '..');
const gamesRoot = path.join(siteRoot, 'Geography/Term-1/Grade-10/Games');
const templateRoot = path.join(siteRoot, 'Geography/Term-3/Grade-11/Games/Assessment Games/Trade Patterns');
const gameNames = ['spin1.html', 'jeopardy1.html', 'match1.html', 'millionaire1.html', 'snake1.html', 'drag1.html'];
const topics = [
    {
        "side": "Geography",
        "folder": "1. Composition and Structure",
        "title": "Composition and Structure of the Atmosphere",
        "landing": "AtmosphericStructure.html",
        "dataFile": "atmosphere-structure-data.js",
        "subtitle": "Explore atmospheric layers, gases, ozone and the atmosphere’s role in supporting life."
    },
    {
        "side": "Geography",
        "folder": "2. Atmospheric Heating 1",
        "title": "Atmospheric Heating 1",
        "landing": "AtmosphericHeating1.html",
        "dataFile": "atmospheric-heating-1-data.js",
        "subtitle": "Explore solar energy, radiation, heat transfer and factors controlling temperature."
    },
    {
        "side": "Geography",
        "folder": "3. Atmospheric Heating 2",
        "title": "Atmospheric Heating 2",
        "landing": "AtmosphericHeating2.html",
        "dataFile": "atmospheric-heating-2-data.js",
        "subtitle": "Explore the greenhouse effect, global warming, climate impacts and responses."
    },
    {
        "side": "Geography",
        "folder": "4. Atmospheric Moisture 1",
        "title": "Atmospheric Moisture 1",
        "landing": "AtmosphericMoisture1.html",
        "dataFile": "atmospheric-moisture-1-data.js",
        "subtitle": "Explore states of water, evaporation, condensation, humidity and dew point."
    },
    {
        "side": "Geography",
        "folder": "5. Atmospheric Moisture 2",
        "title": "Atmospheric Moisture 2",
        "landing": "AtmosphericMoisture2.html",
        "dataFile": "atmospheric-moisture-2-data.js",
        "subtitle": "Explore forms of precipitation and the formation of convectional, relief and frontal rainfall."
    },
    {
        "side": "Geography",
        "folder": "6. Synoptic Weather Maps",
        "title": "Synoptic Weather Maps",
        "landing": "SynopticWeatherMaps.html",
        "dataFile": "synoptic-weather-data.js",
        "subtitle": "Read station models, pressure patterns, fronts and South Africa’s seasonal weather."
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
    if (typeof value === 'string') return value.replace(/\[cite:\s*[^\]]*\]/g, '').replace(/\s+([.,;?!])/g, '$1').replace(/^(?:MCQ|DEFINITION|TRUE OR FALSE):\s*/i, '')
        .replace(/three oxygen molecules/gi, 'three oxygen atoms')
        .replace(/two oxygen molecules/gi, 'two oxygen atoms')
        .replace(/how many molecules of oxygen/gi, 'how many oxygen atoms')
        .trim();
    if (Array.isArray(value)) return value.map(clean);
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)]));
    return value;
}

function plainOption(option) { return String(option).replace(/^[A-D][).]\s*/, '').trim(); }

function standaloneQuestions(value) {
    if (Array.isArray(value)) return value.forEach(standaloneQuestions);
    if (!value || typeof value !== 'object') return;
    if (value.item === 'Deforestation' && /ozone depletion/i.test(value.match || '')) value.match = 'The removal of forests, reducing carbon dioxide uptake by trees and contributing to climate change';
    if (typeof value.q === 'string') {
        value.q = value.q.replace(/^According to (?:the document|the text|the chapter), what/i, 'What').replace(/ (?:mentioned|listed) in the (?:document|text)/gi, '').replace(/ according to the text/gi, '');
        if (/outermost layer of the atmosphere mentioned/i.test(value.q)) value.q = 'The outermost atmospheric layer, where the atmosphere gradually merges with space.';
        if (/solution to ozone depletion involving planting more trees/i.test(value.q)) {
            value.q = 'The planting of trees to establish a forest and help absorb carbon dioxide.';
            value.a = 'Afforestation';
        }
        if (/^Deforestation helps protect the ozone layer/i.test(value.q)) {
            value.q = 'Deforestation increases the number of trees absorbing carbon dioxide.';
            value.exp = 'Deforestation removes trees and reduces their uptake of carbon dioxide.';
        }
        if (/Which human activity is mentioned as a cause of ozone depletion/i.test(value.q)) value.q = 'Which human activity reduces the number of trees available to absorb carbon dioxide?';
        if (/Besides CFCs, what other factor is listed as a cause of ozone depletion/i.test(value.q)) {
            value.q = 'Which activity can increase atmospheric carbon dioxide by reducing forest cover?';
            value.hint = 'Trees remove carbon dioxide from the air through photosynthesis.';
        }
        if (/gases is mentioned as a very essential gas for life/i.test(value.q)) value.q = 'Which of these gases is used by humans and other animals in respiration?';
        if (/specific region in Africa mentioned as an example of desertification/i.test(value.q)) value.q = 'The semi-arid African belt immediately south of the Sahara, where desertification is a major concern.';
        if (/which region is specifically mentioned for undergoing desertification/i.test(value.q)) value.q = 'Which semi-arid region lies immediately south of the Sahara and is vulnerable to desertification?';
        if (/Which region is given as an example of a place experiencing/i.test(value.q)) value.q = 'The Sahara has a semi-arid transition belt to its south. Which region is it?';
        if (/Which specific region in Africa is mentioned as a victim of desertification/i.test(value.q)) value.q = 'Name the semi-arid African belt bordering the Sahara to the south.';
        if (/Which disease is specifically mentioned as a risk following floods/i.test(value.q)) value.q = 'Which bacterial, waterborne disease can spread when floods contaminate drinking water?';
        if (/What health outbreak is specifically mentioned as a risk following floods/i.test(value.q)) value.q = 'Contaminated drinking water after flooding can spread which bacterial disease?';
        if (/Which waterborne disease is mentioned as a health risk after floods/i.test(value.q)) value.q = 'Which waterborne disease can spread through drinking water contaminated during floods?';
        if (/Which waterborne disease outbreak is mentioned as a health risk/i.test(value.q)) {
            value.q = 'Name one waterborne disease that can spread through drinking water contaminated during floods.';
            value.a = 'Cholera is one example.';
        }
        if (/Which two gases are specifically mentioned as being similar to a greenhouse/i.test(value.q)) value.q = 'Which pair of gases absorbs outgoing long-wave radiation and contributes to the natural greenhouse effect?';
        if (/Which famous African dam is mentioned as having reduced hydropower/i.test(value.q)) value.q = 'Which major dam on the Zambezi River between Zambia and Zimbabwe supplies hydropower that can be reduced by drought?';
        if (/Name the dam mentioned that might see reduced hydropower/i.test(value.q)) value.q = 'Name the major hydropower dam on the Zambezi River between Zambia and Zimbabwe.';
        if (/Name the international protocol mentioned for limiting carbon emissions/i.test(value.q)) value.q = 'Name the international protocol adopted in 1997 that set greenhouse-gas emission targets for industrialised countries.';
        if (/Which South African cities are specifically mentioned as facing threats from rising sea levels/i.test(value.q)) value.q = 'Which pair of South African coastal cities is vulnerable to sea-level rise?';
        if (/^Define precipitation as per the document/i.test(value.q)) value.q = 'Define precipitation.';
        if (/highest layer of the atmosphere listed in the diagram/i.test(value.q)) {
            value.q = 'Of the four main atmospheric layers defined by temperature, which is highest?';
            value.a = 'Thermosphere';
        }
        if (/In which hemisphere does air move clockwise around a Low-pressure system/i.test(value.q)) value.a = 'Southern Hemisphere';
        if (/In the Southern Hemisphere, which way does air move around a High Pressure cell/i.test(value.q)) {
            if (Array.isArray(value.options)) {
                value.options = ['Anticlockwise and outwards', 'Clockwise and outwards', 'Anticlockwise and inwards', 'Clockwise and inwards'];
                value.a = 0;
            } else value.a = 'Anticlockwise and outwards';
        }
        if (/High pressure \(HP\) air in the Southern Hemisphere descends in which direction/i.test(value.q)) value.q = 'Viewed from above, which way does surface air circulate around a high-pressure cell in the Southern Hemisphere?';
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
        '1. Composition and Structure': [
            ['Air density usually increases as a weather balloon rises through the troposphere.', 'Air generally becomes less dense as altitude increases.'],
            ['Once ozone is destroyed, ordinary oxygen provides exactly the same absorption of ultraviolet radiation.', 'Ozone and ordinary oxygen absorb different ultraviolet wavelengths; ozone loss weakens protection against harmful UV.'],
            ['An aircraft immediately above the tropopause is still in the troposphere.', 'The tropopause separates the troposphere from the stratosphere; immediately above it is the stratosphere.']
        ],
        '2. Atmospheric Heating 1': [
            ['Two places at the same latitude can have different temperatures because of altitude or ocean currents.', 'Latitude is only one temperature control; altitude and ocean currents also matter.']
        ],
        '3. Atmospheric Heating 2': [
            ['Cutting down forests always increases the amount of carbon dioxide removed from the atmosphere by trees.', 'Fewer trees generally mean less carbon dioxide is removed through photosynthesis.'],
            ['A rise in global sea level prevents flooding in low-lying coastal areas.', 'Rising sea level increases coastal flooding risk.']
        ],
        '4. Atmospheric Moisture 1': [
            ['If water-vapour content stays unchanged, cooling unsaturated air lowers its relative humidity.', 'Cooling unsaturated air raises relative humidity until saturation is reached.'],
            ['At the same temperature and pressure, adding water vapour lowers relative humidity.', 'Adding water vapour raises relative humidity when temperature and pressure stay the same.']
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
    if (/^[12]\./.test(config.folder || '')) data.sourceNotes = { references: ['https://ozonewatch.gsfc.nasa.gov/facts/'] };
    if (/^3\./.test(config.folder || '')) data.sourceNotes = { references: ['https://www.who.int/news-room/fact-sheets/detail/cholera', 'https://unfccc.int/process-and-meetings/the-kyoto-protocol'] };
    if (/^6\./.test(config.folder || '')) data.sourceNotes = { references: ['https://www.bom.gov.au/australia/charts/Interpreting_MSLP.shtml'] };
    return data;
}

function loadTopic(config) {
    config.directory = path.join(gamesRoot, config.folder);
    const dataPath = path.join(config.directory, config.dataFile);
    if (fs.existsSync(dataPath)) {
        const sandbox = { window: {} };
        vm.runInNewContext(fs.readFileSync(dataPath, 'utf8'), sandbox, { timeout: 1000 });
        return normaliseTopic(sandbox.window.MayGrade10Term1Content, config);
    }
    const sources = Object.fromEntries(gameNames.map(file => [file, fs.readFileSync(path.join(config.directory, file), 'utf8')]));
    const jeopardySource = sources['jeopardy1.html'];
    const jeopardyVariables = /const historyCategories\s*=/.test(jeopardySource) ? ['historyCategories']
        : /const player1Cats\s*=/.test(jeopardySource) ? ['player1Cats', 'player2Cats', 'player3Cats', 'player4Cats']
            : ['p1Cats', 'p2Cats', 'p3Cats', 'p4Cats'];
    return normaliseTopic({
        spin: readData(sources['spin1.html'], 'gameData'),
        memory: readData(sources['match1.html'], 'gameData'),
        drag: readData(sources['drag1.html'], 'gameData'),
        dragTitles: readData(sources['drag1.html'], 'categoryTitles'),
        memoryTitles: categoryLabels(sources['match1.html']),
        snake: readData(sources['snake1.html'], 'questionDB'),
        snakeTitles: categoryLabels(sources['snake1.html']),
        millionaire: readData(sources['millionaire1.html'], 'questions'),
        jeopardy: jeopardyVariables.flatMap(name => readData(jeopardySource, name).flatMap(category => category.questions))
    }, config);
}

function commonTemplate(file, config, directory) {
    const prefix = path.relative(directory, siteRoot).split(path.sep).join('/') + '/';
    let result = fs.readFileSync(path.join(templateRoot, file), 'utf8').replace(/\r\n/g, '\n')
        .replaceAll('TradePatterns.html', config.landing)
        .replaceAll('Trade%20Patterns', encodeURIComponent(config.title))
        .replaceAll('Trade Patterns', escapeHtml(config.title))
        .replaceAll('TradePatterns', 'Grade10Term1' + config.side + config.title.replace(/\W/g, ''))
        .replaceAll('Grade 11 Geography', 'Grade 10 Geography')
        .replaceAll('Grade 11', 'Grade 10')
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
        '$1Grade 10 Geography Term 1 content games: ' + escapeHtml(config.title) + '.$2');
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
        output = replaceData(output, 'gameData', 'window.MayGrade10Term1Content.spin');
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
        output = replaceData(output, 'gameData', 'window.MayGrade10Term1Content.memory');
        output = setButtons(output, 'selectCategory', data.memoryTitles);
        output = output.replace('const gameKey = [', 'const gameKey = [currentCategory,')
            .replace("category: '10-Pair Memory Match',", "category: window.MayGrade10Term1Content.memoryTitles[currentCategory] + ' · ' + (gameData[currentCategory].length / 2) + ' Pairs',")
            .replace('return masteryAwards.find(award => elapsedMs <= award.maxTime && completedMoves <= award.maxMoves)',
                'const scale = gameData[currentCategory].length / 20;\n            return masteryAwards.find(award => elapsedMs <= award.maxTime * scale && completedMoves <= Math.ceil(award.maxMoves * scale))');
    } else if (file === 'jeopardy1.html') {
        output = replaceData(output, 'questionBank', 'window.MayGrade10Term1Content.jeopardy');
    } else if (file === 'drag1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade10Term1Content.drag');
        output = replaceData(output, 'categoryTitles', 'window.MayGrade10Term1Content.dragTitles');
        output = setButtons(output, 'selectCategory', data.dragTitles);
    } else if (file === 'millionaire1.html') {
        output = replaceData(output, 'questions', 'window.MayGrade10Term1Content.millionaire');
        const amounts = [100, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000, 100000, 125000, 150000, 200000, 250000, 350000, 500000, 650000, 800000, 1000000];
        output = replaceData(output, 'prizes', JSON.stringify(amounts.slice(0, data.millionaire.length).map(amount => 'R' + amount.toLocaleString('en-US'))));
        output = output.replace('let isWaiting = false;', 'let isWaiting = false;\n        let fiftyFiftyUsed = false;')
            .replace("let correctIdx = options.indexOf(correctText);", "let correctIdx = options.indexOf(correctText);\n            document.getElementById('btn5050').disabled = fiftyFiftyUsed || options.length < 4;")
            .replace('btn.innerText = options[i];', "btn.innerText = options[i] || '';\n                btn.style.display = i < options.length ? '' : 'none';")
            .replace("function use5050() {\n            if (isWaiting) return;", "function use5050() {\n            if (isWaiting || questions[currentLevel].options.length < 4) return;\n            fiftyFiftyUsed = true;")
            .replace('History Teacher Hint: ', 'Hint: ');
    } else if (file === 'snake1.html') {
        output = replaceData(output, 'questionDB', 'window.MayGrade10Term1Content.snake');
        output = replaceData(output, 'snakeCategoryTitles', 'window.MayGrade10Term1Content.snakeTitles');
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
    fs.writeFileSync(file, '// Grade 10 Geography Term 1 content. Shared by this topic’s games.\nwindow.MayGrade10Term1Content = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8');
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
    landing = landing.replace('Grade 10 Term 1 Revision Games', 'Grade 10 Term 1 Content Games');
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
const revisionDirectory = path.join(gamesRoot, '7. PowerPoint Games');
fs.mkdirSync(revisionDirectory, { recursive: true });
saveData(path.join(revisionDirectory, 'revision-games-data.js'), revisionData);
for (const [folder, filename, template] of [['Spin The Wheel', 'SpinTheWheel.html', 'spin1.html'], ['Jeopardy', 'Jeopardy.html', 'jeopardy1.html']]) {
    const directory = path.join(revisionDirectory, folder);
    fs.mkdirSync(directory, { recursive: true });
    const config = { side: 'Geography', title: 'Geography Term 1 Revision', subtitle: 'Revise all six atmosphere topics with sounds and a certificate on completion.', landing: path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/') };
    fs.writeFileSync(path.join(directory, filename), gamePage(template, config, revisionData, directory, '../revision-games-data.js'), 'utf8');
}
console.log('Updated Geography term revision: Spin the Wheel and Jeopardy');
const menuFile = path.join(gamesRoot, 'games.html');
let menu = fs.readFileSync(menuFile, 'utf8').replace(/\r\n/g, '\n')
    .replace('Grade 10 Geography Games</h1>', 'Grade 10 Geography Term 1 Content Games</h1>')
    .replace('Interactive Revision & Active Recall', 'Explore topics, practise through play and earn certificates');
fs.writeFileSync(menuFile, menu.replace(/[ \t]+$/gm, ''), 'utf8');
