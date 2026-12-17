'use strict';

// The lesson connects the demand for labour to compounds, land loss and working conditions.
window.MayGrade8Term2Content = (() => {
    const sections = [
        {
            title: 'Migrant Labour and Mining',
            pairs: [
                ['Mineral Revolution', 'Economic and social changes driven by diamond and gold mining'],
                ['Migrant labour', 'Travelling away from home to work for a period of time'],
                ['Cash wages', 'Money paid to workers for their labour'],
                ['Lobola', 'Bridewealth, one reason some workers wanted cash wages'],
                ['Farming implements', 'Agricultural tools some workers bought with their earnings'],
                ['Witwatersrand', 'Region where gold was discovered in 1886'],
                ['Johannesburg', 'City that grew because of gold mining and is also known as Egoli'],
                ['Diamond fields', 'Mining areas that drew workers as demand for labour rose']
            ],
            questions: [
                ['What drew African migrant workers to the diamond fields?', ['A shortage of work at the new mines', 'A chance to earn cash wages at the mines', 'An offer of independent farms from mining companies', 'An offer to join British investors'], 1],
                ['Where was gold discovered in 1886?', ['The Natal coast', 'The Witwatersrand', 'The Cape Peninsula', 'The Orange River mouth'], 1],
                ['What does Egoli mean?', ['City of diamonds', 'Land of rivers', 'City of gold', 'Place of farms'], 2],
                ['What could mine workers buy with wages if they wanted to improve their ability to farm?', ['Company compounds', 'Diamond deposits', 'Farming implements', 'Shares in a mining company'], 2],
                ['What does the lesson list alongside farming implements and lobola as a use for cash wages?', ['Mine contracts', 'Gloves for exit searches', 'Housing on the mine site', 'Guns'], 3],
                ['Which pattern best describes migrant labour?', ['Living permanently at the workplace', 'Travelling to work away from home for a period', 'Working only in the family’s own fields', 'Managing mines from another country'], 1],
                ['How did the gold-mining revolution affect racial relations, according to the presentation?', ['It laid foundations for racial segregation', 'It restored the independence of African kingdoms', 'It ended separate housing for mine workers', 'It gave Black workers control of the mines'], 0]
            ]
        },
        {
            title: 'Closed Compounds',
            pairs: [
                ['1876', 'Year from which diamond companies began housing Black workers in separate compounds'],
                ['1885', 'Year larger diamond companies introduced closed compounds'],
                ['Early company compound', 'Separate company housing with some controls and often poor food and shelter'],
                ['Closed compound', 'Housing on a mine site where Black workers were confined during contracts'],
                ['Work contract', 'Agreement to work for a period that usually lasted three to six months in the closed compounds'],
                ['Illicit Diamond Buying', 'Illegal purchase of diamonds, abbreviated IDB'],
                ['Exit search', 'Check for diamonds when a worker was due to leave the compound'],
                ['Productivity', 'How much work is done, which owners hoped could improve with better living conditions']
            ],
            questions: [
                ['Which date marks the start of separate company housing for Black workers?', ['1886', '1876', '1879', '1885'], 1],
                ['When did larger diamond companies introduce closed compounds?', ['1876', '1878', '1885', '1886'], 2],
                ['How long were the mine contracts described in the closed compound system?', ['One to two weeks', 'Eight to ten days', 'Two to three years', 'Three to six months'], 3],
                ['Where did companies build closed compounds?', ['On farms worked by migrants before leaving home', 'In towns where British investors were based', 'On the mining sites', 'In the workers’ home communities'], 2],
                ['Why did owners want greater control over movement in and out of the compounds?', ['To open more trade between workers and buyers', 'To prevent illegal diamond buying', 'To give workers time to farm', 'To encourage permanent settlement away from the mines'], 1],
                ['What illness did Black workers suffer from in the cold winters of the early compounds?', ['Pneumonia', 'Silicosis', 'Rock-fall injuries', 'Injuries from blasting'], 0],
                ['What problem made cold winters especially difficult in early compounds?', ['The compounds were too far below ground', 'The mines provided too much warm clothing', 'Workers had to build new shafts at night', 'There was inadequate food and shelter'], 3]
            ]
        },
        {
            title: 'Land Loss and African Kingdoms',
            pairs: [
                ['Land dispossession', 'Taking land away from the people who controlled and used it'],
                ['British investors', 'People who pressed for British control of diamond areas to protect mining investment'],
                ['British authorities', 'Officials who sought to extend control over territory and labour'],
                ['Boers', 'Settlers who sought more land and workers and urged the British to defeat independent kingdoms'],
                ['Xhosa kingdom', 'Kingdom defeated in 1878 in the lesson’s timeline'],
                ['Pedi and Zulu kingdoms', 'Both were defeated in 1879 in the lesson’s timeline'],
                ['Independent farming', 'A livelihood that became harder when people lost access to land'],
                ['Wage labour', 'Work for pay on farms or in mines that more people depended on after losing land']
            ],
            questions: [
                ['Which three African kingdoms still governed themselves in the late 1870s?', ['Xhosa, Pedi and Zulu', 'Xhosa, Britain and Pedi', 'Zulu, Boers and Xhosa', 'Pedi, Britain and Zulu'], 0],
                ['Which kingdom was defeated in 1878 in the lesson’s timeline?', ['Pedi', 'Xhosa', 'Zulu', 'Pedi and Zulu'], 1],
                ['Which colonial power sought to strengthen its position in southern Africa after the discovery of diamonds?', ['The Pedi kingdom', 'The Zulu kingdom', 'Britain', 'The Xhosa kingdom'], 2],
                ['Why did wealthy British investors pressure the authorities?', ['To prevent British involvement in diamonds', 'To restore land to the kingdoms', 'To move mining away from mineral deposits', 'To gain control of diamond-rich areas and secure labour'], 3],
                ['What did the Boers hope to gain in the territories they were taking over?', ['More land and workers', 'The right to search mine workers at the end of each shift', 'Control of the naming of Johannesburg', 'A way to end wage work on their farms'], 0],
                ['Why did the Boers rely on British help to defeat independent African kingdoms?', ['The Boers wanted the kingdoms to control the diamond fields', 'The Boers lacked the strength to defeat the kingdoms on their own', 'The British wanted to keep the Boers away from conquered land', 'The kingdoms had already surrendered'], 1],
                ['Which livelihood did the loss of land make harder to sustain?', ['Company investment', 'Wage work in diamond mines', 'Independent farming', 'Wage work on white-owned farms'], 2]
            ]
        },
        {
            title: 'Underground Working Conditions',
            pairs: [
                ['Deep gold mines', 'Some shafts extended more than three kilometres below ground'],
                ['Underground heat', 'Temperatures could be so high that workers sweated even while resting'],
                ['Stagnant water', 'Dirty water that collected on tunnel floors'],
                ['Rock falls', 'Pieces of rock dropping from the roof or walls'],
                ['Blasting accidents', 'Injuries caused by accidents involving explosives underground'],
                ['Rock dust', 'Fine particles in the air that can damage miners’ lungs'],
                ['Silicosis', 'A lung disease caused by breathing in silica dust'],
                ['Shosholoza', 'A song used by miners to keep rhythm and lift their spirits']
            ],
            questions: [
                ['What depth did some South African gold mines exceed in the presentation?', ['300 metres', '3 kilometres', '30 metres', '30 kilometres'], 1],
                ['What showed that the underground heat was severe even when miners stopped working?', ['Miners could only sing outside the mine', 'Miners became cold whenever they stood still', 'Miners could sweat even while resting', 'Miners found dry tunnel floors'], 2],
                ['Which underground hazard can happen without explosives being used?', ['A worker getting caught in a dynamite blast', 'A diamond search at the end of a contract', 'A mining company opening a new compound', 'Rock falling from the roof or walls'], 3],
                ['Which lung disease is linked to inhaling silica dust?', ['Silicosis', 'Malaria', 'Measles', 'Cholera'], 0],
                ['Which song does the presentation link with railway journeys to South African mines?', ['Nkosi Sikelel’ iAfrika', 'Shosholoza', 'Sarie Marais', 'Thula Baba'], 1],
                ['Why did miners need ways to lift their spirits underground?', ['The tunnels were designed for short visits by investors', 'Most work was done above ground in the early compounds', 'The work was hard, uncomfortable and dangerous', 'The shift involved buying new farming implements'], 2],
                ['How did the workers in the presentation’s account of Shosholoza travel from Zimbabwe?', ['In mine carts', 'By boat', 'On foot', 'By steam train'], 3]
            ]
        }
    ];

    // Keep the original ten at their saved round indexes and append new material from the lesson.
    const coreVocabulary = [[0, 0], [0, 1], [0, 3], [0, 5], [1, 3], [1, 5], [1, 7], [2, 0], [3, 6], [3, 7]]
        .map(([section, pair]) => sections[section].pairs[pair]);
    const definitionVocabulary = [
        ...coreVocabulary,
        ['Cash wages', 'Money paid to workers, used for purchases and expenses such as lobola.'],
        ['Diamond fields', 'Mining areas for diamonds that attracted more migrant workers as demand for labour grew.'],
        ['Racial segregation', 'Separating people by race, as when mining companies housed Black workers away from white diggers.'],
        ['Early company compound', 'Separate mine housing introduced from 1876, where poor food and shelter made winters difficult.'],
        ['Work contract', 'A work agreement, lasting three to six months in the closed compounds described.'],
        ['Exit search', 'A check for diamonds when a worker was due to leave the closed compound.'],
        ['British investors', 'People who wanted to put money into mining and pressed British authorities to control diamond-rich land and recruit workers.'],
        ['Wage labour', 'Paid work such as employment on white-owned farms or in diamond mines.'],
        ['Rock falls', 'An underground danger in which rock drops from the roof or walls.'],
        ['Rock dust', 'Fine particles miners could breathe in while working underground.']
    ];
    const termVocabulary = [
        ...coreVocabulary,
        ['Johannesburg', 'The city that grew out of gold mining and is known as Egoli.'],
        ['Farming implements', 'Tools used in agriculture that some migrant workers bought with their wages.'],
        ['Pneumonia', 'The illness workers suffered from in cold winters in early company compounds.'],
        ['Thick round gloves', 'Items workers were made to wear to stop them from picking up diamonds again.'],
        ['Boers', 'Settlers who wanted more land and labour and encouraged the British to defeat independent African kingdoms.'],
        ['Xhosa kingdom', 'The independent African kingdom whose defeat the presentation places in 1878.'],
        ['Pedi and Zulu kingdoms', 'The two independent African kingdoms whose defeats the presentation places in 1879.'],
        ['Independent farming', 'Making a living by farming for yourself, which became harder after land loss.'],
        ['Stagnant water', 'Dirty, standing water that often covered the tunnel floors.'],
        ['Blasting accidents', 'Underground accidents involving the use of dynamite.']
    ];
    const multipleChoice = [
        ['Which two minerals drove South Africa’s Mineral Revolution?', ['Diamonds and gold', 'Gold and copper', 'Silver and coal', 'Diamonds and iron'], 0],
        ['How were Black workers housed by diamond companies from 1876?', ['In buildings shared with white diggers', 'In separate company compounds', 'In new houses they owned', 'In the compounds of independent kingdoms'], 1],
        ['Which two kingdoms were defeated in 1879?', ['Xhosa and Pedi', 'Xhosa and Zulu', 'Pedi and Zulu', 'Xhosa and the Boers'], 2],
        ['How hot could it get underground, according to the lesson?', ['About 10°C', 'About 20°C', 'Up to 60°C', 'Below freezing'], 2],
        ['How did the closed compound system affect workers’ freedom?', ['It confined workers to the mine site during their contracts', 'It let workers visit home after every shift', 'It gave workers control over company rules', 'It gave workers a choice of housing outside the site'], 0],
        ['What did many white farms and diamond mines have in common after the loss of African land?', ['They gave workers independent farms', 'They offered paid work to people who could no longer farm independently', 'They were run by the Pedi and Zulu kingdoms', 'They stopped needing workers'], 1],
        ['Which pair shows two direct physical hazards underground?', ['Lobola and cash wages', 'Investor pressure and migration', 'Mining contracts and wage work', 'Rock falls and blasting accidents'], 3],
        ['Which expense is an example of why some workers wanted cash wages?', ['Payment of lobola', 'Purchase of company shares', 'A fee for joining a kingdom', 'Payment for mine safety inspections'], 0],
        ['What change to searches did confinement allow?', ['Searches took place once a year', 'Only new arrivals were searched', 'Workers could be searched at the end of a contract instead of after every shift', 'All searches stopped'], 2],
        ['Which chain links land dispossession to changes in labour?', ['More land ownership, more independent farming, more paid mining work', 'Less mining, more farmland, more wage work', 'More farming land, fewer crop choices, more mining investment', 'Less access to land, fewer farming options, greater reliance on wages'], 3],
        ['What did the British need to control to strengthen their position in southern Africa?', ['Independent farmers’ tools', 'Diamond-rich areas', 'The songs of mine workers', 'The length of miners’ shifts'], 1],
        ['Why did mine owners think better living conditions could benefit their businesses?', ['Workers would no longer need cash wages', 'Workers would return to independent farming', 'Workers could become more productive', 'Workers could take control of the mining sites'], 2],
        ['What were the gloves meant to prevent during the extra days of confinement?', ['Singing underground', 'Working for cash wages', 'Leaving before the end of a shift', 'Picking up diamonds to swallow them again'], 3],
        ['Why did companies give workers a strong laxative before releasing them?', ['To recover diamonds workers might have swallowed', 'To treat pneumonia from the early compounds', 'To relieve stress from long shifts', 'To reduce the effect of underground heat'], 0],
        ['In the presentation, who pressed British authorities to take control of mining areas and recruit workers?', ['Black migrant workers', 'Wealthy British investors', 'The independent kingdoms', 'White diggers seeking separate housing'], 1],
        ['What did South Africa become a leading producer of as its mining economy grew?', ['Farming implements', 'Dynamite', 'Gold', 'Mining gloves'], 2],
        ['What does the presentation suggest about how the wars against the African kingdoms ended?', ['The kingdoms kept control of their land', 'The Boers defeated all three kingdoms without British help', 'The kingdoms agreed to leave their land before a war began', 'The kingdoms were defeated after prolonged fighting'], 3],
        ['Which underground hazard could harm miners even when no accident occurred?', ['Breathing in fine rock dust', 'A sudden rock fall', 'An accident involving dynamite', 'An exit search at a diamond compound'], 0],
        ['How was Shosholoza used underground after being sung on the journey to the mines?', ['To announce exit searches', 'To keep rhythm and relieve boredom or stress', 'To warn that contracts had ended', 'To signal an inspection of the compound'], 1],
        ['Which pair distinguishes the two places named in the introduction?', ['The Witwatersrand was a compound and Johannesburg a kingdom', 'Johannesburg was where companies first introduced closed diamond compounds and the Witwatersrand was a farm', 'The Witwatersrand was the region of the 1886 gold discovery and Johannesburg grew as a gold-mining city', 'Johannesburg and the Witwatersrand were names for the same diamond field'], 2]
    ].map(([q, options, correct]) => ({ q, options, a: options[correct] }));
    const statements = [
        ['The growth of diamond mining increased demand for labour.', true, 'More workers were needed, so more people travelled to the diamond fields.'],
        ['Johannesburg grew as a result of diamond mining.', false, 'Johannesburg grew because of gold mining.'],
        ['Some African workers used cash wages to buy farming tools.', true, 'Wages could also be used for other expenses, including lobola.'],
        ['Early company compounds provided enough food and shelter for all workers.', false, 'Food and shelter were inadequate and workers suffered in the cold.'],
        ['Closed compounds restricted workers’ movement during their contracts.', true, 'Workers were confined to housing on the mining site.'],
        ['Closed compounds were introduced so workers could be searched after every shift.', false, 'Confinement let owners carry out exit searches at the end of contracts.'],
        ['The Pedi and Zulu kingdoms were both defeated in 1879.', true, 'The lesson places the Xhosa defeat in 1878.'],
        ['Land dispossession made independent farming easier for African families.', false, 'Less access to farmland left more people reliant on paid work.'],
        ['Breathing in silica dust can cause silicosis.', true, 'Fine dust was one of the underground health hazards.'],
        ['Miners sang Shosholoza to make the tunnels cooler.', false, 'Singing lifted spirits, helped workers keep rhythm and relieved stress.'],
        ['The presentation places the Witwatersrand gold discovery after the diamond discovery that began the Mineral Revolution.', true, 'The lesson introduces diamonds before the 1886 discovery of gold.'],
        ['By the time gold was discovered in 1886, African kingdoms had regained their independence.', false, 'The presentation says African kingdoms had lost their independence by then.'],
        ['Black workers in early company compounds lived apart from white diggers.', true, 'Diamond companies housed the workers separately.'],
        ['Companies built closed compounds away from the mining sites.', false, 'Closed compounds were built on the sites.'],
        ['Black workers had to spend eight additional days in the closed compound when their work contracts ended.', true, 'Confinement continued for eight days after the contract.'],
        ['British investors put pressure on the authorities to leave diamond-rich areas outside British control.', false, 'Investors wanted greater British control of the mining areas and a supply of labour.'],
        ['Loss of land pushed some Africans to look for wages on white-owned farms as well as in mines.', true, 'Paid work on farms or at diamond mines became more important as independent farming became harder.'],
        ['The Xhosa kingdom was defeated in the same year as the Pedi and Zulu kingdoms.', false, 'The lesson gives 1878 for the Xhosa and 1879 for the Pedi and Zulu.'],
        ['Some South African gold mines extended more than three kilometres below the surface.', true, 'The presentation describes some of the world’s deepest gold mines.'],
        ['The only dangers listed for underground work came from high temperatures.', false, 'The lesson also lists rock falls, blasting accidents and breathing in rock dust.']
    ];

    const jeopardy = [
        { q: 'What name describes South Africa’s major economic and social changes linked to diamond and gold mining?', a: 'The Mineral Revolution' },
        { q: 'Which mineral discovery came first in the sequence described in the lesson?', a: 'Diamonds' },
        { q: 'In what year was gold discovered on the Witwatersrand?', a: '1886' },
        { q: 'Which city is known as Egoli because of its connection to gold?', a: 'Johannesburg' },
        { q: 'Before its mining industry expanded, what type of economy did South Africa largely have?', a: 'An agricultural economy' },
        { q: 'What was the status of the African kingdoms’ independence by the time Witwatersrand gold was discovered?', a: 'They had lost their independence.' },
        { q: 'What system of racial separation did the mining revolution help lay the foundations for?', a: 'Racial segregation' },
        { q: 'A worker leaves home temporarily to earn money at a distant mine. What form of labour is this?', a: 'Migrant labour' },
        { q: 'Which word means bridewealth in the lesson?', a: 'Lobola' },
        { q: 'A migrant worker wants to buy a hoe. Which use of wages does this illustrate?', a: 'Buying farming implements' },
        { q: 'What happened to the number of African migrant workers after demand rose on the diamond fields?', a: 'More workers travelled to and from the diamond fields.' },
        { q: 'What changed in mine housing from 1876 for Black workers?', a: 'Diamond companies housed them in separate company compounds.' },
        { q: 'Which group of diggers lived separately from Black workers in early company compounds?', a: 'White diggers' },
        { q: 'Which illness does the lesson associate with the cold winters in early compounds?', a: 'Pneumonia' },
        { q: 'What housing system did larger diamond companies introduce in 1885?', a: 'Closed compounds' },
        { q: 'Where were closed compounds built in relation to the mines?', a: 'On the mining sites' },
        { q: 'How long did the contracts in closed compounds usually last?', a: 'Three to six months' },
        { q: 'What does IDB stand for?', a: 'Illicit Diamond Buying' },
        { q: 'Apart from controlling diamond theft, what workplace benefit did owners hope better living conditions would bring?', a: 'Higher worker productivity' },
        { q: 'Why could owners carry out fewer exit searches under the closed compound system?', a: 'Workers could only leave at the end of their contracts, so searches did not have to take place after each shift.' },
        { q: 'What happened to a worker’s departure date when a closed compound contract ended?', a: 'The worker was required to stay eight more days.' },
        { q: 'How could a company claim to improve workers’ living conditions while still tightening its control?', a: 'It could improve food or shelter while confining people to the compound during their contracts.' },
        { q: 'Which investors pressured British authorities to control the diamond fields?', a: 'Wealthy British investors' },
        { q: 'What two resources did British authorities want to secure for mining?', a: 'Diamond-rich land and labour' },
        { q: 'What does land dispossession mean in the context of the lesson?', a: 'Taking land from the African communities or kingdoms that controlled it.' },
        { q: 'Which settlers encouraged the British to defeat independent African kingdoms?', a: 'The Boers' },
        { q: 'Why did the Boers seek British help against independent kingdoms?', a: 'They were not strong enough to defeat the kingdoms on their own.' },
        { q: 'Which kingdom’s defeat is listed under 1878?', a: 'The Xhosa kingdom' },
        { q: 'Which two defeats are listed under 1879?', a: 'The Pedi and Zulu kingdoms' },
        { q: 'How did loss of land weaken a family’s ability to support itself?', a: 'It reduced the land available for independent farming.' },
        { q: 'Where could people seek paid work once farming independently became harder?', a: 'On white-owned farms or in diamond mines' },
        { q: 'What depth, in kilometres, did some South African gold mines exceed?', a: 'Three kilometres' },
        { q: 'What could cover the floors of underground tunnels?', a: 'Dirty, stagnant water' },
        { q: 'Why could a miner sweat even while resting underground?', a: 'Temperatures could reach up to 60°C.' },
        { q: 'What could fall suddenly from a tunnel’s walls or roof and injure workers?', a: 'Rocks' },
        { q: 'What mining activity made accidents with explosives possible?', a: 'Blasting rock underground' },
        { q: 'Which lung disease can result from breathing in fine silica dust at work?', a: 'Silicosis' },
        { q: 'What did miners do together to lift their spirits and keep a steady rhythm?', a: 'They sang.' },
        { q: 'Which country did the mine workers in the Shosholoza account travel from by steam train?', a: 'Zimbabwe' },
        { q: 'Why would making a worker wear thick gloves fail to recover a diamond that had already been swallowed?', a: 'Gloves prevented workers from picking diamonds up again. The laxative was used to recover diamonds already swallowed.' }
    ];

    const dragPairs = [
        [
            ['Diamond discoveries', 'Demand for mine workers rose as the diamond fields expanded.'],
            ['Discovery of gold', 'The Witwatersrand became a centre of gold mining from 1886.'],
            ['A need to pay bridewealth', 'Earning cash gave some workers a way to pay lobola.'],
            ['Growth of gold mining', 'Johannesburg developed and became known as the City of Gold.']
        ],
        [
            ['Separate company housing', 'Black workers lived away from white diggers from 1876.'],
            ['Keeping workers on the mine site', 'Companies made it possible to search workers at the end of a contract instead of after each shift.'],
            ['A strong laxative', 'Companies used it to recover diamonds they suspected workers might have swallowed.'],
            ['Thick round gloves', 'Workers could not easily pick up diamonds again.']
        ],
        [
            ['Pressure from investors', 'British authorities were urged to control diamond areas and recruit labour.'],
            ['Boers sought military help', 'They turned to the British because they lacked the strength to defeat independent kingdoms alone.'],
            ['Loss of farmland', 'Fewer African households could support themselves by farming independently.'],
            ['Seeking work for wages', 'More people had to look for jobs on white-owned farms or in diamond mines.']
        ],
        [
            ['High temperatures', 'Workers could sweat even while they were resting.'],
            ['An unsafe roof or wall', 'Falling rock could cause a sudden injury.'],
            ['Breathing in fine dust', 'Miners could develop lung problems such as silicosis.'],
            ['Singing while working', 'Miners kept a rhythm and relieved boredom and stress.']
        ]
    ];

    const result = { spin: {
        definitions: definitionVocabulary.map(([term, meaning]) => ({ q: term, a: meaning })),
        terms: termVocabulary.map(([term, meaning]) => ({ q: meaning, a: term })),
        multipleChoice,
        trueFalse: statements.map(([q, isTrue, exp]) => ({ q, options: ['True', 'False'], a: isTrue ? 'True' : 'False', exp }))
    }, memory: {}, memoryTitles: {}, drag: {}, dragTitles: {}, snake: {}, snakeTitles: {}, millionaire: [], jeopardy };

    const toQuestion = ([q, options, a, hint]) => ({ q, options, a, hint });
    sections.forEach(({ title, pairs, questions }, index) => {
        const number = index + 1;
        result.memoryTitles[`topic${number}`] = title;
        result.memory[`topic${number}`] = pairs.flatMap(([term, meaning], pairIndex) => [
            { id: pairIndex + 1, text: term }, { id: pairIndex + 1, text: meaning }
        ]);
        result.dragTitles[`unit${number}`] = title;
        result.drag[`unit${number}`] = dragPairs[index].map(([item, match]) => ({ item, match }));
        result.snakeTitles[`game${number}`] = title;
        result.snake[`game${number}`] = questions.map(([q, options, a]) => ({ q, options, a }));
    });

    result.millionaire = [
        ['Which industry explains why Johannesburg became known as the City of Gold?', ['Diamond buying', 'Independent farming', 'Gold mining', 'Manufacturing farming implements'], 2, 'Think about the mineral in the city’s nickname.'],
        ['Which country did the miners in the steam-train account of Shosholoza travel to for work?', ['Zimbabwe', 'South Africa', 'Britain', 'None. They travelled only for leisure.'], 1, 'The song is linked to journeys from Zimbabwe.'],
        ['What type of income allowed migrant workers to make purchases back home?', ['Control of conquered land', 'Company housing', 'Mine contracts', 'Cash wages'], 3, 'The workers earned money they could spend.'],
        ['What was the order of the two mineral discoveries in the presentation’s introduction?', ['Diamonds first, followed by gold', 'Gold first, followed by diamonds', 'Both occurred at the same time', 'The order changed when Johannesburg became known as Egoli'], 0, 'Compare the discovery that started the Mineral Revolution with the 1886 discovery.'],
        ['During which season did pneumonia affect workers in the early compounds?', ['Summer', 'Autumn', 'Winter', 'Spring'], 2, 'The lack of food and shelter made the cold especially difficult.'],
        ['Which detail shows that the early company compounds were already racially segregated?', ['Workers could sing together', 'Black workers lived away from white diggers', 'Companies searched for swallowed diamonds', 'Miners earned cash'], 1, 'Look at who was housed apart.'],
        ['Which was a direct hazard from the use of dynamite underground?', ['Pneumonia in winter', 'Fine dust causing silicosis', 'A rise in mine temperature', 'A blasting accident'], 3, 'Dynamite is an explosive.'],
        ['Which event shows that the change to closed compounds came before the gold discovery mentioned in the lesson?', ['Closed compounds began in 1885 and gold was discovered in 1886', 'Gold was discovered in 1885 and closed compounds began in 1886', 'Both events took place in 1876', 'Both events took place in 1879'], 0, 'Put the housing change and the gold discovery in order.'],
        ['Which pair names the two shortages that made life difficult in early compounds?', ['Tools and cash wages', 'Gloves and contracts', 'Food and shelter', 'Mine shafts and mining land'], 2, 'Think about what workers needed in winter.'],
        ['What does the word “illicit” tell you about Illicit Diamond Buying?', ['It involved legal company wages', 'It was against the rules', 'It supplied farming tools', 'It took place in a gold mine'], 1, 'The term describes a kind of buying mine owners tried to prevent.'],
        ['Which group urged British forces to act against the independent kingdoms because it wanted more land and workers?', ['Black mine workers', 'White diggers living separately', 'Migrants on the train from Zimbabwe', 'The Boers'], 3, 'Look for the settlers who sought British help.'],
        ['What made Black workers easier for mine owners to supervise between shifts?', ['They were confined to a compound', 'They returned home after work', 'They farmed independently', 'They moved freely between farms and mines'], 0, 'Think about a restriction on movement.'],
        ['Which change reflects the move away from a mainly agricultural economy?', ['Mining ended and independent farming expanded', 'Agriculture replaced diamond and gold mining', 'Gold mining grew into a major industry', 'Cash wages were replaced by farming implements'], 2, 'Consider how minerals changed what the country produced.'],
        ['Which part of the tunnel caused injuries during a rock fall?', ['The standing water on the floor', 'The rock roof or walls', 'The gloves worn on leaving', 'The tracks used by steam trains'], 1, 'Look above and to the sides of the miners.'],
        ['How could better housing and stronger labour control exist in the same system?', ['Better housing required all workers to live outside the mine', 'Workers could leave whenever they had food and shelter', 'Owners could only improve living conditions after ending all restrictions', 'Owners could aim to improve living conditions while still restricting movement'], 3, 'Separate the quality of the housing from who controlled exit.'],
        ['Which two changes distinguish closed compounds from the early housing arrangements?', ['Companies confined workers for their contracts and checked for diamonds when they were due to leave', 'Companies ended supervision and stopped checking departing workers', 'Workers moved into shared housing with white diggers and left freely after each shift', 'Workers began living off-site and employers could search them only on arrival'], 0, 'Think about how restrictions and searches changed together.'],
        ['Why were mine owners concerned about how diamonds might be carried out?', ['Exit checks were mainly intended to count farming implements', 'Workers were allowed to take any diamonds they found', 'Diamonds could be concealed by swallowing them', 'Mine owners wanted to stop people bringing food into the compounds'], 2, 'The concern was about a method of hiding diamonds.'],
        ['Which sequence follows the lesson’s account of the end of a closed-compound contract?', ['A worker left the mine at once, then returned to sign another contract', 'The contract ended, confinement continued for eight days, and the worker could then leave', 'The worker started eight days of farming, then moved into the compound', 'The worker left after each shift and was searched on the first day only'], 1, 'The end of the contract and the date of departure were different.'],
        ['How was power over land connected to British mining interests?', ['Mining investors wanted mining land to remain beyond British control', 'Mining companies needed land only for independent African farming', 'Expansion ended the need to recruit workers', 'Control of territory gave Britain greater control of diamond areas'], 3, 'Think about who would control access to the deposits.'],
        ['What is one example of the mining system limiting control over workers’ own bodies even after their contracts?', ['Compelling workers to take a laxative', 'Paying wages in cash', 'Allowing workers to buy farming tools', 'Permitting workers to sing underground'], 0, 'Look for a compulsory procedure before release.'],
        ['Which statement best captures why the defeats of 1878 and 1879 mattered to labour supply?', ['Defeat made independent farming easier and ended wage work', 'Defeat had no effect on access to land or jobs', 'Land loss after defeat left more people seeking paid work', 'Defeat gave African households control over diamond-rich land'], 2, 'Connect the wars to the loss of livelihoods.'],
        ['Why could a mining boom both attract workers and put them under greater control?', ['It removed the need for company housing', 'It created wage jobs while companies restricted workers in compounds', 'It made all mine workers independent farmers', 'It put mine owners under the control of migrant workers'], 1, 'Consider the reasons for taking a job and the rules once at work.'],
        ['Which feature of underground work is evidence of discomfort even before an accident occurred?', ['Diamond buyers waiting outside a compound', 'The announcement of a new mining contract', 'The separation of workers from white diggers', 'Dirty standing water across the tunnel floor'], 3, 'Think about what miners had to walk or stand in.'],
        ['Which condition is a health burden from repeated exposure rather than a single sudden event?', ['Lung disease from breathing rock dust', 'A fall of rock from a roof', 'A dynamite accident', 'Being searched before leaving a compound'], 0, 'Choose a hazard that can build up while miners work.'],
        ['What does the shift in use of Shosholoza illustrate?', ['It was used only during wars over land', 'It replaced safety measures underground', 'A song linked to journeys to the mines also helped workers cope underground', 'A song for white diggers was used to conduct exit searches'], 2, 'Compare the train journey to work inside the mine.'],
        ['Why does the lesson say miners could never be sure they would survive their shift?', ['Every mine shift was followed by an exit search', 'Rock falls and accidents involving explosives could put their lives at risk', 'Workers were asked to sing together', 'Workers were paid only at the end of a contract'], 1, 'Look for immediate threats to life underground.'],
        ['Which example shows British investors and the Boers had overlapping interests?', ['Both sought to close the diamond mines', 'Both accepted that no one would lose farmland', 'Both tried to prevent recruitment of wage workers', 'Both wanted more control over land and access to labour'], 3, 'Compare the resources the two groups wanted.'],
        ['Which pair shows two forms of control, one over where workers lived and one over who held land?', ['Separate housing and land dispossession', 'Underground heat and stagnant water', 'Rock falls and blasting accidents', 'Lobola and buying farming implements'], 0, 'Look for one example about housing and another about territory.'],
        ['Which comparison explains why African people took wage work in two different parts of the lesson?', ['Both examples describe workers contracting pneumonia.', 'Both examples describe families gaining control of mining companies.', 'Some migrants sought cash for purchases or lobola. After land dispossession, fewer families could rely on farming.', 'Migrants earned wages mainly to avoid exit searches. Families lost land so they could buy farming tools.'], 2, 'Compare reasons for seeking wages before and after the loss of land.'],
        ['Which explanation links the growth of mining to control of both land and labour?', ['Mining made British investors give up interest in territory and let workers choose when to leave', 'Mining increased demand for land and workers. Territorial expansion reduced farming options, and compounds restricted workers on the mine sites.', 'The mines reduced demand for labour. Workers gained control of compounds after the defeat of the kingdoms.', 'Land dispossession and closed compounds both increased workers’ freedom to leave paid employment.'], 1, 'Bring together territorial expansion, the need for wages and restrictions on movement.']
    ].map(toQuestion);
    return result;
})();
