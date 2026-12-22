'use strict';

// Based on Formation of PAC.pdf, pages 1–27, including the contrasting accounts of Sharpeville.
window.MayGrade9Term3Pac = (() => {
    const definitions = [
        ['Africanist', 'A name used in the chapter for ANC members who saw the struggle against apartheid as one that Africans should lead.'],
        ['Repression', 'The use of measures such as bans, arrests and stricter laws to suppress opposition.'],
        ['Reference book', 'The official name for the document used to control where Black South Africans could live and work.'],
        ['Conviction', 'A formal finding that someone was guilty of breaking a law.'],
        ['Prosecution', 'The legal process of bringing a charge against someone and pursuing it in court.'],
        ['Fine', 'A monetary penalty imposed for breaking a law.'],
        ['Anti-pass campaign', 'Organised opposition to the laws that required Black South Africans to carry passes.'],
        ['Eyewitness', 'Someone who was present and describes what they saw or heard.'],
        ['Strike', 'A collective refusal by workers to continue working.'],
        ['Peaceful march', 'A group walking together to make its demands known without using violence.'],
        ['Temporary bail', 'Release from custody for a limited time while awaiting trial.'],
        ['Exile', 'Living outside one’s country after leaving it because of political pressure or danger.'],
        ['State of Emergency', 'A formal government declaration that allows exceptional measures.'],
        ['Armed wing', 'The part of a political movement formed to carry out armed resistance.'],
        ['Underground activity', 'Continuing a movement’s work in secret once it can no longer operate legally in public.'],
        ['Boycott', 'Refusing to buy or use something as a form of protest.'],
        ['Detention without charge', 'Holding someone in custody without formally accusing them of an offence.'],
        ['Solitary confinement', 'Holding a detainee apart from other prisoners.'],
        ['Statement from the dock', 'An accused person’s address to the court from the place where defendants sit.'],
        ['Internal resistance', 'Opposition coordinated from inside the country.']
    ];

    const terms = [
        ['Pan-Africanist Congress', 'What is the full name of the PAC?'],
        ['African National Congress', 'What is the full name of the organisation that the Africanist members left?'],
        ['Robert Sobukwe', 'Who served as the PAC’s first president?'],
        ['Congress of Democrats', 'Which white organisation is named as an example of a group the PAC did not want as a partner?'],
        ['Dompas', 'What commonly used Afrikaans name did people give to the pass book?'],
        ['21 March 1960', 'On what full date did police open fire outside Sharpeville police station?'],
        ['Sharpeville police station', 'Where did the crowd gather during the anti-pass protest that ended in a massacre?'],
        ['Philip Kgosana', 'Who led the march from Langa to central Cape Town?'],
        ['University of Cape Town', 'At which university was Kgosana a student in 1959?'],
        ['Langa and Nyanga', 'Which two Cape Town townships experienced rising tension after Sharpeville?'],
        ['Minister of Justice', 'Which government minister did the Cape Town police chief promise Kgosana he could meet?'],
        ['Unlawful Organisations Act', 'Which law passed after the State of Emergency banned the ANC and the PAC?'],
        ['Umkhonto we Sizwe', 'What is the full name of the ANC’s armed wing, abbreviated MK?'],
        ['Poqo', 'What was the name of the PAC’s armed wing?'],
        ['Trafalgar Square', 'At which square did thousands gather to launch a boycott of South African goods?'],
        ['General Law Amendment Act', 'Which law passed in 1963 allowed police to detain people for 90 days without charging them?'],
        ['Liliesleaf', 'What was the name of the farm associated with MK leaders arrested in 1963?'],
        ['Percy Yutar', 'Who was the state prosecutor in the Rivonia Trial?'],
        ['Robben Island', 'To which prison were the eight people sentenced to life imprisonment in June 1964 sent?'],
        ['Black Consciousness', 'Which movement does the chapter associate with renewed resistance in the 1970s?']
    ];

    const spinChoice = [
        ['In which year was the PAC formed?', '1959', '1958', '1960', '1963'],
        ['How did the PAC describe who should lead the anti-apartheid struggle?', 'It saw the struggle as an African struggle', 'It wanted white organisations to lead it', 'It wanted the police to lead it', 'It wanted it led from a university administration'],
        ['Why did the PAC distrust white organisations as partners?', 'It believed white people had too much to lose under a change of system', 'It believed they could not speak to workers', 'It believed they could not take part in a boycott', 'It believed they lived entirely outside South Africa'],
        ['How many Africans were being convicted under pass laws each year by 1958?', 'About 500,000', 'About 30,000', 'About 5,000', 'About 180'],
        ['Which choice best describes what a pass could restrict?', 'Where a person could live and the kinds of work they could do', 'Which newspaper a person could read in prison', 'Which university course a person could take', 'Whether a person could buy goods overseas'],
        ['What could happen if a Black adult could not show a pass when demanded?', 'Arrest and prosecution, followed by a fine or jail', 'Automatic permission to stay in the city', 'A promise of a meeting with the Minister of Justice', 'Release from the pass requirement for 90 days'],
        ['What were the Sharpeville protesters publicly challenging?', 'The apartheid pass laws', 'The running of the Rivonia Trial', 'A boycott of South African goods', 'The closure of Liliesleaf Farm'],
        ['What does the chapter record about the number of people wounded at Sharpeville?', '180 were wounded', '69 were wounded', '30,000 were wounded', '300 were wounded'],
        ['The government spokesperson said police acted in self-defence. Photographer Ian Berry said police were in no danger. What do the accounts show?', 'People gave conflicting versions of the threat police faced', 'Both agreed police were in danger', 'Both said police gave the crowd a warning', 'Both were written by police at the scene'],
        ['What stopped Kgosana from living on the university campus?', 'Black students had no boarding facilities on campus', 'He was already living in exile overseas', 'The university had moved its classes to Langa', 'He was serving a sentence on Robben Island'],
        ['What effect did the workers’ strike have in Cape Town?', 'It brought industry to a standstill', 'It started classes at the University of Cape Town', 'It opened new campus boarding facilities', 'It ended all police activity in nearby townships'],
        ['What did the Cape Town police chief ask marchers to do before arranging a meeting?', 'Return home', 'Go to Pretoria', 'Remain in the city centre overnight', 'Visit the university campus'],
        ['What happened when Kgosana arrived for the promised meeting?', 'He was arrested', 'He was appointed Minister of Justice', 'He was sent back to lead the march', 'He was offered a room on campus'],
        ['What did headlines abroad do after the Sharpeville Massacre?', 'Drew attention to the brutality of apartheid', 'Kept information about apartheid inside South Africa', 'Described a verdict already reached at Rivonia', 'Announced the end of the anti-apartheid boycott'],
        ['Which step followed the emergency declaration and immediately affected both major opposition organisations?', 'The government banned both through a new law', 'Both organisations received permission to work openly', 'Both organisations moved into government offices', 'The government withdrew all pass restrictions'],
        ['What did the 1963 detention law limit besides freedom of movement?', 'Access to a lawyer', 'Access to temporary university accommodation', 'Access to an international newspaper subscription', 'Access to a trade union’s membership register'],
        ['What happened to some people at Liliesleaf when police raided the farm?', 'Some MK leaders were arrested', 'They were granted bail for Christmas', 'They were appointed to run the boycotts', 'They were all acquitted at the farm'],
        ['Why was Mandela already in prison at the time of the Rivonia raid?', 'He had been sentenced for travelling outside the country without a passport', 'He had been found guilty in the Rivonia Trial in 1964', 'Police had arrested him on arrival for Kgosana’s meeting', 'He had been arrested as a reporter at Sharpeville'],
        ['What did Mandela do instead of giving evidence as a defence witness?', 'He made a statement from the dock', 'He acted as the state prosecutor', 'He delivered the verdict', 'He left the country during the hearing'],
        ['What sentence was given to eight of the Rivonia accused?', 'Life imprisonment', 'A three-year prison term', 'A further 90 days without charge', 'A fine for breaking the pass laws']
    ];

    const trueFalse = [
        ['Some members of the ANC broke away and helped create the PAC.', true, 'The chapter calls these members Africanists.'],
        ['The PAC wanted the Congress of Democrats to lead its anti-apartheid campaign.', false, 'The PAC did not want to work with that organisation.'],
        ['The pass laws could affect whether Black adults were allowed to be in a particular city.', true, 'The pass system restricted where people could be, live and work.'],
        ['The Passes Act gave workers the right to choose any type of job without restriction.', false, 'It could determine the work they were allowed to do.'],
        ['Both the ANC and the PAC organised anti-pass campaigns in 1960.', true, 'The chapter names both organisations and describes the PAC’s March protest.'],
        ['The PAC’s protest at Sharpeville was aimed at getting the pass laws applied more strictly.', false, 'The protest was aimed at opposing pass laws and their enforcement.'],
        ['The historian Tom Lodge records 69 deaths at Sharpeville.', true, 'His account and the main lesson give the same count.'],
        ['All the accounts of Sharpeville agree that the police fired only after facing a threat to their lives.', false, 'The official account claimed self-defence, but eyewitness accounts disputed that explanation.'],
        ['Kgosana continued his political activity in Langa after failing his first year at university.', true, 'He remained politically active there.'],
        ['The Langa marchers made their way to the city centre chanting throughout the march.', false, 'Eyewitnesses describe the marchers as silent.'],
        ['Kgosana managed to persuade the marchers to return home.', true, 'They dispersed after the police chief promised to arrange a meeting.'],
        ['Kgosana first left South Africa before leading the Langa march.', false, 'He fled later, at the end of 1960, while on temporary bail.'],
        ['Some activists continued their struggle after leaving South Africa.', true, 'The chapter describes members continuing the struggle in exile.'],
        ['The international boycott encouraged people to buy more South African goods.', false, 'The boycott meant refusing to buy those goods in protest.'],
        ['Police could arrest and detain someone again under the 1963 law after the initial 90 days.', true, 'The law allowed a further period of detention.'],
        ['Liliesleaf was located on Robben Island.', false, 'Liliesleaf was in Rivonia, while Robben Island was the site of the prison.'],
        ['Mandela’s international reputation helped the ANC use the trial to attract worldwide attention.', true, 'The trial provided a way to draw attention and support abroad.'],
        ['Percy Yutar served as Mandela’s defence lawyer.', false, 'He was the state prosecutor.'],
        ['Organised resistance inside South Africa slowed after the Rivonia Trial.', true, 'Many leaders were in prison or exile.'],
        ['The chapter places renewed resistance associated with Black Consciousness before the Sharpeville Massacre.', false, 'It dates that renewal to the 1970s, after the events of 1960.']
    ];

    const sections = [
        {
            title: 'The PAC and the Pass Laws',
            memory: [
                ['6 April 1959', 'Date the PAC was formed'],
                ['Pan-Africanist Congress', 'The organisation founded by Africanist members who split from the ANC'],
                ['Robert Sobukwe', 'The PAC’s first president'],
                ['Congress of Democrats', 'An organisation the PAC did not want to work with'],
                ['Africanists', 'The members of the ANC who broke away'],
                ['Dompas', 'Common Afrikaans name for the pass book'],
                ['Reference book', 'Official name for the pass book'],
                ['Half a million a year', 'Approximate number of pass-law convictions reported by 1958']
            ],
            drag: [
                ['Residence', 'Passes affected where a worker was allowed to live.'],
                ['Type of work', 'The rules could specify what work a person was allowed to do.'],
                ['Presence in an area', 'The pass could determine whether a person could be in a particular city.'],
                ['A police demand', 'A Black adult had to produce their pass immediately when asked.']
            ],
            snake: [
                ['Which political difference led Africanist members to leave the ANC?', 'They wanted the struggle to be led by Africans without non-African organisations as partners', 'They wanted police chiefs to lead the struggle', 'They wanted the apartheid government to appoint their leaders', 'They wanted international newspapers to run the campaign'],
                ['What was the literal meaning of the nickname dompas?', 'Stupid pass', 'Free movement', 'Work permit', 'Temporary home'],
                ['Which group had to carry a pass under the rules described in this chapter?', 'Black adults', 'Newspaper reporters from every country', 'University students of every race', 'Only people already serving a prison sentence'],
                ['Under the logic of the pass laws, what status did the apartheid state assign to Africans in areas it designated as white?', 'Temporary travellers', 'Permanent residents with unrestricted rights', 'Government representatives', 'Overseas journalists'],
                ['When could a police officer ask to see a pass?', 'At any time', 'Only at a university', 'Only during a scheduled court trial', 'Only after the holder had spent 90 days in custody'],
                ['Which example illustrates a financial penalty under the pass laws?', 'A fine', 'A court acquittal', 'A police promise', 'A university grant'],
                ['Which happened earlier, the exceptionally high pass-law conviction rate reported for 1958 or the formation of the PAC?', 'The high conviction rate was already being reported', 'The PAC formed first', 'Both happened in 1963', 'Both happened after the Langa March']
            ]
        },
        {
            title: 'Sharpeville and the Langa March',
            memory: [
                ['21 March 1960', 'Date of the Sharpeville Massacre'],
                ['69 deaths', 'The count reported for Sharpeville in the chapter'],
                ['180 wounded', 'The injury count given for Sharpeville'],
                ['Philip Kgosana', 'Leader of the march from Langa to Cape Town'],
                ['30 March 1960', 'Date of the peaceful Langa March'],
                ['About 30,000', 'Number of people reported in the Langa March'],
                ['Nyanga and Langa', 'Townships where tensions rose after Sharpeville'],
                ['University of Cape Town', 'Institution where Kgosana studied in 1959']
            ],
            drag: [
                ['Police station at Sharpeville', 'The anti-pass crowd gathered outside this building.'],
                ['Workers’ strike', 'Cape Town industrial activity came to a halt.'],
                ['Return home', 'The condition the police chief set for arranging a meeting.'],
                ['Arrest at the meeting', 'The outcome for Kgosana when he arrived to meet the minister.']
            ],
            snake: [
                ['Which date came first, the Sharpeville Massacre or the march from Langa?', 'The Sharpeville Massacre came first', 'The march from Langa came first', 'They took place on the same day', 'Both took place after the Rivonia Trial'],
                ['What does the chapter say many people were doing when they were killed at Sharpeville?', 'Trying to flee', 'Organising a university meeting', 'Travelling to the Minister of Justice', 'Buying goods at a boycott meeting'],
                ['Which witness was a photographer for Drum magazine?', 'Ian Berry', 'Tom Lodge', 'Colonel J. Pienaar', 'Percy Yutar'],
                ['What post did the official who defended the police response hold?', 'High Commissioner', 'University president', 'State prosecutor at Rivonia', 'Minister of Justice at Kgosana’s meeting'],
                ['How old was Kgosana when he led the march?', '23', '21', '30', '18'],
                ['Where did the Langa marchers end their march into Cape Town?', 'In the city centre', 'At Liliesleaf Farm', 'On Robben Island', 'In Trafalgar Square'],
                ['Why was Kgosana given temporary bail near the end of 1960?', 'To visit his family for Christmas', 'To attend the opening of the Rivonia Trial', 'To return to campus accommodation', 'To meet organisers starting an overseas boycott']
            ]
        },
        {
            title: 'Bans, Resistance and International Pressure',
            memory: [
                ['State of Emergency', 'Declared by the government after the events of 1960'],
                ['Unlawful Organisations Act', 'Banned the ANC and PAC'],
                ['Underground', 'Where both movements continued operating after they were banned'],
                ['Exile', 'Life outside South Africa for some members who continued the struggle'],
                ['Umkhonto we Sizwe', 'The ANC’s armed wing'],
                ['Poqo', 'The PAC’s armed wing'],
                ['Trafalgar Square', 'Location of a gathering to launch a boycott of South African goods'],
                ['Boycott', 'International protest involving refusal to purchase South African goods']
            ],
            drag: [
                ['Newspaper coverage', 'Reports carried news of Sharpeville to readers around the world.'],
                ['Organisations banned', 'The two major movements lost the right to operate openly.'],
                ['A shift in resistance', 'The chapter describes the development of armed wings.'],
                ['Political imprisonment', 'Sobukwe received a three-year sentence after Sharpeville.']
            ],
            snake: [
                ['How long was the boycott of South African goods planned to run in 1960?', 'One month', 'Ninety days', 'Three years', 'One week'],
                ['What did protesters at Trafalgar Square condemn?', 'Racial discrimination in South Africa', 'The admission of students to the University of Cape Town', 'All overseas reporting on Sharpeville', 'The release of Kgosana on temporary bail'],
                ['Who led the ANC’s armed wing named in the lesson?', 'Nelson Mandela', 'Robert Sobukwe', 'Philip Kgosana', 'Percy Yutar'],
                ['Which English phrase is given for Umkhonto we Sizwe?', 'Spear of the Nation', 'Pan-Africanist Congress', 'Congress of Democrats', 'State of Emergency'],
                ['What did some former leaders do after political pressure forced them out of South Africa?', 'They continued the struggle in exile', 'They became police chiefs in Cape Town', 'They stopped all opposition and enforced the bans', 'They took over the state prosecution at Rivonia'],
                ['What sentence did Sobukwe receive after Sharpeville?', 'Three years in jail', 'Ninety days without charge', 'Life imprisonment at the Rivonia Trial', 'A financial penalty only'],
                ['What could happen to members of Poqo who were arrested?', 'Many were sent to Robben Island', 'They were appointed state prosecutors', 'They were given university accommodation', 'They were automatically acquitted at Rivonia']
            ]
        },
        {
            title: 'Detention and the Rivonia Trial',
            memory: [
                ['General Law Amendment Act', '1963 law used for detention without charge'],
                ['90 days', 'Initial detention period the law allowed'],
                ['Solitary confinement', 'Keeping a detainee apart from others'],
                ['Liliesleaf', 'Farm police raided in 1963'],
                ['Rivonia', 'Suburb where the farm was located'],
                ['Percy Yutar', 'State prosecutor at the Rivonia Trial'],
                ['June 1964', 'Month and year when eight accused received life sentences'],
                ['Black Consciousness', 'Movement linked to renewed resistance in the 1970s']
            ],
            drag: [
                ['Mandela’s earlier capture', 'Police captured him in August 1962, before the Liliesleaf raid.'],
                ['A statement from the dock', 'Mandela addressed the court instead of taking the witness stand.'],
                ['Life imprisonment', 'The sentence imposed on eight of the accused.'],
                ['A decline in internal organisation', 'Many people who had led resistance were either in jail or out of the country.']
            ],
            snake: [
                ['Which event followed Mandela’s 1962 capture and preceded the 1964 sentences?', 'The police raid on Liliesleaf in 1963', 'The PAC’s formation in 1959', 'The Langa March in 1960', 'The renewal of resistance linked to Black Consciousness'],
                ['What happened to some MK members arrested before or after the raid?', 'They were detained under the General Law Amendment Act', 'They initially led the Langa March', 'They were sent home because the Act required a prompt charge', 'They went to Trafalgar Square to organise a boycott'],
                ['How many accused does the chapter list for the Rivonia Trial?', 'Eleven', 'Eight', 'Three', 'Ninety'],
                ['Which person is named among the Rivonia accused?', 'Ahmed Kathrada', 'Ian Berry', 'Philip Kgosana', 'Tom Lodge'],
                ['What had the prosecutor intended to do if Mandela testified as a witness?', 'Cross-examine him', 'Acquit him immediately', 'Ask him to lead an anti-pass protest', 'Release him on Christmas bail'],
                ['What term describes the system created through additional repressive laws?', 'A police state', 'A free press', 'A university administration', 'A court acquittal'],
                ['Which year is linked to renewed resistance in Soweto?', '1976', '1959', '1960', '1963']
            ]
        }
    ];

    const millionaire = [
        ['What context helps explain the split that produced the PAC?', 'Opponents faced stronger repression and some ANC members disagreed about who should lead the struggle', 'The pass laws had ended and the organisations agreed that opposition was unnecessary', 'The Rivonia verdict gave the police control of the ANC', 'The Langa march had already replaced every other form of resistance', 'Think about the increasing pressure and the dispute over leadership in 1959.'],
        ['Which distinction is important when explaining the PAC’s attitude towards alliances?', 'It emphasised African leadership and doubted the reliability of white organisations as allies', 'It asked government officials to lead on behalf of African people', 'It wanted all opposition to depend on the Congress of Democrats', 'It trusted the apartheid government to choose its partners', 'Consider both who would lead and why the PAC distrusted some potential allies.'],
        ['What does the conviction figure from 1958 show about pass-law enforcement?', 'Prosecution under the pass laws was widespread even before the protests of 1960', 'The pass laws were rarely used before Sharpeville', 'People faced charges only after moving into exile', 'The laws were mainly used during the Rivonia Trial', 'The chapter reports a figure of around half a million convictions each year.'],
        ['Which aspect of the pass system controlled daily economic life?', 'It could decide which jobs people were allowed to do', 'It raised the price of imported South African goods', 'It laid down how long a person could study at university', 'It decided when courts would publish their judgements', 'Consider how the rules affected workers.'],
        ['Why could a person be arrested even without having travelled to another town?', 'They could be arrested for not producing a pass when asked', 'Arrest required proof that someone had joined a boycott abroad', 'Only the Minister of Justice could ask them to travel', 'The police only checked passes at the borders of cities', 'The duty to carry the document was continuous.'],
        ['How did the PAC aim to expose the burden created by the pass system?', 'Its protest challenged enforcement by drawing attention to the scale of arrests the rules could produce', 'It asked workers to accept all restrictions without protest', 'It wanted the government to turn pass books into student cards', 'It intended to replace police checks with university inspections', 'Think about why anti-pass protesters went to police stations.'],
        ['What connects the PAC’s plan in 1960 to the gathering outside Sharpeville police station?', 'Both involved public opposition to the requirement to carry passes', 'Both were organised to defend the police right to enforce passes', 'Both were part of legal proceedings at Rivonia', 'Both aimed to secure campus boarding for students', 'Identify the law that the gathering opposed.'],
        ['Which comparison between the official statement and the reporter’s account is accurate?', 'The official defended the police response, while the reporter questioned it after seeing no weapons and hearing no warning', 'Both said they personally saw the crowd surrender its weapons', 'The reporter said he was in charge of the police', 'The official was one of the journalists photographing the incident', 'Compare the spokesperson’s claim with Humphrey Tyler’s observations.'],
        ['What does the report of people being shot in the back as they fled help establish?', 'The danger continued for people trying to escape the shooting', 'Everyone who died was advancing towards the police station', 'The witnesses all agreed on what led to the shooting', 'The demonstration ended without anyone trying to leave', 'Consider the direction in which many victims were moving.'],
        ['Which detail helps explain how Kgosana came into contact with PAC members in Langa?', 'He looked for housing off campus and met local people who shared his views', 'He met them during the Rivonia Trial', 'He met them while leading the overseas boycott', 'He was sent to Langa by the Minister of Justice to enforce pass laws', 'Start with his experience as a student.'],
        ['What turned tension in Langa and Nyanga into a protest directed at Cape Town’s authorities?', 'Workers struck and police brutality in the townships led to a march', 'The university provided new accommodation and celebrated it with a march', 'Overseas newspapers asked Kgosana to move to London', 'The Rivonia court invited workers to gather in the city centre', 'Follow what happened after the news of Sharpeville reached the townships.'],
        ['Which description distinguishes the Langa marchers’ conduct from that of the police trying to end the strike?', 'The crowd marched peacefully and in silence, while police used violence in the townships', 'Both the marchers and police moved peacefully in silence', 'The marchers used violence, while the police held only meetings', 'Both groups were primarily concerned with campus accommodation', 'Contrast eyewitness descriptions with the measures police used.'],
        ['What episode shows that Kgosana could influence a very large crowd?', 'He persuaded the marchers to return home when a meeting was promised', 'He forced police officers to join the strike', 'He convinced the government to repeal its detention powers', 'He persuaded journalists to stop reporting about Sharpeville', 'Think about what happened when he asked the crowd to disperse.'],
        ['How did the promised meeting end differently from what marchers might have expected?', 'Kgosana was arrested instead of being able to put his case to the minister', 'The minister gave him control of the police', 'Kgosana was sent to organise the boycott in Trafalgar Square', 'The government ended the State of Emergency at the meeting', 'Compare the promise with what happened when he arrived.'],
        ['What connects Kgosana’s temporary release and the start of his exile?', 'He used the time away from custody to leave the country', 'He returned to custody and completed a life sentence', 'He was given a permanent position in the government', 'He used bail to attend the Rivonia Trial as the prosecutor', 'He had been awaiting trial before the Christmas visit.'],
        ['Which sequence describes the immediate government reaction after the 1960 protests?', 'An emergency was declared and a new law banned both major resistance organisations', 'The pass laws were repealed and both organisations were given government roles', 'The General Law Amendment Act was passed and the Rivonia verdict immediately followed', 'The protesters formed Black Consciousness before the government took any action', 'The chapter names an emergency declaration and the Unlawful Organisations Act.'],
        ['Why did parts of the liberation movements abandon exclusively non-violent resistance?', 'Some people saw continued peaceful action as ineffective against violent state repression', 'The government had stopped arresting opponents and invited them to take office', 'The police stopped using repression after the strikes', 'The pass laws were abolished at the time of the Langa march', 'Consider how violence by the authorities changed what activists believed would work.'],
        ['Which result shows that a ban could shift rather than end the activities of a movement?', 'Members continued underground or from exile', 'Members became a legal part of the police', 'All members stopped opposing apartheid at once', 'Members were required to return to campus and abandon politics', 'Distinguish operating openly from continuing to organise.'],
        ['What did the worldwide reporting and the boycott have in common?', 'They put international pressure on apartheid South Africa', 'They made it harder for people outside South Africa to learn about the issue', 'They were forms of state detention without trial', 'They were organised by the state prosecutor and police chief', 'Think about how people outside South Africa responded.'],
        ['What is the difference between the boycotters’ action and the news coverage abroad?', 'Boycotters applied pressure through purchasing decisions, while newspapers spread information', 'Both groups enforced pass requirements in South Africa', 'Both simply reported the outcome of the Rivonia Trial', 'Journalists enforced detention while boycotters wrote court statements', 'One response was economic and the other brought public attention.'],
        ['Why did the possibility of another 90 days matter to detainees?', 'It meant the initial limit did not guarantee they would be released', 'It meant every detainee was entitled to a lawyer after the first day', 'It meant charges automatically had to be withdrawn', 'It meant they were given temporary bail for a family visit', 'The police could re-arrest and detain a person again.'],
        ['Which comparison shows two different kinds of power introduced by the government?', 'One law banned organisations and another widened police power to detain individuals', 'Both laws gave the same organisations legal protection', 'One law organised a boycott and another financed overseas newspapers', 'Both laws were court verdicts freeing accused people', 'Compare the Unlawful Organisations Act and the General Law Amendment Act.'],
        ['Which practice made detention more isolating for people held under the 1963 law?', 'Keeping detainees apart in solitary confinement', 'Arranging immediate access to a lawyer', 'Allowing detainees to take part in public marches', 'Letting detainees remain at home awaiting trial', 'Consider where the authorities held people during detention.'],
        ['Which timeline shows that Mandela was already in prison by the time of the raid in Rivonia?', 'His capture in 1962 came before the Liliesleaf raid of 1963', 'He was captured only after the raid was over', 'He was captured in 1964 after the trial ended', 'His capture and the Liliesleaf raid happened on the same date', 'Compare the years 1962 and 1963.'],
        ['How did the ANC try to use the attention paid to the Rivonia Trial?', 'It used Mandela’s international standing to draw support for its cause', 'It attempted to stop international reporting about apartheid', 'It used the trial to restore support for pass laws', 'It asked foreign governments to enforce the detention law', 'The chapter notes Mandela’s growing reputation beyond South Africa.'],
        ['Why was Yutar’s preparation disrupted when the defence began?', 'He expected to question Mandela as a witness, but Mandela chose a statement from the dock', 'Mandela took over as the state prosecutor', 'Mandela was already acquitted and the court refused to hear anyone', 'The police chief unexpectedly agreed to appear as the first witness', 'Consider the format in which Mandela addressed the court.'],
        ['What shows that the Rivonia Trial had different outcomes for different defendants?', 'Eight received life sentences while others did not receive that sentence', 'All eleven served the same life sentence', 'No defendants faced prison following the trial', 'Each defendant was convicted only of failing to carry a pass', 'Compare the total tried with the number given life imprisonment.'],
        ['How did the removal of experienced leaders affect opposition within South Africa after the trial?', 'It reduced the ability of movements to organise inside the country', 'It gave the movements full freedom to hold open meetings', 'It expanded the leadership available inside South Africa', 'It transferred the work of the opposition to government offices', 'Many leaders were imprisoned or living in exile.'],
        ['Which development shows that the setbacks of the 1960s did not permanently end resistance?', 'Renewed opposition in the 1970s associated with Black Consciousness', 'The refusal of police to enforce new laws in 1963', 'The immediate release of everyone sentenced during the trial', 'The return of all leaders from exile by 1964', 'Look at the movement named towards the end of the chapter.'],
        ['Which interpretation best connects Sharpeville, Langa and the Rivonia Trial?', 'Repression reshaped how opposition organised and attracted attention beyond South Africa', 'Each event ended with the apartheid government lifting restrictions', 'The events happened without any change in opposition strategy', 'They all concern protests inside one township on the same day', 'Link the responses of the authorities to changes in resistance and international attention.']
    ];

    const jeopardy = [
        ['What forms of repression met non-violent protests during the 1950s?', 'Banning, arrests, stricter laws and police violence.'],
        ['Give the full date on which the new political organisation was formed after Africanist members left the ANC.', '6 April 1959.'],
        ['What made the Congress of Democrats an example of the kind of alliance the PAC rejected?', 'It was a white organisation, and the PAC wanted Africans to lead and organise the struggle.'],
        ['Compare the formal name of a pass with the name commonly used for it.', 'Officials called it a reference book. It was commonly called a dompas.'],
        ['How did the pass laws connect a worker’s permission to stay in a city with permission to work?', 'The same document could determine whether someone could be in the city and what work they could do there.'],
        ['Why did the pass system impose a continuing burden even on a person who had already been issued a pass?', 'The person had to carry it at all times and show it on demand.'],
        ['In the chapter, why did the PAC describe its 1960 approach as “positive action”?', 'It aimed to challenge the pass laws publicly rather than accept their enforcement.'],
        ['How did the organisers expect large numbers of arrests to affect the administration of the pass laws?', 'They thought that the courts and prisons would struggle to process and hold so many people.'],
        ['Give the two figures the chapter reports for people killed and injured at Sharpeville.', 'Sixty-nine people were killed and 180 were wounded.'],
        ['Which groups did the historian Tom Lodge specifically identify among those killed?', 'He identifies women and children among those killed.'],
        ['A historian reports a crowd of about 5,000, while the government’s High Commissioner claims about 20,000. What should a reader do with these numbers?', 'Treat them as differing estimates from different accounts, rather than combining them or presenting them as a single agreed count.'],
        ['What did reporter Humphrey Tyler say about a warning to disperse and what he saw in the crowd?', 'He said he heard no warning before the shooting and saw no weapons.'],
        ['Why is a government spokesperson’s explanation of the shooting different from a photographer’s account of being there?', 'One is the authorities’ public explanation. The other is a witness’s description and interpretation of what he experienced.'],
        ['Why is a historian’s later account of Sharpeville different in kind from Ian Berry’s account?', 'The historian wrote about the event later and could draw on other testimony. Berry describes what he experienced at the scene.'],
        ['How did Kgosana’s search for accommodation link a personal difficulty to political involvement?', 'In Langa he met local PAC members who shared his political views.'],
        ['What happened in the townships when the police tried to end the strike?', 'Police broke into homes and used violence against residents, including people trying to escape.'],
        ['Where had Kgosana come from before he studied in Cape Town and became politically active in Langa?', 'Pretoria.'],
        ['What two details about the march to Cape Town suggest it was disciplined?', 'It was peaceful and well-controlled, and the marchers walked in silence.'],
        ['How can the events at Sharpeville and Langa both be dated to March 1960 without confusing them?', 'The police shooting at Sharpeville occurred on 21 March. The march from Langa to Cape Town occurred on 30 March.'],
        ['Who made the promise that led the Langa crowd to go home, and who persuaded the crowd to accept it?', 'The police chief promised a meeting, and Kgosana persuaded the crowd to return home.'],
        ['What was Kgosana’s legal situation before he received permission for a Christmas family visit?', 'He had been arrested and was awaiting trial.'],
        ['Why does the lesson describe the events of 1960 as a turning point in state repression?', 'The government declared an emergency, passed a new law and banned the ANC and PAC.'],
        ['Give the names of the armed wings associated with the two banned organisations.', 'Umkhonto we Sizwe, or MK, was linked to the ANC. Poqo was linked to the PAC.'],
        ['What were two ways people remained involved after the government banned the main organisations?', 'Some continued work in secret inside South Africa. Others continued the struggle from exile.'],
        ['What does the chapter say happened to some PAC leaders after the party was banned?', 'Many were arrested and jailed, while others went into exile.'],
        ['How did international news reports link a local event to wider opposition to apartheid?', 'The reports brought awareness of the massacre and apartheid’s brutality to people outside South Africa.'],
        ['What made the protest launched at Trafalgar Square an economic form of pressure?', 'Participants supported refusing to buy South African goods.'],
        ['What two safeguards were absent during detention under the General Law Amendment Act?', 'Police could detain people without a charge and without giving them access to a lawyer.'],
        ['Besides its use to detain people for an initial 90 days, what made the law particularly restrictive?', 'Police could detain someone again for a further 90 days, and detainees were often kept in isolation.'],
        ['Name the farm, the suburb in which it was situated and the movement whose leaders were arrested there.', 'Liliesleaf Farm, in Rivonia. Police arrested some leaders of Umkhonto we Sizwe.'],
        ['Name two people besides Mandela who are listed among the Rivonia Trial accused.', 'Examples include Walter Sisulu, Govan Mbeki, Andrew Mlangeni, Elias Motsoaledi, Ahmed Kathrada, Raymond Mhlaba and Denis Goldberg.'],
        ['How long had Mandela already been in prison by the time of the Rivonia raid, according to the chapter?', 'More than eight months.'],
        ['Why did Mandela’s imprisonment before the raid help explain how he entered the story of the trial?', 'He was already in custody when the farm was raided but was included among those charged at the trial.'],
        ['What part of the trial made Yutar’s proposed cross-examination suddenly impossible?', 'The defence announced that Mandela would speak from the dock instead of being examined as a witness.'],
        ['When were life sentences imposed, and where were those prisoners taken?', 'In June 1964, and the eight prisoners were sent to Robben Island.'],
        ['If the chapter lists eleven accused and eight life sentences, how many of the accused did not receive a life sentence?', 'Three.'],
        ['What two circumstances reduced the number of resistance leaders available to organise inside the country?', 'Many were imprisoned or had gone into exile.'],
        ['How did conditions in 1964 differ from the chapter’s account of opposition in the 1970s?', 'Internal opposition was heavily suppressed by 1964. Black Consciousness helped renew resistance in the 1970s.'],
        ['How did the government use restrictions at three levels: on an individual worker, on an organisation and on a detainee?', 'Passes restricted an individual’s movement and work, bans restricted organisations, and the 1963 law enabled detention without charge or a lawyer.'],
        ['Give one sign of the growth of international opposition and one sign that organising inside South Africa became harder.', 'Examples include the overseas boycott or widespread newspaper coverage, and bans, imprisonment or exile that reduced organisation inside the country.']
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
