#!/usr/bin/env node
'use strict';

// Reuse the Grade 11 game engines while keeping Grade 12 content in topic data files.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const siteRoot = path.resolve(__dirname, '..');
const gamesRoot = path.join(siteRoot, 'Geography/Term-1/Grade-12/Games');
const templateRoot = path.join(siteRoot, 'Geography/Term-3/Grade-11/Games/Assessment Games/Trade Patterns');
const gameNames = ['spin1.html', 'jeopardy1.html', 'match1.html', 'millionaire1.html', 'snake1.html', 'hangman1.html'];
const topics = [
    {
        "side": "Geography",
        "folder": "1. Mid Latitude Cyclones",
        "title": "Mid-Latitude Cyclones",
        "landing": "MidLatitude.html",
        "dataFile": "mid-latitude-cyclones-data.js",
        "subtitle": "Explore cyclone development, fronts, weather changes and impacts on South Africa."
    },
    {
        "side": "Geography",
        "folder": "2. Tropical Cyclones",
        "title": "Tropical Cyclones",
        "landing": "TropicalCyclones.html",
        "dataFile": "tropical-cyclones-data.js",
        "subtitle": "Explore tropical cyclone formation, structure, stages, impacts and management."
    },
    {
        "side": "Geography",
        "folder": "3. Sub Tropical Anticyclones",
        "title": "Subtropical Anticyclones",
        "landing": "SubTropical.html",
        "dataFile": "subtropical-anticyclones-data.js",
        "subtitle": "Explore South Africa’s high-pressure systems, seasonal weather and berg winds."
    },
    {
        "side": "Geography",
        "folder": "4. Valley Climates",
        "title": "Valley Climates",
        "landing": "ValleyClimates.html",
        "dataFile": "valley-climates-data.js",
        "subtitle": "Explore slope aspect, local winds, temperature inversions and frost pockets."
    },
    {
        "side": "Geography",
        "folder": "5. Urban Climates",
        "title": "Urban Climates",
        "landing": "UrbanClimates.html",
        "dataFile": "urban-climates-data.js",
        "subtitle": "Explore heat islands, pollution domes, urban surfaces and climate management."
    },
    {
        "side": "Geography",
        "folder": "6. Drainage Systems in SA",
        "title": "Drainage Systems in South Africa",
        "landing": "DrainageSA.html",
        "dataFile": "drainage-systems-data.js",
        "subtitle": "Explore drainage basins, river patterns, stream order and river flow."
    },
    {
        "side": "Geography",
        "folder": "7. Fluvial Processes",
        "title": "Fluvial Processes",
        "landing": "FluvialProcesses.html",
        "dataFile": "fluvial-processes-data.js",
        "subtitle": "Explore river erosion, transport, deposition, landforms and river capture."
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
    if (typeof value.q === 'string') value.q = value.q.replace(/^According to (?:the document|the text|the chapter), what/i, 'What').replace(/ (?:mentioned|listed) in the (?:document|text)/gi, '').replace(/ according to the text/gi, '');
    Object.values(value).forEach(item => { if (item && typeof item === 'object') standaloneQuestions(item); });
}

function setAnswer(record, answer) {
    if (!record.options) { record.a = answer; return; }
    const index = typeof record.a === 'number' ? record.a : record.options.indexOf(record.a);
    if (index < 0) throw new Error('Cannot update answer for ' + record.q);
    const prefix = /^[A-D][).]\s*/.exec(record.options[index])?.[0] || '';
    record.options[index] = prefix + answer;
    if (typeof record.a !== 'number') record.a = record.options[index];
}

