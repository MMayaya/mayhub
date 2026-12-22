'use strict';

// Based on Repression & Non-Violent Resistance.pdf, pages 1–28.
window.MayGrade9Term3Resistance = (() => {
    const definitions = [
        ['Repression', 'Harsh action by the authorities to restrict or suppress opposition.'],
        ['Non-violent resistance', 'Opposing injustice through action that does not use violence.'],
        ['Apartheid', 'The name given to South Africa’s intensified policy of racial segregation after the National Party came to power.'],
        ['Racial segregation', 'The enforced separation of people on the basis of race.'],
        ['Petition', 'A written request that people support by adding their names.'],
        ['Resolution', 'A formal decision or position adopted by an organisation.'],
        ['Moderate protest', 'Opposition through petitions, discussions or resolutions.'],
        ['Direct action', 'Challenging a policy through action instead of relying solely on requests or discussions.'],
        ['Mass-based organisation', 'An organisation that draws its strength from the involvement of many ordinary people.'],
        ['Turning point', 'An important change that alters what happens next.'],
        ['Underground activity', 'Continuing to organise secretly after being prevented from operating openly.'],
        ['Private ownership', 'Control of property or businesses by private individuals or companies.'],
        ['Profit', 'Money kept after the costs of running a business have been paid.'],
        ['House arrest', 'An order confining a person to their home.'],
        ['Civil disobedience', 'Deliberately breaking a law as a form of peaceful protest against injustice.'],
        ['Volunteer', 'A person who chooses to take part in a campaign.'],
        ['State of emergency', 'A formal declaration giving the authorities exceptional powers when they say public order is threatened.'],
        ['Public order', 'Peace and stability in public life, which the government said it could protect through emergency powers.'],
        ['Multi-racial resistance', 'Opposition in which people from different racial groups work together.'],
        ['International solidarity', 'People or organisations in other countries supporting a shared cause.']
    ];

    const terms = [
        ['South African Native National Congress', 'What was the ANC called when it was formed in 1912?'],
        ['African National Congress', 'What does ANC stand for?'],
        ['South African Communist Party', 'What does SACP stand for?'],
        ['1921', 'In which year was a Communist Party started in South Africa?'],
        ['National Party', 'Which party won South Africa’s whites-only election in 1948?'],
        ['ANC Youth League', 'Which organisation was formed in 1944 to bring a more direct approach to ANC activism?'],
        ['1943', 'In which year were women admitted as full members of the ANC?'],
        ['Anton Lembede', 'Who was president when the ANC Youth League was formed?'],
        ['Walter Sisulu', 'Which Youth League member, whose surname was Sisulu, helped press for the Programme of Action? Give his full name.'],
        ['Programme of Action', 'What was the name of the ANC Youth League’s 1949 plan to broaden participation and take a firmer stand?'],
        ['Albert Luthuli', 'Who became ANC leader in 1952 after serving as a Zulu chief?'],
        ['Mahatma Gandhi', 'Which Indian leader’s ideas about non-violence influenced both organisations behind the Defiance Campaign?'],
        ['Satyagraha', 'What did Gandhi call his method of resisting injustice peacefully through truth and love?'],
        ['1893', 'In which year did Gandhi arrive in South Africa as a young lawyer?'],
        ['South African Indian Congress', 'Which organisation joined the ANC to launch the 1952 campaign?'],
        ['Defiance Campaign', 'What was the name of the 1952 mass protest that challenged apartheid through open, peaceful lawbreaking?'],
        ['Eastern Cape', 'In which region did violent policing of peaceful protests prompt the ANC to call off the campaign?'],
        ['Public Safety Act', 'Which 1953 law authorised the government to declare a state of emergency?'],
        ['Congress Alliance', 'What alliance played a major role in multi-racial opposition in the years after the campaign?'],
        ['American Committee on Africa', 'What was the name of the organisation established in New York to support the South African struggle?']
    ];

    const spinChoice = [
        ['Why did some early ANC leaders initially think apartheid could have an unintended effect?', 'It could provoke stronger resistance', 'It could admit women as full ANC members for the first time', 'It could move the ANC headquarters to London', 'It could end the need for organised opposition'],
        ['What did those leaders underestimate?', 'How long apartheid would survive', 'How early Gandhi would arrive', 'How soon the ANC had been founded', 'How briefly the Youth League’s president would serve'],
        ['What did the government usually do with early ANC petitions and resolutions?', 'It ignored them', 'It turned them into new laws', 'It accepted all their demands', 'It used them to launch joint protests'],
        ['Which year saw the South African government ban the SACP?', '1950', '1921', '1944', '1953'],
        ['Which principle is part of the communist model described in the lesson?', 'Collective interests come before individual interests', 'Large industries should be owned by the wealthiest individuals', 'Economic policy should aim at personal profit first', 'Government should preserve unequal living standards'],
        ['What changed after the National Party won the 1948 election?', 'Racial segregation became more strictly enforced as apartheid', 'Petitions replaced all government restrictions', 'The National Party took most of its members from the Youth League', 'The SACP was formed and began to campaign openly'],
        ['What did the Programme of Action ask the ANC to become?', 'A mass organisation', 'A political party operating only overseas', 'A forum made up solely of chiefs', 'A small club limited to lawyers'],
        ['Which set contains only people named as ANC Youth League members?', 'Nelson Mandela, Oliver Tambo and Walter Sisulu', 'Anton Lembede, Mahatma Gandhi and Albert Luthuli', 'Mahatma Gandhi, Walter Sisulu and Oliver Tambo', 'Albert Luthuli, Mahatma Gandhi and Nelson Mandela'],
        ['What did the government demand that Luthuli do?', 'Resign from the ANC', 'Train to become a lawyer', 'Become president of the Youth League', 'Move to New York and found a committee'],
        ['How did the government punish Luthuli when he refused its demand?', 'It dismissed him as a chief', 'It removed him from the Youth League presidency', 'It stopped him from serving as a lawyer in India', 'It removed him from the American Committee on Africa'],
        ['Why did Gandhi begin organising in South Africa?', 'Indian people faced discriminatory laws', 'New York campaigners had asked him to leave India', 'The ANC wanted him to replace its president', 'The Youth League had asked him to write the Programme of Action'],
        ['How many years did Gandhi spend in South Africa?', '21 years', '12 years', '40 years', '7 years'],
        ['Which act is an example of peaceful defiance during the 1952 campaign?', 'Using an entrance reserved for white people', 'Submitting a petition and avoiding any breach of the law', 'Asking for an exemption before entering a restricted area', 'Waiting for the authorities to repeal the restriction'],
        ['Why did organisers want large numbers of arrests?', 'To draw public attention to the laws they were challenging', 'To persuade people to stop joining the ANC', 'To keep existing laws out of public debate', 'To prevent the message from being reported outside their communities'],
        ['A volunteer accepted imprisonment and could lose their job. What does this illustrate?', 'The personal cost of taking part', 'A guarantee that membership would protect their job', 'A rule that applied only to Youth League presidents', 'An automatic right to bail for campaign participants'],
        ['What was the approximate change in ANC membership during the campaign?', 'From 7,000 to 100,000', 'From 8,000 to 21,000', 'From 100,000 to 7,000', 'From 21,000 to 8,000'],
        ['Why did the ANC halt the campaign?', 'Police used violence against peaceful protesters', 'The Public Safety Act had already been repealed', 'Every apartheid law challenged by protesters had been withdrawn', 'The ANC had decided at its founding to stop campaigning in 1952'],
        ['When could the government use its new emergency powers under the 1953 law?', 'When it believed public order was threatened', 'Whenever the ANC admitted new members', 'Only when another country requested it', 'Only when the Youth League held an election'],
        ['Which organisation named in the chapter worked alongside other groups in the broader resistance?', 'The Congress of Democrats', 'The National Party', 'The government’s police force', 'The white electorate'],
        ['Where was the Defence and Aid Fund for South Africa formed?', 'London', 'New York', 'New Brighton', 'The Eastern Cape']
    ];

    const trueFalse = [
        ['The ANC traces its founding to January 1912.', true, 'It was founded as the South African Native National Congress.'],
        ['The ANC began as a movement whose stated aim was to divide Africans into separate organisations.', false, 'It aimed to unite Africans and defend their rights and freedoms.'],
        ['Poverty and hardship existed alongside relatively little organised resistance in the ANC’s early years.', true, 'The early movement used more moderate methods.'],
        ['The SACP operated openly with the government’s permission after it was banned.', false, 'It continued its activities underground.'],
        ['The communist model in the lesson rejects private ownership of large industries.', true, 'It places collective interests above private wealth.'],
        ['The Youth League was created after the Programme of Action was adopted.', false, 'The Youth League formed in 1944 and introduced the programme in 1949.'],
        ['The 1949 programme marked a change from the ANC’s earlier approach to protest.', true, 'It called for a firmer stand and wider participation.'],
        ['The 1948 election that brought the National Party to power allowed South Africans of every race to vote.', false, 'It was a whites-only election.'],
        ['Albert Luthuli was deeply committed to Christianity.', true, 'The biography describes his faith and several roles in his community.'],
        ['Luthuli was allowed to work freely without bans after taking on a leading role in resistance.', false, 'He was repeatedly banned and put under house arrest.'],
        ['Gandhi arrived in South Africa as a lawyer.', true, 'The presentation describes him as a young lawyer when he arrived.'],
        ['Gandhi’s approach treated violence as necessary for opposing unjust laws.', false, 'His method relied on non-violence.'],
        ['The Defiance Campaign brought the ANC and the South African Indian Congress together.', true, 'They launched the campaign jointly.'],
        ['In the Defiance Campaign, volunteers confined their actions to private discussions with officials.', false, 'They openly challenged restrictions through peaceful disobedience.'],
        ['A volunteer recalled leading a group of 20 at New Brighton railway station.', true, 'The account describes a group of 20 taking part there.'],
        ['Campaign volunteers were guaranteed bail, so they did not expect to spend time in prison.', false, 'The account describes volunteers being expected to serve prison time.'],
        ['The government followed the campaign with harsher laws.', true, 'One example was the Public Safety Act of 1953.'],
        ['The Congress Alliance restricted opposition to members of a single racial group.', false, 'It promoted multi-racial resistance.'],
        ['The Defiance Campaign helped build support for the struggle outside South Africa.', true, 'Groups formed abroad, including in London and New York.'],
        ['The American Committee on Africa and the Defence and Aid Fund were both established in the same city.', false, 'The former was established in New York and the latter in London.']
    ];

    const sections = [
        {
            title: 'Early Resistance and the SACP',
            memory: [
                ['January 1912', 'Founding of the organisation that became the ANC'],
                ['1921', 'Start of a Communist Party in South Africa'],
                ['1950', 'The government banned the SACP'],
                ['Underground activity', 'The party continued organising in secret after the ban'],
                ['Petitions', 'Written requests used in early ANC protest'],
                ['Discussions', 'An early method based on talking through demands'],
                ['Collective interests', 'The communist model put the wider community before individuals'],
                ['Late 1940s', 'The ANC began shifting towards more direct action']
            ],
            drag: [
                ['The ANC’s aim', 'Unite Africans to defend their rights and freedoms.'],
                ['The government’s early reaction', 'Officials tended to ignore moderate protest.'],
                ['The expectation of some ANC leaders', 'The introduction of apartheid might provoke more resistance.'],
                ['The experience of apartheid’s opponents', 'The system grew more oppressive as it became entrenched.']
            ],
            snake: [
                ['Who ignored the ANC’s early appeals?', 'The South African government', 'The ANC Youth League', 'The South African Indian Congress', 'The American Committee on Africa'],
                ['Which form of protest involves submitting a written request?', 'A petition', 'Underground activity', 'A state of emergency', 'House arrest'],
                ['What could a banned organisation no longer do legally?', 'Operate openly', 'Claim collective interests mattered', 'Exist in people’s memories', 'Have had members before it was banned'],
                ['Which comparison explains the ANC’s early change in methods?', 'Requests and discussions gave way to more direct opposition', 'Emergency powers gave way to petitions', 'The state moved from direct opposition to discussions', 'The Youth League abandoned all protest in favour of private meetings'],
                ['Which type of ownership did the communist model reject for large industries?', 'Private ownership', 'Collective ownership', 'Ownership for shared benefit', 'Control for the benefit of the wider community'],
                ['Did some ANC leaders expect apartheid to last more than 40 years?', 'No, they did not expect it to last that long', 'Yes, they expected it to last that long', 'Yes, but only outside South Africa', 'Yes, they expected it to last precisely 40 years'],
                ['What sort of hardship did the early ANC face alongside segregation?', 'Growing poverty', 'A surge in access to equal political rights', 'The end of all restrictions on organising', 'A government response that granted all its demands']
            ]
        },
        {
            title: 'Youth League and the Programme of Action',
            memory: [
                ['1943', 'Women gained full ANC membership'],
                ['1944', 'The ANC Youth League was formed'],
                ['Anton Lembede', 'President when the Youth League was formed'],
                ['Mandela, Tambo and Sisulu', 'Three young Youth League members named in the chapter'],
                ['1948', 'The National Party won the whites-only election'],
                ['Direct action', 'The Youth League pressed for action against policies rather than relying on appeals'],
                ['1949', 'The Youth League introduced the Programme of Action'],
                ['Mass-based organisation', 'An organisation with broad public participation']
            ],
            drag: [
                ['Whites-only election', 'The National Party won the 1948 vote.'],
                ['Apartheid', 'The government tightened racial segregation after the election.'],
                ['Programme of Action', 'The Youth League called for the ANC to take a firmer stand.'],
                ['Turning point', 'An important change in the direction of a historical process.']
            ],
            snake: [
                ['What was the Youth League’s relationship to the ANC?', 'It was the ANC’s youth organisation', 'It was a government emergency committee', 'It was a separate international aid fund', 'It was the name given to prison volunteers'],
                ['Which happened first, women gaining full ANC membership in 1943 or the Youth League forming in 1944?', 'Women gained full membership first', 'The Youth League formed first', 'They happened in the same year', 'Both happened after the Defiance Campaign'],
                ['Which body introduced the 1949 Programme of Action?', 'The ANC Youth League', 'The Defence and Aid Fund', 'The American Committee on Africa', 'The National Party'],
                ['What did some younger ANC members think the older approach lacked?', 'A direct challenge to government policy', 'More time spent writing petitions', 'More control over the police', 'Permission to become a whites-only group'],
                ['What did the word “mass” signal in the Youth League’s plan?', 'The ANC should involve far more people', 'The ANC should stay small and secret', 'Only party leaders should take part', 'Groups outside South Africa should make all decisions'],
                ['What title did Lembede hold in the newly formed Youth League?', 'President', 'Chief', 'Teacher', 'Lawyer'],
                ['Who was excluded from voting in the 1948 election that brought the National Party to power?', 'People who were not white', 'Only members of the SACP', 'Only ANC Youth League members', 'Only people living outside South Africa']
            ]
        },
        {
            title: 'Luthuli, Gandhi and Non-Violence',
            memory: [
                ['Albert Luthuli', 'The ANC leader who was also a Zulu chief'],
                ['1952', 'The year Luthuli became the ANC leader'],
                ['House arrest', 'An order confining someone to their home'],
                ['Christianity', 'Luthuli’s religious faith'],
                ['Mahatma Gandhi', 'Indian leader who influenced the Defiance Campaign'],
                ['Lawyer', 'Gandhi’s profession when he arrived in South Africa'],
                ['Satyagraha', 'Gandhi’s method based on truth, love and non-violence'],
                ['South African Indian Congress', 'Co-organiser of the Defiance Campaign alongside the ANC']
            ],
            drag: [
                ['Government pressure on Luthuli', 'Officials told him to leave the ANC.'],
                ['Luthuli’s choice', 'He stayed with the ANC despite the demand to resign.'],
                ['Gandhi’s cause in South Africa', 'He led a movement against laws that discriminated against Indian people.'],
                ['Direct non-violent confrontation', 'Activists challenged the authorities without using violence.']
            ],
            snake: [
                ['Which of Luthuli’s roles involved helping pupils learn?', 'School teacher', 'Chief', 'Farmer', 'Writer'],
                ['What did Luthuli choose when told to abandon ANC membership?', 'He remained with the organisation', 'He resigned immediately', 'He joined the National Party', 'He left to run a London aid fund'],
                ['Which came first, Gandhi’s arrival in South Africa in 1893 or the banning of the SACP in 1950?', 'Gandhi’s arrival came first', 'The SACP ban came first', 'Both happened in the 1890s', 'Both happened in 1950'],
                ['Which pair best expresses the values behind Satyagraha?', 'Truth and love', 'Private profit and personal wealth', 'Segregation and state control', 'Police authority and public order'],
                ['What was Gandhi challenging in South Africa?', 'Discrimination under unfair laws', 'The award of full ANC membership to women', 'The founding of the ANC Youth League', 'The establishment of an aid fund in London'],
                ['Whom did Gandhi’s ideas influence as they planned the campaign?', 'Both the ANC and the South African Indian Congress', 'The National Party and its police force', 'Only the American Committee on Africa', 'Only the government officials who declared emergencies'],
                ['Which action by the authorities prevented Luthuli from freely leaving home?', 'Placing him under house arrest', 'Removing him from the position of chief', 'Asking him to resign from the ANC', 'Letting him continue teaching']
            ]
        },
        {
            title: 'Defiance and Its Consequences',
            memory: [
                ['Civil disobedience', 'Deliberate and peaceful lawbreaking to oppose injustice'],
                ['New Brighton', 'Railway station where a volunteer recalled leading a group of protesters'],
                ['Eastern Cape', 'Region where police violence prompted the campaign to be called off'],
                ['Public Safety Act', '1953 law authorising a state of emergency'],
                ['Congress Alliance', 'Promoted multi-racial resistance in later years'],
                ['London', 'City where the Defence and Aid Fund was formed'],
                ['New York', 'City where the American Committee on Africa was formed'],
                ['More than 8,000', 'Number arrested in the volunteer’s account of the campaign']
            ],
            drag: [
                ['Public attention', 'Organisers hoped the campaign would bring the unjust laws into public debate.'],
                ['Membership growth', 'Participation helped revitalise the ANC.'],
                ['Harsher laws', 'The government responded by increasing its powers.'],
                ['International solidarity', 'Organisations abroad supported the South African struggle.']
            ],
            snake: [
                ['What did some volunteers refuse to carry in order to challenge apartheid rules?', 'Passes', 'Petitions', 'Letters of support', 'Books about Gandhi'],
                ['Where did some volunteers sit in protest at separate public facilities?', 'Parks set aside for white people', 'The London offices of an aid fund', 'A meeting of the American Committee on Africa', 'A classroom used by the Youth League'],
                ['Which number identifies the size of the group a volunteer recalled leading at a railway station?', '20', '21', '7,000', '100,000'],
                ['How did the ANC respond to police violence in the Eastern Cape?', 'It called off the Defiance Campaign', 'It passed the Public Safety Act', 'It banned the Communist Party', 'It closed all overseas support organisations'],
                ['Which group formed in South Africa as part of the wider resistance after the campaign?', 'Coloured People’s Congress', 'American Committee on Africa', 'Defence and Aid Fund for South Africa', 'South African Native National Congress'],
                ['Which phrase best describes a shared campaign by groups from different racial backgrounds?', 'Multi-racial resistance', 'Private ownership', 'House arrest', 'A whites-only election'],
                ['What does support from organisations based in two different countries show?', 'The opposition gained international support', 'The campaign involved only one local community', 'The ANC became part of the National Party', 'The Public Safety Act was repealed overseas']
            ]
        }
    ];

    const millionaire = [
        ['Which statement best summarises the ANC’s founding purpose?', 'To unite Africans and defend their rights and freedoms', 'To enforce restrictions on who could organise', 'To form an independent aid fund in London', 'To prevent communities from acting together', 'Think about why the organisation wanted to bring people together.'],
        ['How did the spread of apartheid change the way its opponents understood the system?', 'They saw it becoming more oppressive towards those who resisted', 'They concluded it made protest unnecessary', 'They saw the government abandon racial separation', 'They agreed the system could only last a few months', 'Consider how the authorities’ treatment of opponents changed.'],
        ['Why were moderate methods insufficient when the government ignored them?', 'They did not put enough pressure on officials to change unfair policies', 'They gave the ANC temporary control of the government', 'They automatically brought the public into the campaign', 'They forced the government to repeal apartheid', 'Consider the effect of a request officials can set aside.'],
        ['How did banning the SACP affect the way it worked?', 'The party continued organising out of public view', 'The party gained the right to run public campaign offices', 'The party took over the whites-only election', 'The party became the public face of the National Party', 'The ban limited open activity.'],
        ['Which statement about wealth matches the communist model in the presentation?', 'It rejects personal wealth and private profit as goals', 'It treats private profit as more important than equality', 'It gives private owners control of all sources of wealth', 'It treats personal wealth as the main reason to govern', 'The presentation puts shared interests first.'],
        ['What can we infer from the Youth League’s demand for direct action?', 'Members were dissatisfied with the limited effect of the earlier methods', 'Members wanted the ANC to stop opposing government policy', 'Members wanted to copy the government’s bans', 'Members believed no public action would ever be useful', 'Compare the Youth League’s message with earlier appeals.'],
        ['What does admitting women as full ANC members in 1943 illustrate?', 'A widening of full participation in the organisation', 'A decision to narrow membership to chiefs', 'The creation of an overseas solidarity fund', 'The replacement of the ANC by its Youth League', 'Consider who could take part as a full member.'],
        ['Why is the Programme of Action described as a turning point?', 'It changed the organisation’s approach and called for broader involvement', 'It returned the ANC to its earliest methods with no changes', 'It ended all action against government policy', 'It established the South African Communist Party', 'A turning point changes the direction events take.'],
        ['What did the programme aim to change about the scale of the struggle?', 'It sought to mobilise many ordinary people', 'It sought to limit the struggle to a few party officials', 'It sought to transfer the struggle entirely overseas', 'It sought to restrict participation to lawyers', 'Think about the intended audience of a mass movement.'],
        ['How are the Youth League and the Defiance Campaign connected?', 'The League’s call for direct action helped shape the later campaign', 'The campaign was completed before the League was formed', 'The League enforced the measures protesters opposed', 'The League wrote the Public Safety Act to end the campaign', 'Follow the change from calling for action to organising it.'],
        ['What does Luthuli’s refusal to resign from the ANC show?', 'He stood by his political commitment despite pressure on his position as chief', 'He gave up his political beliefs to keep his title', 'He left South Africa and stopped opposing apartheid', 'He chose to join the government that was restricting protest', 'Compare his choice with the government’s demand.'],
        ['Which two examples show the government using different kinds of pressure on Luthuli?', 'Removing him as a chief and placing him under house arrest', 'Electing him Youth League president and admitting him to the ANC', 'Sending him to London and asking him to lead an aid fund', 'Appointing him to the police and asking him to write a law', 'One affected his public position and the other his freedom of movement.'],
        ['Which statement best captures Gandhi’s contribution to the later campaign?', 'His methods offered a way to challenge unjust laws peacefully', 'He argued that resistance should depend on weapons', 'He wrote the legislation restricting emergency powers', 'He asked the two campaigning organisations to avoid public action', 'Recall how Satyagraha combined action and non-violence.'],
        ['What made the Defiance Campaign direct even though it was peaceful?', 'People challenged the rules by deliberately acting against them', 'They avoided every public restriction and wrote only private letters', 'They accepted the laws and stopped calling for change', 'They waited until all restrictions had been lifted', 'Think about action that directly tests a restriction.'],
        ['Which was the wider goal behind attracting attention to apartheid laws?', 'To press the government to change the laws', 'To make the laws more widely accepted', 'To reduce publicity for non-violent protest', 'To end cooperation between the campaign organisers', 'Public attention was a means to an end.'],
        ['What do the number of arrests and the account of prison terms suggest about participants?', 'Many were willing to bear personal costs to oppose apartheid', 'Most had a guarantee against prosecution', 'Most took part only on the condition they kept their jobs', 'They expected the authorities to approve their actions in advance', 'Consider what volunteers risked.'],
        ['Which comparison distinguishes the campaign’s methods from the authorities’ reaction in the Eastern Cape?', 'Peaceful protest was met with police violence', 'Violent protest was met only with written petitions', 'Both groups used the same peaceful methods', 'The authorities joined the protesters in refusing passes', 'Identify who used violence in the chapter’s account.'],
        ['Which outcome shows the campaign could strengthen the movement even though it ended?', 'The ANC gained many more members', 'The ANC dissolved as soon as the protests stopped', 'The state abandoned every law opponents challenged', 'The ANC and its allies stopped working with other groups', 'Consider the movement’s ability to organise people afterwards.'],
        ['What did the Public Safety Act change about the government’s response to opposition?', 'It gave the government the option of declaring an emergency', 'It limited officials to hearing petitions', 'It required police to be replaced by volunteer organisers', 'It stopped the government from acting when it claimed public order was threatened', 'Recall the additional power in the 1953 law.'],
        ['What distinguishes the Congress Alliance from the overseas support groups?', 'It helped organise multi-racial resistance inside South Africa', 'It was a New York group formed to support another country', 'It was a London fund with no South African members', 'It was a government body responsible for emergency declarations', 'Compare work inside the country with solidarity abroad.'],
        ['Which outcome shows the campaign built new links inside South Africa?', 'New organisations formed that could work together against apartheid', 'Protest groups abandoned cooperation across racial lines', 'The National Party invited opposition to write the emergency law', 'The SACP became an overseas aid committee', 'Look at the resistance organisations that formed afterwards.'],
        ['Which pair belongs to the international response?', 'Defence and Aid Fund for South Africa and American Committee on Africa', 'ANC Youth League and National Party', 'Congress Alliance and ANC Youth League', 'South African Communist Party and the National Party', 'Both organisations in the answer were formed abroad.'],
        ['What can we tell from the formation of support groups in London and New York?', 'The struggle had allies beyond the borders of South Africa', 'The Defiance Campaign was organised by the South African police abroad', 'Both groups were established in the Eastern Cape', 'The campaign excluded support from other countries', 'The places named are outside South Africa.'],
        ['Why did repressive laws and resistance grow alongside each other?', 'People challenged unfair rules and the government responded by tightening control', 'The government gradually removed restrictions whenever activists protested', 'Resistance leaders took charge of the police response', 'Both sides adopted the same goals and methods', 'Trace the pattern from protest to the government’s response.'],
        ['Which sequence puts the main developments in order?', 'Youth League formed, Programme of Action introduced, Defiance Campaign launched, Public Safety Act passed', 'Programme introduced, Youth League formed, Public Safety Act passed, campaign launched', 'Campaign launched, Programme introduced, Youth League formed, Public Safety Act passed', 'Public Safety Act passed, Youth League formed, campaign launched, Programme introduced', 'The four dates are 1944, 1949, 1952 and 1953.'],
        ['What does Luthuli’s experience show about repression beyond the policing of demonstrations?', 'The authorities could punish a leader through loss of office and limits on movement', 'The authorities only acted when someone stepped into a park', 'Repression affected new members but left all leaders free', 'Officials tried to end opposition by promoting its leaders', 'Consider what happened to Luthuli as a chief and at home.'],
        ['Which example best illustrates civil disobedience rather than a petition?', 'Deliberately entering a racially reserved facility as a peaceful protest', 'Asking officials in writing to change a restriction', 'Passing a resolution at a private meeting', 'Holding a discussion without challenging a rule directly', 'A peaceful act of civil disobedience deliberately breaks a rule.'],
        ['What could a wider ANC membership make possible after the campaign?', 'A larger base of people to mobilise for later opposition', 'An automatic repeal of harsher laws', 'An end to the need for cooperation with allies', 'The removal of emergency powers before the Act was passed', 'Think about what more members can contribute to a movement.'],
        ['Which statement best explains how planned arrests differed from the police violence that stopped the campaign?', 'Organisers accepted arrests to highlight injustice, while the ANC ended the campaign after violence against peaceful protesters', 'Organisers hoped to avoid all arrests, while the police agreed to join the protest', 'Both events were reported as a planned strategy of the protest organisers', 'The campaign continued because the army repealed the emergency law', 'Distinguish the organisers’ strategy from the authorities’ later response.'],
        ['Which conclusion accounts for both the campaign’s gains and its limits?', 'It helped strengthen and broaden resistance while the state still responded with tougher controls', 'It immediately ended all apartheid restrictions and made further resistance unnecessary', 'It weakened the ANC and produced no new alliances or support', 'It led the government and the activists to adopt the same methods', 'Include the growth of organised resistance and the government’s response.']
    ];

    const jeopardy = [
        ['What was the gap between the earliest ANC leaders’ expectation and the length of time apartheid survived?', 'Some leaders expected apartheid to provoke stronger resistance and did not imagine it would survive for more than 40 years.'],
        ['What made activists change their view of the threat posed by apartheid as it became established?', 'They saw the system become more oppressive and more aggressive towards its opponents.'],
        ['Give three methods of protest associated with the ANC’s early approach.', 'Petitions, discussions and resolutions.'],
        ['How did the government’s response to early petitions differ from its reaction to direct challenges during the 1950s?', 'It tended to ignore the earlier petitions but increasingly used harsh measures against direct opposition.'],
        ['What does the SACP’s underground activity show about the difference between banning an organisation and ending its activity?', 'A ban can stop an organisation from working openly while its members continue organising in secret.'],
        ['Which three things did the lesson’s description of communism reject in addition to large industries being privately owned?', 'Private property, profit and personal wealth.'],
        ['Name three people who were involved in the ANC Youth League alongside its president.', 'Nelson Mandela, Oliver Tambo and Walter Sisulu.'],
        ['What changed about the country’s government four years after the Youth League was created?', 'The National Party came to power after winning the whites-only election in 1948.'],
        ['What can the late-1940s change in ANC strategy tell us about the role of younger members?', 'Youth League members pressed the organisation to move beyond moderate protests and challenge government policies more directly.'],
        ['Which two aims of the 1949 Programme of Action concern who would take part and how the ANC would act?', 'It sought to involve many more people and commit the ANC to stronger action against government policies.'],
        ['Why does the 1943 change in women’s status in the ANC matter when discussing mass participation?', 'It widened access to full membership before the ANC formally called for a greater mass base.'],
        ['Name two occupations Albert Luthuli held in addition to serving as a chief.', 'Examples include school teacher, writer and farmer.'],
        ['What position did Luthuli take up in the ANC in the same year the Defiance Campaign began?', 'He became the leader of the ANC in 1952.'],
        ['How did removal from his position as chief differ from placing Luthuli under house arrest?', 'Dismissal took away his position as chief, while house arrest restricted his movement.'],
        ['What personal belief and what type of resistance are both associated with Luthuli?', 'He was a committed Christian and a leading figure in non-violent anti-apartheid resistance.'],
        ['Why is the South African period in Gandhi’s life relevant to this chapter?', 'He organised against discriminatory laws affecting Indian people and developed an approach which later influenced the Defiance Campaign.'],
        ['How did Gandhi’s arrival in South Africa differ from the leadership role he later took on there?', 'He arrived as a young lawyer and later led opposition to laws that discriminated against Indian people.'],
        ['What sources of strength did Gandhi’s idea of Satyagraha emphasise?', 'Truth, love and non-violence.'],
        ['How did the two organisations behind the Defiance Campaign connect Gandhi’s ideas to their own struggle?', 'The ANC and South African Indian Congress used the idea of confronting injustice without violence in a joint campaign against apartheid laws.'],
        ['Which year connects Luthuli’s appointment as ANC leader with the launch of a joint civil disobedience campaign?', '1952.'],
        ['How does civil disobedience differ from obeying a law while asking for it to change?', 'It deliberately breaks a law peacefully to protest against it, while an appeal can be made without breaking it.'],
        ['Give one example of challenging racial restrictions on space and one of challenging the rules on documents.', 'Examples include using a whites-only entrance or sitting in a park reserved for white people, and refusing to carry a pass.'],
        ['Where did a volunteer recall leading a group, and how many people were in that group?', 'At New Brighton railway station, with a group of 20.'],
        ['Approximately how many people were arrested according to the account of a Defiance Campaign volunteer?', 'More than 8,000.'],
        ['Name two sacrifices described in the account of volunteering for the campaign.', 'Volunteers risked losing their jobs and serving prison time.'],
        ['How did the expectation of serving a prison term fit the campaign’s idea of public protest?', 'Volunteers were prepared to accept the consequences and hoped mass arrests would draw attention to the laws.'],
        ['What did the organisers hope would happen between the mass arrests and a change to the law?', 'They hoped the arrests would draw public attention to apartheid laws and build pressure on the government.'],
        ['What contrast can be drawn between the growth of the ANC and the continuation of the Defiance Campaign?', 'Membership rose sharply even though the ANC later called off the protests after police violence in the Eastern Cape.'],
        ['By about how many members did the ANC grow if membership rose from 7,000 to 100,000?', 'About 93,000 members.'],
        ['Which evidence shows that peaceful protest did not guarantee that authorities would respond peacefully?', 'Police responded violently to peaceful protests in the Eastern Cape.'],
        ['Why could the ANC end the protests without ending the broader campaign against apartheid?', 'Calling off one campaign after police violence did not dissolve the ANC or its new alliances. The chapter describes resistance continuing in later years.'],
        ['What condition did the government have to believe was present to declare a state of emergency under the 1953 law?', 'It had to believe that public order was threatened.'],
        ['Which event introduced additional emergency powers, and how soon after the launch of the Defiance Campaign did it happen?', 'The Public Safety Act was passed in 1953, one year after the campaign began in 1952.'],
        ['Name the two new South African organisations listed alongside the Congress Alliance in the campaign’s aftermath.', 'The Coloured People’s Congress and the Congress of Democrats.'],
        ['What made the Congress Alliance significant in later resistance?', 'It helped people from different racial groups organise together against apartheid.'],
        ['Name the organisation formed in London and the one formed in New York.', 'The Defence and Aid Fund for South Africa in London and the American Committee on Africa in New York.'],
        ['Which US movement was Martin Luther King known for, and in which US city did a separate committee form to support the struggle against apartheid?', 'He was known for the US Civil Rights Movement. The American Committee on Africa was formed in New York.'],
        ['State one outcome that strengthened the ANC, one that broadened resistance domestically and one that extended support abroad.', 'Membership grew, new groups and the Congress Alliance strengthened multi-racial resistance, and organisations formed overseas.'],
        ['Use one example concerning an organisation and one concerning an individual to illustrate repression.', 'The government banned the SACP and dismissed Luthuli as a chief or restricted him through house arrest.'],
        ['Why would judging the campaign only by whether it changed a law miss an important part of its impact?', 'It strengthened the ANC and encouraged cooperation and international solidarity even while the authorities introduced harsher laws.']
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
            { id: pair + 1, text: term }, { id: pair + 1, text: meaning }
        ]);
        content.dragTitles['unit' + number] = title;
        content.drag['unit' + number] = drag.map(([item, match]) => ({ item, match }));
        content.snakeTitles['game' + number] = title;
        content.snake['game' + number] = snake.map(toChoice);
    });

    return content;
})();
