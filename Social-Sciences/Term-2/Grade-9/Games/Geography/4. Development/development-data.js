'use strict';

// Based on Development.pdf. Chart questions provide the relevant 2020 values.
// GDP per capita exercises give learners hypothetical figures and use its formula.
window.MayGrade9Term2Content = (() => {
    const definitions = [
        ['Development', 'Improvement in people’s quality of life over time, including their ability to meet basic needs.'],
        ['Quality of life', 'How well people live day to day, considering services, safety and opportunities.'],
        ['Economic development', 'The aspect of development concerned with income, jobs and growth.'],
        ['Social development', 'The aspect of development concerned with health, education and well-being.'],
        ['Environmental development', 'The aspect of development concerned with using resources sustainably.'],
        ['GDP', 'The total value of goods and services produced within a country.'],
        ['GNP', 'The measure of national production that the PDF describes as including income from abroad.'],
        ['GDP per capita', 'An average calculated by dividing GDP by the population.'],
        ['Human Development Index', 'A combined measure of health, education and standard of living.'],
        ['Gini coefficient', 'A measure of how evenly or unevenly income is distributed within a country.'],
        ['Life expectancy', 'The average number of years a person can expect to live.'],
        ['Infant mortality rate', 'Deaths of babies under one year old per 1,000 live births.'],
        ['Literacy rate', 'A measure of how many people can read and write, listed under education.'],
        ['Resource management', 'Using resources such as water, minerals and forests efficiently and sustainably.'],
        ['Pollution control', 'Reducing pollution to protect the quality of air, water and soil.'],
        ['Biodiversity conservation', 'Protecting the variety of plants, animals and other living things in ecosystems.'],
        ['Climate change mitigation', 'Reducing greenhouse gas emissions to limit climate change.'],
        ['Renewable energy', 'Energy from sources such as sunlight, wind and flowing water that can reduce reliance on fossil fuels.'],
        ['Uneven development', 'A pattern where places develop at different levels rather than equally.'],
        ['Development gap', 'The difference between places with higher and lower levels of development.']
    ];

    const terms = [
        ['Clean water and food', 'Which two basic needs does the quality-of-life slide list together?'],
        ['Safe housing and sanitation', 'Which pair concerns living safely at home and having adequate sanitary conditions?'],
        ['Security and safety', 'Which quality-of-life category describes protection from danger?'],
        ['Job opportunities', 'What can education improve by opening up more chances to find work?'],
        ['Infrastructure', 'What do transport facilities such as the roads pictured on the benefits slide illustrate?'],
        ['Income from abroad', 'What extra source of income does the GNP description explicitly include?'],
        ['Population', 'What is the denominator in the GDP per capita formula shown in the PDF?'],
        ['0 to 1', 'What scale is given for the Gini coefficient?'],
        ['Live births', 'What is the group of 1,000 used as the reference for the infant mortality rate?'],
        ['Years of schooling', 'Which education measure uses the length of time people spend at school?'],
        ['Standard of living', 'Which HDI component is listed alongside health and education?'],
        ['Moderate access', 'What level of access to services does the PDF associate with the middle development category?'],
        ['Future generations', 'Who should still have resources available if natural resources are used sustainably?'],
        ['Greenhouse gas emissions', 'What releases does the climate change slide say strategies should reduce?'],
        ['Fossil fuels', 'What does the presentation say solar, wind and hydroelectric power can reduce reliance on?'],
        ['Soil erosion', 'Which loss of soil does the presentation list among the impacts environmental protection can help prevent?'],
        ['Fertile soil', 'Which service provided by healthy ecosystems helps support activities that rely on productive land?'],
        ['Europe and North America', 'In which two regions does the overview say high development is common?'],
        ['Africa and parts of Asia', 'Where does the broad overview say low development is common?'],
        ['Equitable', 'The overlap diagram uses “Bearable” for social with environment and “Viable” for economy with environment. What label does it give the social and economic overlap?']
    ];

    // Each row lists the correct answer first for review. Its display position is set below.
    const spinChoice = [
        ['Two countries earn similar incomes, but only one reliably provides water and safe housing. What does this show?', 'Income alone cannot tell us whether people live equally well.', 'Their quality of life must be the same.', 'Water and housing are measures of GDP only.', 'The country with poorer housing must have the higher income.'],
        ['Which improvement is most directly a healthcare outcome?', 'More people can receive treatment when ill.', 'The total value of goods produced rises.', 'Income from abroad accounts for a larger share.', 'A country installs more wind turbines.'],
        ['Which activity fits the economic aspect most clearly?', 'Creating jobs and increasing production', 'Providing healthcare and education', 'Conserving plants and animals', 'Protecting the quality of air and soil'],
        ['The PDF labels the pairwise overlaps Bearable, Viable and Equitable. What label does it give to the point where all three aspects are combined?', 'Sustainable', 'Bearable', 'Viable', 'Equitable'],
        ['How could development statistics be useful before a government spends money on a programme?', 'They can help identify the problem the programme should address.', 'They show every solution will succeed.', 'They eliminate the need to compare access to services.', 'They prove income is already shared equally.'],
        ['Which activity belongs in GDP according to the distinction on the economic indicators slide?', 'Goods and services produced inside the country', 'Income abroad regardless of where production took place', 'A tally of years of schooling', 'A count of infant deaths per 1,000 births'],
        ['If total GDP stays the same while population increases, what happens to GDP per capita by the formula shown?', 'It decreases.', 'It increases.', 'It stays the same.', 'It becomes the Gini coefficient.'],
        ['What could a high GDP suggest without proving that every person is doing well?', 'A high level of economic output', 'An equal distribution of income', 'Universal access to safe sanitation', 'A low infant mortality rate in all areas'],
        ['Which indicator would you consult if you wanted to know whether a large average income was shared evenly?', 'Gini coefficient', 'GDP alone', 'Years of schooling', 'National production including income from abroad'],
        ['A report lists 6 deaths under age one per 1,000 live births. Which indicator does it report?', 'Infant mortality rate', 'Life expectancy', 'Literacy rate', 'Gini coefficient'],
        ['Which clue is most relevant to interpreting a high life expectancy in the lesson?', 'Good healthcare and access to food and water', 'Strong dependence on fossil fuels', 'A high value of production abroad by itself', 'The number of forests alone'],
        ['How does the HDI give a broader description than looking only at income?', 'It brings health and education into the comparison as well.', 'It measures only a country’s income from abroad.', 'It counts the money each individual actually receives.', 'It measures only environmental protection.'],
        ['What could a low development ranking indicate in the slide’s classification?', 'Limited access to basic services', 'High income, long life expectancy and good education', 'That all income is shared equally', 'That everyone has the same level of schooling'],
        ['Which action would tackle the problem of pollution most directly?', 'Reduce contamination of air, water or soil.', 'Count all goods and services produced in the country.', 'Compare the length of schooling in two regions.', 'Calculate how evenly households receive income.'],
        ['Which pair links a change in energy sources to its intended effect?', 'Use solar or wind power to reduce dependence on fossil fuels.', 'Use more fossil fuels to measure conservation.', 'Count land resources to calculate the number of jobs.', 'Use a literacy survey to cut air pollution directly.'],
        ['Which action would protect biodiversity rather than simply raise output?', 'Protect a variety of plants and animals in their ecosystems.', 'Produce more goods without checking the effect on species.', 'Raise average GDP without monitoring the environment.', 'Count existing school days.'],
        ['Why does the PDF link healthy ecosystems to both well-being and economic activity?', 'Clean water, air and fertile soil matter for daily life and productive activities.', 'Economic activity has no connection to natural resources.', 'Their only function is to measure life expectancy.', 'They guarantee an equal income in every country.'],
        ['Which example fits the PDF’s description of a country with a higher development level?', 'Good healthcare and education alongside stronger infrastructure', 'High unemployment alongside limited access to services', 'Very little infrastructure and higher poverty', 'Very low access to basic services'],
        ['What does the global pattern of development show at the scale of world regions?', 'Development levels are uneven across regions.', 'Every country in a region has an identical level.', 'Development levels depend only on whether countries are near the coast.', 'Regional differences disappear when schools are measured.'],
        ['Which plan would help you decide whether people’s lives have improved over several years?', 'Compare income, health and education evidence across those years.', 'Check a single high income number from one year.', 'Look only at the names of the regions.', 'Assume production growth and improvement in services are identical.']
    ];

    const trueFalse = [
        ['Meeting basic needs is part of development in the presentation.', true, 'The definition also includes health and education.'],
        ['People with similar incomes must have the same daily living conditions.', false, 'Quality of life can differ at similar income levels.'],
        ['Education and healthcare are linked to the social aspect.', true, 'The social aspect focuses on these services and on well-being.'],
        ['Environmental development is defined as using resources as quickly as possible.', false, 'Its focus is sustainable use.'],
        ['Reducing poverty and inequality is listed among the benefits of development.', true, 'The presentation also links development to better living standards.'],
        ['The purpose of collecting development data is only to put countries in order.', false, 'Measurement also helps identify problems, plan solutions and track improvement.'],
        ['The GDP per capita formula divides a production figure by the number of people.', true, 'The formula on the slide uses real GDP and population.'],
        ['GDP per capita tells you the amount every person actually gets.', false, 'It gives an average, without showing how income is distributed.'],
        ['The development indicators include a measure of income inequality.', true, 'The Gini coefficient measures how evenly income is distributed.'],
        ['The infant mortality indicator covers all children up to school age.', false, 'The indicator covers deaths under one year of age.'],
        ['The education slide lists both literacy and time spent at school.', true, 'It includes literacy rate and years of schooling.'],
        ['The HDI counts natural resources instead of including health.', false, 'Life expectancy represents its health component.'],
        ['Clean air is listed as a benefit of healthy ecosystems.', true, 'The presentation also lists clean water and fertile soil.'],
        ['Pollution control is limited to keeping water clean.', false, 'It also targets air and soil quality.'],
        ['The PDF lists hydroelectric power among the renewable sources.', true, 'Solar and wind are also listed.'],
        ['Protecting the environment during growth makes deforestation inevitable.', false, 'Balancing protection with development helps prevent deforestation and other damage.'],
        ['Good education and long life expectancy are listed together in the high development category.', true, 'Higher income is also part of that description.'],
        ['The middle development category is described as having no access to services.', false, 'It is described as having moderate access.'],
        ['High poverty and unemployment appear in the developing-country profile.', true, 'The slide also mentions less developed infrastructure and limited access to services.'],
        ['The global development pattern means every country in a named region has the same level.', false, 'The slide names broad patterns and the lesson describes uneven development.']
    ];

    const sections = [
        {
            title: 'Quality of Life and the Three Aspects',
            memory: [
                ['Quality of life over time', 'What development aims to improve'],
                ['Clean water and food', 'Two essentials needed by households'],
                ['Safety and security', 'How protected people feel in daily life'],
                ['Education and healthcare', 'Two services that support social well-being'],
                ['Growth and employment', 'Two priorities for the economic aspect'],
                ['Sustainable resource use', 'Main concern of the environmental aspect'],
                ['Poverty reduction', 'A benefit that improves people’s ability to meet their needs'],
                ['Long-term stability', 'A goal beyond a short-lived increase in living standards']
            ],
            drag: [
                ['Opening a clinic', 'Increases access to healthcare.'],
                ['Improving a road network', 'Extends the infrastructure available to a community.'],
                ['Creating work and raising production', 'Addresses jobs and growth together.'],
                ['Providing safer housing with sanitation', 'Improves daily living conditions at home.']
            ],
            snake: [
                ['Which comparison would show progress in day-to-day quality of life even without an income figure?', 'More households now have safe housing and sanitation.', 'The place has a new name.', 'Its population is listed on a GDP formula slide.', 'The country’s GDP is written in larger print.'],
                ['What is a direct example of meeting a basic need?', 'People have enough clean water to use.', 'A graph shows the total population.', 'A report names several economic indicators.', 'A country appears in a larger map region.'],
                ['Which pair connects a part of social development with its intended benefit?', 'Education helps improve people’s job opportunities.', 'Forest conservation measures the average income.', 'Income from abroad directly measures sanitation.', 'GDP measures years spent at school.'],
                ['Which plan addresses the environmental aspect before resource supplies become a problem?', 'Manage the use of water and forests so supplies remain available.', 'Judge the surroundings only from income.', 'Replace the resource plan with a count of years of schooling.', 'Use a country’s rank as proof its resources are protected.'],
                ['What does social development consider besides what is earned?', 'Well-being and access to services', 'Only the value of exports', 'Only how many goods are made', 'The population used to divide GDP'],
                ['What would make better access to schools an example of progress over time?', 'More people can use education services than before.', 'Schooling is reclassified as a natural resource.', 'The average is reported without any earlier evidence.', 'Education is removed from the comparison.'],
                ['Which question would help a community assess access to jobs as part of its quality of life?', 'What chances do people have to find work?', 'How much income comes from abroad alone?', 'What is the title of the world map?', 'How many energy sources are on the list?']
            ]
        },
        {
            title: 'Economic and Social Indicators',
            memory: [
                ['Gross Domestic Product', 'Full name of the measure for production inside a country'],
                ['Gross National Product', 'Full name of the measure the lesson describes as including income from abroad'],
                ['GDP divided by population', 'Calculation for output per person'],
                ['Gini coefficient', 'Statistic for how evenly income is spread'],
                ['Under one year of age', 'Age limit included in the infant mortality indicator'],
                ['Life expectancy', 'Health measure expressed in expected years of life'],
                ['Literacy rate', 'Education indicator about reading and writing'],
                ['Population', 'Number of people by which the GDP figure is divided']
            ],
            drag: [
                ['Follow all production inside the country', 'Use a measure based on where the goods and services are produced.'],
                ['Include income from abroad in the economic comparison', 'Use the national measure described in the PDF.'],
                ['Compare two countries of different population sizes', 'An average per person can supplement the totals.'],
                ['Identify disparities within one country', 'Check how the income is distributed rather than relying on a single average.']
            ],
            snake: [
                ['Which numbers do you need to calculate GDP per capita using the displayed formula?', 'GDP and population', 'Literacy and infant deaths', 'Life expectancy and years of schooling', 'Fossil fuel use and forest area'],
                ['Why is GNP different from a measure concerned only with production inside the country, as described in the lesson?', 'It includes income from abroad.', 'It counts how many people can read.', 'It counts only goods made at home.', 'It tracks the age of every infant.'],
                ['Which question could a GDP figure answer most directly?', 'What is the value of the goods and services produced inside the country?', 'Is income shared evenly by every household?', 'How long can people usually expect to live?', 'What share of children can read?'],
                ['Two records report deaths among infants. What common reference makes their infant mortality rates comparable?', 'Deaths for every 1,000 live births', 'Deaths for every 1,000 residents of any age', 'Deaths for each year of schooling', 'Deaths for each unit of GDP'],
                ['What would the life-expectancy figure add to a dataset that already includes literacy?', 'An indicator of health rather than another measure of reading and writing', 'A second figure for how much the country produces', 'A measure of how fairly income is distributed', 'A count of deaths under one year old only'],
                ['Which comparison could report the same average income while still revealing a difference in distribution?', 'Compare GDP per capita alongside the Gini coefficient.', 'Compare two copies of the same GDP per capita figure.', 'Replace the income records with the number of years in the school year.', 'Read life expectancy twice.'],
                ['A learner puts “years of schooling” in the health column. Where should it go instead?', 'Education', 'Environmental resources', 'Production within national borders', 'Population size']
            ]
        },
        {
            title: 'Sustainable Use and the Environment',
            memory: [
                ['Water, minerals and forests', 'Examples listed for careful resource use'],
                ['Air, water and soil quality', 'What pollution control aims to protect'],
                ['Plants, animals and microorganisms', 'Examples of living things included in biodiversity'],
                ['Emissions reduction', 'A strategy for limiting climate change'],
                ['Solar, wind and hydroelectric power', 'Three renewable options the slide names'],
                ['Clean water from ecosystems', 'An environmental benefit for people and their activities'],
                ['Deforestation', 'Loss of forests that protection can help prevent'],
                ['Resources left for the future', 'An aim of managing natural resources sustainably']
            ],
            drag: [
                ['Monitor the way forests are used', 'Manage a resource so its use can continue in future.'],
                ['Keep contaminants out of water', 'Protect quality rather than just tracking the amount available.'],
                ['Protect areas that support many species', 'Conserve the variety of life in an ecosystem.'],
                ['Use more wind and solar energy', 'Reduce reliance on fossil fuels.']
            ],
            snake: [
                ['What is the difference between conserving biodiversity and measuring GDP?', 'One protects the variety of life. The other tracks the value of production.', 'Both count only the value of goods.', 'Both measure how many years people live.', 'Both focus on income from abroad.'],
                ['Which practical goal would fit a programme to control pollution in three different parts of the environment?', 'Keep air, water and soil cleaner.', 'Keep GDP, GNP and the population at the same value.', 'Track years in school, literacy and employment.', 'Measure income, education and life expectancy.'],
                ['What is the long-term reason to manage the use of natural resources?', 'People in the future should still be able to use them.', 'All resources should be used up before the next measurement.', 'Resource use should be excluded from development.', 'Current growth makes future supply irrelevant.'],
                ['What kind of pollution-related change does the climate mitigation example target?', 'Reducing greenhouse gas emissions', 'Raising income from abroad', 'Counting all newborns', 'Increasing the length of schooling'],
                ['The environmental illustration pairs a field of solar panels with a row of wind turbines. Which renewable source named in the text is absent from that pair?', 'Hydroelectric power', 'Solar power', 'Wind power', 'Fossil fuels'],
                ['What would concern someone looking at growth and environmental protection together?', 'Rising output accompanied by loss of forests and species', 'Better services while protecting air and water', 'More jobs alongside sustainable use of resources', 'Renewable energy replacing dependence on fossil fuels'],
                ['Which benefit of healthy ecosystems matters directly to farming in the example?', 'Fertile soil', 'Years of schooling', 'Income from abroad', 'The number of births counted in a health report']
            ]
        },
        {
            title: 'HDI, Country Profiles and Development Gaps',
            memory: [
                ['Health', 'HDI component represented by expected years of life'],
                ['Education', 'HDI component discussed using literacy and time at school'],
                ['Standard of living', 'HDI component concerned with living conditions'],
                ['High development', 'Profile with high income, long life expectancy and good education'],
                ['Medium development', 'Profile described in the slides as having moderate access to services'],
                ['Low development', 'Profile with limited access to basic services'],
                ['Developed-country profile', 'Generally strong infrastructure and good health and education systems'],
                ['Developing-country profile', 'Generally lower income and higher poverty and unemployment']
            ],
            drag: [
                ['Strong income but poor health services', 'Use more than one indicator before drawing a conclusion.'],
                ['A broader comparison than income alone', 'Include health, education and standard of living.'],
                ['Lower income and weaker infrastructure', 'A combination found in the developing-country profile.'],
                ['Different levels between countries', 'Evidence of a development gap.']
            ],
            snake: [
                ['Which broad tendency appears in the global overview?', 'High development is common in Europe and North America.', 'Every country with high development is in one city.', 'Africa and all of Asia have identical levels of development.', 'No region has any difference in development levels.'],
                ['What does a higher development level typically combine in the HDI slide?', 'High income, long life expectancy and good education', 'Only higher income than another country', 'Only greater use of mineral resources', 'Only more years of schooling with limited services'],
                ['Which setting most closely matches the middle classification in the PDF?', 'A place with moderate access to services', 'A place defined only by having low GDP', 'A place with no access to healthcare or education at all', 'A place identified only by its continent'],
                ['What is the point of checking access to services when comparing the two country profiles?', 'It shows a difference that accompanies the income comparison.', 'It makes the economic and social profiles identical.', 'Infrastructure automatically disappears from the comparison.', 'Access to services tells us how many goods were produced abroad.'],
                ['Which conclusion can you draw about two countries if their development levels differ?', 'They illustrate that development is uneven.', 'The lower-ranked country must have fewer natural resources.', 'Their people all experience identical conditions.', 'Their incomes must be distributed in the same way.'],
                ['If a report praises a country’s high production but says nothing about education, what is still missing for a fuller comparison?', 'Evidence about learning and access to schooling', 'A replacement for all health and income data', 'Information on one year of production only', 'A label for the global region alone'],
                ['Why should a map of global development be read as an overview?', 'It shows broad patterns while development can also vary locally.', 'It shows the same quality of life for each household in a region.', 'It describes only natural resources.', 'It guarantees that every country with the same label has exactly the same income.']
            ]
        }
    ];

    const millionaire = [
        ['Which change shows an improvement in more than one basic service?', 'More households have safe housing and access to clean water.', 'The country’s name is printed on a map.', 'The same GDP value appears in two reports.', 'A report gives only income from abroad.', 'Look for changes households would experience directly.'],
        ['A community’s income has stayed the same. Which other observation would still count as progress?', 'More families can get healthcare and education.', 'Income is entered twice in a report.', 'No information has been collected about services.', 'An older report is relabelled with a new title.', 'Development also includes the ability to use services.'],
        ['If the economic and environmental overlap is labelled “Viable”, which aspect would a plan still need to address to cover all three circles?', 'Social development', 'Economic development', 'Environmental development', 'GDP per capita as a separate aspect', 'Think about the circle that includes healthcare and education.'],
        ['Which improvement can reduce poverty now while also supporting future growth?', 'Better access to education and jobs', 'Measuring all outcomes with a single income figure', 'Using up resources without replacing them', 'Removing services from the development plan', 'Think of services and opportunities that matter over time.'],
        ['Suppose GDP is 480 million and the population is 4 million. What is GDP per capita using the PDF’s formula?', '120 per person', '484 per person', '1,920 per person', '4 per person', 'Divide the production figure by the population.'],
        ['Suppose GDP is 600 million for 3 million people in A and 500 million for 2 million people in B. Which comparison is correct?', 'A has higher total GDP, but B has higher GDP per capita.', 'A leads on both measures.', 'B leads on both measures.', 'The two places have the same GDP per capita.', 'Compare the totals first, then divide each by its population.'],
        ['If GDP rises while population stays the same, how does GDP per capita change?', 'It rises because more production is divided among the same number of people.', 'It falls because output increased.', 'It stays the same whenever the population stays the same.', 'It rises only when the population also grows.', 'Look at what changes in the numerator of the formula.'],
        ['Which economic question calls for GNP as it is presented in the PDF?', 'What figure includes income from abroad as well as the country’s production?', 'What is the expected length of a person’s life?', 'How are the country’s earnings distributed among people?', 'What is the population-adjusted value of production inside its borders?', 'Look for the reference to income earned abroad.'],
        ['When comparing a ratio expressed per 1,000 live births, what does a larger figure indicate?', 'More deaths of infants in relation to the number born alive', 'That each infant can expect to live more years', 'A higher level of school attendance', 'A larger average share of GDP', 'Read both the numerator and what the figure is measured against.'],
        ['In the PDF’s 2020 chart, India is shown at 70 years and Pakistan at 67. What is the difference?', '3 years', '7 years', '67 years', '137 years', 'Subtract the smaller expected lifespan from the larger one.'],
        ['The chart gives Canada and New Zealand 82 years, and Switzerland and Australia 83. Which statement is supported?', 'Two countries share each value, and the two values differ by one year.', 'All four countries have different figures.', 'Canada and Australia tie at 82 years.', 'The chart says these are the countries’ current figures.', 'Read the two pairs as equal values within each pair.'],
        ['The 2020 chart gives life expectancy of 77 for China and the USA, and 78 for the UAE. What can you conclude from those figures alone?', 'The UAE figure is one year higher, but the chart alone cannot rank overall development.', 'The UAE must score highest on every development indicator.', 'The USA must have lower literacy than China.', 'The countries have exactly the same standard of living.', 'The graph shows health information only.'],
        ['Which type of problem might a drop in life expectancy prompt planners to investigate?', 'Whether living conditions or access to healthcare, water and food have worsened', 'Whether the GDP formula should stop using population', 'Whether the dates of other countries’ reports have changed', 'Whether literacy should be counted as fossil-fuel use', 'Focus on the conditions the health slide associates with life expectancy.'],
        ['One record lists how many people can read and another gives time spent at school. Why use the two together?', 'They capture different evidence about education.', 'They are different names for the identical calculation.', 'They show the number of deaths under age one.', 'They provide all the information needed to measure income inequality.', 'Separate the skill people have from the length of schooling.'],
        ['A country’s GDP per capita rises, yet the distribution of income worsens. Which approach represents both changes?', 'Track growth in the average and separately report the change in the Gini coefficient.', 'Use the average to declare that the income distribution improved.', 'Replace both figures with a reading of life expectancy.', 'Ignore the distribution change because the average increased.', 'An average and a distribution are separate measures.'],
        ['Which statement shows the reason the PDF cautions against one indicator?', 'A high income figure can hide weak health services.', 'All environmental and social measures copy each other.', 'Every country with high income must have high education and good healthcare.', 'Indicators can never identify problems worth investigating.', 'Look for the specific example of a hidden weakness.'],
        ['Which three measurements address the components of HDI rather than three measures of the same component?', 'Life expectancy, education and a measure of standard of living', 'GDP, GNP and GDP per capita', 'Years of schooling, literacy and school attendance only', 'Water quality, soil quality and air quality only', 'Include one health, one education and one living-standard measure.'],
        ['Which plan keeps both the amount and quality of a water supply in view?', 'Use water carefully and reduce its contamination.', 'Measure only the volume and assume clean water will follow.', 'Monitor only GDP per capita and infer that water is safe.', 'Protect only income from abroad.', 'Combine sustainable use with pollution control.'],
        ['What would be gained by reducing both emissions and dependence on fossil fuels?', 'The plan addresses climate mitigation and the renewable energy goal.', 'It measures HDI without any income or health data.', 'It measures infant mortality directly.', 'It lets a country infer its fiscal output from years of schooling.', 'Connect two environmental objectives from the slides.'],
        ['Which programme deals with using a resource while also protecting life in the same area?', 'Manage forest use sustainably and conserve the variety of plants and animals.', 'Increase tree removal and measure only the value of timber.', 'Check only the population before deciding the status of the forest.', 'Monitor newborn deaths instead of surveying the affected habitat.', 'Separate management of the resource from protection of the ecosystem.'],
        ['What is missing from a report that celebrates cleaner air while saying nothing about soil or water?', 'Evidence about the other two environmental qualities pollution control aims to protect', 'Data about the number of live births needed for GDP per capita', 'Proof that literacy must have fallen', 'Evidence about only the use of overseas income', 'Air is only one of the environmental qualities named.'],
        ['Which outcome explains why protecting an ecosystem can also benefit economic activities?', 'Its water and fertile soil can support productive work.', 'Its health makes production independent of all resources.', 'Its species directly determine the average income.', 'Its clean air automatically removes income inequality.', 'An ecosystem can provide inputs people rely on.'],
        ['What would the figure “high income” fail to show in the developed-country profile?', 'Whether infrastructure, healthcare and education are also strong', 'Whether income is high', 'Whether the report refers to a country', 'Whether there is a number in the income comparison', 'The profile lists services and infrastructure as well.'],
        ['Which change would most directly address two difficulties in the developing-country profile at once?', 'Improve access to services and create more jobs.', 'Measure the same output figure under a second heading.', 'Change the label on the country profile without collecting evidence.', 'Count only overseas income to evaluate healthcare.', 'Address limited services and unemployment together.'],
        ['Which claim is supported by a broad regional pattern without assuming everyone in the region is alike?', 'Development can be common at a given level in a region while still differing between places.', 'Every country has the level most common in its region.', 'Local access to services never varies within a region.', 'Regional patterns remove the need for country data.', 'Notice that common describes a tendency, not every case.'],
        ['What contrast shows a development gap more clearly than geographical distance does?', 'Different access to services and opportunities between two places', 'A longer distance between places that have similar outcomes', 'Opposite locations on a map with no information about living conditions', 'The different lengths of two place names', 'Compare living conditions rather than where labels lie on a map.'],
        ['Which step comes after using indicators to find a problem and decide on a response?', 'Measure again later to see whether lives improved.', 'Assume the programme solved the problem because the plan was written.', 'Remove the earlier information so comparison is impossible.', 'Measure an unrelated country in a single year only.', 'The lesson lists tracking improvement as another reason to measure.'],
        ['A comparison needs both an economy-wide total and an average per person. Which pair gives those without switching to a social measure?', 'GDP and GDP per capita', 'Life expectancy and infant mortality rate', 'Gini coefficient and literacy rate', 'HDI and years of schooling', 'Start with production inside the country and adjust it for population.'],
        ['Which comparison puts access to services, output and future resource availability in separate aspects?', 'Social, economic and environmental, in that order', 'Economic, environmental and social, in that order', 'Environmental, social and economic, in that order', 'All three are classified as economic only', 'Match each concern to the purpose of its aspect.'],
        ['Which conclusion fits a rise in output alongside worsening pollution and weak healthcare?', 'There is evidence of economic progress, while social and environmental outcomes still need attention.', 'The rise in output proves improvement in every aspect.', 'The problems prove output must have fallen.', 'A GDP increase by itself proves that households now have clean water and safe housing.', 'Separate gains in production from outcomes in health and the environment.']
    ];

    const jeopardy = [
        ['Name one basic need and one public service the lesson considers when judging development.', 'For example, clean water or food as a basic need, and healthcare or education as a service.'],
        ['How could the same national income go with different opportunities in daily life?', 'People could have very different access to jobs, services and safe living conditions even at similar income levels.'],
        ['Name two changes to someone’s living environment that could improve quality of life without changing their pay.', 'For example, safer housing and better sanitation, or cleaner water and improved safety.'],
        ['Why is it useful to keep a record across several years rather than make a one-day judgement about development?', 'The comparison can show whether people’s living conditions have improved or worsened over time.'],
        ['Which two outcomes are reduced when development succeeds in the way the PDF describes?', 'Poverty and inequality.'],
        ['Which priority of the economic aspect concerns jobs, and which concerns the scale of the economy?', 'It seeks better opportunities for employment and greater economic growth or production.'],
        ['What needs to happen to a useful development measure between identifying a problem and checking the results?', 'Use the evidence to plan a solution, then check later whether it improved people’s lives.'],
        ['What tells a researcher whether production counts towards the GDP definition in the lesson?', 'Whether the goods or services were produced within the country.'],
        ['What do the words Domestic and National stand for in the full names of GDP and GNP?', 'Gross Domestic Product and Gross National Product.'],
        ['How could the same GDP per person appear in two places even if one has higher total GDP?', 'The place with the higher total could also have a larger population in the same proportion.'],
        ['Suppose a place reports GDP per capita of 300 and has 3 million people. How could you work backwards to calculate total GDP?', 'Multiply 300 by 3 million to get 900 million.'],
        ['Why should a report with a high average per person avoid promising that every household can meet basic needs?', 'An average does not give each household’s income or show how evenly it is shared.'],
        ['If an income comparison reports figures outside the 0–1 Gini scale used here, what should you check before interpreting it?', 'Check what indicator or scale the report uses before comparing it with the PDF’s Gini figures.'],
        ['In the infant mortality measure, which detail defines who is counted and which defines what their number is compared with?', 'Only infants under one year old who died are counted, and the measure is expressed per 1,000 live births.'],
        ['If a health programme aims to help people live longer, what kind of change in the long-term health indicator would it look for?', 'A rise in life expectancy.'],
        ['Why might an education team use literacy evidence to plan improvements even if it already has the figure for years of schooling?', 'It gives evidence about reading and writing skills that time in school alone does not supply.'],
        ['The PDF’s 2020 chart labels the UK at 81 years, China at 77 and the UAE at 78. Which is nearest the UK figure and by how much?', 'The UAE, by a difference of three years.'],
        ['The PDF’s chart shows India at 70 years, the UK at 81 and Australia at 83. What is the full range among these three values?', '13 years, from 70 to 83.'],
        ['From a chart that reports 2020 life expectancy, what can you compare and what cannot you infer about a later year?', 'You can compare the displayed health figures for 2020. You cannot treat them as proof of the figures in a later year.'],
        ['Why does the comparison of life expectancy at birth not tell us which country has the strongest schooling?', 'It gives a health measure. Schooling requires separate education evidence.'],
        ['Which two components does HDI add to a comparison that starts with standard of living?', 'Health and education.'],
        ['What weakness in services might remain hidden if a comparison announces only that one country has a higher national income?', 'For example, weak healthcare or limited educational services.'],
        ['How do a combined index and a measure of income inequality ask different questions?', 'HDI compares several aspects of development. The Gini coefficient looks at how income is distributed.'],
        ['Which kinds of resources could a development team manage carefully to protect supplies in the long run?', 'For example, water, minerals and forests.'],
        ['Why are pollution control and biodiversity conservation separate aims even when they concern the same ecosystem?', 'One protects the quality of air, water or soil. The other protects the variety of living organisms.'],
        ['What does the environmental slide give as two distinct responses to climate change?', 'Cut greenhouse gas emissions and adapt to climate impacts.'],
        ['Name one renewable option besides solar and wind, and say what all three help reduce.', 'Hydroelectric power. All three can reduce reliance on fossil fuels.'],
        ['Which three useful conditions do healthy ecosystems help provide for people and economic activity?', 'Clean air, clean water and fertile soil.'],
        ['What pressure on the environment could be missed if the government tracked only the increased production from using more natural resources?', 'It could miss damage such as deforestation, soil erosion or loss of biodiversity.'],
        ['If forests remain in use and still have to support future generations, what two things must be kept in balance?', 'Current production or use of the forests and the long-term protection of the resource and its ecosystems.'],
        ['What would you measure to check a claim that both river quality and people’s access to basic services had improved?', 'Use separate environmental evidence about clean water and social evidence about access to the services.'],
        ['Why do buildings and roads appear alongside healthcare and education in the benefits illustration?', 'They illustrate infrastructure, another improvement that can accompany wider access to services.'],
        ['Which two named parts of a stronger country profile would someone miss by considering job opportunities alone?', 'For example, good healthcare and good education, or strong infrastructure and higher living standards.'],
        ['What combination of pressures can accompany lower income in the developing-country profile?', 'Limited services or weaker infrastructure alongside higher poverty or unemployment.'],
        ['What does moving from limited to moderate service access show in the PDF’s ranking descriptions?', 'Better service access and movement towards the medium profile on that measure.'],
        ['How would you describe the broad world pattern without implying that all countries in Africa or Asia share a rank?', 'Say lower development is common in Africa and parts of Asia in the overview. Individual countries can differ.'],
        ['How could a national classification hide uneven development inside one country?', 'A national result can conceal local differences in wealth, service access or opportunities.'],
        ['Which visual cue in the three-circle diagram shows development can involve more than one aspect at once?', 'The circles overlap. Their shared centre represents all three aspects working together.'],
        ['What conclusion about one place can and cannot follow when production and population figures are both available?', 'You can calculate GDP per capita. You cannot determine distribution, healthcare or education from that figure alone.'],
        ['Give an example of a combination that would let planners track economic, social and environmental results together.', 'For example, track jobs or income, access to healthcare or education, and the quality or sustainable use of water.']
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