function reviewTopic(data, config) {
    function review(record) {
        if (Array.isArray(record)) return record.forEach(review);
        if (!record || typeof record !== 'object') return;
        if (typeof record.q === 'string') {
            if (/cyclones in the Pacific Ocean|systems are called in the Pacific Ocean/i.test(record.q)) record.q = record.q.replace('Pacific Ocean', 'northwest Pacific Ocean');
            if (/In which ocean are these powerful storm systems called 'Typhoons'/i.test(record.q)) {
                record.q = 'In which part of the Pacific Ocean are tropical cyclones called typhoons?';
                record.options = ['Southeast Pacific', 'Southwest Pacific', 'Northwest Pacific', 'South Atlantic'];
                record.a = 2;
            }
            if (/The month in South Africa when these cyclones/i.test(record.q)) record.q = 'The season when mid-latitude cyclones most often bring rain to the Western Cape.';
            if (record.q === "The boundary where cold air is 'dense' and 'heavy'.") record.q = 'The front where advancing cold air undercuts and lifts warmer air.';
            if (record.q === 'The term used when cold air lifts the warm front entirely off the ground.') record.q = 'The occlusion type in which the air behind the cold front is colder than the air ahead of the warm front.';
            if (record.q === 'Isobars in a cyclone are generally circular.') {
                record.q = 'Isobars join places with different air pressures.';
                record.exp = 'An isobar joins places with the same atmospheric pressure.';
            }
            if (/Nimbostratus clouds are associated with cold fronts\./.test(record.q)) {
                record.q = 'Cumulonimbus clouds typically produce the widespread, steady rain ahead of a warm front.';
                record.exp = 'Nimbostratus clouds commonly produce steady warm-front rain; cumulonimbus clouds produce showers and thunderstorms.';
            }
            if (record.q === 'A cyclone can last for several weeks.') {
                record.q = 'Tropical cyclones need a constant supply of warm, moist ocean air to maintain their strength.';
                record.a = 'True';
                record.exp = 'Some tropical cyclones can last for weeks when conditions remain favourable.';
            }
            if (record.q === 'Tropical cyclones only occur in winter.') {
                record.q = 'The main tropical cyclone season in the southwest Indian Ocean occurs during Southern Hemisphere winter.';
                record.exp = 'The main season is in the warmer months, rather than winter.';
            }
            if (record.q === 'The unit of wind speed used in cyclone measurement.') record.q = 'The unit abbreviated km/h, expressing the distance travelled by air in one hour.';
            if (/Total fatalities mentioned for Cyclone Funso/i.test(record.q)) {
                record.q = 'Which essential supply helps prevent waterborne disease after cyclone flooding?';
                setAnswer(record, 'Safe drinking water');
            }
            if (/Max wind speed \(km\/h\) mentioned in general traits/i.test(record.q)) {
                record.q = 'What happens to tropical cyclone strength when its warm-ocean energy supply is cut off?';
                setAnswer(record, 'It generally weakens');
            }
            if (/name of the agreement used to manage international aid after a cyclone/i.test(record.q)) {
                record.q = 'Which action helps organise effective relief after a tropical cyclone?';
                record.options = ['Closing all evacuation shelters', 'Coordinating rescue, shelter and clean-water supplies', 'Ignoring weather warnings', 'Blocking access for emergency services'];
                record.a = 1;
            }
            if (/lowest pressure.*Funso/i.test(record.q)) {
                record.q = 'Which unit is commonly used to express a tropical cyclone’s central air pressure?';
                if (record.options) { record.options = ['Kilometres', 'Degrees Celsius', 'Hectopascals (hPa)', 'Millimetres']; record.a = 2; }
                else record.a = 'Hectopascals (hPa)';
                record.hint = 'It measures air pressure, rather than temperature or rainfall.';
            }
            if (/(?:Highest wind speed.*Funso|highest wind speed recorded for Cyclone Funso)/i.test(record.q)) {
                record.q = 'Which instrument measures wind speed during a cyclone?';
                if (record.options) { record.options = ['Rain gauge', 'Thermometer', 'Anemometer', 'Barometer']; record.a = 2; }
                else record.a = 'Anemometer';
                record.hint = 'A barometer measures pressure; choose the instrument for moving air.';
            }
            if (/Two other physical symptoms caused by pollution/i.test(record.q)) record.q = 'Give two health effects of breathing polluted urban air.';
            if (/The 'ridging' of the South Indian High/.test(record.q)) record.q = 'A South Atlantic High ridging south of South Africa can bring _____ to the east coast.';
            if (/What type of weather does the South Atlantic High bring when it 'ridges'/.test(record.q)) {
                setAnswer(record, 'Cool, moist onshore air with coastal cloud and rain');
                record.hint = 'Onshore winds can bring moisture to the coast behind a cold front.';
            }
            if (/specific ocean current that provides moisture to the South Indian High/i.test(record.q)) {
                record.q = 'The warm ocean current flowing southwards along South Africa’s east coast.';
                setAnswer(record, 'Agulhas Current');
            }
            if (/Which current provides moisture for the South Indian High/.test(record.q)) {
                record.q = 'Which warm current along South Africa’s east coast helps supply moisture to onshore air?';
                setAnswer(record, 'Agulhas');
            }
            if (/The province where Berg winds are most common/.test(record.q)) {
                record.q = 'Name one South African coastal province that can experience berg winds.';
            }
            if (record.q === 'Friction with the riverbed slows down this type of flow.') record.q = 'The type of flow in which water moves in smooth, parallel layers rather than eddies.';
            if (/If a 1st-order stream joins a 2nd-order stream, what is the resulting order\?/.test(record.q) && record.options) record.options = record.options.map(option => option === 'Unchanged' ? '4th Order' : option);
            if (record.q === 'Discharge increases if a river becomes wider and deeper.') {
                record.q = 'At the same mean velocity, a larger wetted cross-sectional area produces a greater discharge.';
                record.exp = 'Discharge equals cross-sectional area multiplied by mean velocity.';
            }
            if (/The term for a river that is younger than the landscape features it has eroded into\./.test(record.q)) record.q = 'Drainage established on a cover of younger rock that keeps its course as erosion exposes older structures below.';
            if (/What is the 'Base Level' of a river\?/.test(record.q)) setAnswer(record, 'The lowest level to which a river can erode');
            if (record.q === 'Tall buildings increase wind speeds in the city center.') {
                record.q = 'Buildings eliminate surface friction and increase average wind speeds throughout a city.';
                record.exp = 'Buildings generally increase roughness and reduce average wind speed, although streets can locally channel strong winds.';
            }
        }
        if (record.word && record.hint && /typhoon/i.test(record.word)) record.hint = record.hint.replace(/(?:northwest\s+)*Pacific Ocean/gi, 'northwest Pacific Ocean');
        Object.values(record).forEach(value => { if (value && typeof value === 'object') review(value); });
    }
    review(data);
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
    reviewTopic(data, config);
    balanceOptions(data.spin.multipleChoice);
    if (data.millionaire) balanceOptions(data.millionaire);
    Object.values(data.snake || {}).forEach(balanceOptions);
    // Balance the answers using reviewed statements from the same topic.
    const facts = data.spin.trueFalse;
    const targetTrue = Math.ceil(facts.length / 2);
    let trueCount = facts.filter(item => item.a === 'True').length;
    const balanceFacts = {
        '1. Mid Latitude Cyclones': [['Warm fronts are represented by a line of triangles.', 'Warm fronts use semicircles; cold fronts use triangles.']],
        '2. Tropical Cyclones': [['Tropical cyclones can keep their full strength indefinitely over cold ocean water.', 'Cool water reduces the warm, moist energy supply and usually weakens the storm.']],
        '4. Valley Climates': [['On clear, calm nights, cold dense air can collect on the valley floor.', 'Radiative cooling and downslope drainage can create a cold pool and temperature inversion.']],
        '5. Urban Climates': [['A temperature inversion encourages rapid vertical mixing of polluted urban air.', 'An inversion restricts vertical mixing and can trap pollutants near the surface.']],
        '6. Drainage Systems in SA': [['A stream’s order always increases when any tributary joins it.', 'In Strahler ordering, the order increases only when two streams of equal order meet.']],
        '7. Fluvial Processes': [
            ['River capture occurs when water from the captor river is forced uphill into a weaker stream.', 'The captor intercepts flow from another river, usually through headward erosion.'],
            ['A river deposits more sediment because its carrying capacity increases.', 'Deposition occurs when the river can no longer transport part of its load.']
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
    return data;
}

function loadTopic(config) {
    config.directory = path.join(gamesRoot, config.folder);
    const dataPath = path.join(config.directory, config.dataFile);
    if (fs.existsSync(dataPath)) {
        const sandbox = { window: {} };
        vm.runInNewContext(fs.readFileSync(dataPath, 'utf8'), sandbox, { timeout: 1000 });
        return normaliseTopic(sandbox.window.MayGrade12Term1Content, config);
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
        hangman: readData(sources['hangman1.html'], 'fullWordList'),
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
        .replaceAll('TradePatterns', 'Grade12Term1' + config.side + config.title.replace(/\W/g, ''))
        .replaceAll('Grade 11 Geography', 'Grade 12 Geography')
        .replaceAll('Grade 11', 'Grade 12')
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
        '$1Grade 12 Geography Term 1 content games: ' + escapeHtml(config.title) + '.$2');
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

function hangmanPage(config, directory, dataFile) {
    const prefix = path.relative(directory, siteRoot).split(path.sep).join('/') + '/';
    const menu = path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/');
    const analytics = fs.readFileSync(path.join(templateRoot, 'match1.html'), 'utf8').match(/<!-- Google tag[\s\S]*?<\/script>\s*<script>[\s\S]*?<\/script>/)?.[0];
    if (!analytics) throw new Error('Missing Google Analytics template');
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(config.title)} Hangman | May Learning Hub</title>
<meta name="description" content="Grade 12 Geography Term 1: ${escapeHtml(config.title)} Hangman with sounds and a certificate on completion.">
${analytics}
<link rel="stylesheet" href="../content-games.css">
</head>
<body class="hangman-page" data-certificate-grade="Grade 12" data-certificate-subject="Geography" data-certificate-term="Term 1" data-certificate-topic="${escapeHtml(config.title)}" data-certificate-game="${escapeHtml(config.title)} Hangman Challenge" data-certificate-layout="compact-subject">
<nav aria-label="Main navigation"><a class="logo" href="${prefix}index.html">May Learning Hub</a><div class="nav-links"><a href="${prefix}index.html">Home</a><a href="${prefix}about.html">About</a><a href="${menu}">Games</a></div></nav>
<header class="game-header"><h1 class="game-title">${escapeHtml(config.title)} Hangman</h1><p class="game-subtitle">${escapeHtml(config.subtitle)}</p></header>
<main class="hangman-wrapper">
<div class="hangman-progress" role="progressbar" aria-label="Terms completed" aria-valuemin="0" aria-valuemax="60" aria-valuenow="0"><div id="progressFill"></div></div>
<div class="hangman-stats"><span id="progressText">0 / 60 Terms Completed</span><span id="scoreText">Solved: 0</span></div>
<section class="hangman-board" aria-label="Solve the geography term">
<svg class="hangman-drawing" height="165" width="180" viewBox="0 0 200 180" aria-label="Six incorrect letters reveal the term" role="img">
<g class="hangman-gallows"><path d="M10 170H90M50 170V10H130V30"/></g>
<g class="hangman-figure"><circle cx="130" cy="50" r="20" id="part-0"/><path d="M130 70V120" id="part-1"/><path d="M130 80L100 110" id="part-2"/><path d="M130 80L160 110" id="part-3"/><path d="M130 120L100 160" id="part-4"/><path d="M130 120L160 160" id="part-5"/></g>
</svg>
<p class="hangman-topic" id="topicTag"></p><p class="hangman-hint" id="hintBox"></p>
<div class="hangman-word" id="wordDisplay" aria-label="Hidden term"></div>
<p class="hangman-guesses" id="mistakeText" aria-live="polite">6 incorrect letters remaining</p>
<div class="hangman-keyboard" id="keyboard" aria-label="Letter keyboard"></div>
</section>
<p class="hangman-return"><a href="${escapeHtml(config.landing)}">← Back to ${escapeHtml(config.title)} games</a></p>
</main>
<div class="hangman-modal" id="gameModal" hidden><section class="hangman-feedback" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><h2 id="modalTitle"></h2><p id="modalMsg"></p><p id="modalWord" class="hangman-answer"></p><button type="button" id="modalBtn">Continue</button></section></div>
<footer><p>&copy; 2026 May Learning Hub. All rights reserved.</p></footer>
<script src="${prefix}game-audio.js"></script>
<script src="${prefix}may-certificate-renderer.js"></script>
<script src="${prefix}may-certificate-actions.js"></script>
<script src="${prefix}assessment-certificate.js"></script>
<script src="${dataFile}"></script>
<script src="../hangman-game.js"></script>
</body>
</html>
`;
}

function gamePage(file, config, data, directory = config.directory, dataFile = config.dataFile) {
    if (file === 'hangman1.html') return hangmanPage(config, directory, dataFile);
    let output = commonTemplate(file, config, directory);
    if (file === 'spin1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade12Term1Content.spin');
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
        output = replaceData(output, 'gameData', 'window.MayGrade12Term1Content.memory');
        output = setButtons(output, 'selectCategory', data.memoryTitles);
        output = output.replace('const gameKey = [', 'const gameKey = [currentCategory,')
            .replace("category: '10-Pair Memory Match',", "category: window.MayGrade12Term1Content.memoryTitles[currentCategory] + ' · ' + (gameData[currentCategory].length / 2) + ' Pairs',")
            .replace('return masteryAwards.find(award => elapsedMs <= award.maxTime && completedMoves <= award.maxMoves)',
                'const scale = gameData[currentCategory].length / 20;\n            return masteryAwards.find(award => elapsedMs <= award.maxTime * scale && completedMoves <= Math.ceil(award.maxMoves * scale))');
    } else if (file === 'jeopardy1.html') {
        output = replaceData(output, 'questionBank', 'window.MayGrade12Term1Content.jeopardy');
    } else if (file === 'drag1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade12Term1Content.drag');
        output = replaceData(output, 'categoryTitles', 'window.MayGrade12Term1Content.dragTitles');
        output = setButtons(output, 'selectCategory', data.dragTitles);
    } else if (file === 'millionaire1.html') {
        output = replaceData(output, 'questions', 'window.MayGrade12Term1Content.millionaire');
        const amounts = [100, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000, 100000, 125000, 150000, 200000, 250000, 350000, 500000, 650000, 800000, 1000000];
        output = replaceData(output, 'prizes', JSON.stringify(amounts.slice(0, data.millionaire.length).map(amount => 'R' + amount.toLocaleString('en-US'))));
        output = output.replace('let isWaiting = false;', 'let isWaiting = false;\n        let fiftyFiftyUsed = false;')
            .replace("let correctIdx = options.indexOf(correctText);", "let correctIdx = options.indexOf(correctText);\n            document.getElementById('btn5050').disabled = fiftyFiftyUsed || options.length < 4;")
            .replace('btn.innerText = options[i];', "btn.innerText = options[i] || '';\n                btn.style.display = i < options.length ? '' : 'none';")
            .replace("function use5050() {\n            if (isWaiting) return;", "function use5050() {\n            if (isWaiting || questions[currentLevel].options.length < 4) return;\n            fiftyFiftyUsed = true;")
            .replace('History Teacher Hint: ', 'Hint: ');
    } else if (file === 'snake1.html') {
        output = replaceData(output, 'questionDB', 'window.MayGrade12Term1Content.snake');
        output = replaceData(output, 'snakeCategoryTitles', 'window.MayGrade12Term1Content.snakeTitles');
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
    fs.writeFileSync(file, '// Grade 12 Geography Term 1 content. Shared by this topic’s games.\nwindow.MayGrade12Term1Content = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8');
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
    landing = landing.replace('Grade 12 Term 1 Revision Games', 'Grade 12 Term 1 Content Games');
    landing = landing.replaceAll('drag1.html', 'hangman1.html').replaceAll('Drag or Tap Match', 'Hangman').replaceAll('Pair each concept with its correct description on any device.', 'Solve geography terms one letter at a time.');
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
    const config = { side: 'Geography', title: 'Geography Term 1 Revision', subtitle: 'Revise all seven Term 1 topics with sounds and a certificate on completion.', landing: path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/') };
    fs.writeFileSync(path.join(directory, filename), gamePage(template, config, revisionData, directory, '../revision-games-data.js'), 'utf8');
}
console.log('Updated Geography term revision: Spin the Wheel and Jeopardy');
const menuFile = path.join(gamesRoot, 'games.html');
let menu = fs.readFileSync(menuFile, 'utf8').replace(/\r\n/g, '\n')
    .replace('Grade 12 Geography Games</h1>', 'Grade 12 Geography Term 1 Content Games</h1>')
    .replace('Interactive Revision & Active Recall', 'Explore topics, practise through play and earn certificates')
    .replaceAll('https://mmayaya.github.io/mayhub/about', '../../../../about.html')
    .replaceAll('https://mmayaya.github.io/mayhub/suppdown', '../../../../suppdown.html')
    .replaceAll('https://mmayaya.github.io/mayhub/', '../../../../index.html');
fs.writeFileSync(menuFile, menu.replace(/[ \t]+$/gm, ''), 'utf8');
