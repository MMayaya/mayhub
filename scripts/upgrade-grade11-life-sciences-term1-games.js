#!/usr/bin/env node
'use strict';

// Reuse the Grade 11 game engines while keeping Grade 11 Life Sciences content in topic data files.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const siteRoot = path.resolve(__dirname, '..');
const gamesRoot = path.join(siteRoot, 'Life-Sciences/Term-1/Grade-11/Games');
const templateRoot = path.join(siteRoot, 'Geography/Term-3/Grade-11/Games/Assessment Games/Trade Patterns');
const gameNames = ['spin1.html', 'jeopardy1.html', 'match1.html', 'millionaire1.html', 'snake1.html', 'hangman1.html'];
const topics = [
    {
        "side": "Life Sciences",
        "folder": "1. Bacteria and Viruses",
        "title": "Bacteria and Viruses",
        "landing": "BacteriaViruses.html",
        "dataFile": "bacteria-viruses-data.js",
        "subtitle": "Explore microbial structures, bacterial growth and the differences between bacteria and viruses."
    },
    {
        "side": "Life Sciences",
        "folder": "2. Protista and Fungi",
        "title": "Protista and Fungi",
        "landing": "ProtistaFungi.html",
        "dataFile": "protista-fungi-data.js",
        "subtitle": "Explore protists, fungal structures, nutrition, reproduction and their roles in ecosystems."
    },
    {
        "side": "Life Sciences",
        "folder": "3. Roles of Micro Organisms",
        "title": "Roles of Microorganisms",
        "landing": "MicroRoles.html",
        "dataFile": "microorganism-roles-data.js",
        "subtitle": "Explore decomposition, nutrient cycling, food production and biotechnology."
    },
    {
        "side": "Life Sciences",
        "folder": "4. Micro Organism Diseases",
        "title": "Microorganism Diseases",
        "landing": "MicroDiseases.html",
        "dataFile": "microorganism-diseases-data.js",
        "subtitle": "Explore disease-causing microorganisms, transmission and prevention."
    },
    {
        "side": "Life Sciences",
        "folder": "5. Immunity",
        "title": "Immunity",
        "landing": "Immunity.html",
        "dataFile": "immunity-data.js",
        "subtitle": "Explore body defences, immune responses, antibodies and vaccination."
    },
    {
        "side": "Life Sciences",
        "folder": "6. Bryophyta vs Pterophyta",
        "title": "Bryophyta and Pteridophyta",
        "landing": "BryoPtero.html",
        "dataFile": "bryophyta-pteridophyta-data.js",
        "subtitle": "Explore mosses and ferns, their structures, life cycles and adaptations."
    },
    {
        "side": "Life Sciences",
        "folder": "7. Gymnosperms vs Angiospersms",
        "title": "Gymnosperms and Angiosperms",
        "landing": "GymnoAngio.html",
        "dataFile": "gymnosperm-angiosperm-data.js",
        "subtitle": "Explore seed plants, reproductive structures and adaptations for life on land."
    },
    {
        "side": "Life Sciences",
        "folder": "8. Types of Phyla",
        "title": "Animal Phyla",
        "landing": "AnimalPhyla.html",
        "dataFile": "animal-phyla-data.js",
        "subtitle": "Explore animal body plans, symmetry, tissue layers and major phyla."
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
    if (typeof value === 'string') return value.replace(/\[cite:\s*[^\]]*\]/g, '').replace(/Antiboides/g, 'Antibodies').replace(/\s+([.,;?!])/g, '$1').replace(/^(?:MCQ|DEFINITION|TRUE OR FALSE):\s*/i, '').trim();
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
            const options = [...distractors];
            options.splice(1, 0, answer);
            record.options = options.map((option, index) => labelled ? String.fromCharCode(65 + index) + ') ' + option : option);
            record.a = numeric ? 1 : record.options[1];
        } else setAnswer(record, answer);
        if (record.hint) record.hint = hint || 'Focus on the biological process described in the question.';
    }
    function review(record) {
        if (Array.isArray(record)) return record.forEach(review);
        if (!record || typeof record !== 'object') return;
        if (typeof record.q === 'string') {
            let question = record.q;
            if (/Name a bacterial disease/.test(question)) rewrite(record, 'Name one bacterium that can cause disease in humans.', 'Examples include Salmonella, disease-causing Streptococcus species and pathogenic strains of E. coli.');
            if (/Smallest size of a typical bacterium mentioned/.test(question)) rewrite(record, 'What does the size unit µm stand for?', 'Micrometre');
            if (/Maximum size of a virus mentioned/.test(question)) rewrite(record, 'Which small length unit is commonly used to describe the size of a virus?', 'Nanometre (nm)');
            if (/Name a unicellular, animal-like protist/.test(question)) rewrite(record, 'Name an animal-like protist that moves using pseudopodia.', 'Amoeba');
            if (/Viruses are considered living organisms\./.test(question)) {
                record.q = 'Viruses are cellular organisms that carry out independent metabolism.';
                record.exp = 'Viruses are acellular and rely on host cells for replication.';
            }
            if (question === 'Viruses can contain both DNA and RNA at the same time.') record.q = 'A typical virus has both DNA and RNA as its genome.';
            if (question === 'Bacteriophages are harmful to humans.') { record.q = 'Bacteriophages reproduce by infecting human red blood cells.'; record.exp = 'Bacteriophages infect bacteria.'; }
            if (question === 'Bacteria belong to the kingdom Monera.') record.q = 'In the five-kingdom classification model, bacteria belong to Monera.';
            if (question === 'Bacteria belong to which kingdom of organisms?') record.q = 'In the five-kingdom classification model, bacteria belong to which kingdom?';
            if (/columella in Rhizopus/.test(question)) setAnswer(record, 'Sterile, dome-shaped extension inside the sporangium');
            if (/cross wall.*sporangium|Separates the sporangium from the sporangiophore/.test(question)) record.q = 'The sterile, dome-shaped extension of the sporangiophore inside a Rhizopus sporangium.';
            if (/nitrogen-fixing bacteria convert atmospheric nitrogen into nitrates/i.test(question)) record.q = question.replace(/convert atmospheric nitrogen into nitrates/gi, 'convert atmospheric nitrogen into ammonia');
            if (/convert atmospheric nitrogen into nitrates/i.test(record.q)) record.q = record.q.replace(/convert atmospheric nitrogen into nitrates/gi, 'convert atmospheric nitrogen into ammonia');
            if (/Nitrogen-fixing bacteria convert atmospheric nitrogen into:$|Nitrogen-fixing bacteria use atmospheric nitrogen to make:|Nitrogen-fixing bacteria convert nitrogen gas into which compounds first\?/.test(question)) setAnswer(record, 'Ammonia (which forms ammonium in water)');
            if (question === 'Nitrogen Fixation') record.a = 'The conversion of atmospheric nitrogen into ammonia by certain microorganisms; subsequent processes can make nitrogen available to plants.';
            if (question === 'Nitrates') record.a = 'Nitrogen-containing ions that plants can absorb from the soil; nitrifying microorganisms can produce them from ammonium.';
            if (question === 'Legumes benefit from bacteria by receiving nitrates.') { record.q = 'Legumes benefit from root-nodule bacteria by receiving usable nitrogen compounds.'; record.exp = 'Nitrogen fixation supplies reduced nitrogen that can be used to make amino acids and proteins.'; }
            if (question === 'Plants can absorb nitrogen directly from the air.') record.exp = 'Plants take up usable nitrogen compounds; nitrogen-fixing microorganisms convert atmospheric nitrogen into ammonia.';
            if (/How does a legume plant benefit from nitrogen-fixing bacteria/.test(question)) setAnswer(record, 'It receives usable nitrogen compounds for protein production');
            if (/vitamin.*human intestine|human(?: large)? intestine.*vitamin/i.test(question) && record.options?.length !== 2) setAnswer(record, 'Vitamin K and some B vitamins');
            if (question === 'Bacteria in the human intestine produce Vitamin C.') {
                record.options = ['True', 'False']; record.a = 'False';
                record.exp = 'Gut microorganisms can produce vitamin K and some B vitamins; this is not a source of vitamin C.';
            }
            if (/Common type of vaccine mentioned/.test(question)) rewrite(record, 'Which type of acquired immunity do routine childhood vaccinations provide?', 'Active artificial immunity');
            if (/production of insulin.*genes from which animal/.test(question)) rewrite(record, 'Which gene can be inserted into bacteria to produce human insulin?', 'A human insulin-coding gene', ['A chlorophyll-producing gene', 'A feather-colour gene', 'A bacterial flagellum gene'], 'The product is human insulin made using recombinant DNA technology.');
            if (/medical condition is specifically mentioned.*gene therapy/.test(question)) { record.q = 'Which inherited condition affecting mucus in the lungs is a target of gene-therapy research?'; record.hint = 'The condition is caused by changes in the CFTR gene.'; }
            if (/Name of the lung condition mentioned as treated by gene therapy/.test(question)) record.q = 'The inherited condition affecting mucus in the lungs that is a target of gene-therapy research.';
            if (/Which bacteria are mentioned as free-living in the soil/.test(question)) record.q = 'Which bacteria can live freely in soil and convert atmospheric nitrogen into a usable form?';
            if (question === 'A person has AIDS when they are HIV+ and have:') rewrite(record, 'Which description best explains AIDS?', 'The advanced stage of HIV infection with severe immune-system damage', ['The first day after any HIV exposure', 'A bacterial disease that replaces HIV', 'Any brief cold in a person without HIV'], 'AIDS is an advanced stage of HIV infection, not a separate virus.');
            if (/When a person's immune system is destroyed and they contract an additional disease/.test(question)) record.q = 'What is the advanced stage of HIV infection involving severe immune-system damage and possible opportunistic diseases called?';
            if (/PEP.*(?:within how many|how many hours|time limit)|Within how many hours must PEP|time limit for starting PEP/i.test(question) && !/ideally/.test(question)) rewrite(record, 'PEP should begin as soon as possible after possible HIV exposure, no later than how many hours?', '72 hours', ['24 hours', '48 hours', '7 days'], 'WHO recommends starting as soon as possible, ideally within 24 hours and no later than 72 hours.');
            if (/Best way to handle accidental HIV exposure/.test(question)) rewrite(record, 'What should follow a possible HIV exposure?', 'Urgent clinical assessment for PEP, started as soon as possible and no later than 72 hours when indicated.');
            if (/Who is PEP treatment primarily available to/.test(question)) rewrite(record, 'Who may need assessment for HIV PEP?', 'Anyone with a recent possible HIV exposure; it is not limited to health workers.');
            if (question === 'The emergency treatment taken within 24 hours of HIV exposure.') record.q = 'Emergency medication assessed urgently after a possible HIV exposure to reduce the risk of infection.';
            if (/Which strain is known as the 'untreatable form' of TB/.test(question)) rewrite(record, 'Which abbreviation means extensively drug-resistant tuberculosis?', 'XDR-TB');
            if (/XDR.*nearly all effective|XDR-TB is a form of TB that is nearly/.test(question)) {
                if (record.options?.length === 2) { record.q = 'XDR-TB is resistant to several key TB medicines and requires carefully selected treatment.'; record.a = 'True'; record.exp = 'Drug susceptibility guides selection of an effective regimen; XDR-TB does not mean that treatment is impossible.'; }
                else rewrite(record, 'What makes XDR-TB difficult to treat?', 'Resistance to several important TB medicines', ['Resistance to sunlight only', 'The complete absence of bacteria', 'An inability to spread through the air']);
            }
            if (question === 'XDR TB') record.a = 'Extensively drug-resistant tuberculosis: TB with resistance to rifampicin, a fluoroquinolone and at least one of bedaquiline or linezolid.';
            if (/first known case of XDR|first known case.*XDR worldwide/i.test(question)) rewrite(record, 'Which laboratory investigation helps select effective medicines for drug-resistant TB?', 'Drug-susceptibility testing', ['Testing blood group only', 'Measuring height', 'Testing vision'], 'The test determines which medicines can act against the TB bacteria.');
            if (/fatality rate.*Sizwe|What happened to the first known XDR patients/.test(question)) rewrite(record, 'Why is early diagnosis of infectious TB important?', 'It enables effective treatment and helps reduce airborne spread', ['It makes every strain harmless immediately', 'It replaces all treatment', 'It proves that TB is a virus'], 'Treatment and infection prevention work together.');
            if (/XDR TB in Johannesburg was identified/.test(question)) rewrite(record, 'What does drug resistance describe in TB bacteria?', 'The ability to survive medicines that would normally inhibit or kill them.');
            if (question === 'Sizwe Hospital is located in Durban.') { record.q = 'Tuberculosis is caused by the HIV virus.'; record.exp = 'TB is caused by Mycobacterium tuberculosis bacteria.'; }
            if (/Over half of adult South Africans in KZN/.test(question)) { record.q = 'A person with latent TB infection does not have active TB disease.'; record.exp = 'Latent infection is not infectious, although active disease can develop later.'; }
            if (/What percentage of adult South Africans in KZN/.test(question)) rewrite(record, 'Which description fits latent TB infection?', 'TB bacteria are present without active disease or onward transmission', ['Severe coughing in every case', 'A viral infection of red blood cells', 'An infection that always spreads by touch'], 'Latent infection differs from active infectious TB disease.');
            if (/only way to prevent.*XDR|major way to prevent.*XDR|How to prevent the spread of XDR/i.test(question)) rewrite(record, 'Which combination helps prevent the spread of infectious drug-resistant TB?', 'Prompt diagnosis, effective treatment, good ventilation and appropriate respiratory precautions', ['Giving everyone aspirin', 'Avoiding all drinking water', 'Taking vitamins alone'], 'TB spreads through the air, so treatment and airborne infection prevention both matter.');
            if (/Can a person with normal TB be infected by someone with XDR/.test(question)) rewrite(record, 'Can people acquire drug-resistant TB directly from another person?', 'Yes, drug-resistant TB bacteria can spread through the air', ['No, resistance can only develop inside one person', 'Only through drinking water', 'Only through insect bites'], 'Transmission and the development of resistance during inadequate treatment are different routes.');
            if (/XDR.*(?:very:|described as very)|very aggressive XDR strain/.test(question)) rewrite(record, 'What is a key challenge posed by XDR-TB?', 'Resistance limits the choice of effective TB medicines', ['It is a non-infectious vitamin deficiency', 'It is prevented by aspirin alone', 'It is caused by a fungus']);
            if (/How did the aggressive KZN XDR strain likely form/.test(question)) rewrite(record, 'How can ineffective TB treatment favour drug-resistant bacteria?', 'Resistant bacteria can survive and multiply while susceptible bacteria are removed.');
            if (/Why did XDR TB become a major problem|main cause of TB drug resistance/.test(question)) rewrite(record, 'How can incomplete or ineffective TB treatment contribute to drug resistance?', 'It can select for resistant bacteria that survive and multiply', ['It changes TB bacteria into viruses', 'It gives bacteria a human nucleus', 'It prevents all bacterial reproduction'], 'Resistance can also be acquired by infection with an already-resistant strain.');
            if (/HIV increases the chance of drug resistance in TB|Does HIV itself increase/.test(question)) {
                if (record.options?.length === 2) { record.q = 'HIV infection automatically makes TB bacteria resistant to antibiotics.'; record.exp = 'HIV weakens immunity, but resistance is a property of the bacteria and their response to medicines.'; }
                else rewrite(record, 'Does HIV infection itself automatically make TB bacteria drug resistant?', 'No; resistance is a property of the TB bacteria', ['Yes, every TB infection becomes resistant', 'Only if the person drinks cold water', 'Yes, because HIV is a TB bacterium']);
            }
            if (/MDR TB can cause death within a few weeks/.test(question)) { record.q = 'Drug-resistant TB can be life-threatening, especially without effective treatment.'; record.exp = 'Risk depends on factors including immune health, diagnosis and effective treatment.'; }
            if (/Why is MDR-TB particularly dangerous for persons with HIV/.test(question)) setAnswer(record, 'Weakened immunity and drug resistance can make effective treatment more difficult');
            if (/HIV is transmitted through:/.test(question)) setAnswer(record, 'Certain body fluids, including blood, semen and vaginal fluids');
            if (/PEP treatment must be adhered to for 28 days/.test(question)) record.exp = 'The recommended course is 28 days; it reduces the risk of infection after a qualifying exposure.';
            if (/What is the primary function of white blood cells/.test(question)) setAnswer(record, 'Defending the body against infection through several immune responses');
            if (/Once produced.*antibodies.*(?:remain|stay)|Once produced during active immunity|length of time antibodies stay|duration of protection from produced antibodies|How long do antibodies produced after vaccination|Once antibodies are made/i.test(question)) rewrite(record, 'How long can protection after active immunity last?', 'It varies; immune memory can provide long-term protection', ['Always exactly one day', 'Always exactly one week', 'Always permanently for every disease'], 'Antibody levels and immune memory are related but are not the same thing.');
            if (question === 'Antibodies remain in the body for life after active immunity is triggered.') { record.q = 'Every antibody produced during active immunity remains in the blood for life.'; record.a = 'False'; record.exp = 'Antibody levels can fall; memory cells can support a faster response after later exposure.'; }
            if (/Why do you usually only get some diseases once/.test(question)) setAnswer(record, 'Immune memory can produce a faster, stronger response on re-exposure.');
            if (/Does the body need to 're-learn' a disease after a vaccine/.test(question)) rewrite(record, 'What helps the immune system respond faster after vaccination?', 'Memory B and T cells');
            if (/Can a vaccine make you 'immune' for life/.test(question)) rewrite(record, 'Is protection from every vaccine guaranteed to last for life?', 'No; duration varies and some vaccines require boosters.');
            if (question === 'How long can immunity last after an infection?') setAnswer(record, 'Duration varies; some infections generate long-lasting immune memory.');
            if (question === 'Natural immunity is the body\'s inherent ability to fight disease.') { record.q = 'Innate immunity includes inborn general defences such as the skin.'; record.exp = 'Innate defences differ from acquired, antigen-specific immune memory.'; }
            if (/body's inherent ability to produce antibodies/.test(question)) rewrite(record, 'Which type of immunity includes inborn general defences such as the skin?', 'Innate immunity', ['Artificial passive immunity', 'Vaccine-induced immunity', 'Transferred maternal antibodies']);
            if (question === 'A vaccine contains:') setAnswer(record, 'Antigens, or instructions for producing an antigen, that train immune responses');
            if (question === 'Vaccine') record.a = 'A preparation that trains immune responses against a pathogen using antigens or instructions for producing an antigen.';
            if (/A liquid containing the proteins of a disease-causing micro-organism/.test(question)) record.q = 'A preparation that trains immune responses against a pathogen is called a...';
            if (/Artificial immunity always involves:/.test(question)) setAnswer(record, 'Vaccination or administration of ready-made antibodies');
            if (question === 'Passive immunity is \'passive\' because:') setAnswer(record, 'The protective antibodies come from another source');
            if (question === 'Antibodies are produced by which specific type of cell?') setAnswer(record, 'Plasma cells derived from B lymphocytes');
            if (record.options && /Only attack a particular microbe|Attack only a particular microbe/i.test(String(typeof record.a === 'number' ? record.options[record.a] : record.a))) setAnswer(record, 'Bind to a specific antigen');
            if (/Ferns are more advanced than mosses because/.test(question)) record.q = question.replace('more advanced than mosses', 'better supported for growth on land than mosses');
            if (question === 'Spermatophyta') record.a = 'The seed plants, including gymnosperms and angiosperms.';
            if (/most advanced group of plants, which reproduce using seeds/.test(question)) record.q = 'What is the collective name for plants that reproduce using seeds?';
            if (/General term for the most highly advanced group of plants/.test(question)) record.q = 'The collective term for seed plants, including gymnosperms and angiosperms.';
            if (/Spermatophytes are the most advanced/.test(question)) record.q = 'Spermatophytes are seed-producing plants.';
            if (question === 'Angiosperms are the most advanced group of plants.') { record.q = 'Angiosperms produce flowers and seeds enclosed in fruit.'; record.exp = 'Flowers and enclosed seeds distinguish angiosperms from other plant groups.'; }
            if (/Are Angiosperms more advanced than Gymnosperms/.test(question)) rewrite(record, 'What protects angiosperm seeds that gymnosperm seeds lack?', 'An enclosing fruit');
            if (question === 'Water is NOT required for fertilization in seed plants.') { record.q = 'Seed plants do not need an external film of water for sperm to travel to the ovule.'; record.exp = 'Pollen and pollen-tube development allow fertilisation without sperm swimming through an external film of water.'; }
            if (/Which process is NOT dependent on water in Spermatophytes/.test(question)) record.q = 'Which process in seed plants does not require sperm to swim through an external film of water?';
            if (question === 'Seeds store nourishment in the:') record.q = 'In many flowering-plant seeds, which tissue stores food for the embryo?';
            if (/Why do Pine trees lack root hairs/.test(question)) rewrite(record, 'How do mycorrhizal fungi benefit pine roots?', 'They help roots absorb water and mineral nutrients', ['They turn roots into flowers', 'They stop all nutrient uptake', 'They replace photosynthesis']);
            if (/name of the 'vulnerable' status/.test(question)) rewrite(record, 'Which conservation category indicates a species faces a very high risk of extinction in the wild?', 'Endangered');
            if (/Main threat to plant biodiversity mentioned/.test(question)) record.q = 'Name a human activity that can destroy natural plant habitats.';
            if (/Commercial use of pine wood mentioned/.test(question)) record.q = 'Name two industries that use pine timber.';
            if (/Which phylum is the first to show cephalisation/.test(question)) record.q = 'Which listed phylum includes bilaterally symmetrical flatworms with cephalisation?';
            if (/Which of these phyla was the first to show a 'through-gut'/.test(question)) record.q = 'Which listed phylum includes earthworms with a complete digestive tract?';
            if (/Animals in Phylum Porifera are 'sessile'/.test(question)) record.q = 'Adult sponges are sessile. What does this mean?';
            if (/Cnidaria are the only phylum with radial symmetry in this study/.test(question)) { record.q = 'Jellyfish are examples of animals with radial symmetry.'; record.exp = 'Radial body parts are arranged around a central axis.'; }
            if (/Which phylum uses a 'hydrostatic skeleton'/.test(question)) record.q = 'Which listed phylum includes segmented earthworms supported by a hydrostatic skeleton?';
            if (/Name of|definition|Which/i.test(question) && record.hint?.includes('mentioned in Chapter 8')) record.hint = 'Compare symmetry, tissue layers, body cavities and digestive tracts.';
            question = record.q;
        }
        if (record.word === 'PEP') record.hint = 'Emergency HIV prevention begun as soon as possible, ideally within 24 hours and no later than 72 hours after a qualifying exposure.';
        if (record.word === 'NIGHT SWEATS') record.hint = 'Excessive perspiration during sleep, which can occur with active TB.';
        if (record.word === 'WEIGHT LOSS') record.hint = 'An unplanned reduction in body mass, which can occur with active TB.';
        if (record.word === 'UNTREATABLE') { record.word = 'RIFAMPICIN'; record.hint = 'A key first-line TB antibiotic to which MDR-TB bacteria are resistant.'; }
        if (record.word === 'NITROGEN FIXATION') record.hint = 'The conversion of atmospheric nitrogen into ammonia by certain microorganisms.';
        if (record.word === 'CARBOHYDRATES' && config.folder === '3. Roles of Micro Organisms') record.hint = 'What a legume supplies to root-nodule bacteria in exchange for usable nitrogen compounds.';
        Object.values(record).forEach(value => { if (value && typeof value === 'object') review(value); });
    }
    review(data);
    // Correct paired-card statements without changing the pair identifiers.
    const cardText = {
        'Bacteria that convert atmospheric nitrogen into nitrates.': 'Bacteria that fix atmospheric nitrogen into ammonia.',
        'Getting Nitrates': 'Receiving usable nitrogen compounds',
        'The cross wall separating the sporangium.': 'The sterile, dome-shaped extension inside a Rhizopus sporangium.',
        '24 Hours': '72 hours',
        'PEP must be started within this many hours.': 'Maximum PEP start window after possible HIV exposure; assessment should be urgent.',
        "TB strain often considered 'untreatable'.": 'TB with resistance to several key medicines, requiring carefully selected treatment.',
        'Once produced, these stay in the body for life to fight reinfection.': 'Proteins that bind specific antigens; their levels can fall over time.',
        'Long-term/For Life': 'Long-lasting, but duration varies',
        'Result of antibodies remaining in the blood system.': 'A feature of active immunity supported by memory cells.',
        'Lifelong Protection': 'Immune memory',
        'Highest taxonomic rank mentioned in the document.': 'The taxonomic rank that groups several animal phyla.'
    };
    for (const cards of Object.values(data.memory || {})) for (const card of cards) if (cardText[card.text]) card.text = cardText[card.text];
    const seen = new Set();
    let testaReplacement = 0;
    for (const record of data.hangman || []) {
        if (record.word === 'RECYCLE' && seen.has(record.word)) { record.word = 'DECOMPOSITION'; record.hint = 'The breakdown of dead organic matter by decomposers.'; }
        if (record.word === 'TESTA' && seen.has(record.word)) {
            const replacement = [['COTYLEDON', 'An embryonic seed leaf that can store food.'], ['ENDOSPERM', 'Food-storage tissue in many flowering-plant seeds.']][testaReplacement++];
            record.word = replacement[0]; record.hint = replacement[1];
        }
        if (record.word === 'GINGKOES') record.word = 'GINKGOES';
        seen.add(record.word);
    }
    if (config.folder === '4. Micro Organism Diseases') data.sourceNotes = { references: ['https://www.who.int/publications/i/item/9789240095137', 'https://www.cdc.gov/hiv/about/', 'https://www.who.int/news-room/questions-and-answers/item/tuberculosis-extensively-drug-resistant-tuberculosis-%28XDR-TB%29'] };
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
        '3. Roles of Micro Organisms': [
            ['Nitrogen fixation breaks down nitrates and releases nitrogen gas to the atmosphere.', 'Nitrogen fixation converts atmospheric nitrogen into ammonia; denitrification can return nitrogen gas to the atmosphere.'],
            ['Bacteria can produce human insulin by recombinant technology without receiving an insulin-coding gene.', 'The production system requires genetic instructions for making insulin.']
        ],
        '4. Micro Organism Diseases': [['White blood cells contribute to the body’s defence against infection.', 'Different white blood cells perform several immune functions.']],
        '6. Bryophyta vs Pterophyta': [['Moss rhizoids anchor the plant but are not true roots.', 'Bryophytes lack true vascular roots.']],
        '7. Gymnosperms vs Angiospersms': [
            ['Gymnosperm seeds develop inside an ovary.', 'Gymnosperms lack ovaries; their seeds are not enclosed in fruit.'],
            ['Pollination transfers seeds from one plant to another.', 'Pollination transfers pollen, rather than seeds.'],
            ['Every seed must begin germinating as soon as it is dispersed.', 'Some seeds remain dormant until suitable conditions occur.'],
            ['All seed dispersal is carried out by wind.', 'Seeds can be dispersed by several agents, including animals and water.']
        ],
        '8. Types of Phyla': [
            ['Triploblastic animals develop only ectoderm and endoderm.', 'They also develop a third embryonic tissue layer, the mesoderm.'],
            ['A complete digestive tract has one opening for both food and waste.', 'A complete digestive tract has separate mouth and anus openings.']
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
        return normaliseTopic(sandbox.window.MayGrade11LifeSciencesTerm1Content, config);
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
        .replaceAll('TradePatterns', 'Grade11LifeSciencesTerm1' + config.side + config.title.replace(/\W/g, ''))
        .replaceAll('Grade 11 Geography', 'Grade 11 Life Sciences')
        .replaceAll('Grade 11', 'Grade 11')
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
        '$1Grade 11 Life Sciences Term 1 content games: ' + escapeHtml(config.title) + '.$2');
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
<meta name="description" content="Grade 11 Life Sciences Term 1: ${escapeHtml(config.title)} Hangman with sounds and a certificate on completion.">
${analytics}
<link rel="stylesheet" href="../content-games.css">
</head>
<body class="hangman-page" data-certificate-grade="Grade 11" data-certificate-subject="Life Sciences" data-certificate-term="Term 1" data-certificate-topic="${escapeHtml(config.title)}" data-certificate-game="${escapeHtml(config.title)} Hangman Challenge" data-certificate-layout="compact-subject">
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
        output = replaceData(output, 'gameData', 'window.MayGrade11LifeSciencesTerm1Content.spin');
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
        output = replaceData(output, 'gameData', 'window.MayGrade11LifeSciencesTerm1Content.memory');
        output = setButtons(output, 'selectCategory', data.memoryTitles);
        output = output.replace('const gameKey = [', 'const gameKey = [currentCategory,')
            .replace("category: '10-Pair Memory Match',", "category: window.MayGrade11LifeSciencesTerm1Content.memoryTitles[currentCategory].replace(/^The /, '') + ' · ' + (gameData[currentCategory].length / 2) + ' Pairs',")
            .replace('return masteryAwards.find(award => elapsedMs <= award.maxTime && completedMoves <= award.maxMoves)',
                'const scale = gameData[currentCategory].length / 20;\n            return masteryAwards.find(award => elapsedMs <= award.maxTime * scale && completedMoves <= Math.ceil(award.maxMoves * scale))');
    } else if (file === 'jeopardy1.html') {
        output = replaceData(output, 'questionBank', 'window.MayGrade11LifeSciencesTerm1Content.jeopardy');
    } else if (file === 'drag1.html') {
        output = replaceData(output, 'gameData', 'window.MayGrade11LifeSciencesTerm1Content.drag');
        output = replaceData(output, 'categoryTitles', 'window.MayGrade11LifeSciencesTerm1Content.dragTitles');
        output = setButtons(output, 'selectCategory', data.dragTitles);
    } else if (file === 'millionaire1.html') {
        output = replaceData(output, 'questions', 'window.MayGrade11LifeSciencesTerm1Content.millionaire');
        const amounts = [100, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 40000, 50000, 75000, 100000, 125000, 150000, 200000, 250000, 350000, 500000, 650000, 800000, 1000000];
        output = replaceData(output, 'prizes', JSON.stringify(amounts.slice(0, data.millionaire.length).map(amount => 'R' + amount.toLocaleString('en-US'))));
        output = output.replace('let isWaiting = false;', 'let isWaiting = false;\n        let fiftyFiftyUsed = false;')
            .replace("let correctIdx = options.indexOf(correctText);", "let correctIdx = options.indexOf(correctText);\n            document.getElementById('btn5050').disabled = fiftyFiftyUsed || options.length < 4;")
            .replace('btn.innerText = options[i];', "btn.innerText = options[i] || '';\n                btn.style.display = i < options.length ? '' : 'none';")
            .replace("function use5050() {\n            if (isWaiting) return;", "function use5050() {\n            if (isWaiting || questions[currentLevel].options.length < 4) return;\n            fiftyFiftyUsed = true;")
            .replace('History Teacher Hint: ', 'Hint: ');
    } else if (file === 'snake1.html') {
        output = replaceData(output, 'questionDB', 'window.MayGrade11LifeSciencesTerm1Content.snake');
        output = replaceData(output, 'snakeCategoryTitles', 'window.MayGrade11LifeSciencesTerm1Content.snakeTitles');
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
    fs.writeFileSync(file, '// Grade 11 Life Sciences Term 1 content. Shared by this topic’s games.\nwindow.MayGrade11LifeSciencesTerm1Content = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8');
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
    const config = { side: 'Life Sciences', title: 'Life Sciences Term 1 Revision', subtitle: 'Revise all eight Term 1 topics with sounds and a certificate on completion.', landing: path.relative(directory, path.join(gamesRoot, 'games.html')).split(path.sep).join('/'), entryFile: filename };
    fs.writeFileSync(path.join(directory, filename), gamePage(template, config, revisionData, directory, '../revision-games-data.js'), 'utf8');
}
console.log('Updated Life Sciences term revision: Spin the Wheel and Jeopardy');
const menuFile = path.join(gamesRoot, 'games.html');
let menu = fs.readFileSync(menuFile, 'utf8').replace(/\r\n/g, '\n')
    .replace('Grade 11 Life Sciences Games</h1>', 'Grade 11 Life Sciences Term 1 Content Games</h1>')
    .replaceAll('7. Gymnosperms vs Angiosperms/GymnoAngio.html', '7. Gymnosperms vs Angiospersms/GymnoAngio.html')
    .replace('Interactive Revision & Active Recall', 'Explore topics, practise through play and earn certificates')
    .replaceAll('https://mmayaya.github.io/mayhub/about', '../../../../about.html')
    .replaceAll('https://mmayaya.github.io/mayhub/suppdown', '../../../../suppdown.html')
    .replaceAll('https://mmayaya.github.io/mayhub/', '../../../../index.html');
fs.writeFileSync(menuFile, menu.replace(/[ \t]+$/gm, ''), 'utf8');
