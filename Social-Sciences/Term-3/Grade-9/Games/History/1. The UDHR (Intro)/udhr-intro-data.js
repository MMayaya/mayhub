'use strict';

// Based on the revised The UDHR (Intro) presentation, pages 1–36.
window.MayGrade9Term3Udhr = (() => {
    const definitions = [
        ['Human dignity', 'The worth every person has and deserves to have respected.'],
        ['Human rights', 'Basic protections and freedoms that belong to every person.'],
        ['International cooperation', 'Countries working together to achieve shared goals.'],
        ['Racism', 'The belief that one race is superior to others, leading to unfair treatment based on race.'],
        ['Racial discrimination', 'Treating a person unfairly because of their race.'],
        ['Racial segregation', 'Keeping people apart on the basis of race.'],
        ['Racial classification', 'Assigning people to racial categories.'],
        ['Apartheid', 'South Africa’s former system of state-enforced racial segregation and discrimination.'],
        ['Reserves', 'Scattered areas set aside for African occupation before the homeland system.'],
        ['Pass laws', 'Rules that used official documents to control where African people could travel, live or work.'],
        ['Job colour bar', 'A system that gave white workers preference in employment.'],
        ['Public amenities', 'Facilities for public use, such as parks, beaches and toilets.'],
        ['Forced removal', 'Compelling people to leave their homes, often to live in a place chosen by the authorities.'],
        ['Bantustan', 'An area the apartheid government designated as a homeland for an African group.'],
        ['Migrant labour', 'A system in which people leave their home areas to work elsewhere, often for limited periods.'],
        ['Freedom of belief and religion', 'The right to hold one’s own beliefs and follow a religion of one’s choice.'],
        ['Peaceful assembly', 'The freedom to gather with others without using violence.'],
        ['Equality before the law', 'The principle that the law must protect and apply to people equally.'],
        ['Fair trial', 'A court hearing in which the accused is treated fairly.'],
        ['Privacy', 'Protection against unjustified interference in a person’s private life.']
    ];

    const terms = [
        ['Universal Declaration of Human Rights', 'What is the full name of the document abbreviated to UDHR?'],
        ['United Nations Organisation', 'What is the full name of the international organisation abbreviated as UNO in South Africa’s post-war history lesson?'],
        ['National Party', 'Which party took power in South Africa in 1948 and put apartheid into practice?'],
        ['1945', 'In which year did the Second World War end?'],
        ['1910', 'In which year was the Union of South Africa formed?'],
        ['1994', 'In which year did the period of apartheid that began in 1948 end?'],
        ['Natives’ Land Act', 'Which law passed in 1913 is associated with reserving unequal shares of land on racial lines?'],
        ['Population Registration Act', 'Which Act made racial labels part of official registration for all South Africans?'],
        ['Group Areas Act', 'Which 1950 law set aside residential and business districts for particular racial groups?'],
        ['Separate Amenities Act', 'Which law separated the facilities people could use when visiting a park, a beach or a public toilet?'],
        ['Bantu Education Act', 'Which apartheid law imposed inferior schooling on Black children?'],
        ['Bantu Self Government Act', 'Which Act provided for a system of separate homelands for African people?'],
        ['Prohibition of Mixed Marriages Act', 'Which law banned marriages across the racial barrier between Black and white people?'],
        ['Reference book', 'What was another name for the pass book that African men had to carry?'],
        ['Sophiatown', 'Which mixed Johannesburg suburb is the case study of forced removal?'],
        ['H. F. Verwoerd', 'Which prime minister expanded the policy of separate homelands in the 1960s?'],
        ['African National Congress', 'Which organisation led the campaign against the removal of Sophiatown residents? Give its full name.'],
        ['Meadowlands', 'Which township in Soweto received African families forcibly removed from Sophiatown?'],
        ['Eldorado Park', 'Where were Sophiatown residents classified as Coloured relocated?'],
        ['Lenasia', 'Where were Sophiatown residents classified as Indian relocated?']
    ];

    const spinChoice = [
        ['Which declaration principle most directly challenges a law that treats two people differently in court solely because of race?', 'Equality before the law', 'Freedom of belief', 'The right to work', 'The right to privacy'],
        ['Which right would directly protect a person against degrading treatment in custody?', 'Freedom from torture and degrading treatment', 'The right to education', 'The right to social security', 'Freedom of opinion'],
        ['Which UDHR protection best fits a person being allowed to state their own viewpoint?', 'Freedom of opinion', 'A fair trial', 'The right to work', 'The right to social security'],
        ['Which goal of the United Nations focuses on people’s daily welfare?', 'Improving living conditions in poorer parts of the world', 'Classifying people into racial groups', 'Reserving particular facilities for one group', 'Allocating homeland membership by language'],
        ['What did both the South African change of government and the adoption of the UDHR have in common?', 'Both took place in 1948', 'Both followed the Group Areas Act of 1950', 'Both occurred during the 1960s', 'Both took place at the formation of the Union in 1910'],
        ['What best explains why apartheid could draw on practices already familiar in South Africa?', 'Racial segregation had existed in cities and on farms before 1948', 'The Group Areas Act was already in force in 1910', 'Residential segregation began only after the Sophiatown removals', 'The UN had previously required racial classification'],
        ['Why did losing the right to vote matter under segregation?', 'It restricted Black South Africans’ ability to influence government', 'It gave all workers equal wages', 'It gave residents the choice of where to live', 'It made public facilities accessible to everyone'],
        ['A Black and a white employee do identical work. Which result was described under racial discrimination in employment?', 'The white employee could be paid more', 'The two employees were legally guaranteed the same wage', 'The Black employee was always paid more', 'The employer had to decide pay by language group'],
        ['What was a risk for an African man found without a required pass?', 'Arrest followed by a fine or imprisonment', 'A compulsory pay rise', 'An automatic right to settle in a city', 'Preferential access to public beaches'],
        ['Which combination shows how movement and land access were both restricted?', 'Pass rules and racially unequal land allocation', 'Equal pay and peaceful assembly', 'Social security and free choice of residence', 'A fair trial and freedom of religion'],
        ['How did the Group Areas Act shape city maps?', 'Boundaries marked places where particular groups could live', 'All suburbs were opened to every resident', 'Old boundaries were erased to protect mixed neighbourhoods', 'Areas were marked only by the type of work people did'],
        ['How were jobs and education used to reinforce inequality?', 'Job preferences favoured white workers and Black learners received inferior schooling', 'Jobs and schooling were opened equally to all groups', 'Homelands were set up to replace workplace rules and schools', 'The same wage and quality of education were guaranteed to everyone'],
        ['Which possibility did the Immorality Act make unlawful during apartheid?', 'A sexual relationship between a Black and a white person', 'Moving from a rural area to take a job', 'Joining a peaceful protest meeting', 'Using a public park on a weekend'],
        ['Which laws were used to ban political organisations the National Party opposed?', 'The Suppression of Communism Act and Terrorism Act', 'The Natives’ Land Act and Group Areas Act', 'The Separate Amenities Act and Bantu Education Act', 'The Population Registration Act and Bantu Self Government Act'],
        ['What type of area was Sophiatown before the removals?', 'A racially mixed suburb near central Johannesburg', 'A rural reserve isolated from Johannesburg', 'A newly built homeland in the 1960s', 'An international district run by the United Nations'],
        ['What did large public meetings in the Sophiatown campaign allow residents and activists to do?', 'Express collective opposition to their removal', 'Decide the positions of new racial boundaries', 'Choose the ruler of a homeland', 'Determine which races could use local parks'],
        ['When did police begin removing Sophiatown residents from their homes?', '1955', '1910', '1945', '1960'],
        ['How did the apartheid government decide which homeland an African person would be assigned to?', 'By the language they spoke', 'By the city nearest to their workplace', 'By the school they attended', 'By the suburb they chose to live in'],
        ['What contradiction weakens the claim that homelands guaranteed political rights?', 'People could vote in homelands but lacked political rights as South African citizens', 'People could vote in South Africa but were barred from voting in homelands', 'People voted at work and chose any home area freely', 'Families had to move only if they won an election'],
        ['Why did many men leave the homelands to look for work?', 'Jobs were scarce in the homelands', 'City jobs were reserved for homeland residents and their families', 'City employment came with an automatic right to settle permanently', 'The government had moved most urban jobs into the homelands']
    ];

    const trueFalse = [
        ['The events of the Second World War helped prompt the creation of the United Nations.', true, 'The lesson links the organisation’s formation to the violence of the war and the horrors of the Holocaust.'],
        ['The UDHR says dignity belongs only to people who are citizens of a particular country.', false, 'Its standards apply to everyone.'],
        ['Promoting peace between countries was one of the United Nations’ aims.', true, 'The organisation sought to keep peace through cooperation.'],
        ['The UDHR was already adopted when the Second World War ended in 1945.', false, 'The UDHR was adopted in 1948.'],
        ['South Africa remained a member of the United Nations as the National Party introduced apartheid.', true, 'It remained a member even while the apartheid government denied Black South Africans basic rights.'],
        ['The Union constitution applied the same privileges to every racial group.', false, 'It gave special privileges to white people.'],
        ['African reserves were scattered rather than forming one continuous area.', true, 'The areas set aside were widely dispersed.'],
        ['An African worker’s permission to stay in a city was unrelated to whether their labour was needed.', false, 'Under segregation, city residence could depend on the demand for their labour.'],
        ['Racial segregation affected where people could live in towns and cities.', true, 'People could be required to live in different areas according to race.'],
        ['The National Party used apartheid laws to reduce state control over Black people’s movement.', false, 'One of the aims was to increase control over movement.'],
        ['The Population Registration Act covered all South Africans.', true, 'It assigned people to categories including white, Coloured, Indian and African.'],
        ['The Group Areas Act regulated homes but left business areas free of racial restrictions.', false, 'The restrictions applied to residential and business areas.'],
        ['White residents were given access to the best public amenities.', true, 'Separate facilities were accompanied by unequal access and quality.'],
        ['The Bantu Education Act gave Black children access to better schooling than white children.', false, 'Black children were given an inferior education.'],
        ['Sophiatown had overcrowded areas and a vibrant urban Black culture.', true, 'Both characteristics are described in the chapter.'],
        ['Sophiatown residents had all agreed to move before the police arrived.', false, 'Many residents and activists resisted the removals.'],
        ['The reserves established earlier under the Land Act were used to create ten homelands.', true, 'The apartheid government built the homeland system on the earlier reserves.'],
        ['Forced relocation to the Bantustans gave most families access to plentiful jobs and services.', false, 'Many areas had few jobs and lacked basic facilities.'],
        ['The homeland system split families when men left for city work and their families remained in the reserves.', true, 'Men often had to seek work away from their families.'],
        ['Men from the reserves could settle permanently in the cities once they found work.', false, 'They had to return periodically and were denied permanent residence.']
    ];

    const sections = [
        {
            title: 'The UN and Human Rights',
            memory: [
                ['UDHR', 'Universal Declaration of Human Rights'],
                ['UNO', 'United Nations Organisation'],
                ['Human dignity', 'The worth every person deserves to have respected'],
                ['Equality before the law', 'The same legal protection for everyone'],
                ['Fair trial', 'A fair hearing in court'],
                ['Privacy', 'Protection for a person’s private life'],
                ['Freedom of opinion', 'Holding and expressing one’s views'],
                ['Peaceful assembly', 'Gathering with others without violence']
            ],
            drag: [
                ['A fair trial', 'An accused person can present their case before a court.'],
                ['Freedom of religion', 'A family can follow the faith of its choice.'],
                ['Right to education', 'A child can attend school and learn.'],
                ['Right to participate in government', 'Citizens can take part in choosing who governs.']
            ],
            snake: [
                ['Which word completes the name Universal Declaration of Human ___?', 'Rights', 'Rules', 'Responsibility', 'Representation'],
                ['Which international organisation adopted the UDHR?', 'United Nations', 'Union of South Africa', 'National Party', 'African National Congress'],
                ['Which goal is about preventing war between countries?', 'Maintaining international peace', 'Setting aside separate suburbs', 'Regulating pass books', 'Assigning homeland membership'],
                ['A peaceful group wants to hold a public meeting. Which freedom applies most directly?', 'Freedom of peaceful assembly', 'Freedom from torture', 'The right to privacy', 'The right to work'],
                ['Which protection applies when a court must hear an accused person’s case fairly?', 'The right to a fair trial', 'The right to social security', 'Freedom of religion', 'Freedom of assembly'],
                ['Which UDHR right concerns social support?', 'The right to social security', 'The right to privacy', 'Freedom of belief', 'The right to participate in government'],
                ['Which word describes the UDHR’s reach across countries and groups?', 'Universal', 'Temporary', 'Residential', 'Regional']
            ]
        },
        {
            title: 'Segregation Before Apartheid',
            memory: [
                ['Union of South Africa', 'Formed in 1910'],
                ['Natives’ Land Act', 'Passed in 1913'],
                ['Union constitution', 'Gave special privileges to white people'],
                ['Reserves', 'Scattered pieces of land set aside for African occupation'],
                ['Migrant labour', 'Working away from home for periods of time'],
                ['Job colour bar', 'White workers received preference for jobs'],
                ['Pass laws', 'Used documents to control people’s movement'],
                ['Voting restrictions', 'Kept Black South Africans from voting']
            ],
            drag: [
                ['Land ownership', 'Most land was reserved for white ownership and occupation.'],
                ['City residence', 'Many African workers could stay only while their labour was needed.'],
                ['Pay inequality', 'Workers doing the same job could earn different wages because of race.'],
                ['Racial segregation', 'People were made to live separately according to race.']
            ],
            snake: [
                ['Where had racial segregation already been practised before apartheid?', 'In cities and on farms', 'Only in newly built Bantustans', 'Only outside South Africa', 'Only in Sophiatown after 1955'],
                ['What happened first, the formation of the Union or the passing of the Land Act?', 'The Union was formed first', 'The Land Act was passed first', 'Both occurred in 1948', 'Both occurred in 1950'],
                ['Which areas were set aside for African occupation?', 'Reserves', 'White suburbs', 'Central business districts', 'Racially mixed suburbs'],
                ['What did the unequal division of land help maintain?', 'Separation between racial groups', 'Equal access to farmland', 'Free movement to cities', 'Equal political representation'],
                ['What type of proof did African men outside the reserves need for city work and residence?', 'A pass', 'A voting card', 'A court summons', 'A school report'],
                ['Who enforced pass restrictions by arresting people found without documents?', 'The police', 'The United Nations', 'School learners', 'Public meeting organisers'],
                ['What outweighed a Black applicant’s ability under the job colour bar?', 'A white applicant’s racial classification', 'Both workers’ right to a fair trial', 'Both applicants’ choice of homeland', 'An agreement about equal wages']
            ]
        },
        {
            title: 'Apartheid Laws and Daily Life',
            memory: [
                ['Population Registration Act', 'Recorded people’s racial classification'],
                ['Group Areas Act', 'Set aside residential and business areas by race'],
                ['Separate Amenities Act', 'Separated the use of public facilities'],
                ['Bantu Education Act', 'Provided inferior schooling for Black children'],
                ['Bantu Self Government Act', 'Provided for separate African homelands'],
                ['Prohibition of Mixed Marriages Act', 'Banned marriages between Black and white people'],
                ['Immorality Act', 'Made sexual relations between Black and white people illegal'],
                ['Reference book', 'A document African men had to carry under pass rules']
            ],
            drag: [
                ['Racial classification', 'An official assigns a person to a racial category.'],
                ['Public facilities', 'People are directed to different toilets or beaches by race.'],
                ['Residential restrictions', 'A family is told to leave an area reserved for another group.'],
                ['Unequal schooling', 'Black learners receive an inferior education.']
            ],
            snake: [
                ['Who could serve in South Africa’s government when the National Party introduced apartheid?', 'White people only', 'All adults on an equal basis', 'All people who held passes', 'Only residents of mixed suburbs'],
                ['Which was an aim of the new apartheid laws?', 'To increase racial separation', 'To abolish racial categories', 'To give all voters equal political rights', 'To remove controls on movement'],
                ['A park entrance is restricted according to race. Which law addressed this kind of facility?', 'Separate Amenities Act', 'Bantu Education Act', 'Natives’ Land Act', 'Bantu Self Government Act'],
                ['Why were racial labels important to the apartheid government?', 'They were used to decide which rules and restrictions applied to people', 'They removed the need for laws about residence', 'They guaranteed that every group received the same services', 'They replaced workplace restrictions with equal pay'],
                ['Which policy would affect both a shop owner and someone looking for a house?', 'The separation of business and residential areas by race', 'The right to a fair trial', 'Rules for peaceful assembly', 'The right to social security'],
                ['Which type of area was more accessible to white residents under the Group Areas Act?', 'Attractive suburbs near business areas', 'Remote homelands with few services', 'Only scattered reserves far from work', 'Only overcrowded townships created by removals'],
                ['What did apartheid education deny Black children?', 'Schooling of equal quality', 'The chance to hold a pass book', 'Permission to register a business district', 'A residential address in a homeland']
            ]
        },
        {
            title: 'Sophiatown and the Bantustans',
            memory: [
                ['Sophiatown', 'A racially mixed suburb near central Johannesburg'],
                ['African National Congress', 'Led the anti-removal campaign'],
                ['Meadowlands', 'Township in Soweto where African residents were relocated'],
                ['Lenasia', 'Destination of Sophiatown’s Indian community'],
                ['Eldorado Park', 'Destination of residents classified as Coloured'],
                ['Bantustans', 'Ten designated homelands created from reserves'],
                ['H. F. Verwoerd', 'Prime minister who expanded the homeland policy in the 1960s'],
                ['Family separation', 'A consequence of men looking for work in cities while families stayed behind']
            ],
            drag: [
                ['Early 1950s', 'The government was planning the destruction of Sophiatown.'],
                ['1955', 'Police began moving residents out of their homes.'],
                ['Central Johannesburg', 'Where Sophiatown’s Chinese community was sent.'],
                ['Homeland services', 'Clinics, schools and other facilities were often scarce.']
            ],
            snake: [
                ['Approximately how many people lived in Sophiatown before the removals?', '70,000', '2,000', '3.5 million', '148'],
                ['What was one way people showed opposition to the removal of Sophiatown residents?', 'They attended public rallies', 'They asked the police to enforce removals', 'They moved every business to a Bantustan', 'They drew the official racial boundaries'],
                ['Which area received African residents who were removed from Sophiatown?', 'Meadowlands in Soweto', 'Eldorado Park', 'Lenasia', 'Central Johannesburg'],
                ['What did Verwoerd claim the Bantustans would become?', 'Separate, independent countries', 'Racially mixed suburbs', 'International branches of the UN', 'Public amenities open to all groups'],
                ['Which service was often missing from the Bantustans?', 'Clinics', 'Pass inspections', 'Racial classification', 'Homeland voting arrangements'],
                ['Why did some workers have to return to their reserves every few months?', 'They could not stay permanently in the cities', 'Their families were all allowed to settle permanently in cities', 'They were running the anti-removal rallies', 'White suburbs were turned into homelands'],
                ['Around how many Black people were moved under the homeland policy?', 'Three and a half million', 'Seventy thousand', 'Two thousand', 'One hundred and forty-eight']
            ]
        }
    ];

    const millionaire = [
        ['What idea links universal human rights to people being born equal?', 'Everyone deserves basic rights from birth', 'Rights depend on racial registration', 'Only governments deserve legal protection', 'People must earn rights by owning land', 'Think about the meaning of human dignity.'],
        ['Which international event helped create support for an organisation that would protect peace?', 'The Second World War and the suffering it caused', 'The removal of Sophiatown residents in 1955', 'The passage of the Land Act in 1913', 'The formation of ten Bantustans', 'Look at the events that ended in 1945.'],
        ['What approach did the UN use to pursue shared global goals?', 'International cooperation', 'Separate development', 'Residential segregation', 'Racial registration', 'Think about countries working together.'],
        ['When was the Universal Declaration of Human Rights adopted?', '1948', '1945', '1950', '1994', 'The same year the National Party took power.'],
        ['Which UDHR right is most relevant when people demand fair access to jobs?', 'The right to work', 'The right to privacy', 'The right to peaceful assembly', 'Freedom of belief', 'Focus on employment.'],
        ['Which right addresses being able to meet basic needs for a decent life?', 'An adequate standard of living', 'Freedom of opinion', 'Freedom of belief and religion', 'A fair trial', 'Think about living conditions and basic needs.'],
        ['How did South Africa act when the UDHR was adopted?', 'Its government did not support the declaration and remained a UN member', 'Its government supported the declaration and immediately ended apartheid', 'Its government left the UN because of the declaration', 'Its government introduced equal voting rights across all groups', 'UN membership and support for the declaration were different matters.'],
        ['How did the United Nations characterise apartheid?', 'A crime against humanity', 'A system of international cooperation', 'A guarantee of equality before the law', 'A way to ensure adequate living standards', 'Think about how the UN judged systematic racial oppression.'],
        ['Which statement best separates racism from apartheid?', 'Racism is a belief and pattern of unfair treatment. Apartheid enforced racial inequality through state rules.', 'Racism only concerns wages. Apartheid only concerns religion.', 'Racism is the name of a 1950 law. Apartheid is a UN declaration.', 'Both terms refer only to the location of schools.', 'Distinguish a belief and practice from a system of laws.'],
        ['What shows that the introduction of apartheid in 1948 was a continuation as well as a change?', 'Existing segregation continued and the government strengthened it through more laws', 'Every form of segregation ended before 1948', 'The UN had already imposed apartheid as an international policy', 'The government removed older restrictions and guaranteed equal conditions', 'Compare earlier practices with what the National Party enforced.'],
        ['What relationship between population and land does the chapter highlight?', 'A larger share of people had access to a much smaller share of land', 'The shares of population and reserved land were equal', 'The group with less land made up a smaller share of the population too', 'Land was allocated only on the basis of population size', 'Think about the imbalance, without needing to remember percentages.'],
        ['Which statement best explains how land restrictions set the stage for later apartheid?', 'They made unequal access to land part of the system of racial separation', 'They ended dependence on city employment', 'They made all urban neighbourhoods racially mixed', 'They replaced forced separation with free choice', 'Consider who could own and occupy land.'],
        ['What role could demand for labour play in an African worker’s stay in a city?', 'The worker could be allowed to stay while there was a need for their labour', 'The worker automatically obtained permanent residence after finding a job', 'The worker gained the right to move their whole family to any suburb', 'The worker chose any city without needing permission', 'Distinguish temporary permission from the right to settle.'],
        ['Which example illustrates pay discrimination alongside the job colour bar?', 'A white employee being paid more for the same work', 'Employees being paid more for working longer hours', 'Workers choosing where to live based on rent', 'An employer paying everyone the same hourly rate', 'The work was the same, but the treatment differed by race.'],
        ['Which sequence places these four events in the correct order?', 'Union formed, Land Act passed, World War II ended, National Party took power', 'Land Act passed, Union formed, National Party took power, World War II ended', 'World War II ended, Land Act passed, Union formed, National Party took power', 'National Party took power, World War II ended, Land Act passed, Union formed', 'The four years are 1910, 1913, 1945 and 1948.'],
        ['Why did official racial registration help enforce the other apartheid laws?', 'It let the state apply different restrictions to people according to its assigned categories', 'It let each person avoid every restriction by choosing a job', 'It replaced all rules governing where people lived', 'It gave every racial group equal control of government', 'Think about what the other laws needed the state to know.'],
        ['Which pair of laws connects racial classification to where a family could live?', 'Population Registration Act and Group Areas Act', 'Bantu Education Act and Separate Amenities Act', 'Immorality Act and the Suppression of Communism Act', 'Bantu Self Government Act and Prohibition of Mixed Marriages Act', 'One classified people and the other classified areas by race.'],
        ['Which example shows that segregation meant unequal provision as well as separate provision?', 'White people received access to the best public amenities', 'All residents used the same facilities', 'Each group had equally equipped facilities in every neighbourhood', 'Residents shared services according to need', 'Look for a difference in quality or access.'],
        ['Which arrangement did the Bantu Self Government Act support?', 'Governing African people through designated homelands', 'Combining all urban neighbourhoods into mixed areas', 'Allowing all South Africans to vote on equal terms', 'Letting African men settle permanently in any city', 'Think about the purpose of the Bantustans.'],
        ['How did apartheid law reach into personal relationships?', 'It restricted both marriage and sexual relationships between Black and white people', 'It gave everyone freedom to marry under the same law', 'It regulated businesses but did not affect relationships', 'It prohibited relationships only within a single racial group', 'Think about the Mixed Marriages and Immorality Acts together.'],
        ['Which wider objective of apartheid was served by the pass system?', 'Greater state control over where Black people could move and work', 'Greater freedom to choose where to settle', 'Equal access to well-paid jobs', 'Equal access to all public services', 'A pass was used to enforce limits on movement.'],
        ['What does it mean to say Sophiatown was a suburb of contradictions?', 'Overcrowding existed alongside a vibrant cultural life', 'Every resident opposed culture and public meetings', 'It was both a newly created Bantustan and a modern reserve', 'Every family enjoyed the same housing conditions', 'Compare housing conditions with cultural life.'],
        ['What did the government do even though Sophiatown residents resisted removal?', 'It sent police to begin moving people out of their homes', 'It gave residents permanent control of the suburb', 'It reversed the plan and protected the mixed community', 'It let every family choose where to relocate', 'The case study describes what happened in 1955.'],
        ['Which outcome best shows that the Sophiatown removal broke apart a mixed community?', 'Different racial groups were sent to different destinations', 'All residents moved to the same new suburb', 'All families stayed near their previous homes', 'Residents drew equal boundaries for a new shared town', 'Consider how relocation destinations were assigned.'],
        ['What did the plan for separate homelands continue from earlier segregation?', 'The use of designated reserves to separate African people from white areas', 'An earlier guarantee of equal rights in all parts of South Africa', 'A policy of allowing free movement between cities and farms', 'The integration of schools, parks and businesses', 'The homelands were built on land already set aside.'],
        ['What did the government try to prove by allowing people to vote in the homelands?', 'That people still had political rights under separate development', 'That all South Africans could vote in the same elections', 'That its government had ended racial classification', 'That residence in cities was now permanent', 'Think about how the government tried to defend the policy.'],
        ['Which comparison shows why homeland voting did not amount to equal citizenship?', 'Voting in the homelands went alongside exclusion from political rights in South Africa', 'Voting in South Africa went alongside a ban on voting within the homelands', 'All people could vote equally in both types of election', 'People were excluded from voting everywhere for the same reason', 'Separate the location where voting was allowed from the place where rights were denied.'],
        ['How did poor services and few jobs in the Bantustans reinforce each other?', 'They made life harder locally and increased the need to leave for work', 'They removed the need for employment outside the homelands', 'They brought most urban services nearer to residents', 'They helped workers move their families permanently into nearby white suburbs', 'Think about what someone does when work is scarce near home.'],
        ['Which two developments best explain why a worker might be separated from their family?', 'Few jobs in the homelands and restrictions on permanent urban residence', 'Equal urban wages and unrestricted access to city housing', 'Fair access to land and better provision of clinics', 'Full political participation and the right to choose any suburb', 'Combine the shortage of work with the rules about staying in cities.'],
        ['Which conclusion connects the whole chapter?', 'Apartheid laws used race to limit rights that the UDHR treats as universal', 'The UDHR applied only to residents of Bantustans', 'South Africa introduced apartheid to enforce the UDHR', 'Human rights and forms of racial separation applied to unrelated parts of life', 'Compare the equality principle with laws affecting homes, schools and work.']
    ];

    const jeopardy = [
        ['What do the violence of World War II and the Holocaust help explain about the founding of the UN?', 'They help explain why countries wanted an international organisation to keep peace and protect human rights.'],
        ['Name the three goals the chapter gives for the United Nations.', 'To keep peace, promote human rights and improve living conditions in poorer parts of the world.'],
        ['Why is “universal” an important word in the declaration’s name?', 'The rights apply to all human beings regardless of the country or group they belong to.'],
        ['What change in how people treat one another does the UDHR’s focus on dignity require?', 'People should treat others as having equal worth and respect their rights.'],
        ['What is the difference between a fair trial and equality before the law?', 'A fair trial concerns the fairness of a hearing. Equality before the law is the broader principle that everyone deserves equal legal treatment.'],
        ['Give one UDHR right about a person’s individual beliefs and one about joining with other people.', 'For example, freedom of religion and freedom of peaceful assembly or association.'],
        ['Name two UDHR rights that could directly improve a child’s daily opportunities.', 'Examples include education, social security and an adequate standard of living.'],
        ['How did the UDHR and South African government policy move in opposite directions in 1948?', 'The UDHR affirmed equal human dignity while the National Party introduced state-enforced racial discrimination.'],
        ['Why is it possible for a country to have been a UN member yet have opposed the declaration?', 'Joining the organisation and supporting a particular declaration were separate decisions.'],
        ['Explain how restricting the vote conflicts with the UDHR right to participate in government.', 'When people cannot vote because of race, they lose a direct way to take part in choosing their government.'],
        ['What earlier development in 1910 gave white people special constitutional privileges?', 'The formation of the Union of South Africa and its constitution.'],
        ['How much land does the chapter’s comparison show as available for African ownership, and how much for white ownership?', 'About 13 percent compared with 87 percent.'],
        ['How can scattered reserves help explain the role of land in segregation?', 'Setting aside separate, scattered areas restricted where African people could own land and live.'],
        ['How did rural land inequality and city labour rules restrict the choices of an African worker?', 'Land was restricted in rural areas, and in the cities the right to stay could depend on the need for the worker’s labour.'],
        ['What is one difference between a pass law and a job colour bar?', 'Pass laws restricted movement and residence. The job colour bar gave one racial group preference in employment.'],
        ['How did a pass connect the right to work with the right to stay in a city?', 'The document could be required for both working and living in the city.'],
        ['Why is arrest for having no pass an example of state control beyond the workplace?', 'The police could enforce restrictions on where a person went, even apart from any decision made by an employer.'],
        ['What do the restrictions on jobs and wages reveal about discrimination even when people had the same skills?', 'Race could affect who got a job and how much they were paid even for the same work.'],
        ['Give one example of segregation before 1948 in an urban area and one involving land.', 'People could be made to live separately in towns. The Land Act restricted land ownership and occupation by race.'],
        ['What were the three aims of apartheid laws given in the overview?', 'Increase white power and living standards, increase racial separation, and control Black people’s movement.'],
        ['Which groups did the Population Registration Act use to classify people?', 'White or European, Coloured, Indian and African.'],
        ['Why were maps useful for imposing the Group Areas Act?', 'Maps let officials mark the boundaries of districts where particular racial groups could live or conduct business.'],
        ['Name three kinds of facilities that could be segregated by the Separate Amenities Act.', 'Examples include beaches, parks and public toilets.'],
        ['How did two apartheid laws create unequal experiences for a Black child at school and in public space?', 'The Bantu Education Act imposed inferior schooling, and the Separate Amenities Act limited access to public facilities.'],
        ['What was the difference between the restrictions under the Prohibition of Mixed Marriages Act and the Immorality Act?', 'One prohibited marriage between Black and white people, and the other made sexual relations between them illegal.'],
        ['How did residential segregation protect access to valuable parts of cities for white residents?', 'White suburbs were assigned attractive, valuable locations, often nearer business areas.'],
        ['Which kind of basic information did the apartheid state use in different ways under population registration and the homeland system?', 'It classified people by race for apartheid restrictions and used language to assign African people to homelands.'],
        ['Which racial policy can explain why a family could be moved even if it had lived in a suburb for years?', 'The Group Areas Act let authorities reserve a suburb for one racial group and remove others.'],
        ['What was the government planning for Sophiatown by the early 1950s?', 'It planned to destroy the suburb and remove its residents.'],
        ['What did people risk losing besides buildings when Sophiatown was broken up?', 'A mixed community and a vibrant centre of urban Black cultural life.'],
        ['How did the ANC involve many people in the Sophiatown campaign?', 'It led an anti-removal campaign and held public rallies that drew thousands of people.'],
        ['What was the message behind the residents’ refusal to move from Sophiatown?', 'They saw Sophiatown as their home and opposed being forced to leave.'],
        ['Contrast the approach of residents at anti-removal rallies with the authorities’ approach in 1955.', 'Residents publicly protested and resisted. Police arrived to enforce the removals.'],
        ['Name two Sophiatown groups and say where each was moved.', 'African residents were sent to Meadowlands, Coloured residents to Eldorado Park, Indian residents to Lenasia and Chinese residents to central Johannesburg. Any two correct pairs count.'],
        ['How was the Chinese community’s relocation different from the African community’s relocation during the Sophiatown removal?', 'The Chinese community went to central Johannesburg while African residents were moved to Meadowlands in Soweto.'],
        ['In what way did the government’s description of separate homelands differ from many residents’ daily experience?', 'Officials described independent development, but people often faced poverty, few jobs and scarce services.'],
        ['Why did the government argue that Black people were not being denied the vote under the homeland system?', 'It argued that they could vote for rulers in their assigned homelands, even while excluding them from political rights in South Africa.'],
        ['How did homeland boundaries and city restrictions affect family life?', 'Many men left to seek work, while their families stayed behind. Men could not settle permanently in the cities.'],
        ['Name two facilities that could be missing in the Bantustans and explain the effect on families.', 'Clinics, schools, libraries and sports facilities were often scarce. Families had fewer places to get treatment, learn or take part in recreation.'],
        ['Use one law and one consequence from the chapter to explain why formal racial separation conflicted with human dignity.', 'For example, the Group Areas Act led to forced removals from homes, denying families respect and equal treatment because of race.']
    ];

    const toChoice = ([q, answer, first, second, third, hint], index) => {
        const a = index % 4;
        const options = [first, second, third];
        options.splice(a, 0, answer);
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
            { id: pair + 1, text: term },
            { id: pair + 1, text: meaning }
        ]);
        content.dragTitles['unit' + number] = title;
        content.drag['unit' + number] = drag.map(([item, match]) => ({ item, match }));
        content.snakeTitles['game' + number] = title;
        content.snake['game' + number] = snake.map(toChoice);
    });

    return content;
})();
