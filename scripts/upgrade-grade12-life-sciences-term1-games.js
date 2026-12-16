#!/usr/bin/env node
'use strict';

// Reuse the Grade 11 game engines while keeping Grade 12 Life Sciences content in topic data files.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const siteRoot = path.resolve(__dirname, '..');
const gamesRoot = path.join(siteRoot, 'Life-Sciences/Term-1/Grade-12/Games');
const templateRoot = path.join(siteRoot, 'Geography/Term-3/Grade-11/Games/Assessment Games/Trade Patterns');
const gameNames = ['spin1.html', 'jeopardy1.html', 'match1.html', 'millionaire1.html', 'snake1.html', 'hangman1.html'];
const topics = [
    {
        "side": "Life Sciences",
        "folder": "1. DNA Code of Life",
        "title": "DNA: The Code of Life",
        "landing": "DNACode.html",
        "dataFile": "dna-code-data.js",
        "subtitle": "Explore DNA structure, nucleotides, replication and genetic information."
    },
    {
        "side": "Life Sciences",
        "folder": "2. Protein Synthesis",
        "title": "Protein Synthesis",
        "landing": "ProteinSynthesis.html",
        "dataFile": "protein-synthesis-data.js",
        "subtitle": "Explore transcription, translation and the role of RNA in making proteins."
    },
    {
        "side": "Life Sciences",
        "folder": "3. Meiosis",
        "title": "Meiosis",
        "landing": "Meiosis.html",
        "dataFile": "meiosis-data.js",
        "subtitle": "Explore meiotic stages, chromosome behaviour and genetic variation."
    },
    {
        "side": "Life Sciences",
        "folder": "4. Abnormal Meiosis",
        "title": "Abnormal Meiosis",
        "landing": "AbnormalMeiosis.html",
        "dataFile": "abnormal-meiosis-data.js",
        "subtitle": "Explore nondisjunction, chromosome-number changes and their consequences."
    },
    {
        "side": "Life Sciences",
        "folder": "5. Reproductive Strategies",
        "title": "Reproductive Strategies",
        "landing": "ReproStrategies.html",
        "dataFile": "reproductive-strategies-data.js",
        "subtitle": "Explore fertilisation, embryo development, parental care and reproductive adaptations."
    },
    {
        "side": "Life Sciences",
        "folder": "6. Human Reproduction",
        "title": "Human Reproduction",
        "landing": "HumanReproduction.html",
        "dataFile": "human-reproduction-data.js",
        "subtitle": "Explore reproductive structures, gamete formation, fertilisation and pregnancy."
    },
    {
        "side": "Life Sciences",
        "folder": "7. Menstrual Cycle",
        "title": "The Menstrual Cycle",
        "landing": "MenstrualCycle.html",
        "dataFile": "menstrual-cycle-data.js",
        "subtitle": "Explore hormonal control, ovulation and changes in the ovaries and uterus."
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
    if (typeof value === 'string') return value.replace(/\[cite:\s*[^\]]*\]/g, '').replace(/mental retardation/gi, 'intellectual disability').replace(/\bUraci\b/g, 'Uracil').replace(/\s+([.,;?!])/g, '$1').replace(/^(?:MCQ|DEFINITION|TRUE OR FALSE):\s*/i, '').trim();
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
    function rewrite(record, question, answer, distractors, hint) {
        record.q = question;
        if (record.options && distractors) {
            const numeric = typeof record.a === 'number';
            const labelled = record.options.every(option => /^[A-D][).]\s/.test(option));
            const options = [...distractors]; options.splice(1, 0, answer);
            record.options = options.map((option, index) => labelled ? String.fromCharCode(65 + index) + ') ' + option : option);
            record.a = numeric ? 1 : record.options[1];
        } else setAnswer(record, answer);
        if (record.hint) record.hint = hint || 'Consider the process or structure described in the question.';
    }
    function truth(record, answer, explanation) {
        record.options = ['True', 'False'];
        record.a = typeof record.a === 'number' ? (answer ? 0 : 1) : (answer ? 'True' : 'False');
        record.exp = explanation;
    }
    function review(record) {
        if (Array.isArray(record)) return record.forEach(review);
        if (!record || typeof record !== 'object') return;
        if (typeof record.q === 'string') {
            const question = record.q;
            if (question === 'A gene is a section of DNA that codes for a protein.') record.q = 'A protein-coding gene contains DNA instructions for making a protein.';
            if (question === 'Gene') record.a = 'A DNA sequence containing instructions for a functional product, such as a protein or an RNA molecule.';
            if (/DNA profiling is also used to diagnose/.test(question)) record.q = 'Analysis of DNA sequence changes can also help diagnose...';
            if (/Mitochondrial DNA is inherited from/.test(question)) record.q = 'In humans, mitochondrial DNA is normally inherited from:';
            if (/Mitochondrial DNA.*inherited only from/.test(question)) record.q = 'In humans, mitochondrial DNA is normally inherited from the...';
            if (question === 'Hydrogen bonds between bases are very strong.') { record.q = 'Individual hydrogen bonds between DNA bases are stronger than the covalent bonds in the sugar-phosphate backbone.'; record.exp = 'Individual hydrogen bonds are weaker than covalent bonds.'; }
            if (question === 'Identical twins have the same DNA profile.') { record.q = 'Identical twins generally have the same profile in standard DNA profiling tests.'; record.exp = 'Standard profiling usually cannot distinguish identical twins, although mutations can create some DNA differences.'; }
            if (question === 'rRNA is found in the mitochondria.') { record.q = 'rRNA carries individual amino acids to the ribosome during translation.'; record.exp = 'tRNA carries amino acids; rRNA is a structural and catalytic part of ribosomes.'; }
            if (question === 'All types of RNA are produced in the nucleus.') { record.q = 'All RNA in a eukaryotic cell is produced in the nucleus.'; truth(record, false, 'Mitochondria, and chloroplasts in plants, can also transcribe their own DNA.'); }
            if (question === 'One mRNA codon codes for one specific amino acid.') { record.q = 'Each sense codon specifies one amino acid in the standard genetic code.'; record.exp = 'Stop codons signal termination instead of specifying an amino acid.'; }
            if (question === 'Proteins are produced during DNA replication.') { record.q = 'DNA replication directly joins amino acids to form polypeptides.'; record.exp = 'Translation joins amino acids; replication copies DNA.'; }
            if (record.options?.some(option => /DNA is helical, RNA is not/.test(option))) { setAnswer(record, 'DNA is usually double-stranded; RNA is usually single-stranded'); record.hint = 'RNA can fold into secondary structures, so the number of strands is the clearer distinction.'; }
            if (question === 'Transcription occurs in the:') record.q = 'Transcription of a nuclear gene in a eukaryotic cell occurs in the:';
            if (question === 'Where is the DNA template located during protein synthesis?') record.q = 'Where is the DNA template for a nuclear gene located during transcription?';
            if (question === 'The prothallus is a heart-shaped structure in the fern life cycle.') { record.q = 'A bivalent consists of a pair of homologous chromosomes.'; record.exp = 'Homologous chromosomes pair during prophase I.'; }
            if (question === 'Humans have 23 pairs of homologous chromosomes.') { record.q = 'A typical human diploid cell has 23 pairs of chromosomes.'; record.exp = 'Most nucleated human body cells have 46 chromosomes arranged in 23 pairs.'; }
            if (question === 'Meiosis occurs only in the reproductive organs.') record.q = 'In humans, meiosis takes place in germ cells in the testes or ovaries.';
            if (question === 'Down syndrome is a result of abnormal meiosis.') { record.q = 'Nondisjunction during meiosis can produce a gamete with an extra chromosome 21.'; record.exp = 'Fertilisation involving that gamete can result in full trisomy 21.'; }
            if (/How many copies of chromosome 21 does a person with Down Syndrome have/i.test(question)) record.q = 'In full trisomy 21, how many copies of chromosome 21 are present?';
            if (question === 'Maternal and paternal chromosomes are exchanged during:') record.q = 'Segments of DNA are exchanged between non-sister chromatids of homologous chromosomes during:';
            if (/Which of the following does NOT contribute to genetic variation/.test(question)) record.q = 'Which process normally copies DNA rather than reshuffling alleles during meiosis?';
            if (/Down Syndrome affects approximately|Approximately how many babies are affected by Down Syndrome/i.test(question)) rewrite(record, 'Which chromosome test can reveal an extra copy of chromosome 21?', 'Karyotyping (chromosome analysis)', ['Blood glucose testing', 'ABO blood grouping', 'Measuring blood pressure'], 'A karyotype displays the chromosome complement.');
            if (/Prevalence of Down Syndrome babies/i.test(question)) rewrite(record, 'Which term describes an abnormal number of individual chromosomes?', 'Aneuploidy');
            if (/Animal example of ovovivipary mentioned/.test(question)) record.q = 'Give an example of an animal in which yolk-fed embryos develop in eggs retained inside the parent.';
            if (/Down Syndrome is the most common genetic disorder caused by a chromosomal abnormality/i.test(question)) { record.q = 'Nondisjunction can lead to an extra copy of chromosome 21.'; record.exp = 'Full trisomy 21 is commonly caused by chromosome-separation errors.'; }
            if (/Which of the following occurs in BOTH mitosis and meiosis/.test(question)) record.q = 'Which process normally takes place before both mitosis and meiosis begin?';
            if (question === 'What is a similarity between mitosis and meiosis?') setAnswer(record, 'DNA is normally replicated before either nuclear division begins');
            if (/Down Syndrome.*total chromosomes in every somatic cell/i.test(question)) record.q = 'A typical nucleated body cell with full, non-mosaic trisomy 21 has how many chromosomes?';
            if (/A person with Down Syndrome has a total of/i.test(question)) record.q = 'A typical nucleated cell with full trisomy 21 contains a total of how many chromosomes?';
            if (/Which of these is a mental symptom associated with Down Syndrome/i.test(question)) rewrite(record, 'Which developmental feature can be associated with Down syndrome?', 'Intellectual disability, with abilities and support needs varying between individuals', ['Identical abilities in every person', 'Loss of all chromosomes', 'A guaranteed inability to learn']);
            if (/physical symptom of Down Syndrome.*mentioned|characteristic symptom of Down Syndrome/i.test(question)) record.q = 'Which physical feature can be associated with Down syndrome?';
            if (/intellectual disability is a common symptom of Down Syndrome/i.test(question)) { record.q = 'Down syndrome can be associated with intellectual disability, which varies between individuals.'; record.exp = 'Developmental abilities and support needs differ between people.'; }
            if (question.toLowerCase() === 'intellectual disability') record.a = 'Limitations in intellectual functioning and adaptive skills; their extent varies between individuals.';
            if (question === 'Does crossing-over occur during mitosis?') { record.q = 'Does typical mitosis involve the homologous pairing and crossing-over seen in prophase I of meiosis?'; setAnswer(record, 'No; those are characteristic features of meiotic prophase I'); }
            if (/Which strategy involves internal fertilisation followed by laying eggs/.test(question)) record.q = 'Which strategy includes egg-laying birds whose embryos develop outside the parent?';
            if (/Which animal group shows the highest degree of parental care/.test(question)) record.q = 'Which animal group feeds its young using milk from mammary glands?';
            if (/Which of these strategies provides the best protection for the embryo/.test(question)) record.q = 'Which strategy keeps the developing embryo inside the parent until live birth?';
            if (/Which vertebrate group is exclusively viviparous/.test(question)) record.q = 'Which vertebrate group is mostly viviparous, with egg-laying exceptions such as the platypus?';
            if (/Which type of fertilization is common in most invertebrates and amphibians/.test(question)) record.q = 'Which type of fertilisation is common in many aquatic invertebrates and amphibians?';
            if (record.options?.some(option => /Waterproof but porous/.test(option))) setAnswer(record, 'Water-resistant and porous enough for gas exchange');
            if (question === 'Ovipary means the eggs develop inside the mother.') record.q = 'In ovipary, embryos remain inside the parent until live birth instead of developing in laid eggs.';
            if (question === 'Oogenesis results in the production of:') record.q = 'In the usual textbook model, completed oogenesis produces:';
            if (question === 'Germinal epithelium is found in:') record.q = 'Which pair contains the female and male gonads?';
            if (question === 'Puberty is initiated by hormones from the:') record.q = 'Which gland releases FSH and LH to act on the gonads during puberty?';
            if (question === 'Sperm cells are produced by the process of mitosis.') { record.q = 'Sperm formation does not involve meiosis.'; record.exp = 'Spermatogenesis includes meiotic division as well as other stages.'; }
            if (question === 'Mitochondria in the sperm tail provide energy for movement.') record.q = 'Mitochondria concentrated in the sperm’s middle piece supply energy for movement.';
            if (/Which hormone inhibits \(stops\) the secretion of FSH/.test(question)) record.q = 'Which corpus-luteum hormone helps suppress FSH and supports the uterine lining after ovulation?';
            if (/Which gland produces an alkaline fluid to neutralize the acidity of the vagina/.test(question)) record.q = 'Which gland surrounds the upper urethra and contributes fluid to semen?';
            if (question === 'Day 1 to 7 of the menstrual cycle, characterized by the shedding of the endometrium, is...') record.q = 'The early-cycle phase in which the endometrium is shed is called...';
            if (/At what stage of the menstrual cycle is a woman most fertile/.test(question)) { record.q = 'Which event is central to the fertile window in a menstrual cycle?'; setAnswer(record, 'Ovulation; its timing varies between cycles'); record.hint = 'Ovulation is not fixed to day 14 in every cycle.'; }
            if (question === 'The 28-day hormonal cycle in females.') { record.q = 'The coordinated cycle of changes in the ovaries and uterus.'; record.a = 'Menstrual cycle'; }
            if (/The day of the cycle when ovulation typically occurs/.test(question)) record.q = 'The approximate ovulation day in an illustrative 28-day cycle.';
            if (/The hormone that increases after day 14/.test(question)) record.q = 'The hormone that rises after ovulation as the corpus luteum develops.';
            if (/Which hormone is primarily responsible for the thickening of the endometrium after day 14/.test(question)) record.q = 'Which hormone primarily supports secretory changes in the endometrium after ovulation?';
            if (/At what day of the cycle does the oestrogen level begin to decrease|On which day of the cycle does oestrogen level begin to decrease/.test(question)) record.q = 'Around which day does the pre-ovulatory oestrogen peak fall in the simplified 28-day teaching model?';
            if (/On which day of the cycle does ovulation typically occur/.test(question)) record.q = 'Around which day does ovulation occur in the illustrative 28-day cycle?';
            if (/Which hormone triggers ovulation on the 14th day/.test(question)) record.q = 'Which hormone surge triggers ovulation?';
            if (/After day 14, the level of which hormone starts to increase/.test(question)) record.q = 'After ovulation, which hormone rises as the corpus luteum develops?';
            if (/Approximately how many days does the menstrual cycle last|ovarian cycle usually lasts approximately/.test(question)) record.q = 'How many days are used in the illustrative classroom model of the menstrual cycle?';
            if (/How long does the average menstrual discharge last|How many days does the discharge of blood usually continue/.test(question)) setAnswer(record, 'Commonly 2–7 days; duration varies');
            if (question === 'Menstruation occurs every 14 days.') record.exp = 'Cycle length varies; a 28-day model is commonly used for illustration.';
            if (question === 'The placenta acts as a micro-filter against some pathogens.') { record.q = 'The placenta is a partial barrier but does not block every harmful substance or pathogen.'; record.exp = 'Some substances and pathogens can cross the placental barrier.'; }
            if (question === 'The foetus produces its own antibodies while in the uterus.') { record.q = 'Maternal antibodies crossing the placenta provide active immunity to the foetus.'; record.exp = 'Transferred maternal antibodies provide passive immunity.'; }
            if (/placenta provides passive immunity.*producing antibodies/i.test(question)) record.q = 'The placenta transfers maternal antibodies to the foetus, providing passive immunity.';
            if (question === 'The uterine cycle and menstrual cycle are the same thing.') { record.q = 'The menstrual cycle involves coordinated ovarian and uterine changes.'; record.exp = 'The uterine cycle is one component of the menstrual cycle.'; }
        }
        if (record.word === 'MENTAL') { record.word = 'INTELLECTUAL'; record.hint = 'The type of functioning involved in thinking, reasoning and learning.'; }
        if (record.word === 'GENETIC CODE' && !record.topic) record.topic = 'Genetic Code';
        if (record.word === 'EIGHT HUNDRED') { record.word = 'ANEUPLOIDY'; record.hint = 'An abnormal number of individual chromosomes, such as an extra chromosome 21.'; }
        if (record.word === 'TONUE') record.word = 'TONGUE';
        if (record.word === 'ZHYGOTE') record.word = 'ZYGOTE';
        if (record.word === 'DIPLOID' && config.folder === '6. Human Reproduction') record.hint = 'Having two complete sets of chromosomes; 46 in a typical nucleated human body cell.';
        Object.values(record).forEach(value => { if (value && typeof value === 'object') review(value); });
    }
    review(data);
    for (const cards of Object.values(data.memory || {})) {
        const prevalence = cards.find(card => card.text === '800');
        if (prevalence) {
            cards.filter(card => card.id === prevalence.id).forEach(card => { card.text = card === prevalence ? 'Karyotyping' : 'Chromosome analysis used to reveal an extra chromosome 21.'; });
        }
        const obsolete = cards.find(card => card.text === 'Retardation');
        if (obsolete) cards.filter(card => card.id === obsolete.id).forEach(card => { card.text = card === obsolete ? 'Intellectual disability' : 'A developmental feature involving intellectual functioning and adaptive skills, with varying support needs.'; });
        for (const card of cards) {
            if (card.text === 'The chromosome number of a Down Syndrome individual is...') card.text = 'Total chromosomes in a typical nucleated cell with full trisomy 21.';
            if (card.text === 'The layer of cells lining the ovary that undergoes meiosis.') card.text = 'The sperm-producing cell layer in the seminiferous tubules of the testes.';
            if (card.text === 'Typical length of the human ovarian cycle (in days).') card.text = 'Length in days of the illustrative classroom model of the ovarian cycle.';
        }
        // Make the two original "Trisomy" cards distinguishable.
        const repeated = cards.filter(card => card.text === 'Trisomy');
        if (repeated.length > 1) {
            const card = repeated[1];
            cards.filter(item => item.id === card.id).forEach(item => { item.text = item === card ? 'Chromosome 21' : 'The chromosome involved in the extra genetic material that causes Down syndrome.'; });
        }
    }
    if (config.folder === '7. Menstrual Cycle') {
        const candidates = [
            ...data.spin.multipleChoice.map(item => ({ q: item.q, options: item.options.map(plainOption), a: item.options.indexOf(item.a), hint: 'Compare the roles of hormones, reproductive structures and foetal support systems.' })),
            ...Object.values(data.snake).flat().filter(item => item.options.length === 4).map(item => ({ ...item, options: [...item.options], hint: 'Follow the process or direction of transport described in the question.' }))
        ];
        const seen = new Set();
        data.millionaire = candidates.filter(item => { const key = item.q.toLowerCase(); if (seen.has(key)) return false; seen.add(key); return true; }).slice(0, 30);
        if (data.millionaire.length !== 30) throw new Error('Menstrual-cycle revision needs thirty distinct questions');
    }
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
    if (facts.some(record => !['True', 'False'].includes(record.a))) throw new Error('Invalid True/False answer in ' + config.title);
    const targetTrue = Math.ceil(facts.length / 2);
    let trueCount = facts.filter(item => item.a === 'True').length;
    const balanceFacts = {
        '1. DNA Code of Life': [['Complementary base pairing lets each original DNA strand guide the formation of a new strand.', 'This provides the basis of semi-conservative replication.']],
        '4. Abnormal Meiosis': [['Nondisjunction always produces gametes with normal chromosome numbers.', 'Failure of chromosome separation can produce gametes with extra or missing chromosomes.']],
        '6. Human Reproduction': [
            ['Fertilisation and implantation describe the same biological event.', 'Fertilisation is gamete fusion; implantation is attachment of the developing embryo to the uterine lining.'],
            ['Most sperm mitochondria are concentrated inside the acrosome.', 'Mitochondria are concentrated in the middle piece; the acrosome contains enzymes.']
        ],
        '7. Menstrual Cycle': [['The umbilical vein carries deoxygenated blood from the foetus to the placenta.', 'The umbilical vein carries oxygenated blood toward the foetus; the arteries carry blood toward the placenta.']]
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
        return normaliseTopic(sandbox.window.MayGrade12LifeSciencesTerm1Content, config);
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
        .replaceAll('TradePatterns', 'Grade12LifeSciencesTerm1' + config.side + config.title.replace(/\W/g, ''))
        .replaceAll('Grade 11 Geography', 'Grade 12 Life Sciences')
        .replaceAll('Grade 11', 'Grade 12')
        .replaceAll('data-certificate-subject="Geography"', 'data-certificate-subject="Life Sciences"')
        .replaceAll('Term 3', 'Term 1')
        .replaceAll('../../../../../../', prefix)
        .replaceAll('../assessment-games.html', path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/'))
        .replaceAll('History Legend!', 'Challenge Complete!')
        .replaceAll('Geography Quiz:', 'Life Sciences Quiz:')
        .replaceAll('R1,000,000 Geography Challenge', 'R1,000,000 Life Sciences Challenge')
        .replaceAll('History takes practice.', 'Learning takes practice.')
        .replaceAll('Assessment Game', 'Content Game')
        .replaceAll('Assessment Activity', 'Learning Activity');
    result = result.replace(/<p class="game-subtitle">[^<]*<\/p>/, '<p class="game-subtitle">' + escapeHtml(config.subtitle) + '</p>');
    result = result.replace(/<p class="page-subtitle">[^<]*<\/p>/, '<p class="page-subtitle">' + escapeHtml(config.subtitle) + '</p>');
    result = result.replace(/(<meta (?:name|property)="(?:description|og:description)" content=")[^"]*(">)/g,
        '$1Grade 12 Life Sciences Term 1 content games: ' + escapeHtml(config.title) + '.$2');
    const entryFile = config.entryFile || (file === 'TradePatterns.html' ? config.landing : file);
    const canonical = 'https://www.maylearninghub.co.za/' + path.relative(siteRoot, path.join(directory, entryFile)).split(path.sep).map(encodeURIComponent).join('/');
    result = result.replace(/(<link rel="canonical" href=")[^"]+/, '$1' + canonical)
        .replace(/(<meta property="og:url" content=")[^"]+/, '$1' + canonical);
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
<meta name="description" content="Grade 12 Life Sciences Term 1: ${escapeHtml(config.title)} Hangman with sounds and a certificate on completion.">
${analytics}
<link rel="stylesheet" href="../content-games.css">
</head>
<body class="hangman-page" data-certificate-grade="Grade 12" data-certificate-subject="Life Sciences" data-certificate-term="Term 1" data-certificate-topic="${escapeHtml(config.title)}" data-certificate-game="${escapeHtml(config.title)} Hangman Challenge" data-certificate-layout="compact-subject">
<nav aria-label="Main navigation"><a class="logo" href="${prefix}index.html">May Learning Hub</a><div class="nav-links"><a href="${prefix}index.html">Home</a><a href="${prefix}about.html">About</a><a href="${menu}">Games</a></div></nav>
<header class="game-header"><h1 class="game-title">${escapeHtml(config.title)} Hangman</h1><p class="game-subtitle">${escapeHtml(config.subtitle)}</p></header>
<main class="hangman-wrapper">
<div class="hangman-progress" role="progressbar" aria-label="Terms completed" aria-valuemin="0" aria-valuemax="60" aria-valuenow="0"><div id="progressFill"></div></div>
<div class="hangman-stats"><span id="progressText">0 / 60 Terms Completed</span><span id="scoreText">Solved: 0</span></div>
<section class="hangman-board" aria-label="Solve the Life Sciences term">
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
        output = replaceData(output, 'gameData', 'window.MayGrade12LifeSciencesTerm1Content.spin');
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
        output = replaceData(output, 'gameData', 'window.MayGrade12LifeSciencesTerm1Content.memory');
        output = setButtons(output, 'selectCategory', data.memoryTitles);
        output = output.replace('function checkForMatch() {', `function cardsMatch(first, second) {
            if (first.dataset.pairId === second.dataset.pairId) return true;
            const normalise = value => value.trim().replace(/\\s+/g, ' ').toLowerCase();
            const firstText = normalise(first.querySelector('.back-face').textContent);
            const secondText = normalise(second.querySelector('.back-face').textContent);
            const cards = gameData[currentCategory];
            return cards.some(card => normalise(card.text) === firstText && cards.some(mate =>
                mate !== card && mate.id === card.id && normalise(mate.text) === secondText));
        }

        function checkForMatch() {`).replace('firstCard.dataset.pairId === secondCard.dataset.pairId', 'cardsMatch(firstCard, secondCard)');
        output = output.replace('const gameKey = [', 'const gameKey = [currentCategory,')
            .replace("category: '10-Pair Memory Match',", "category: window.MayGrade12LifeSciencesTerm1Content.memoryTitles[currentCategory].replace(/^The /, '') + ' · ' + (gameData[currentCategory].length / 2) + ' Pairs',")
            .replace('return masteryAwards.find(award => elapsedMs <= award.maxTime && completedMoves <= award.maxMoves)',
                'const scale = gameData[currentCategory].length / 20;\n            return masteryAwards.find(award => elapsedMs <= award.maxTime * scale && completedMoves <= Math.ceil(award.maxMoves * scale))');
    } else if (file === 'jeopardy1.html') {
        output = replaceData(output, 'questionBank', 'window.MayGrade12LifeSciencesTerm1Content.jeopardy');
    } else if (file === 'drag1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade12LifeSciencesTerm1Content.drag');
        output = replaceData(output, 'categoryTitles', 'window.MayGrade12LifeSciencesTerm1Content.dragTitles');
        output = setButtons(output, 'selectCategory', data.dragTitles);
    } else if (file === 'millionaire1.html') {
        output = replaceData(output, 'questions', 'window.MayGrade12LifeSciencesTerm1Content.millionaire');
        const amounts = [100, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000, 100000, 125000, 150000, 200000, 250000, 350000, 500000, 650000, 800000, 1000000];
        output = replaceData(output, 'prizes', JSON.stringify(amounts.slice(0, data.millionaire.length).map(amount => 'R' + amount.toLocaleString('en-US'))));
        output = output.replace('let isWaiting = false;', 'let isWaiting = false;\n        let fiftyFiftyUsed = false;')
            .replace("let correctIdx = options.indexOf(correctText);", "let correctIdx = options.indexOf(correctText);\n            document.getElementById('btn5050').disabled = fiftyFiftyUsed || options.length < 4;")
            .replace('btn.innerText = options[i];', "btn.innerText = options[i] || '';\n                btn.style.display = i < options.length ? '' : 'none';")
            .replace("function use5050() {\n            if (isWaiting) return;", "function use5050() {\n            if (isWaiting || questions[currentLevel].options.length < 4) return;\n            fiftyFiftyUsed = true;")
            .replace('History Teacher Hint: ', 'Hint: ');
    } else if (file === 'snake1.html') {
        output = replaceData(output, 'questionDB', 'window.MayGrade12LifeSciencesTerm1Content.snake');
        output = replaceData(output, 'snakeCategoryTitles', 'window.MayGrade12LifeSciencesTerm1Content.snakeTitles');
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
    fs.writeFileSync(file, '// Grade 12 Life Sciences Term 1 content. Shared by this topic’s games.\nwindow.MayGrade12LifeSciencesTerm1Content = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8');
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
    landing = landing.replaceAll('drag1.html', 'hangman1.html').replaceAll('Drag or Tap Match', 'Hangman').replaceAll('>🤝<', '>🔤<').replaceAll('Pair each concept with its correct description on any device.', 'Solve Life Sciences terms one letter at a time.');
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
    const config = { side: 'Life Sciences', title: 'Life Sciences Term 1 Revision', subtitle: 'Revise all seven Term 1 topics with sounds and a certificate on completion.', landing: path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/'), entryFile: filename };
    fs.writeFileSync(path.join(directory, filename), gamePage(template, config, revisionData, directory, '../revision-games-data.js'), 'utf8');
}
console.log('Updated Life Sciences term revision: Spin the Wheel and Jeopardy');
const menuFile = path.join(gamesRoot, 'games.html');
let menu = fs.readFileSync(menuFile, 'utf8').replace(/\r\n/g, '\n')
    .replace('Grade 12 Life Sciences Games</h1>', 'Grade 12 Life Sciences Term 1 Content Games</h1>')
    .replace('Interactive Revision & Active Recall', 'Explore topics, practise through play and earn certificates')
    .replaceAll('https://mmayaya.github.io/mayhub/about', '../../../../about.html')
    .replaceAll('https://mmayaya.github.io/mayhub/suppdown', '../../../../suppdown.html')
    .replaceAll('https://mmayaya.github.io/mayhub/', '../../../../index.html');
fs.writeFileSync(menuFile, menu.replace(/[ \t]+$/gm, ''), 'utf8');
