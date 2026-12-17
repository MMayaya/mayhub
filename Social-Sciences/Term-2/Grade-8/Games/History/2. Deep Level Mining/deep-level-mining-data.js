'use strict';

// The questions follow the Deep Level Mining presentation, slides 2–4 and 6–15.
window.MayGrade8Term2Content = (() => {
    const definitions = [
        ['Capital', 'Money needed to start mines and pay for machinery and technology.'],
        ['Partnership', 'An arrangement in which the mining investors joined together to do business.'],
        ['Randlords', 'Wealthy men who used fortunes from diamonds to start and run gold-mining companies.'],
        ['Chamber of Mines', 'An association of mine owners that coordinated recruitment, wages and pressure on government.'],
        ['Migrant worker', 'A worker who travels away from home for work and returns after a period away.'],
        ['Closed compound', 'A housing system used to control Black mine workers, adopted from the Kimberley diamond fields.'],
        ['Hut tax', 'The yearly charge of R1 for each inhabited hut described in the lesson.'],
        ['Poll tax', 'The yearly charge of R2 for every man over 18 in the rules described.'],
        ['Recruitment', 'Finding and persuading people to take mine jobs.'],
        ['Work contract', 'An agreement that set the miner’s period of employment and required him to stay until it ended.'],
        ['Pass system', 'A system of permits used to control who could stay in an area to look for work.'],
        ['Labour reserve', 'A rural area that supplied workers to mines and nearby factories.'],
        ['Soil erosion', 'Loss of soil that made farming in the reserves increasingly difficult.'],
        ['Family erosion', 'The gradual breakdown of family life as members spent long periods apart.'],
        ['Subsistence', 'Meeting a household’s needs largely through what it produces for itself.'],
        ['Working class', 'People who sell their labour for wages.'],
        ['Trading licence', 'The permission Indian traders were required to get before trading in the Transvaal.'],
        ['Absenteeism', 'Being away from work when expected to be there.'],
        ['Sabotage', 'Deliberately disrupting work, for example by breaking tools.'],
        ['Trade unionism', 'Workers organising together to improve conditions and press for their demands.']
    ];
    const terms = [
        ['Pens', 'Which items for writing did some workers bring home after months at the mines?'],
        ['Villages', 'Where did recruiters look for people who had yet to travel to the mines?'],
        ['Profits', 'What financial gains did Randlords aim to maximise?'],
        ['Kimberley', 'Which diamond-mining centre supplied the model for the gold mines’ closed compounds?'],
        ['Witwatersrand', 'On which goldfield did the presentation place the three-day rule for a Black man looking for work?'],
        ['Men of two worlds', 'What phrase described miners who lived one life in the city and another with their families in rural areas?'],
        ['African chiefs', 'Who often helped the Chamber’s agents recruit workers in villages?'],
        ['Fines', 'What money penalties could be imposed for breaking a mine contract?'],
        ['Transvaal Boer government', 'Which government received tax revenue from mine profits and cooperated with the Chamber?'],
        ['Trading stores', 'Where did rural families buy food, tools and clothes when they had to rely more on cash?'],
        ['Cash income', 'What did reserve households increasingly depend on as they could produce less for themselves?'],
        ['Racial segregation', 'What term describes the separation of Black and white workers along racial lines?'],
        ['Racism', 'What false belief was used to justify the idea that white people should dominate Black people?'],
        ['Skilled jobs', 'What kind of work could legally protected white miners do for higher pay?'],
        ['Designated areas', 'What were the places set aside by the Transvaal government where Indian residents were required to live?'],
        ['Citizen rights', 'What were Indians denied that would have given them the right to vote?'],
        ['Strike', 'What form of protest, involving a stoppage of work, were workers in the lesson forbidden to use?'],
        ['South African War', 'During which 1899–1902 war did the gold mines close?'],
        ['Union of South Africa', 'Which political union incorporated the Transvaal as a province in 1910?'],
        ['Gauteng', 'Which province contains Johannesburg after the 1994 provincial restructuring?']
    ];

    const spinQuestions = [
        ['Why was it too expensive for individuals to run gold mines on their own?', ['The machinery and technology required large sums of money', 'Mine owners had to buy goods from trading stores', 'The mines were only open for three days', 'Individual owners had to move to the labour reserves'], 0],
        ['Where had the Randlords made their fortunes before investing in gold?', ['Oil exports', 'Diamonds', 'Reserve farming', 'Selling passes'], 1],
        ['Who worked out common labour strategies through the Chamber of Mines?', ['Workers in the reserves', 'Families buying from trading stores', 'Mine owners', 'Indian traders'], 2],
        ['What were the owners trying to keep low by coordinating through the Chamber?', ['The number of traders', 'Mine profits', 'The value of the gold', 'Workers’ wages'], 3],
        ['How did a white miner’s opportunity in Johannesburg differ from that of a Black migrant miner?', ['A white miner could settle there with his family', 'A white miner had to return to a village every few months', 'A Black migrant miner could always settle there with his family', 'Both had to live apart from their families'], 0],
        ['Who was required to pay the poll tax described in the presentation?', ['Only men with a mining job', 'Black and white men over 18', 'Only mine owners', 'Anyone living in a hut regardless of age'], 1],
        ['What could stop a miner who reached the goldfields from adding to the owners’ labour supply?', ['Agents had already paid his taxes', 'He had secured a skilled job on a farm', 'He might decide against working at the mines', 'Mine workers all arrived with signed contracts'], 2],
        ['What were the usual lengths of the mine contracts described?', ['Three days', 'One to three weeks', 'Two to four months', 'Six to eighteen months'], 3],
        ['Under the pass system, how long did a Black job seeker have to find employment on the Witwatersrand?', ['Three days', 'Three weeks', 'Six months', 'One year'], 0],
        ['Who received a tax from returning workers in addition to the hut and poll taxes paid to government?', ['The Chamber’s recruiters', 'The chief', 'The Randlords', 'Licensed traders'], 1],
        ['Who had to take on work previously done by men in the reserves?', ['Mine owners', 'Recruitment agents', 'Women who stayed behind', 'The newly arrived Chinese workers'], 2],
        ['Why did less land remain available for reserve farming?', ['Families chose to replace grazing with shops', 'Trade unions bought it for the mines', 'The Chamber turned the whole area into one city', 'White settlers took over more territory'], 3],
        ['Which example shows a decline in food production in the reserves?', ['Thin cows produced less milk', 'More farmland became available', 'Trading stores stopped selling clothes', 'Mines and factories closed'], 0],
        ['What made rural customers increasingly reliant on trading stores?', ['Farms in the reserves were suddenly producing more', 'They had to buy essentials that they could no longer supply from their land', 'They received all the goods they needed from the mines', 'The government paid each family’s living costs'], 1],
        ['What did legal protection allow white workers to do?', ['Avoid all taxes', 'Control village recruitment', 'Take skilled jobs that paid higher wages', 'Charge the government tax on mining profits'], 2],
        ['What was the Transvaal government trying to discourage through its anti-Indian laws?', ['White settlement in Johannesburg', 'Movement from the mines to rural reserves', 'Investment by the Randlords', 'Indian settlement in the Transvaal'], 3],
        ['How did weekend drinking sometimes affect production at the mines?', ['Some workers missed Monday work and production fell', 'It caused labour shortages only during the war', 'It meant contracts were automatically extended', 'It persuaded employers to increase wages'], 0],
        ['What was one response when employers cut Black unskilled miners’ wages in 1902?', ['All former workers returned to the mines', 'Many workers stayed away and sought other opportunities', 'Workers moved into management jobs', 'The government ended the poll tax'], 1],
        ['Who was brought in to deal with the resulting shortage of mine workers?', ['British mine owners', 'White settlers from the reserves', 'Chinese labourers', 'Recruitment agents working as miners'], 2],
        ['What makes Gauteng unusual among the provinces described?', ['It is the least populated and largest by area', 'It is mostly empty because employment is elsewhere', 'It is larger than the former Transvaal', 'It has the most people and the smallest land area'], 3]
    ];
    const trueFalse = [
        ['Randlords used their capital to start gold mines and also made business decisions.', true, 'They supplied funds and directed the mining businesses.'],
        ['The Chamber of Mines was formed by migrant workers to defend their wages.', false, 'Mine owners formed it and agreed on ways to keep wages low.'],
        ['The Chamber sought to persuade the government to make laws in the owners’ favour.', true, 'Influencing laws was one of the strategies agreed by the owners.'],
        ['Migrant workers lived in the city year-round with their families.', false, 'They worked away for a period and then returned home.'],
        ['Prospective miners could arrive injured after travelling long distances on foot.', true, 'The journey could be exhausting and dangerous.'],
        ['The hut tax charged each household a single amount regardless of how many huts it used.', false, 'The charge applied to each hut people lived in.'],
        ['Recruiting agents escorted workers to prevent them from taking other jobs on the way.', true, 'The escort helped ensure the recruits went to the mines.'],
        ['A miner could legally leave in the middle of his contract without any penalty.', false, 'Breaking a contract could lead to arrest, a fine or jail.'],
        ['Returning migrants sometimes brought home goods such as watches and blankets.', true, 'The presentation lists these among items returning workers carried.'],
        ['Only gold mines drew on the labour reserves for workers.', false, 'The reserves also supplied nearby factories.'],
        ['Severe soil erosion made it harder to farm in the reserves.', true, 'Poor land conditions limited what families could produce.'],
        ['The mines and reserves became richer together as migrant labour expanded.', false, 'The mines and factories grew richer while reserves became poorer.'],
        ['Family life suffered as fathers and young men spent long periods away.', true, 'Absence and adjustment to city life weakened ties at home.'],
        ['Black unskilled miners had the same wage advantages as legally protected white skilled workers.', false, 'White skilled jobs paid more.'],
        ['Indians had to carry passes at all times under the laws described.', true, 'The pass requirement was one of the discriminatory measures.'],
        ['Indian workers were allowed to take unskilled jobs on the gold mines.', false, 'The Transvaal rules barred them from work on the gold mines.'],
        ['Some workers resisted by deliberately slowing down production.', true, 'Some did less work or pretended not to understand instructions.'],
        ['The gold mines remained open throughout the South African War.', false, 'The mines closed during the war.'],
        ['White miners struck in 1907 over the bringing in of Chinese mine workers.', true, 'The strike protested against the importation of Chinese workers.'],
        ['Johannesburg already belonged to Gauteng when gold was discovered in 1886.', false, 'It was in the Boer Republic of the Transvaal at the time.']
    ];

    const sections = [
        {
            title: 'Randlords and Migrant Labour',
            memory: [
                ['Costly machinery', 'One reason a single person could rarely afford to run a gold mine'],
                ['Diamond fortunes', 'Wealth that leading investors had built up before funding gold mining'],
                ['Mining companies', 'Businesses that the Randlords set up after forming partnerships'],
                ['Barney Barnato', 'The Randlord named alongside Cecil John Rhodes and Alfred Beit'],
                ['1899', 'The year given for the formation of the Chamber of Mines'],
                ['Mine profit tax', 'Revenue that mining businesses paid to the Transvaal government'],
                ['Urban workplace', 'The city side of a migrant worker’s life'],
                ['Rural home', 'Where workers returned to their families after months at the mines']
            ],
            drag: [
                ['Sharing costs', 'Partnerships made it possible to fund operations an individual could not afford.'],
                ['Coordinating employers', 'Mine owners joined an association instead of deciding recruitment policy separately.'],
                ['Borrowing a housing system', 'Witwatersrand companies took over a model used on diamond fields.'],
                ['Settling with family', 'White miners could make Johannesburg their permanent home.']
            ],
            snake: [
                ['What did the Randlords help to finance?', ['Gold mines', 'Rural food stores', 'Workers’ poll tax payments', 'White miners’ family visits'], 0],
                ['Which of the named figures was part of the group that led gold mining?', ['A chief acting as a recruiter', 'Barney Barnato', 'A worker on a mine contract', 'A licensed shopkeeper'], 1],
                ['Why did several wealthy men form partnerships?', ['They were looking for village jobs', 'They wanted the mines to become subsistence farms', 'Running a mine required more resources than most individuals had', 'They were required to live in closed compounds'], 2],
                ['What was taxed by the Transvaal government?', ['The number of visits home', 'Items that miners brought home', 'The length of each mine contract', 'Mine profits'], 3],
                ['Where did migrants generally live when they were away from the mining jobs?', ['In rural communities', 'Permanently in Johannesburg with their families', 'In the Chamber’s offices', 'In gold-mine machinery rooms'], 0],
                ['How were Black men expected to take up work under the system described?', ['As independent mine owners', 'As migrant workers travelling away from their homes', 'As skilled workers permanently settled with their families in Johannesburg', 'As agents supervising the Chamber'], 1],
                ['Where did employers use the Kimberley housing model for Black gold miners?', ['On reserve farms', 'In shops in Natal', 'On the Witwatersrand mines', 'In family homes in Johannesburg'], 2]
            ]
        },
        {
            title: 'Taxes, Recruitment and Passes',
            memory: [
                ['R1 per year', 'Amount charged for every hut people lived in'],
                ['R2 per year', 'Annual amount of the poll tax'],
                ['5c to 19c a day', 'Daily pay range given for Black unskilled miners'],
                ['Robbers', 'One danger people faced on their way to the mines'],
                ['Recruiting agents', 'Chamber representatives sent to villages to find workers'],
                ['6 to 18 months', 'Usual length of a mine contract given in the presentation'],
                ['Arrest', 'Being taken into custody as a possible consequence of breaking a contract'],
                ['Three-day job search', 'Time the pass rules gave a Black man to find a job on the Witwatersrand']
            ],
            drag: [
                ['Three months on the mines', 'Earnings could cover the hut tax for the miner and his family.'],
                ['Walking from rural areas', 'Prospective workers could reach the mines exhausted.'],
                ['Leaving before the contract ended', 'An employer could rely on legal penalties to restrict departure.'],
                ['Remaining without a job after the deadline', 'A job seeker had to leave or faced being forced to work in a mine.']
            ],
            snake: [
                ['What difficulty led owners to tighten control over recruitment?', ['Too many recruits for the jobs available', 'A shortage of workers', 'An end to demand for gold', 'Too many people living in the city with their families'], 1],
                ['How was the hut tax amount worked out?', ['By the number of relatives staying in town', 'By the number of months on a mine contract', 'By the number of huts people lived in', 'By the value of mine profits'], 2],
                ['Which description fits the pay of Black unskilled workers in the presentation?', ['R1 a day', 'R2 a day', 'No cash wages at all', 'Between 5c and 19c a day'], 3],
                ['What did the agents sent by the Chamber do in villages?', ['Persuaded men to work in the mines', 'Sold machinery to mine owners', 'Passed laws about where people could live', 'Reduced the taxes mine owners paid'], 0],
                ['What responsibility did a recruited miner have after signing his contract?', ['Find a replacement after three days', 'Stay at the mine until the contract ended', 'Move his whole family to the mine', 'Buy a trading licence'], 1],
                ['What penalty could a miner face in addition to arrest or a fine?', ['A longer pass for job searching', 'Employment as a recruiting agent', 'Jail', 'Loss of the Chamber’s tax income'], 2],
                ['What happened if a Black job seeker could not find a job before his pass deadline?', ['He was guaranteed a higher-paid skilled job', 'He could stay anywhere without a pass', 'He was automatically given a new pass each day', 'He had to leave or could be made to work at a mine'], 3]
            ]
        },
        {
            title: 'Life in the Reserves and Segregation',
            memory: [
                ['Nearby factories', 'Employers besides the mines that relied on labour from the reserves'],
                ['Women in the reserves', 'People who took over work that migrant men had previously done at home'],
                ['Declining soil quality', 'One reason farms yielded less food'],
                ['Thinner cows', 'A sign of poorer farming conditions associated with lower milk production'],
                ['White settlers', 'People whose expansion left the reserves with less land to farm'],
                ['Absence of fathers', 'One cause of weakening family relationships in the lesson'],
                ['Legal protection', 'One workplace advantage that the law gave to white workers'],
                ['Higher wages', 'Pay advantage of white workers who could take skilled jobs']
            ],
            drag: [
                ['Severe erosion', 'It became harder to grow enough on the land that remained.'],
                ['Men away for months', 'Women had to take on more of the work at home.'],
                ['Food, tools and clothing from stores', 'Families needed money to meet more of their basic needs.'],
                ['Long separations and different lives', 'The distance between city workers and their families weakened rural family life.']
            ],
            snake: [
                ['What happened to rural areas where Black communities lived?', ['They became mining companies', 'They became Johannesburg suburbs', 'They were turned into labour reserves', 'They supplied workers only to trading stores'], 2],
                ['Who stayed in the rural areas while fathers and young men were away?', ['The Randlords and government officials', 'Mine recruiters and skilled white workers', 'British unions and Chinese miners', 'Women, children, older people and the sick'], 3],
                ['What happened to the amount of food produced as soil quality declined?', ['It fell', 'It increased', 'It stayed high because of mine work', 'It rose as more milk was produced'], 0],
                ['What helped make the reserves poorer even when women took over more work?', ['They had fewer household responsibilities', 'Rural farming conditions remained poor', 'Factories stopped making use of reserve labour', 'White settlers gave farmland back'], 1],
                ['Why did some migrant workers’ return home feel like a return to a different life?', ['They had worked alongside their entire families', 'They were still living in the city', 'They had got used to living away in urban areas', 'They had never left the reserves'], 2],
                ['What workplace division developed during the Mineral Revolution?', ['Owners and officials were given identical jobs', 'Skilled and unskilled workers were all paid equally', 'All workers moved into the same occupations', 'Black and white working classes were separated'], 3],
                ['Why does the lesson describe racism as false?', ['Physical appearance does not make one group inherently better than another', 'It describes a set of tax rules', 'It explains how trading licences were issued', 'It is another name for breaking a contract'], 0]
            ]
        },
        {
            title: 'Discrimination, Resistance and Johannesburg',
            memory: [
                ['Natal', 'Where many Indians first arrived from 1860 onward'],
                ['Passes at all times', 'Documents Indian residents had to keep with them'],
                ['Ban on pavement use', 'Rule described as applying to all people of colour'],
                ['Breaking contracts', 'Most common form of resistance described'],
                ['1902', 'Year owners cut Black unskilled miners’ wages'],
                ['1907', 'Year white miners struck in protest against Chinese labour being brought in'],
                ['British workers’ unions', 'Early organisations through which Black mine workers learned about collective action'],
                ['Boer Republic of the Transvaal', 'State in which Johannesburg was located in 1886']
            ],
            drag: [
                ['No citizenship', 'Indian residents were denied a vote.'],
                ['Gold discovery on the Witwatersrand', 'Johannesburg developed because of the mining industry.'],
                ['Wage cuts after the mines reopened', 'Many workers refused to return and looked elsewhere for employment.'],
                ['Provincial restructuring', 'Johannesburg became part of Gauteng in 1994.']
            ],
            snake: [
                ['Where did many Indians move after gold was discovered?', ['Back to Natal from Johannesburg', 'To the Witwatersrand', 'To rural reserves to join the mine owners', 'To the offices of the Chamber of Mines'], 1],
                ['Which activity required official permission in the form of a licence for Indians?', ['Travelling to the mines', 'Going to a union meeting', 'Trading', 'Returning home after a contract'], 2],
                ['Which marriage did the Transvaal laws prohibit?', ['Marriage between workers in different mines', 'Marriage between two Indian residents', 'Marriage between people from separate villages', 'Marriage between an Indian person and a white person'], 3],
                ['Why did some unhappy workers quit instead of striking?', ['They were forbidden to strike', 'They had already ended the use of contracts', 'Mine owners required them to join a union', 'They were promised new jobs if they struck'], 0],
                ['What is an example of deliberately doing less work that the lesson lists?', ['Earning the hut tax amount', 'Pretending not to understand orders', 'Moving to Natal before the gold discovery', 'Asking a chief to recruit more workers'], 1],
                ['What did Black workers learn from the efforts of white British union organisers?', ['Only individuals could win demands', 'Being absent was the only effective response', 'Organising together could help improve working conditions', 'The Chamber of Mines represented unions'], 2],
                ['What happened to the provinces when South Africa became a democracy?', ['The country went back to Boer republics', 'Johannesburg moved to Natal', 'The Randlords formed the Union of South Africa', 'The provinces were reorganised'], 3]
            ]
        }
    ];

    const millionaire = [
        ['What did Cecil John Rhodes, Barney Barnato and Alfred Beit have in common?', ['They earned daily wages as unskilled miners', 'They became recruiting chiefs in rural villages', 'They made fortunes from diamonds and helped lead gold mining', 'They organised the 1907 strike'], 2, 'Look for what the Randlords did before investing in gold.'],
        ['What role did Randlords play after helping to open mines?', ['They set the mines’ business direction', 'They stopped being involved with mining companies', 'They joined the villages to seek work', 'They exempted recruits from government laws'], 0, 'Their involvement continued after supplying the money.'],
        ['How often were the hut and poll taxes charged in the lesson?', ['Daily', 'Yearly', 'Only when the mines closed', 'Only at the end of a contract'], 1, 'Compare the periods used to describe both charges.'],
        ['Which item did the lesson list among goods carried back from the mines?', ['A gold-mining machine', 'The profits paid to the Transvaal', 'A recruitment contract for a chief', 'A mirror'], 3, 'Think of an item used at home.'],
        ['Which combination shows both a personal benefit and a financial obligation of returning home after mine work?', ['Bringing goods home and having to pay taxes', 'Joining the Chamber and collecting taxes on mine profits', 'Receiving a vote and having to get a trading licence', 'Becoming a Randlord and having to pay for a gold mine'], 0, 'Think of what workers carried home and what they still had to pay.'],
        ['After arriving in Natal from 1860 onward, what drew many Indians to the Witwatersrand?', ['Provincial boundaries changed in 1994', 'The Transvaal ended its restrictions', 'Gold had been discovered there', 'White miners invited them to join their strike'], 2, 'Think about the discovery that led to the growth of Johannesburg.'],
        ['Which timeline puts Johannesburg’s changing provincial or political setting in order?', ['Boer republic, Transvaal province, Gauteng', 'Gauteng, Boer republic, Transvaal province', 'Transvaal province, Gauteng, Boer republic', 'Boer republic, Gauteng, Transvaal province'], 0, 'Start with the setting in 1886 and end after the changes in 1994.'],
        ['What did the trading-licence rule do to Indian traders?', ['It gave them the right to vote', 'It let them trade without government involvement', 'It allowed them to work on the gold mines', 'It made their ability to trade depend on official permission'], 3, 'A licence controls who can carry out an activity.'],
        ['Who lost the freedom to choose where to live under the anti-Indian residential rule?', ['White miners settling with their families', 'Indian residents subject to the Transvaal laws', 'Randlords buying into gold mines', 'Officials receiving mine taxes'], 1, 'Think of the people required to live in designated areas.'],
        ['What did many African men do as the reserves struggled to support their households?', ['They left for work in towns and at mines', 'They stopped looking for wages', 'They all moved with their children to Johannesburg', 'They replaced the white workers in legally protected jobs'], 0, 'The workers could earn money away from the reserves.'],
        ['Who paid the Transvaal government tax on the profits earned at the mines?', ['The families buying food from trading stores', 'The government officials who issued passes', 'The mining businesses that earned the profits', 'Women doing extra work in the reserves'], 2, 'This tax was on what the mines earned.'],
        ['Why did the Transvaal government have a financial interest in the industry’s success?', ['It sold goods brought home by migrants', 'It depended on wages sent by the women in the reserves', 'It paid wages to the mine owners', 'It collected taxes from mine profits'], 3, 'Think of what the government received from mining.'],
        ['What did paying the poll tax mean for a Black unskilled worker on the daily wages described?', ['The tax came to less than one day’s pay', 'It could mean months of extra work', 'It required no extra work from anyone over 18', 'He could make the payment in used mine tools'], 1, 'Compare the low daily wage with the annual charge.'],
        ['What problem did escorted recruitment address?', ['Employers worried recruits might take jobs elsewhere or decide against mine work', 'Owners could not find partners to buy gold machinery', 'Workers in the reserves had too much farmland', 'The government could not reorganise Gauteng'], 0, 'Consider why owners wanted recruits to reach a particular workplace.'],
        ['Which option places measures of labour control in the order a recruit could encounter them?', ['Finish the contract, get recruited, then sign the contract', 'Sign the contract at a trading store, then apply to be a Randlord', 'Meet an agent in a village, travel to the mine, then sign a contract', 'Arrive home from the mines, sign a contract there, then meet the agent who had escorted him'], 2, 'Follow the journey from village recruitment to employment.'],
        ['Why did the pass rule strengthen employers’ position even though mine work paid poorly?', ['It made skilled work available to everyone after the deadline', 'It raised mine wages before an employer could hire', 'It allowed job seekers to remain indefinitely while looking for better pay', 'It narrowed a job seeker’s choices and could push him into harsh, low-paid mine work'], 3, 'Consider what happened to a job seeker’s alternatives when the deadline passed.'],
        ['Which group did the Transvaal classify alongside indigenous African labourers under anti-Indian legislation?', ['Indian residents', 'Chinese workers later brought in to the mines', 'White skilled workers', 'The Randlords'], 0, 'Recall who the discriminatory law targeted.'],
        ['Which restriction showed racial discrimination in who could occupy public space?', ['A requirement to pay tax to a chief', 'A ban on walking on pavements for people of colour', 'A rule giving workers higher pay for skilled jobs', 'A requirement to provide capital for new machinery'], 1, 'Look for a rule about who could use the street.'],
        ['Which two rules limited both political participation and economic opportunity for Indians?', ['Poll tax and mine profit tax', 'Rural family separation and loss of milk production', 'Denial of voting rights and exclusion from gold-mine work', 'Compulsory village recruitment and a wartime wage increase'], 2, 'Choose one rule about a vote and another about a job.'],
        ['What was a reason workers left the mines despite the contract rules?', ['They were all offered more money for skilled work at the same mine', 'Mine owners ended compound housing', 'The Chamber expected every miner to strike', 'Low pay, poor compound conditions and danger underground'], 3, 'Think of the problems that made mine work hard to accept.'],
        ['Which example shows deliberate damage as a way to resist mine work?', ['Breaking tools', 'Staying with family in a reserve', 'Paying the yearly poll tax', 'Working under a newly signed contract'], 0, 'One form of resistance directly affected the equipment.'],
        ['Why had the flow of work at the gold mines been interrupted before the 1902 wage cuts?', ['The Chamber had decided to stop all hiring in peacetime', 'The mines had shut during the South African War', 'The reserves had become more prosperous than the mines', 'Johannesburg had already joined Gauteng'], 1, 'Look at what happened to the mines from 1899 to 1902.'],
        ['What assumption did employers make when lowering unskilled Black workers’ wages?', ['The workers would have no need to earn wages after the war', 'Chinese workers had already organised a strike against the Chamber', 'Former employees would return even at the lower rates', 'All workers had become owners of mines'], 2, 'Consider what the employers expected when work resumed.'],
        ['Which problem did Black workers face even after learning the value of unions?', ['British workers had never tried organising', 'There were no conditions they wanted to change', 'Miners already controlled the Transvaal government', 'The oppressive working system made organising difficult'], 3, 'Knowing how to organise and being able to organise were different.'],
        ['Which contrast shows the unequal economic effects of migrant labour?', ['Mines and factories gained wealth while the reserves became poorer', 'The rural reserves grew richer while mining was unable to hire', 'Factories and reserves replaced the mines with farms', 'All areas benefited because families no longer had to buy food'], 0, 'Compare the employers with the areas supplying their workers.'],
        ['How did reduced milk and crop production change the way rural households survived?', ['Families were able to avoid buying food', 'They needed money from outside the household to buy more goods', 'Trade with stores became unnecessary', 'Workers stopped travelling for pay'], 1, 'Connect what farms produced with what families had to buy.'],
        ['Why did the growing number of women’s responsibilities in reserves fail to end rural poverty?', ['It stopped white settlers from taking more land', 'It put more workers in protected jobs at the mines', 'Women took on more work while farmland and soil conditions remained poor', 'It made factories return their earnings to the reserves'], 2, 'Think about the problems extra work alone could not solve.'],
        ['Which pair shows two ways Black and white mine workers were treated differently?', ['Mine owners in both groups paid tax and had equal access to skilled jobs', 'Mine workers in both groups were encouraged to settle with their families in Johannesburg', 'Workers in both groups could avoid tax and leave contracts freely', 'White workers could settle with their families and had access to higher-paid skilled jobs'], 3, 'Compare opportunities at work with opportunities outside work.'],
        ['Which description captures Gauteng’s economic role despite its size?', ['The country’s economic centre occupies its smallest province by area', 'It is the largest by area but outside the country’s main economy', 'It is a lightly populated reserve used only for farming', 'It is a former diamond compound outside Johannesburg'], 0, 'Compare economic importance with land area.'],
        ['What links taxes, recruitment, contracts and passes in the chapter?', ['All four gave workers more control over pay and where they could work', 'Together they helped sustain a supply of cheap labour and limit workers’ choices', 'They were four ways for the Chamber to divide provinces', 'They gave rural families the right to take land from white settlers'], 1, 'Compare what all four practices helped mine owners achieve.']
    ];

    const jeopardy = [
        ['What is the link between the Randlords’ earlier diamond businesses and their influence over gold mining?', 'Diamond fortunes gave them capital to invest jointly in gold mines and influence business decisions.'],
        ['Name the two other Randlords listed alongside Cecil John Rhodes.', 'Barney Barnato and Alfred Beit.'],
        ['What kind of business did the men with diamond fortunes set up after joining forces?', 'Mining companies.'],
        ['Name the three subjects on which mine owners agreed to work together through the Chamber.', 'Recruiting workers, keeping wages low and persuading the government to pass favourable laws.'],
        ['Why could the Chamber be more powerful than a single mine owner trying to change a law?', 'Owners could press for laws as an association instead of acting individually.'],
        ['What detail shows that employment as a migrant worker was arranged in periods away from home?', 'Workers spent a period of months working at the mines before returning home.'],
        ['Which group was housed in closed compounds on the gold mines?', 'Black mine workers.'],
        ['Name the four methods listed under systematic control of migrant workers.', 'Taxes, recruitment, contracts and pass laws.'],
        ['What could a man earn enough to pay by working about three months, according to the lesson?', 'The hut tax for himself and his family.'],
        ['Using the amounts in the lesson, how did one yearly poll tax compare with the tax on a single occupied hut?', 'The R2 poll tax was twice the R1 tax on one hut.'],
        ['What risk to travellers came from other people on the way to the mines?', 'Robbers or crooks could threaten them along the journey.'],
        ['What role did some African chiefs play when recruiting agents went to villages?', 'They helped the agents persuade men to work in the mines.'],
        ['What detail in a signed mine contract determined when a worker could leave?', 'The specified length of the job or end of the contract.'],
        ['Why could being jailed for leaving make a mining contract a method of labour control?', 'The risk of jail made it harder for a worker to leave before the agreed time.'],
        ['How did the government and Chamber assist each other in the pass system described?', 'The government benefited from mine taxes and introduced rules that helped the employers control access to jobs.'],
        ['Name two examples of clothing or footwear returning workers brought home.', 'Any two of vests, waistcoats, shirts, jackets, socks or boots.'],
        ['Apart from payment to a chief, which two taxes did returning workers have to pay to the government?', 'Hut tax and poll tax.'],
        ['What happened in the labour reserves between periods of work?', 'They served as places where people waited for employment and as a source of labour.'],
        ['What made providing for children, older people and the sick harder for the households that remained in the reserves?', 'More men were away, women took over additional work, and farming conditions remained poor.'],
        ['How did settler expansion and soil decline affect food production in two different ways?', 'Settlers took over more land, leaving less farmland. Poorer soil reduced output on the land that remained.'],
        ['Name the three kinds of essentials that households increasingly bought from trading stores.', 'Food, tools and clothes.'],
        ['What is the difference between subsistence and relying on cash income in the reserves?', 'Subsistence relies on what the household produces, while cash income lets it buy essentials from stores.'],
        ['Why does the presentation link an urban way of life with the erosion of rural families?', 'Men spent long periods away and adapted to a different way of life, which weakened ties with family at home.'],
        ['What puts a person in the working class in the lesson’s definition?', 'Selling their labour in exchange for wages.'],
        ['Which belief was used to justify separating workers by race, and how does the presentation describe it?', 'Racism, the false belief that one group is inherently better than another.'],
        ['Compare one workplace advantage given to white miners with the position of Black unskilled workers.', 'White workers received legal protection and access to skilled, higher-paid work. Black unskilled workers earned lower wages.'],
        ['Describe the route many Indian people in the presentation took before settling in the gold-mining region.', 'Many arrived in Natal from 1860 onward and later moved to the Witwatersrand after gold was discovered.'],
        ['Name a rule that directly restricted where Indians lived and one that restricted how they made a living.', 'They had to live in designated areas. They needed a licence to trade or were barred from gold-mine work.'],
        ['What document had to be carried by Indian residents even when they were not trading?', 'A pass.'],
        ['Why did the mining employers’ ban on striking make leaving a job a form of protest?', 'Workers could show their dissatisfaction by leaving when they were not allowed to strike.'],
        ['How did absenteeism and working slowly affect output in different ways?', 'Absent workers missed work. Those who slowed down were present but deliberately did less.'],
        ['Name two deliberate tactics other than working slowly that the lesson groups with sabotage or reduced effort.', 'Any two of doing a job poorly, breaking tools or pretending not to understand orders.'],
        ['What caused the labour shortage that led the owners to bring in Chinese workers after the war?', 'Many Black workers refused to return after the owners cut wages.'],
        ['Put the wage decision, the arrival of Chinese labour and the white miners’ protest into chronological order.', 'Owners cut Black unskilled workers’ wages in 1902. Chinese labourers were brought in to fill the shortage. White miners struck in 1907.'],
        ['From which decade did white British workers’ early efforts to form unions begin, according to the lesson?', 'The 1880s.'],
        ['Why did organising in large groups help workers win demands?', 'They could press for better conditions together and have more influence than individuals acting alone.'],
        ['Which industry explains why the settlement of Johannesburg grew in the first place?', 'Gold mining on the Witwatersrand.'],
        ['What was the political status of the Transvaal at the time gold was discovered in 1886?', 'It was a Boer republic.'],
        ['How did the status of the Transvaal change in 1910?', 'It became a province of the Union of South Africa.'],
        ['What political change came before Johannesburg became part of Gauteng in the new provincial arrangement?', 'South Africa became a democracy in 1994.']
    ];

    const choices = ([q, options, a, hint]) => ({ q, options, a, ...(hint ? { hint } : {}) });
    const content = {
        spin: {
            definitions: definitions.map(([q, a]) => ({ q, a })),
            terms: terms.map(([a, q]) => ({ q, a })),
            multipleChoice: spinQuestions.map(([q, options, answer]) => ({ q, options, a: options[answer] })),
            trueFalse: trueFalse.map(([q, correct, exp]) => ({ q, options: ['True', 'False'], a: correct ? 'True' : 'False', exp }))
        },
        memory: {},
        memoryTitles: {},
        drag: {},
        dragTitles: {},
        snake: {},
        snakeTitles: {},
        millionaire: millionaire.map(choices),
        jeopardy: jeopardy.map(([q, a]) => ({ q, a }))
    };
    sections.forEach(({ title, memory, drag, snake }, index) => {
        const number = index + 1;
        content.memoryTitles['topic' + number] = title;
        content.memory['topic' + number] = memory.flatMap(([term, meaning], pair) => [
            { id: pair + 1, text: term }, { id: pair + 1, text: meaning }
        ]);
        content.dragTitles['unit' + number] = title;
        content.drag['unit' + number] = drag.map(([item, match]) => ({ item, match }));
        content.snakeTitles['game' + number] = title;
        content.snake['game' + number] = snake.map(choices);
    });
    return content;
})();
