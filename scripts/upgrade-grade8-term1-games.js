#!/usr/bin/env node
'use strict';

// Reuse the Grade 11 game engines while keeping Grade 8 content in topic data files.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const siteRoot = path.resolve(__dirname, '..');
const gamesRoot = path.join(siteRoot, 'Social-Sciences/Term-1/Grade-8/Games');
const templateRoot = path.join(siteRoot, 'Geography/Term-3/Grade-11/Games/Assessment Games/Trade Patterns');
const gameNames = ['spin1.html', 'jeopardy1.html', 'match1.html', 'millionaire1.html', 'snake1.html', 'drag1.html'];
const topics = [
    { side: 'History', folder: '1. Industrial Revolution Changes', title: 'Industrial Revolution Changes', landing: 'IndustrialRev.html', dataFile: 'industrial-revolution-data.js', subtitle: 'Explore industrialisation, factory work, urbanisation and the changing lives of workers.' },
    { side: 'History', folder: '2. Southern Africa Before 1860', title: 'Southern Africa Before 1860', landing: 'SA1860.html', dataFile: 'southern-africa-data.js', subtitle: 'Explore Southern African societies, Natal’s sugar industry and migration from India.' },
    { side: 'History', folder: '3. Kimberly Diamond Mining', title: 'Kimberley Diamond Mining', landing: 'KimberlyMining.html', dataFile: 'diamond-mining-data.js', subtitle: 'Explore diamond discoveries, mining claims, companies and the lives of mine workers.' },
    { side: 'Geography', folder: '4. Maps and Atlases', title: 'Maps and Atlases', landing: 'MapsAtlases.html', dataFile: 'maps-atlases-data.js', subtitle: 'Practise atlas skills, latitude, longitude, map scales and geographical coordinates.' },
    { side: 'Geography', folder: '5. The Globe', title: 'The Globe', landing: 'Globe.html', dataFile: 'globe-data.js', subtitle: 'Explore Earth’s movements, time zones, South African time and the seasons.' },
    { side: 'Geography', folder: '6. Satellite Images', title: 'Satellite Images', landing: 'SatelliteImages.html', dataFile: 'satellite-images-data.js', subtitle: 'Explore satellite orbits, image interpretation and the use of satellites in weather forecasting.' }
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
    if (typeof value.q === 'string') {
        value.q = value.q.replace(/^According to historical records, how/i, 'How')
            .replace(/^According to the document, what/i, 'What')
            .replace(/ according to the text(?=\?)/i, '');
        if (/coordinate for letter 'M'/i.test(value.q)) value.q = 'A point lies 30°18′ south of the Equator and 17°10′ east of Greenwich. Which option writes its coordinates in latitude–longitude order?';
        if (/Ratio or Number Scale used as an example on page/i.test(value.q)) value.q = 'Which ratio scale means that 1 cm on a map represents 500 m on the ground?';
        if (/On the world map \(page 4\)/i.test(value.q)) value.q = 'What is the latitude of the Equator?';
        if (/Which organization is NOT mentioned/i.test(value.q)) {
            value.q = 'Which organisation is the United States’ civilian space agency?';
            value.a = value.options.find(option => plainOption(option) === 'NASA');
        }
        if (/Which of these is a data application for satellites mentioned/i.test(value.q)) value.q = 'Which measurement from satellites helps meteorologists monitor ocean conditions?';
        if (/Rural land is described in the document/i.test(value.q)) {
            value.q = 'How can rural land use differ from dense urban land use in a satellite image?';
            value.a = 'Rural areas often show fields or open spaces, while dense urban areas show many buildings and roads.';
        }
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

function normaliseTopic(data) {
    data = clean(data);
    standaloneQuestions(data);
    const satelliteRecord = data.spin.multipleChoice.find(item => /In what sense are satellite images NOT/i.test(item.q));
    if (satelliteRecord) {
        satelliteRecord.q = 'What do remote-sensing satellite sensors measure to create images?';
        satelliteRecord.options[1] = 'B) Energy reflected or emitted by the Earth and its atmosphere';
        satelliteRecord.a = satelliteRecord.options[1];
    }
    balanceOptions(data.spin.multipleChoice);
    if (data.millionaire) balanceOptions(data.millionaire);
    Object.values(data.snake || {}).forEach(balanceOptions);
    // Retain the original facts, replacing only an excess of one answer with a topic definition.
    const facts = data.spin.trueFalse;
    const targetTrue = Math.ceil(facts.length / 2);
    let trueCount = facts.filter(item => item.a === 'True').length;
    let definitionIndex = 0;
    while (trueCount !== targetTrue) {
        const needsTrue = trueCount < targetTrue;
        const record = facts.findLast(item => item.a === (needsTrue ? 'False' : 'True'));
        const definition = data.spin.definitions[definitionIndex++ % data.spin.definitions.length];
        const other = data.spin.definitions[(definitionIndex + Math.floor(data.spin.definitions.length / 2)) % data.spin.definitions.length];
        record.q = definition.q + ': ' + (needsTrue ? definition.a : other.a);
        record.a = needsTrue ? 'True' : 'False';
        record.exp = definition.q + ': ' + definition.a;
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
    return data;
}

function loadTopic(config) {
    config.directory = path.join(gamesRoot, config.side, config.folder);
    const dataPath = path.join(config.directory, config.dataFile);
    if (fs.existsSync(dataPath)) {
        const sandbox = { window: {} };
        vm.runInNewContext(fs.readFileSync(dataPath, 'utf8'), sandbox, { timeout: 1000 });
        return normaliseTopic(sandbox.window.MayGrade8Term1Content);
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
    });
}

function commonTemplate(file, config, directory) {
    const prefix = path.relative(directory, siteRoot).split(path.sep).join('/') + '/';
    let result = fs.readFileSync(path.join(templateRoot, file), 'utf8').replace(/\r\n/g, '\n')
        .replaceAll('TradePatterns.html', config.landing)
        .replaceAll('Trade%20Patterns', encodeURIComponent(config.title))
        .replaceAll('Trade Patterns', escapeHtml(config.title))
        .replaceAll('TradePatterns', 'Grade8Term1' + config.side + config.title.replace(/\W/g, ''))
        .replaceAll('Grade 11 Geography', 'Grade 8 Social Sciences ' + config.side)
        .replaceAll('Grade 11', 'Grade 8')
        .replaceAll('Term 3', 'Term 1')
        .replaceAll('data-certificate-subject="Geography"', 'data-certificate-subject="Social Sciences ' + config.side + '"')
        .replaceAll('../../../../../../', prefix)
        .replaceAll('../assessment-games.html', path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/'))
        .replaceAll('History Legend!', 'Challenge Complete!')
        .replaceAll('History takes practice.', 'Learning takes practice.')
        .replaceAll('Assessment Game', 'Content Game')
        .replaceAll('Assessment Activity', 'Learning Activity');
    result = result.replace(/<p class="game-subtitle">[^<]*<\/p>/, '<p class="game-subtitle">' + escapeHtml(config.subtitle) + '</p>');
    result = result.replace(/<p class="page-subtitle">[^<]*<\/p>/, '<p class="page-subtitle">' + escapeHtml(config.subtitle) + '</p>');
    result = result.replace(/(<meta (?:name|property)="(?:description|og:description)" content=")[^"]*(">)/g,
        '$1Grade 8 Social Sciences ' + config.side + ' Term 1 content games: ' + escapeHtml(config.title) + '.$2');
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
        output = replaceData(output, 'gameData', 'window.MayGrade8Term1Content.spin');
        output = output.replace('const totalQuestions = 10;', 'const totalQuestions = gameData.definitions.length;')
            .replace('Math.min(5, availableQuestions.terms.length)', 'Math.min(5, availableQuestions.terms.length + 1)')
            .replaceAll('10 questions remaining', data.spin.definitions.length + ' questions remaining')
            .replaceAll('0/10', '0/' + data.spin.definitions.length);
    } else if (file === 'match1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade8Term1Content.memory');
        output = setButtons(output, 'selectCategory', data.memoryTitles);
        output = output.replace('const gameKey = [', 'const gameKey = [currentCategory,')
            .replace("category: '10-Pair Memory Match',", "category: window.MayGrade8Term1Content.memoryTitles[currentCategory] + ' · ' + (gameData[currentCategory].length / 2) + ' Pairs',")
            .replace('return masteryAwards.find(award => elapsedMs <= award.maxTime && completedMoves <= award.maxMoves)',
                'const scale = gameData[currentCategory].length / 20;\n            return masteryAwards.find(award => elapsedMs <= award.maxTime * scale && completedMoves <= Math.ceil(award.maxMoves * scale))');
    } else if (file === 'jeopardy1.html') {
        output = replaceData(output, 'questionBank', 'window.MayGrade8Term1Content.jeopardy');
    } else if (file === 'drag1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade8Term1Content.drag');
        output = replaceData(output, 'categoryTitles', 'window.MayGrade8Term1Content.dragTitles');
        output = setButtons(output, 'selectCategory', data.dragTitles);
    } else if (file === 'millionaire1.html') {
        output = replaceData(output, 'questions', 'window.MayGrade8Term1Content.millionaire');
        const amounts = [100, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000, 100000, 125000, 150000, 200000, 250000, 350000, 500000, 650000, 800000, 1000000];
        output = replaceData(output, 'prizes', JSON.stringify(amounts.slice(0, data.millionaire.length).map(amount => 'R' + amount.toLocaleString('en-US'))));
        output = output.replace('let isWaiting = false;', 'let isWaiting = false;\n        let fiftyFiftyUsed = false;')
            .replace("let correctIdx = options.indexOf(correctText);", "let correctIdx = options.indexOf(correctText);\n            document.getElementById('btn5050').disabled = fiftyFiftyUsed || options.length < 4;")
            .replace('btn.innerText = options[i];', "btn.innerText = options[i] || '';\n                btn.style.display = i < options.length ? '' : 'none';")
            .replace("function use5050() {\n            if (isWaiting) return;", "function use5050() {\n            if (isWaiting || questions[currentLevel].options.length < 4) return;\n            fiftyFiftyUsed = true;")
            .replace('History Teacher Hint: ', 'Hint: ');
    } else if (file === 'snake1.html') {
        output = replaceData(output, 'questionDB', 'window.MayGrade8Term1Content.snake');
        output = replaceData(output, 'snakeCategoryTitles', 'window.MayGrade8Term1Content.snakeTitles');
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
    fs.writeFileSync(file, '// Grade 8 Social Sciences Term 1 content. Shared by this topic’s games.\nwindow.MayGrade8Term1Content = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8');
}

const loaded = topics.map(config => ({ config, data: loadTopic(config) }));
if (process.argv.includes('--check')) {
    for (const { config, data } of loaded) {
        console.log(JSON.stringify({ topic: config.title, memoryPairs: Object.values(data.memory).map(cards => cards.length / 2), spin: Object.values(data.spin).map(items => items.length), jeopardy: data.jeopardy.length }));
        for (const [key, value] of Object.entries(data)) {
            const records = Array.isArray(value) ? value : Object.values(value).flat();
            for (const record of records) if (/based on|according to|in the document|document example|page\s*\d|letter ['"]?M\b/i.test(record.q || '')) console.log('SOURCE DEPENDENCY ' + config.title + ' ' + key + ': ' + record.q);
        }
    }
    process.exit(0);
}

for (const { config, data } of loaded) {
    saveData(path.join(config.directory, config.dataFile), data);
    for (const file of gameNames) fs.writeFileSync(path.join(config.directory, file), gamePage(file, config, data), 'utf8');
    let landing = commonTemplate('TradePatterns.html', config, config.directory);
    landing = landing.replace('Grade 8 Term 1 Revision Games', 'Grade 8 Term 1 Content Games');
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

for (const side of ['History', 'Geography']) {
    const sources = loaded.filter(item => item.config.side === side).map(item => item.data);
    const revisionData = normaliseTopic({
        spin: Object.fromEntries(['definitions', 'terms', 'multipleChoice', 'trueFalse'].map(category => [category, sampleTopics(sources.map(data => data.spin[category]), 20)])),
        jeopardy: sampleTopics(sources.map(data => data.jeopardy), 40)
    });
    const revisionDirectory = path.join(gamesRoot, side, 'Term 1 Revision');
    saveData(path.join(revisionDirectory, 'revision-games-data.js'), revisionData);
    for (const [folder, filename, template] of [['Spin The Wheel', 'SpinTheWheel.html', 'spin1.html'], ['Jeopardy', 'Jeopardy.html', 'jeopardy1.html']]) {
        const existingFolder = fs.readdirSync(revisionDirectory).find(name => name.toLowerCase() === folder.toLowerCase()) || folder;
        const destinationDirectory = path.join(revisionDirectory, existingFolder);
        fs.mkdirSync(destinationDirectory, { recursive: true });
        const config = { side, title: side + ' Term 1 Revision', subtitle: 'Revise all three Term 1 ' + side + ' topics with sounds and a certificate on completion.', landing: path.relative(destinationDirectory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/') };
        fs.writeFileSync(path.join(destinationDirectory, filename), gamePage(template, config, revisionData, destinationDirectory, '../revision-games-data.js'), 'utf8');
    }
    console.log('Updated ' + side + ' term revision: Spin the Wheel and Jeopardy');
}

const menuFile = path.join(gamesRoot, 'games.html');
let menu = fs.readFileSync(menuFile, 'utf8').replace(/\r\n/g, '\n')
    .replace('Grade 8 Social Sciences Games</h1>', 'Grade 8 Social Sciences Term 1 Content Games</h1>')
    .replace('Interactive Revision & Active Recall', 'Explore topics, practise through play and earn certificates')
    .replaceAll('Geography/Term 1 Revision/Spin The Wheel/', 'Geography/Term 1 Revision/Spin the Wheel/');
fs.writeFileSync(menuFile, menu.replace(/[ \t]+$/gm, ''), 'utf8');
