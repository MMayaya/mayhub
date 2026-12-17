'use strict';

// Based on Factors Affecting Development.pdf, including its trade illustration.
window.MayGrade9Term2Content = (() => {
    const definitions = [
        ['Colonialism', 'Past control of weaker countries by more powerful countries.'],
        ['Colony', 'A territory controlled by another country that could be used for resources and labour.'],
        ['Independence', 'The end of outside colonial control, which did not automatically undo economic difficulties.'],
        ['Resource extraction', 'Taking resources out of a place, the purpose the lesson gives for much colonial infrastructure.'],
        ['Cheap labour', 'Work obtained at low cost, one of the uses made of colonised countries.'],
        ['Trade imbalance', 'A trading relationship in which the countries do not benefit equally.'],
        ['Raw materials', 'Resources sold before they are processed into finished products. The lesson describes these exports as often cheaper.'],
        ['Finished goods', 'Products ready to use or sell. The example describes them as often more expensive than raw materials.'],
        ['Import', 'Goods bought from a foreign market and brought into the home country.'],
        ['Export', 'Goods sold to a foreign market and sent to another country.'],
        ['Economic dependence', 'Relying on stronger economies, as the lesson describes in its discussion of unfair trade.'],
        ['Industrial development', 'The development of industries and their capacity to produce goods.'],
        ['Efficiency', 'Getting more from the resources used to do a task, one benefit of advanced technology in the lesson.'],
        ['Workforce', 'The people available to work in an economy. The PDF explains how disease can reduce it.'],
        ['Productivity', 'How much work people are able to do. The lesson links it to both health and education.'],
        ['Unskilled labour', 'Work or workers without the skills needed for more skilled jobs.'],
        ['Innovation', 'Developing or applying new ideas, something limited by low education levels in the PDF.'],
        ['Political stability', 'A situation in which a country has a stable and effective government.'],
        ['Infrastructure', 'Facilities that support economic and daily activity. The lesson discusses why they were built and how conflict can damage them.'],
        ['Development gap', 'The difference in development between countries, which unequal trade and uneven access to technology can widen.']
    ];

    const terms = [
        ['Colonising countries', 'Where was wealth taken from colonies in the historical example?'],
        ['Poverty after independence', 'What problem could remain even after foreign political control ended?'],
        ['Foreign market', 'Where are imported goods bought and exported goods sold in the trade illustration?'],
        ['Duties, taxes and fees', 'Which kinds of charges does the illustration associate with inbound cargo?'],
        ['Export declarations', 'What does the illustration say exporters file after completing export paperwork?'],
        ['Lower trade earnings', 'What financial outcome does the comparison associate with selling cheaper raw materials?'],
        ['Modern technology', 'What kind of equipment and capability is often harder for developing countries to access?'],
        ['Global competition', 'What do countries struggle with when they lack up-to-date production technology and need to sell goods internationally?'],
        ['More jobs', 'What employment benefit does the lesson associate with stronger technology and production?'],
        ['High death rates', 'What population health outcome is listed alongside lower productivity?'],
        ['Healthcare spending', 'Which item in a government budget goes up when it must respond to widespread illness?'],
        ['Development projects', 'What may receive less money when a government has to spend more on healthcare?'],
        ['Literacy rates', 'What education measure does the presentation explicitly link to faster development?'],
        ['Job opportunities', 'What can someone gain more of through education, before actually finding work?'],
        ['High unemployment', 'What term describes the employment problem linked to low education when many people who want jobs cannot find them?'],
        ['Cycle of poverty', 'What pattern can continue as limited skills, unemployment and weaker growth reinforce one another?'],
        ['Long-term planning', 'What can an effective government do when it can make plans beyond short-term problems?'],
        ['Investment', 'What can stable governments attract from people or organisations deciding where to commit money?'],
        ['Conflict and corruption', 'Which two problems does the lesson link to an unstable government?'],
        ['Insecurity', 'What loss of safety can people experience alongside poverty when political instability persists?']
    ];

    // Rows put the correct answer first. The converter varies its display position.
    const spinChoice = [
        ['Why could colonial rule benefit one country while leaving another poorer?', 'Resources, labour and wealth were used to benefit the colonising country.', 'Both countries kept an equal share of the wealth.', 'The poorer territory decided how wealth abroad would be spent.', 'Colonies kept full control over all goods they produced.'],
        ['Which question would help explain the design of a road built mainly for extraction?', 'What resource was the road intended to help remove?', 'How many kinds of education did the road provide?', 'What title was given to the country after independence?', 'What kind of finished product did every person buy?'],
        ['Which description best matches the lesson’s comparison of exports?', 'Developing countries often sell raw materials while developed countries sell finished goods.', 'Developing countries only sell finished goods, and developed countries never do.', 'The same types of goods are always sold at the same prices.', 'The lesson describes all goods sent abroad as imports.'],
        ['If a country buys finished goods from abroad, what is that transaction from the buyer’s point of view?', 'An import', 'An export', 'A form of employment', 'A type of industrial machinery'],
        ['Which follow-on problem does the PDF link to weaker earnings from trade?', 'Greater dependence on developed countries', 'Equal gains from trade', 'More investment in every development project', 'Guaranteed access to new technology'],
        ['What does technological efficiency help explain at a factory?', 'Why advanced machinery can help it produce more effectively', 'Why none of its goods can be sold abroad', 'Why the price received for raw materials must always rise', 'Why the factory no longer needs any skilled workers'],
        ['Why is lack of access to modern machines a challenge in world markets?', 'Other producers can make goods more efficiently and in greater quantities.', 'The goods of each country must sell at the same price regardless of production.', 'Factories without machinery can always produce the most.', 'The lack of technology gives a country more resources for healthcare by itself.'],
        ['How can healthier people contribute to economic development?', 'They can work more effectively.', 'They no longer need job opportunities.', 'Their work automatically becomes a foreign export.', 'Their national output can be measured by death rates alone.'],
        ['Which combination makes poor health a double pressure on an economy?', 'A smaller workforce and more government spending on healthcare', 'More workers and more money for development projects', 'Less demand for care and higher worker productivity', 'Fewer health costs and guaranteed faster growth'],
        ['Which process does the lesson say education can support besides getting a job?', 'Producing more effectively at work', 'Making a raw-material export an import', 'Removing political control by itself', 'Replacing the need to plan development'],
        ['How does limited education affect efforts to develop new ways of working?', 'It can limit innovation.', 'It guarantees greater production efficiency.', 'It increases the number of highly skilled workers straight away.', 'It automatically brings in investment.'],
        ['Why are unemployment and poverty linked in the low-education example?', 'Limited skills can restrict job prospects and leave people without earnings from work.', 'Poverty guarantees everyone a job.', 'Low education raises earnings in every industry.', 'Unemployment makes it easier for people to improve productivity.'],
        ['What can an effective government offer when people need to decide whether to invest?', 'The stability associated with long-term development plans', 'Proof that no country can experience conflict', 'A reason to avoid the country in every case', 'A guarantee that the country exports only high-priced goods'],
        ['Which consequence of conflict affects the physical facilities a country uses?', 'Infrastructure can be destroyed.', 'Literacy is used to price exports.', 'Inbound duties replace government plans.', 'All raw materials become finished goods.'],
        ['What behaviour from investors does the PDF associate with unstable conditions?', 'They avoid investing in places where instability creates uncertainty.', 'They always invest more in those places.', 'They stop considering political conditions altogether.', 'They transfer control of all infrastructure to government.'],
        ['Which statement connects two different factors in an explanation for slower growth?', 'Disease can reduce the workforce, while low education can limit workers’ skills.', 'Lack of schooling makes everyone healthier.', 'Trade imbalances and illness are both defined as foreign rule.', 'Good health guarantees finished goods will sell for more.'],
        ['Why does the PDF include both economic growth and quality of life?', 'Development factors affect what a country produces and how people live.', 'Every growth figure automatically describes people’s safety.', 'Quality of life describes only exports.', 'Growth and well-being are always unrelated.'],
        ['Which outcome suggests that an increase in output is helping people as well as factories?', 'More work becomes available as production grows.', 'Output rises but nobody can find work.', 'The shortage of skilled jobs worsens.', 'Growth is reported without any information about employment.'],
        ['Which example shows more than one obstacle to long-term projects?', 'Conflict damages facilities, and spending to deal with illness leaves less money available.', 'Skills improve and healthier workers produce more.', 'An effective government attracts investment.', 'New equipment makes factories more efficient.'],
        ['A former colony begins trading on its own but keeps selling cheap resources. What two lenses help explain its position?', 'The effects of colonial extraction and the unequal benefits of present trade', 'Health spending and the age of each member of the workforce', 'Literacy and the design of a classroom alone', 'Political stability and the paperwork for incoming goods alone']
    ];

    const trueFalse = [
        ['The PDF treats development differences as the result of several factors working together.', true, 'It covers history, trade, technology, health, education and politics.'],
        ['Colonial control is described as control of stronger countries by weaker ones.', false, 'The lesson gives the direction of power the other way round.'],
        ['Cheap labour and access to raw materials helped make colonies useful to colonising powers.', true, 'The lesson lists both resources and labour.'],
        ['The main purpose given for colonial infrastructure was to improve the lives of the local population.', false, 'The emphasis in the presentation is on removing resources.'],
        ['The loss of wealth during colonial rule could leave difficulties long after political independence.', true, 'The lesson says many former colonies still faced development problems.'],
        ['Buying goods abroad and bringing them into the country is classified as exporting in the illustration.', false, 'Goods coming into the home country are imports.'],
        ['The illustrated definition of an export involves selling to a buyer in a foreign market.', true, 'The products are sent out of the home country.'],
        ['The trade comparison shows developing countries benefiting more because raw materials are usually the more expensive exports.', false, 'The comparison presents raw materials as cheaper than finished goods.'],
        ['Improved technology can affect both the amount produced and how efficiently it is produced.', true, 'The technology slides list production and efficiency.'],
        ['The PDF says lack of technology makes it easier for a country to compete globally.', false, 'It makes global competition harder.'],
        ['Disease can affect an economy by reducing the number of people available to work.', true, 'A reduced workforce is one impact of poor health.'],
        ['More government spending on healthcare necessarily leaves more money for other development projects.', false, 'The PDF describes a possible reduction in funds for those projects.'],
        ['The education slides associate better skills and schooling with stronger employment prospects.', true, 'Educated people are described as having better job opportunities.'],
        ['Low education is shown as a reliable way of increasing innovation.', false, 'The lesson associates low education with limits on innovation.'],
        ['A country with high literacy rates is described as more likely to develop faster.', true, 'The connection is part of the education factor.'],
        ['Political stability is defined in the lesson as a situation in which governments cannot make longer-term plans.', false, 'A stable, effective government can plan long-term development.'],
        ['Political instability can make life less secure for people, not just affect growth figures.', true, 'The effects include poverty and insecurity.'],
        ['The infrastructure effect described for conflict is that public facilities automatically become stronger.', false, 'Conflict can destroy infrastructure.'],
        ['Dependence on other countries and weak economic growth are both listed as effects of unfair trade.', true, 'The lesson connects both to a wider development gap.'],
        ['The PDF concludes that lack of education is the sole explanation for uneven development worldwide.', false, 'The summary includes five other factors alongside education.']
    ];

    const sections = [
        {
            title: 'Colonialism and Unequal Trade',
            memory: [
                ['Raw materials', 'One reason colonial powers used the territories they controlled'],
                ['Low-cost workers', 'The other major benefit for colonial powers listed with raw materials'],
                ['Wealth taken abroad', 'What happened to the proceeds instead of building wealth where it was extracted'],
                ['Independent but still struggling', 'How many countries were described after colonial rule ended'],
                ['Goods moving in', 'Direction shown for an import in the trade illustration'],
                ['Goods moving out', 'Direction shown for an export in the trade illustration'],
                ['Higher-priced products', 'The finished exports associated with developed countries'],
                ['Relying on stronger economies', 'An effect of unequal gains from trade']
            ],
            drag: [
                ['Outside power controls a weaker territory', 'The more powerful country can direct where resources and wealth go.'],
                ['A transport route serves extraction', 'Its purpose differs from developing services for local people.'],
                ['Cheaper resources are sold abroad', 'The lower export prices leave less money coming in from trade.'],
                ['A country buys and brings goods into its market', 'The illustration treats cargo moving in as imports.']
            ],
            snake: [
                ['Why did obtaining political independence not erase the economic legacy of colonialism?', 'The newly independent countries could be left with weak economies.', 'Their governments automatically regained all the wealth taken abroad.', 'Colonial facilities were guaranteed to meet every local need.', 'Independence immediately gave all countries equal earnings from trade.'],
                ['Which difference in power does the definition of colonialism emphasise?', 'A powerful country controlled a weaker one.', 'Countries had equal control over each other.', 'Countries exchanged finished goods without any control.', 'The weaker country directed the stronger country’s government.'],
                ['A seller sends products abroad and the buyer brings them into its home market. What are the goods for the seller?', 'Exports', 'Imports', 'Foreign investment in the seller’s government', 'Public infrastructure'],
                ['What makes the comparison between raw materials and finished goods an example of unequal benefits?', 'The two groups of countries tend to earn different amounts from the kinds of goods they sell.', 'The two types of goods always bring the same return.', 'Both countries receive the same reward from every sale.', 'Exporters can be identified only by where goods are unloaded.'],
                ['Which effect describes economic weakness becoming prolonged rather than a problem with one shipment?', 'Continued reliance on developed countries', 'Paying the charges on one shipment', 'Filing one export declaration', 'Selling one piece of equipment'],
                ['How does the PDF use the trade comparison to help explain a wider development gap?', 'Lower trade earnings and dependence can slow growth in poorer countries.', 'Selling cheaper resources ensures poorer countries grow faster than richer ones.', 'The two types of exporters must earn equal amounts over time.', 'Income from trade has no effect on economic strength.'],
                ['What would a learner misunderstand by describing colonial infrastructure as proof of a strong local economy?', 'The facilities could have been built to remove resources rather than broaden local development.', 'All facilities anywhere in a country automatically improve local services.', 'The lesson says every facility was built only after independence.', 'Infrastructure was unrelated to how a colony’s resources were used.']
            ]
        },
        {
            title: 'Technology and Industrial Development',
            memory: [
                ['Advanced machines', 'Equipment the lesson associates with developed industries'],
                ['Industrial production', 'Making goods, as the factory illustrations show'],
                ['Greater output', 'Producing more goods with better technology'],
                ['Greater efficiency', 'Working more effectively with the equipment available'],
                ['Employment growth', 'A possible increase in jobs as industries improve'],
                ['Faster economic growth', 'A wider outcome linked to better production and employment'],
                ['Limited access to equipment', 'Obstacle the lesson identifies for many developing countries'],
                ['Difficulty competing globally', 'Disadvantage for industries without modern technology']
            ],
            drag: [
                ['Robotic machinery shown around a vehicle body', 'A visual example of modern technology in industry.'],
                ['Workers can make more goods', 'An increase in the amount of production.'],
                ['A process runs more effectively', 'An improvement in efficiency rather than only a count of items.'],
                ['Some countries obtain machinery others lack', 'Different production capacity can widen the gap between them.']
            ],
            snake: [
                ['Which item in the factory pictures represents technology rather than the product being made?', 'A robotic arm used to work on a car body', 'The car body being assembled', 'A completed car as a finished good', 'The money made from an eventual sale'],
                ['What two factory outcomes does the PDF mention together when explaining the value of advanced industry?', 'More production and better efficiency', 'Less production and fewer skills', 'More conflict and corruption', 'Higher costs of healthcare and more disease'],
                ['Which instruction would give a team evidence about production rather than about efficiency?', 'Count how many goods were made.', 'Ask how smoothly the production process ran.', 'Check the relationship between the work used and the result.', 'Compare how effectively the equipment was used.'],
                ['Which finding would help connect an improvement inside a factory to growth outside it?', 'Industry produces more goods and creates additional employment.', 'The new technology has no effect on what is produced or who works there.', 'The factory needs more time and outputs less.', 'The workers become less productive because no equipment is available.'],
                ['Suppose two producers sell similar goods. Which difference does the PDF identify as a possible advantage in competition?', 'Access to modern machinery that can make production more efficient', 'Access to fewer ways to produce the same goods', 'A requirement to depend entirely on buyers abroad', 'A lack of any plan for education or innovation'],
                ['What can widen if one country’s technology improves while another continues to lack access?', 'The difference in their capacity to develop', 'The direction of every shipment', 'The number of governments controlling each country', 'The share of goods classified as imports worldwide'],
                ['If a factory increases output, what separate evidence should you look for before claiming it created jobs?', 'An increase in employment', 'A new name for its machinery', 'The number of imports delivered to another country', 'A decline in the number of goods it makes']
            ]
        },
        {
            title: 'Health, Welfare and Education',
            memory: [
                ['A healthy workforce', 'People better able to contribute effectively at work'],
                ['Disease', 'A cause of fewer workers being available'],
                ['Low productivity', 'A work outcome associated with poor health'],
                ['More money for care', 'Pressure on government finances in the health example'],
                ['Better job prospects', 'A benefit of education for an individual'],
                ['High literacy', 'An education measure associated with faster development'],
                ['Limited skills', 'A disadvantage for the workforce when education levels are low'],
                ['Little innovation', 'One way poor education can hold back economic growth']
            ],
            drag: [
                ['Illness keeps people from working', 'The economy loses part of its available workforce.'],
                ['Health costs rise', 'Some development projects could have less funding.'],
                ['Education improves workplace skills', 'People have a better chance of finding jobs and working productively.'],
                ['Low education lasts for years', 'Weak employment and growth can help poverty persist.']
            ],
            snake: [
                ['If a disease reduces the workforce, which outcome changes directly?', 'How many people are available to work', 'The price category of every exported product', 'Which side pays charges on imports', 'Which country first controlled the territory'],
                ['What would show that an economy benefited because its workers became healthier?', 'The people at work were able to work more effectively.', 'The workforce became less able to contribute.', 'Employment was measured only through tax on freight.', 'Education stopped having any effect on work.'],
                ['Which pair captures the difference between the health and budget effects of disease?', 'Fewer workers can contribute, and the government may have to spend more on care.', 'Low earnings from exports and higher import charges', 'More innovation and more jobs', 'More government stability and stronger buildings'],
                ['A worker already has a job. What advantage of education can still apply to them?', 'They can do their work more productively.', 'It matters only if they become unemployed.', 'They automatically receive a new trade contract.', 'They no longer benefit from any new skills.'],
                ['Which evidence is about learning rather than how many people are employed?', 'The literacy rate', 'Unemployment', 'The number of development projects', 'Government spending on hospitals'],
                ['Which obstacle to growth is about creating new ideas rather than the number of people working?', 'Limited innovation', 'Unemployment alone', 'A shrinking workforce due to illness', 'More taxes on incoming cargo'],
                ['Which chain fits the lesson’s explanation of a poverty cycle?', 'Low education, fewer skilled workers, poorer employment prospects and weaker growth', 'Higher literacy, more effective work and broader opportunities', 'Good health, a larger workforce and faster growth', 'Stable government, investment and better infrastructure']
            ]
        },
        {
            title: 'Political Stability and Connected Factors',
            memory: [
                ['Stable, effective government', 'The lesson’s description of political stability'],
                ['Plans extending into the future', 'A development task stable governments are better placed to carry out'],
                ['Confidence to invest', 'A reason stable government can attract funding'],
                ['Corruption', 'A governance problem listed with conflict'],
                ['Destruction of facilities', 'An effect of conflict on infrastructure'],
                ['Money kept away by instability', 'A consequence of investors avoiding an unstable country'],
                ['Poverty and insecurity', 'Two possible effects of instability on daily life'],
                ['Uneven development across countries', 'The overall pattern explained by the combined factors']
            ],
            drag: [
                ['Government has stability', 'It can make longer-term plans.'],
                ['Conflict breaks out', 'Roads or other infrastructure can be damaged.'],
                ['Investors are put off', 'One source of support for economic development is weaker.'],
                ['People live with greater insecurity', 'The effect appears in quality of life, beyond economic growth figures.']
            ],
            snake: [
                ['Which condition would support a project that needs years of consistent decisions?', 'A stable and effective government', 'Frequent conflict and corruption', 'Short-term funding uncertainty caused by unrest', 'Continued breakdown of infrastructure'],
                ['What impact of political instability refers to how the country is governed rather than to physical damage?', 'Corruption', 'Destroyed facilities', 'The number of products made in a factory', 'Taxes paid on inbound cargo'],
                ['Why might investor avoidance matter before a development project begins?', 'Fewer investors are willing to commit money in an unstable country.', 'Investor avoidance gives the country more money to begin projects.', 'It creates more jobs by itself.', 'It guarantees that damaged facilities are replaced immediately.'],
                ['Which example would help distinguish insecurity from weaker production?', 'People no longer feel safe, even before the amount produced is measured.', 'The country produces fewer goods and no information is collected about people’s safety.', 'A shipment is used to calculate a trading company’s earnings.', 'Factory tools are counted before a sale.'],
                ['If conflict destroys facilities, what happens to the country’s ability to develop through them?', 'Development can slow because the facilities are no longer available for use.', 'The destruction makes the same facilities more useful.', 'No public or economic activity depends on infrastructure.', 'Damaged infrastructure automatically attracts investors.'],
                ['Which combination could explain both stronger worker performance and more long-term planning?', 'Better health and political stability', 'Only more exports of raw materials', 'A history of resource extraction without any current economic evidence', 'A change in the cost of imports by itself'],
                ['Which answer explains why comparing only one factor is incomplete?', 'Countries can differ in several factors that affect growth and daily life at the same time.', 'Lack of technology is always the only cause of inequality.', 'All health conditions are a direct result of differences in trade.', 'A country’s historical experience determines every current decision on its own.']
            ]
        }
    ];

    const millionaire = [
        ['Which comparison distinguishes a historical influence from a present-day trading problem?', 'Past loss of wealth under colonial rule and lower earnings from selling cheaper exports', 'Both describe only the movement of goods into a country.', 'Both name the decision to spend more on healthcare.', 'Both refer only to whether a government attracts investment.', 'Compare what happened under outside control with what countries earn from trade.'],
        ['Why would a newly independent country need different facilities from those it inherited?', 'Routes built to extract resources might not meet the needs of the wider population.', 'Every facility built for extraction already met every local need.', 'Changing government transfers all buildings to trading partners.', 'Independence makes a country’s facilities unrelated to development.', 'Compare the reason the facilities were first built with the needs of people using them.'],
        ['What would a full account of colonial extraction explain besides which goods were taken?', 'Where the wealth from the activity went and how labour was used', 'Only the direction of trade after independence', 'The amount workers now spend on hospital care', 'Only when new technology was invented', 'Think about people and wealth as well as resources.'],
        ['If Country A sells machinery to Country B, how can both labels in the trade illustration apply to the same goods?', 'They are exports for A and imports for B.', 'They are imports for A and exports for B.', 'They are exports for both because the goods are finished.', 'They are imports for both because machinery comes from a factory.', 'Follow the goods from the seller to the buyer.'],
        ['How does the illustrated trade balance show the possibility of an imbalance without giving exact prices?', 'The two pans are at different heights.', 'The two pans show exactly the same height.', 'It gives the exact annual income of both countries.', 'It labels both pans as exports only.', 'Look for what the drawing’s unequal positions represent.'],
        ['Why is the fact that both countries sell something insufficient to show they benefit equally?', 'The kinds of goods and their prices affect the earnings on each side.', 'Any sale brings the same earnings regardless of selling price.', 'The label export guarantees equal gains.', 'Imports are always cheaper than raw materials.', 'The PDF compares the value of exports as well as their direction.'],
        ['Suppose a country starts selling some finished products instead of only cheaper materials. What change is plausible in the PDF’s comparison?', 'The finished goods could bring higher earnings than the unprocessed goods.', 'Every trade difference must grow larger.', 'The finished goods become imports even though the country sells them abroad.', 'Its dependence must increase because finished goods never sell at a higher price.', 'Use the price contrast in the lesson without assuming every sale is guaranteed.'],
        ['Which evidence would identify persistent dependence rather than one unequal sale?', 'The country continues to rely on developed economies while its own growth stays weak.', 'One shipment attracts a charge on arrival.', 'A particular load is sent to a foreign market.', 'One export declaration is filed.', 'Look for an ongoing relationship that affects development.'],
        ['Which example distinguishes the effect of machinery from the effect of education?', 'Machines can make a production process more efficient, while education can improve workers’ skills.', 'Both refer to the same type of machinery.', 'Education only changes import charges, while machinery changes literacy.', 'Machinery creates the conditions of political stability by itself.', 'Choose what changes at the workplace and what changes for the worker.'],
        ['Factory A makes as many goods as before but uses its resources more effectively. Which improvement can you recognise?', 'Efficiency can improve even before the number of goods rises.', 'Growth in output must already have occurred.', 'A country’s literacy has fallen because it produced the same amount.', 'No part of the production process has changed.', 'Do not confuse the amount produced with how the work is done.'],
        ['If a country gets access to a machine but has yet to use it in its industries, what part of the expected development chain is missing?', 'Evidence that access has changed the way goods are produced.', 'Evidence of the direction in which the machine was shipped.', 'Its inclusion in the list of goods that entered the country.', 'Whether reports now describe its raw materials as cheap.', 'Having equipment available comes before changing production.'],
        ['Which sequence best supports a claim that technology helps growth indirectly?', 'Better equipment improves production, and the larger industry can create more jobs and economic activity.', 'Machines reduce skills, so production slows and the country becomes stronger at selling goods.', 'Equipment eliminates the need for all workers, so every job opportunity automatically improves.', 'New machinery changes a country’s political system before it makes a single good.', 'Show how an improvement in production can spread through the economy.'],
        ['If trade depends on selling basic resources, why might better industrial technology matter for reducing that dependence?', 'It could help the country become more competitive in making and selling goods of its own.', 'It could make the country stop producing anything.', 'It would guarantee every foreign country stops selling finished goods.', 'It removes the distinction between exporting and importing.', 'Combine the export pattern with the effects of industrial capacity.'],
        ['Which evidence would let you distinguish a health problem within the workforce from a skills problem?', 'Fewer people are able to work because of disease, while others lack training or education.', 'Both are fully explained by the price of imported goods.', 'A health problem measures only whether workers can read.', 'A skills problem refers primarily to the amount spent on hospitals.', 'Ask what keeps people from contributing effectively in each case.'],
        ['Why could a district with healthy workers still have trouble expanding production?', 'A healthy workforce can work effectively, but the district may lack access to modern technology.', 'Health alone guarantees that all machinery is available.', 'The ability to work determines all trade earnings directly.', 'If people are healthy, investment and planning never matter.', 'Health is one factor among several.'],
        ['If poor health both reduces output and increases the cost of care, what separate developments should a report track?', 'Productivity or workforce participation, and what the government can still spend on projects', 'Only the prices of imported finished goods', 'Only how many factories use robots', 'Only the level of schooling of investors', 'Separate what happens at work from what happens to public spending.'],
        ['Which investment would address a problem of too little innovation at its source in the education example?', 'Supporting education so more people develop skills to improve how work is done.', 'Making skilled people unavailable to companies.', 'Replacing learning with more spending on cargo duties.', 'Treating a lack of training as a rise in innovation.', 'Link the obstacle to a factor that can change skills.'],
        ['What makes improved literacy relevant to a company seeking to produce goods more effectively?', 'Education helps build a more productive workforce.', 'Literacy measures how much the government pays to import goods.', 'Literacy shows exactly how much infrastructure conflict has destroyed.', 'Business efficiency is entirely separate from the skills of workers.', 'Use the PDF’s connection between education and productivity.'],
        ['Which change would interrupt one part of the education and poverty cycle?', 'Better education increases the opportunities people have to find paid work.', 'Reducing access to education immediately decreases poverty.', 'Unemployment increases while skills fall, so hardship ends.', 'Fewer skills ensure faster innovation.', 'Think about how changes in job prospects affect earnings from work.'],
        ['How could a country have access to modern equipment yet still struggle because of education?', 'The workforce may not have the skills needed to use opportunities in more productive industries.', 'Access to a machine automatically increases literacy in the whole country.', 'Equipment prevents skills from ever affecting productivity.', 'Education affects only the route raw materials follow to foreign buyers.', 'Look at the technology and the people working with it as separate factors.'],
        ['Which distinction explains how conflict can harm an economy even if no investor has left yet?', 'The destruction of infrastructure itself can slow production and development.', 'Production can only slow after investors leave.', 'Conflict can affect only foreign markets, never local facilities.', 'Facilities remain useful for every purpose after being destroyed.', 'Investor decisions are one effect. Physical loss is another.'],
        ['An investor is comparing two places with similar industries. Which evidence in the lesson could still make a difference?', 'Whether each government is stable enough to support long-term plans', 'Whether the two places spell the word industry the same way', 'Whether both countries have ever imported a product', 'Whether the places have matching names for their roads', 'Keep industry similar and compare the political factor.'],
        ['Which response addresses rebuilding and the ability to sustain a project afterwards?', 'Restore damaged infrastructure and improve the stability needed for long-term planning.', 'Replace all economic planning with a list of exports.', 'Rebuild without considering whether conflict could disrupt the work again.', 'Assume every unstable economy can attract funding without changes.', 'Think about what was lost and the conditions needed for continued work.'],
        ['Which result would best show that political stability is affecting both the economy and how people live?', 'Investment is more likely while people experience less insecurity.', 'One shipment is more costly and no conditions of daily life are assessed.', 'Factory equipment changes but people’s safety is ignored.', 'A new trade form is introduced without any information on jobs or stability.', 'Choose one sign of economic confidence and one of daily safety.'],
        ['What can instability change at the same time as unequal trade keeps earnings low?', 'Access to investment or the ability to preserve infrastructure', 'The direction that goods travel when they enter a country', 'The definition of all raw materials and finished goods', 'The difference between literacy and employment', 'Think of a political obstacle that could add to an economic one.'],
        ['Suppose equipment has improved but disease has affected many employees. What result should a planner consider?', 'Production gains could be limited if fewer people are able to work.', 'The quality of health no longer matters once a factory has equipment.', 'The effects of disease are measured solely by export paperwork.', 'Better technology means health costs must immediately fall.', 'A new production advantage can exist alongside a weaker workforce.'],
        ['Which comparison brings together two factors that affect public projects in different ways?', 'Poor health can redirect public money towards care, while conflict can destroy facilities the projects depend on.', 'Disease damages public finances only through the price of raw materials.', 'Conflict and poor health are both names for the same kind of import.', 'Both factors exist only in colonial settings.', 'Compare a budget effect with physical damage.'],
        ['What evidence would be most helpful for explaining a development gap between two economies with similar trade earnings?', 'Differences in access to machinery, health, education or political stability', 'Repeating the same trade figure under another heading', 'Using the sales price of one good to decide both countries’ overall position', 'Assuming the same earnings guarantee identical outcomes', 'Use other factors when trade earnings alone do not separate the two cases.'],
        ['Why should an explanation of colonialism and current development leave room for other causes?', 'The historical impact can persist while trade, technology, health, education and government also affect present outcomes.', 'Once colonial rule ends, it can never influence anything afterwards.', 'One experience of foreign rule makes every other difference irrelevant.', 'Independent countries must follow an identical path.', 'The summary lists history alongside five other factors.'],
        ['Which strategy makes the strongest use of the whole presentation when comparing two countries?', 'Check their historical starting points and present strengths in trade, production, people and government.', 'Choose a single condition and treat it as sufficient in all cases.', 'Assume each country uses the same technology and can raise the same money.', 'Compare the number of names on a map without looking at how people live.', 'Use historical and current evidence about both growth and well-being.']
    ];

    const jeopardy = [
        ['Which two outcomes does the introduction say the development factors influence?', 'Economic growth and quality of life.'],
        ['Name the six broad factors in the presentation’s summary.', 'Colonial history, trade, technology, health, education and political stability.'],
        ['After a colony became independent, what two things inherited from colonial times could still make development difficult?', 'For example, a weak economy and infrastructure aimed at removing resources instead of meeting local needs.'],
        ['How do cheap labour and the transfer of wealth describe two different advantages of colonial rule for the controlling country?', 'Cheap labour kept the cost of work down, while wealth gained from the colony was taken to the controlling country.'],
        ['Why might an account focused only on the date a colony gained independence miss the cause of later economic problems?', 'The date does not explain how wealth, local industries and infrastructure were affected during colonial rule.'],
        ['Which way does money for an imported product go relative to the goods in the illustration?', 'The buyer pays the foreign seller. The goods come into the buyer’s country.'],
        ['Which example concerns money paid on the arrival of goods rather than money earned from sales abroad?', 'The duties, taxes or fees shown for inbound cargo.'],
        ['How does the illustration distinguish the administrative tasks associated with incoming and outgoing goods?', 'It links incoming goods to duties, taxes and fees, and outgoing goods to completing paperwork and filing declarations.'],
        ['If two countries each sell the same number of units but one sells cheaper raw materials, what difference in earnings can follow?', 'The country selling the cheaper goods can earn less even though both sold the same number of units.'],
        ['What would a country need to change to sell more finished products rather than simply sending out more raw materials?', 'It would need stronger capacity in its industries to produce finished goods, including access to technology.'],
        ['Which pair of conditions in the lesson can keep the gap widening even while the countries continue to trade?', 'Weak growth in the poorer trading partner and continued dependence on developed countries.'],
        ['Give one clue that would help show more output from a production process and another that would point to greater efficiency.', 'More goods made shows the first. Using resources more effectively to make them shows the second.'],
        ['Explain how a production advantage at a factory could become a wider advantage for its country.', 'Better production can lead to more goods being sold, expanded employment and stronger growth.'],
        ['Why would the car assembly equipment pictured in the PDF be a useful example in a lesson about uneven technology?', 'It illustrates the advanced machinery some industries can use while others lack access to similar equipment.'],
        ['How can a difference in how effectively factories operate become an issue for the sellers of their products?', 'Businesses with better technology can produce more effectively, making it harder for others to compete.'],
        ['Which evidence about health would show harm to the population as well as harm to work output?', 'Higher death rates or disease alongside lower productivity or a smaller workforce.'],
        ['How might two areas have work available but differ in how much they can produce because of health?', 'One workforce may be healthier and able to work more effectively, while illness reduces the other’s ability to work.'],
        ['What happens to the choice between paying for care and funding projects if both must come from the same budget?', 'Higher healthcare costs can reduce the money immediately available for other development projects.'],
        ['Why would a very healthy workforce not, by itself, guarantee that businesses could compete with factories abroad?', 'They may still lack the modern machinery that lets other factories produce more efficiently.'],
        ['What would you look for to tell whether poor health affected the number of workers or the work done by those who remain?', 'Look separately at who is still able to work and at the productivity of those still working.'],
        ['Which benefit of education applies to an individual looking for work, and which applies to their employer after hiring them?', 'The individual has better job prospects, and education can also improve productivity at work.'],
        ['Explain how fewer skilled workers can affect the ability to try new ways of producing goods.', 'The shortage of skills can limit innovation, which makes it harder to develop or adopt better ways to work.'],
        ['What two pieces from the low-education example would help explain why poverty can last beyond a single year?', 'For example, lasting unemployment and limited innovation or weak economic growth.'],
        ['If fewer people are unemployed but skills remain limited, why is the change still only partial?', 'More people may have work, while limited skills can still hold back productivity and innovation.'],
        ['How can a higher literacy rate and a new job measure tell you different things?', 'Literacy gives evidence about education. Job numbers show how many work opportunities are available or taken up.'],
        ['What similarities between the health and education factors explain why both belong in a discussion of production?', 'Health helps people to work effectively, and education improves skills and productivity.'],
        ['What two abilities of a stable government make it easier for development to continue over time?', 'It can plan for the long term and attract investment.'],
        ['What would show that a conflict is harming daily life in addition to facilities?', 'Evidence of rising poverty or insecurity among people alongside damage to infrastructure.'],
        ['Why is corruption mentioned under political stability rather than as a type of product countries trade?', 'It is a problem of government that the lesson links to political instability.'],
        ['Explain one reason stability can matter to an investor even before a factory has reopened.', 'Investors are more likely to avoid an unstable country. A stable government can support plans over time.'],
        ['Which two problems could remain after damaged facilities are repaired if political instability continues?', 'For example, investors may still stay away and people may continue to face poverty or insecurity.'],
        ['How do conflict and colonial extraction affect infrastructure in different ways?', 'Conflict can destroy facilities. Under colonialism facilities could be built chiefly to remove resources.'],
        ['Which factor affects a government’s ability to attract funding, and which affects the skill level of people its projects employ?', 'Political stability affects investment. Education helps develop the workforce’s skills.'],
        ['If export earnings pick up, name one political and one social problem that could still slow development.', 'For example, conflict or instability as a political problem, and widespread illness or low education as a social one.'],
        ['Why is a factory improvement a different starting point for growth from the improvement of healthcare?', 'The factory change can improve production directly. Healthcare helps by supporting the health and effectiveness of workers.'],
        ['What kind of conclusion would be premature if you knew only that a country had modern machines?', 'That the country must develop quickly in every respect. Other factors such as health, education and stability still matter.'],
        ['How might an education shortage and economic dependence reinforce each other in the lesson’s account?', 'Limited skills can hold back innovation and industry, making it harder to compete and reduce reliance on stronger economies.'],
        ['What evidence would help you separate the immediate effects of conflict from a longer-term effect on economic growth?', 'Look for destroyed facilities and insecurity first, then consider whether investment and development continue to slow.'],
        ['Which two sets of information would help decide whether weak growth was linked mainly to trade or to education?', 'Compare the types of exports and earnings from trade with the workforce’s skills, literacy or employment evidence.'],
        ['Why should a comparison consider more than whether two countries are described as rich or poor?', 'Those labels do not explain the historical and current conditions behind differences in growth and quality of life.']
    ];

    const toChoice = ([q, correct, first, second, third, hint], index) => {
        const options = [first, second, third];
        const a = index % 4;
        options.splice(a, 0, correct);
        return { q, options, a, ...(hint ? { hint } : {}) };
    };
    const content = {
        spin: {
            definitions: definitions.map(([q, a]) => ({ q, a })),
            terms: terms.map(([a, q]) => ({ q, a })),
            multipleChoice: spinChoice.map(toChoice).map(({ q, options, a }) => ({ q, options, a: options[a] })),
            trueFalse: trueFalse.map(([q, isTrue, exp]) => ({ q, options: ['True', 'False'], a: isTrue ? 'True' : 'False', exp }))
        },
        memory: {},
        memoryTitles: {},
        drag: {},
        dragTitles: {},
        snake: {},
        snakeTitles: {},
        millionaire: millionaire.map(toChoice),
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
        content.snake['game' + number] = snake.map(toChoice);
    });
    return content;
})();
