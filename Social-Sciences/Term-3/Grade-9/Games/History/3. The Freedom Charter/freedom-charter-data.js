'use strict';

// Based on The Freedom Charter.pdf, pages 1–17, including the Charter facsimile and march captions.
window.MayGrade9Term3FreedomCharter = (() => {
    const definitions = [
        ['Alliance', 'A partnership between organisations working towards a shared goal.'],
        ['Liberation group', 'An organisation seeking freedom from an oppressive system.'],
        ['Charter', 'A written statement of principles and demands for how a society should be organised.'],
        ['Public consultation', 'Asking ordinary people for their views before drawing up common proposals.'],
        ['Adoption', 'Formal acceptance of a document by the people at a meeting.'],
        ['Popular government', 'A system in which the people have the power to govern.'],
        ['Equal rights', 'Having the same basic freedoms and protections regardless of group.'],
        ['Equality before the law', 'The principle that people should receive the same treatment under the law.'],
        ['Treason', 'The criminal charge used against activists whom the state accused of acting against it.'],
        ['Acquittal', 'A court finding that an accused person is not guilty.'],
        ['Accused', 'A person formally charged with an offence.'],
        ['Pass laws', 'Rules that used official documents to restrict people’s freedom of movement.'],
        ['Dompas', 'A name for the official pass or reference book African workers had to carry.'],
        ['Divide and rule', 'Keeping oppressed groups apart to make it harder for them to resist together.'],
        ['Petition', 'A written demand or request supported by signatures.'],
        ['Solidarity', 'Standing with others in support of a shared cause.'],
        ['Mobilisation', 'Organising people so they can take part in collective action.'],
        ['Commemoration', 'Remembering and honouring an event from the past.'],
        ['Orator', 'A person known for speaking effectively in public.'],
        ['Solitary confinement', 'Detention in which a prisoner is kept apart from other prisoners.']
    ];

    const terms = [
        ['Congress Alliance', 'What name did the ANC and the other liberation organisations use for their partnership?'],
        ['South African Congress of Trade Unions', 'What does the abbreviation SACTU stand for?'],
        ['Congress of Democrats', 'Which partner in the Congress Alliance organised white opponents of apartheid?'],
        ['South African Indian Congress', 'What was the name of the Indian congress that joined the ANC in the alliance?'],
        ['Congress of the People', 'At what gathering were the demands collected from across the country brought together?'],
        ['Kliptown', 'Where was the Charter adopted by about 3,000 attendees?'],
        ['26 June 1955', 'Give the full date on which the gathering formally accepted the Freedom Charter.'],
        ['Freedom Charter', 'What document set out the Congress Alliance’s vision of a free and just South Africa?'],
        ['Treason Trial', 'What was the name of the case against activists arrested for their role in the Congress of the People?'],
        ['156', 'How many leading activists faced the treason charge after the arrests of 1956?'],
        ['17 million', 'Approximately how many arrests of Africans under the pass laws does the lesson report between 1900 and 1986?'],
        ['Union Buildings', 'What was the marchers’ destination in Pretoria?'],
        ['Prime Minister Strijdom', 'Which head of government did the march leaders want to receive their petition?'],
        ['9 August 1956', 'On what full date did the women’s anti-pass march take place?'],
        ['Lilian Ngoyi', 'Which activist knocked on the prime minister’s door to present the petitions?'],
        ['Albertina Sisulu', 'Which march leader was Albertina, one of the women named alongside Lilian Ngoyi, Helen Joseph and Sophia Williams? Give her full name.'],
        ['Rahima Moosa', 'Which Women’s March organiser also helped organise the Congress of the People?'],
        ['Federation of South African Women', 'Which women’s organisation did Ngoyi help launch? Give its full name.'],
        ['National Women’s Day', 'Which South African public holiday commemorates the 1956 march?'],
        ['Soweto', 'Where was Ngoyi restricted to her home during her ban?']
    ];

    const spinChoice = [
        ['Which Charter demand addressed access to education and culture?', 'Opening access to learning and culture', 'Giving only one group the right to govern', 'Requiring everyone to carry a pass', 'Separating workers by race'],
        ['Which proposal concerned people working the land?', 'Sharing land among those who work it', 'Reserving all land for the organisers of a trial', 'Basing land access on pass-book renewals', 'Replacing farming with compulsory factory work'],
        ['Which aim would give people a say in governing the country?', 'The people should govern', 'Only existing officials should govern', 'Courts should decide who may join a march', 'An alliance should keep public demands secret'],
        ['How many volunteers were sent out to speak to ordinary people?', '10,000', '3,000', '156', '20,000'],
        ['What was unusual about the way the Charter’s contents were gathered?', 'Volunteers gathered proposals from ordinary people across the country', 'Judges wrote it during the trial', 'The prime minister issued it as a law', 'Congress Alliance leaders sent out passes instead of asking for views'],
        ['Which alliance partner represented organised labour?', 'South African Congress of Trade Unions', 'South African Indian Congress', 'Congress of Democrats', 'African National Congress'],
        ['What did the government believe the Charter promoted?', 'Treason', 'Pass-book renewal', 'The celebration of National Women’s Day', 'Cooperation with the apartheid government'],
        ['How long did the Treason Trial last according to the lesson?', 'Four years', '71 days', 'One year', 'Eight years'],
        ['What made the Treason Trial a government response to organised opposition?', 'It put participants in the Charter gathering on trial', 'It established a way for women to register for passes', 'It dissolved the government’s pass offices', 'It put the Congress Alliance in charge of the courts'],
        ['Why did the apartheid government use divide and rule?', 'To prevent oppressed groups from protesting together', 'To make it easier for all groups to organise together', 'To encourage equal access to government', 'To bring the Charter’s volunteers together'],
        ['What practical burden could renewing a pass book place on African men?', 'They could have to queue for hours', 'They had to attend the Congress of the People', 'They had to write a new petition', 'They had to leave the country to get a new book'],
        ['When did the government first announce that African women would have to carry passes?', '1952', '1955', '1956', '1963'],
        ['Approximately how many women joined the march to Pretoria?', '20,000', '10,000', '3,000', '156'],
        ['What did the leaders bring as written evidence of wider support?', 'A petition signed by women', 'A copy of a court verdict', 'A list of the Treason Trial defendants', 'Employment contracts from a clothing factory'],
        ['How did Strijdom react when the women came to deliver their petition?', 'He did not come out to meet them', 'He met them and immediately ended the pass system', 'He asked them to adopt the Freedom Charter at Kliptown', 'He invited them to join the Congress Alliance'],
        ['By 1960, how many women had registered for their pass books?', 'Nearly four million', 'Nearly 20,000', 'About 3,000', 'About 156'],
        ['Why did white, Coloured and Indian women take part even though the new requirement targeted African women?', 'They joined in solidarity', 'They were all subject to the same new pass requirement', 'The government ordered them to march', 'Their goal was to support pass enforcement'],
        ['Where did Lilian Ngoyi work?', 'In a clothing factory', 'At the Union Buildings', 'At a court hearing the Treason Trial', 'At a pass-book renewal office'],
        ['What made Ngoyi’s election to the ANC executive committee distinctive?', 'She was the first woman elected to it', 'She was the first prime minister to serve on it', 'Her appointment was made by the court', 'It took place as part of a pass renewal'],
        ['How long did Ngoyi spend in solitary confinement after her 1956 arrest?', '71 days', '20 days', 'Four days', 'Two years']
    ];

    const trueFalse = [
        ['The Congress Alliance included organisations beyond the ANC.', true, 'The ANC worked together with other groups that opposed apartheid.'],
        ['The Congress of Democrats supported apartheid.', false, 'It brought together white people who opposed apartheid.'],
        ['The Charter was intended to describe a future society for South Africa.', true, 'The Alliance wanted a statement of what a free and just society should be.'],
        ['The Congress of the People gathered in Pretoria to adopt the Charter.', false, 'It gathered at Kliptown. Pretoria was the destination of the later march.'],
        ['About 3,000 people attended the Congress of the People.', true, 'That was the number of people at the Kliptown meeting.'],
        ['The Freedom Charter called for people to be treated unequally before the law.', false, 'One of its demands was equality before the law.'],
        ['The Treason Trial arrests took place in the year after the Charter was adopted.', true, 'The Charter was adopted in 1955 and the arrests took place in 1956.'],
        ['Everyone accused of treason in the trial was convicted.', false, 'All the accused were found not guilty.'],
        ['Indian and Coloured people also faced discrimination and did not have the same rights as white people.', true, 'The lesson explains that discrimination extended beyond pass restrictions.'],
        ['The original pass system described for African men gave them unrestricted freedom to travel for work.', false, 'The passes were used to control the movement of African male workers.'],
        ['Police sometimes woke men at night to inspect their pass books.', true, 'Checks could take place at night as well as in the streets.'],
        ['The new requirement for women was implemented in the same year it was announced.', false, 'It was announced in 1952 and began to be implemented in 1956.'],
        ['Women in the Congress Alliance organised a protest when implementation began.', true, 'They chose to march to the seat of government.'],
        ['Only the women who marched had signed the petition.', false, 'The petitions drew support from many more women than the number who marched.'],
        ['By 1963, most African women were carrying passes.', true, 'The march did not stop the policy from taking effect.'],
        ['The action failed to bring women together from across the country.', false, 'The organisers succeeded in mobilising women nationally.'],
        ['Women from several racial groups joined the anti-pass march.', true, 'The march drew women from across the groups listed in the chapter.'],
        ['National Women’s Day commemorates the anniversary of the Treason Trial verdict.', false, 'It commemorates the day the women marched to Pretoria.'],
        ['Ngoyi was known for her speaking ability as well as her activism.', true, 'The biography describes her as a strong orator who inspired colleagues.'],
        ['Ngoyi’s arrest left her free from any later ban or restriction on her movements.', false, 'She was banned and restricted to her home in Soweto.']
    ];

    const sections = [
        {
            title: 'The Alliance and the Charter',
            memory: [
                ['Congress Alliance', 'The ANC’s partnership with other liberation organisations'],
                ['Volunteers', 'Collected demands from ordinary people around South Africa'],
                ['10,000', 'Number of people who went out to collect proposals'],
                ['Congress of the People', 'The gathering that adopted the Charter'],
                ['3,000', 'Approximate number at the Kliptown gathering'],
                ['Kliptown', 'Where delegates gathered on 26 June 1955'],
                ['Freedom Charter', 'Document that set out demands for a free and just society'],
                ['Congress of Democrats', 'Alliance partner made up of white opponents of apartheid']
            ],
            drag: [
                ['Equal rights for national groups', 'People’s rights should not depend on the group they belong to.'],
                ['Sharing the country’s wealth', 'The country’s resources should benefit its people.'],
                ['Work and security', 'People should have access to employment and protection in working life.'],
                ['Homes, security and comfort', 'People should have a safe place to live.']
            ],
            snake: [
                ['Which organisation took the lead in forming the Congress Alliance in 1955?', 'African National Congress', 'Congress of Democrats', 'South African Congress of Trade Unions', 'South African Indian Congress'],
                ['Which named partner organised Coloured people who opposed apartheid?', 'South African Coloureds People’s Organization', 'South African Indian Congress', 'Congress of Democrats', 'South African Congress of Trade Unions'],
                ['At what stage could ordinary people contribute demands to the Charter?', 'When volunteers consulted communities before the Kliptown gathering', 'Only after all the accused activists had been cleared', 'During the march at the Union Buildings', 'When officials announced pass requirements'],
                ['Which aim best fits a charter that demanded equal human rights?', 'Rights should apply to everyone', 'Rights should only be available to those who own land', 'Rights should depend on carrying a pass', 'Rights should belong only to those in government'],
                ['A Charter proposal called for relations built on friendship. Which theme fits?', 'Peace and friendship', 'Pass-book renewal', 'Solitary confinement', 'Divide and rule'],
                ['Which number refers to the people who gathered in Kliptown, rather than the volunteers sent around the country?', '3,000', '10,000', '20,000', '156'],
                ['Which event formally turned the collected proposals into an adopted Charter?', 'The Congress of the People accepted the document', 'The prime minister approved it at the Union Buildings', 'The court passed a verdict in the Treason Trial', 'The police ended pass-book checks']
            ]
        },
        {
            title: 'The Treason Trial and Pass Laws',
            memory: [
                ['1955', 'Year the Charter was adopted'],
                ['156 activists', 'Number arrested in connection with the Congress of the People'],
                ['Treason', 'Charge brought against the activists'],
                ['Four years', 'Duration given for the trial'],
                ['Not guilty', 'The court’s verdict for all the accused'],
                ['17 million', 'Number of arrests reported under the pass laws from 1900 to 1986'],
                ['Pass book', 'Document used to control the movement of African male workers'],
                ['Divide and rule', 'Government strategy aimed at keeping oppressed groups apart']
            ],
            drag: [
                ['The state’s claim', 'Officials argued that the Freedom Charter promoted treason.'],
                ['The target of the arrests', 'Leading activists connected to the Congress of the People.'],
                ['Pass renewals', 'Men could stand in line for hours to have their documents renewed.'],
                ['Police inspections', 'Men could be stopped in the streets or checked at night.']
            ],
            snake: [
                ['Which group was the immediate target of the treason arrests?', 'Leading activists from the Congress of the People', 'Women queuing to renew pass books', 'Judges hearing the case', 'Government pass inspectors'],
                ['What links the arrested activists to the Freedom Charter?', 'They were involved in the gathering that adopted it', 'They were the judges who wrote it', 'They wrote it after their acquittal', 'They had approved it as members of the government'],
                ['Who used the strategy of keeping oppressed groups from joining in protest?', 'The apartheid government', 'The Charter volunteers', 'The women who signed the petition', 'The Congress of the People'],
                ['What could happen to an African man even during the night?', 'Police could wake him to inspect his pass', 'Volunteers could require him to travel to Kliptown', 'He could renew a pass by joining the Alliance', 'He could receive National Women’s Day recognition'],
                ['In which range does the lesson place the 17 million arrests under pass laws?', '1900 to 1986', '1952 to 1956', '1955 to 1960', '1956 to 1963'],
                ['Which groups were described as facing discrimination in addition to Africans?', 'Indian and Coloured people', 'Only white people', 'Only white government officials', 'All groups had exactly the same rights'],
                ['Which description fits a pass book?', 'An official document used to control where workers could move', 'A signed list of demands sent to the prime minister', 'A ruling clearing someone of a charge', 'A published statement of demands for a free society']
            ]
        },
        {
            title: 'The Women’s March',
            memory: [
                ['1952', 'Government announced that African women would have to carry passes'],
                ['1956', 'Implementation began and led to an organised march'],
                ['20,000', 'Approximate number of women who marched'],
                ['Petition', 'Signed demand carried by the march leaders'],
                ['Pretoria', 'City to which the women marched'],
                ['Prime Minister Strijdom', 'The head of government the marchers sought to meet'],
                ['Nearly four million', 'Women registered for passes by 1960'],
                ['1963', 'By this year most African women were carrying passes']
            ],
            drag: [
                ['Immediate aim', 'Oppose the enforcement of passes for African women.'],
                ['National organisation', 'Women were brought together from across the country.'],
                ['Multi-racial solidarity', 'Women outside the group targeted by the pass requirement joined the protest.'],
                ['Long-term commemoration', 'The date of the march became a national public holiday.']
            ],
            snake: [
                ['Which step in the policy gave women organisers a reason to make plans in 1956?', 'The government began applying the requirement for African women', 'The government cancelled all rules about passes', 'The government introduced the rule for the first time in 1963', 'The government asked the organisers to renew all pass books'],
                ['Why were the Union Buildings a significant place to march to?', 'They were the head offices of the government responsible for the policy', 'They were the clothing factory where Ngoyi worked', 'They housed the meeting that adopted the Charter', 'They served as the headquarters of the Congress of Democrats'],
                ['What does the petition reveal about people who could not join the walk to Pretoria?', 'Many still supported the protest by signing', 'They had no way of contributing to the action', 'They all supported the pass requirement', 'They all had to travel to Kliptown instead'],
                ['Which outcome shows continued enforcement several years after the march?', 'Most African women carried passes by 1963', 'Registration ended as soon as the leaders reached Pretoria', 'The prime minister publicly withdrew the requirement on the day', 'All pass books were destroyed in 1956'],
                ['What were white, Coloured and Indian women expressing by joining the march?', 'Support for rights that were threatened for another group', 'Acceptance of the new rule for African women', 'Disapproval of equal rights across groups', 'Support for separating the marchers by race'],
                ['What effect did resistance have on the apartheid government as described in the chapter?', 'It embarrassed the government', 'It brought the government and march leaders into a new alliance', 'It ended government enforcement immediately', 'It had no effect on how the government appeared'],
                ['What was the event on 9 August 1956?', 'The women’s anti-pass march', 'The adoption of the Freedom Charter', 'The start of the requirement for African men to have passes', 'The verdict in the Treason Trial']
            ]
        },
        {
            title: 'Lilian Ngoyi and Women’s Leadership',
            memory: [
                ['Lilian Ngoyi', 'First woman elected to the ANC executive committee'],
                ['Clothing factory', 'Ngoyi’s workplace'],
                ['Federation of South African Women', 'Organisation Ngoyi helped launch'],
                ['Helen Joseph', 'Founding member of the Federation of South African Women'],
                ['Sophia Williams-De Bruyn', 'Founding member of the South African Congress of Trade Unions'],
                ['Rahima Moosa', 'An organiser of the Congress of the People'],
                ['Solitary confinement', 'The type of detention Ngoyi experienced for 71 days'],
                ['Soweto', 'Where Ngoyi was restricted to her home']
            ],
            drag: [
                ['Anti-pass leadership', 'Ngoyi took a leading role in the protest at the Union Buildings.'],
                ['Public speaking', 'Colleagues knew Ngoyi as a strong orator and inspiration.'],
                ['Arrest', 'The authorities detained Ngoyi in 1956.'],
                ['A ban', 'Ngoyi’s political activity and movements were restricted.']
            ],
            snake: [
                ['What sort of elected role did Ngoyi take on in the ANC?', 'A seat on its executive committee', 'The office of prime minister', 'A position as judge in the Treason Trial', 'An appointment as a pass inspector'],
                ['Which march leader helped establish the trade-union congress?', 'Sophia Williams-De Bruyn', 'Helen Joseph', 'Rahima Moosa', 'Lilian Ngoyi'],
                ['Who was identified as a founding member of the Federation and was among the march leaders?', 'Helen Joseph', 'Prime Minister Strijdom', 'Rahima Moosa', 'Albertina Sisulu'],
                ['What did Ngoyi do in her attempt to deliver the petitions?', 'She went to the prime minister’s door herself', 'She asked the court to read them as a verdict', 'She presented them at the Charter gathering a year earlier', 'She took them to a clothing factory to leave with the manager'],
                ['Which description matches Ngoyi’s influence on her ANC colleagues?', 'An inspiring speaker', 'A pass-law administrator', 'A court official', 'An opponent of collective action'],
                ['What did the restriction at Ngoyi’s home limit?', 'Her freedom of movement', 'The number of groups joining the Alliance', 'The venue of the Congress of the People', 'The outcome of the Treason Trial'],
                ['How is 9 August marked in democratic South Africa?', 'As a national holiday honouring women', 'As the date of the Congress of the People', 'As a pass-book registration deadline', 'As the anniversary of the adoption of the Charter']
            ]
        }
    ];

    const millionaire = [
        ['Why did the ANC work with other liberation organisations in 1955?', 'They shared the goal of opposing apartheid', 'They all wanted to enforce the pass laws', 'They wanted to replace the Treason Trial with a march', 'They had been asked to write a court verdict', 'Consider the goal that united the organisations.'],
        ['How did the Congress of Democrats broaden the Alliance’s membership?', 'It brought in organised opposition from white people', 'It recruited judges to run the Congress of the People', 'It limited the Alliance to one racial group', 'It brought the prime minister into the Alliance', 'Think about which part of society this organisation represented.'],
        ['Why send volunteers through the country before holding the Congress of the People?', 'To make sure ordinary people could shape the Charter’s demands', 'To arrest people opposed to the Alliance', 'To require everyone to attend the meeting in person', 'To persuade women to register for passes', 'The volunteers were listening before proposals were discussed.'],
        ['What could the Kliptown gathering do with ideas collected in many places?', 'Turn separate demands into a shared programme', 'Erase all proposals made outside Kliptown', 'Take them to court as a verdict', 'Present only the ideas of the government', 'Think about what it means to bring demands together.'],
        ['Which comparison puts the two participation figures in context?', 'More volunteers collected demands than people attended the meeting', 'The meeting attendance was greater than the number of volunteers', 'The same number took part in both activities', 'The number of volunteers is given but the size of the meeting is unknown', 'Compare 10,000 and 3,000.'],
        ['Which demand connects the Charter to the way national resources should benefit people?', 'People should share in the country’s wealth', 'Police should inspect passes at night', 'Petitions should only be read in Pretoria', 'Women should register for pass books', 'Focus on who should benefit from the economy.'],
        ['Which pair of ideas expresses a political demand and a legal demand in the Charter?', 'People should govern and everyone should be equal before the law', 'Workers should queue for documents and the police should inspect them', 'A national holiday should be introduced and passes should be renewed', 'An alliance should be banned and a verdict should remain secret', 'One idea concerns political power and the other concerns legal treatment.'],
        ['Which Charter theme would apply to a family without a safe place to live?', 'Homes, security and comfort', 'The duration of the Treason Trial', 'The date of the Congress of the People', 'The number of women who registered for passes', 'Look for a demand connected to housing.'],
        ['Why does the government’s treason allegation differ from the Alliance’s stated purpose?', 'The government treated the Charter as a crime while the Alliance presented it as a vision for society', 'The government and Alliance agreed it should be a pass book', 'The Congress Alliance wanted a conviction for its own members', 'The Alliance wrote a verdict while the government collected public demands', 'Compare the aims of the people who drew it up with the state’s response.'],
        ['What distinction is important when describing the Treason Trial?', 'An arrest or charge did not amount to a conviction', 'All arrests resulted in convictions', 'The verdict was reached before the arrests', 'The activists were not arrested in connection with the Congress of the People', 'The trial’s outcome differed from the accusation.'],
        ['Which sequence matches the events leading to the verdict?', 'Demands were collected, the Charter was adopted, activists were arrested, then acquitted', 'Activists were acquitted, demands were collected, the Charter was adopted, then arrests took place', 'Arrests took place, activists were acquitted, then the Charter was adopted', 'The Charter was adopted, the verdict came immediately, then demands were collected', 'Start with the work that made the document possible.'],
        ['What does the report of 17 million arrests indicate about enforcement?', 'Pass laws caused mass arrests over many decades', 'Police rarely used pass rules over the period', 'The figure represents the number of delegates at Kliptown', 'The number refers only to the Treason Trial', 'The reported figure covers a period from 1900 to 1986.'],
        ['How did the pass laws affect men’s daily lives even outside working hours?', 'Police checks could interrupt them in public and at night', 'Passes allowed them to travel without restrictions at all times', 'Men only had to show a pass when attending a trial', 'Men could replace passes with signed petitions', 'Recall where and when checks took place.'],
        ['Why did divide and rule pose a problem for opponents of apartheid?', 'Keeping groups apart made it harder to organise a shared protest', 'It automatically united all groups behind one programme', 'It brought everyone into the Congress Alliance', 'It guaranteed equal political rights to the people involved', 'Think about what becomes harder when people cannot work together.'],
        ['Which timeline describes the policy extending passes to African women?', 'Announced in 1952, implemented from 1956 and still widespread by 1963', 'Announced in 1956, implemented in 1963 and ended in 1960', 'Announced in 1963, implemented in 1952 and ended in 1956', 'Announced and withdrawn in 1952 without being implemented', 'Separate announcement, implementation and the later outcome.'],
        ['How did the proposed destination connect the march to the petition’s purpose?', 'It let the women take their demand to the offices of the government enforcing the policy', 'It let the women take the demand to the meeting where the Charter was adopted', 'It let the women renew their passes where they worked', 'It let the women ask the court to change the Charter', 'The marchers wanted to reach the prime minister.'],
        ['Why was a petition important alongside the march itself?', 'It showed that support extended beyond the women physically present', 'It supplied an official pass for every marcher', 'It took the place of all public action', 'It was a court ruling that ended the policy', 'Compare the number marching with the number supporting the petition.'],
        ['What obstacle did the leaders face when they tried to hand over the petition?', 'The prime minister did not meet them in person', 'The volunteer collectors would not let them enter Kliptown', 'The court refused to deliver its verdict that morning', 'The Congress Alliance withdrew its opposition before the march', 'The chapter says how Strijdom responded to their arrival.'],
        ['What measure supports the argument that the march did not immediately end pass enforcement?', 'Nearly four million women had registered by 1960', 'No woman carried a pass by 1963', 'The government repealed the requirement on 9 August', 'A court stopped all pass checks as soon as the women marched', 'Look at registrations after the protest.'],
        ['What would be missed by judging the march only by whether it ended the pass requirement?', 'It demonstrated that women could organise across the country', 'The courts withdrew every charge against the marchers that day', 'It ended women’s involvement in political organisations', 'The government accepted the petition before the women arrived', 'Consider the ability to organise independently of the policy outcome.'],
        ['Why was participation across racial lines especially significant?', 'It showed that people could unite against a policy directed at one group', 'It showed that the new rule affected all women in exactly the same way', 'It let the government divide the protesters into opposing groups', 'It meant women joined only if they were required to carry passes', 'Connect solidarity with the government’s strategy of keeping groups apart.'],
        ['Which observation addresses the public effect of the protest on the government?', 'Resistance caused embarrassment for the government', 'The government was praised for ending passes at the event', 'The government credited the protest with enforcing the rules', 'The government became a member of the Congress Alliance', 'The chapter treats public embarrassment as a consequence.'],
        ['Which two episodes both show people organising beyond a single constituency?', 'The Congress Alliance and the multi-racial Women’s March', 'Night-time pass checks and pass-book renewals', 'The prime minister’s refusal and Ngoyi’s house restrictions', 'The treason charge and an individual arrest', 'Identify two efforts to build participation.'],
        ['Which date links a historical protest with a national holiday?', '9 August', '26 June', 'The day the treason verdict was announced', 'The day four million women had registered for passes', 'The holiday remembers when the women marched.'],
        ['What does Ngoyi’s role at the prime minister’s door show about her leadership?', 'She took personal responsibility for trying to deliver the petitions', 'She left before the women reached the Union Buildings', 'She handed the decision to the treason defendants', 'She worked for the office enforcing the pass law', 'Look at what she did when the march arrived.'],
        ['Which pair of roles shows Ngoyi working in both a political party and a women’s organisation?', 'ANC executive committee member and organiser in the Federation of South African Women', 'Prime minister and pass inspector', 'Treason Trial judge and Alliance volunteer', 'Congress of Democrats leader and government official', 'One role involved the ANC and the other involved the Federation.'],
        ['How did solitary confinement and restriction to her house affect Ngoyi in different ways?', 'One isolated her in detention, and the other limited her movement outside her home', 'One made her a judge, and the other let her travel freely', 'Both made her responsible for enforcing passes', 'Both allowed her to speak to march organisers whenever she wanted', 'Consider the different places where the authorities kept her.'],
        ['Which pair shows two ways the state could respond to organised opposition?', 'It charged Charter activists with treason and restricted Ngoyi’s movements', 'It adopted their Charter and voted for Ngoyi to join the executive', 'It sent volunteers to collect demands and organised the petition', 'It helped establish the women’s federation and replaced the pass books', 'Choose examples of state action against opposition.'],
        ['How did the Charter’s preparation and the petition both involve people beyond the leaders present?', 'Volunteers gathered public demands, and many women signed the petition without marching', 'Judges collected both documents, and only officials could contribute', 'Pass inspectors wrote both documents for the government', 'Both were drawn up solely by a small group at the Union Buildings', 'Think about participation far beyond the best-known organisers.'],
        ['Which conclusion best links the chapter’s sections?', 'People used alliances, shared demands and collective protest to challenge apartheid', 'All opposition was limited to one place and one organisation', 'Adoption of the Charter immediately ended the pass laws', 'The courts and government organised all the resistance described', 'Bring together the way the Charter was created and how women organised.']
    ];

    const jeopardy = [
        ['Which four organisations joined the ANC in the Congress Alliance described in the chapter?', 'The South African Indian Congress, South African Coloureds People’s Organization, South African Congress of Trade Unions and Congress of Democrats.'],
        ['What do the Alliance’s trade union and Congress of Democrats members tell us about its makeup?', 'It brought together groups organised in different ways, including organised labour and white opponents of apartheid.'],
        ['What did volunteers do before the gathering at Kliptown?', 'They went around the country speaking to ordinary people and collecting their demands.'],
        ['By how many did the number of volunteers exceed the estimated attendance at Kliptown?', 'About 7,000. The chapter gives 10,000 volunteers and about 3,000 people at the meeting.'],
        ['Distinguish the Congress Alliance from the Congress of the People.', 'The Alliance was a partnership of organisations. The Congress of the People was the gathering that adopted the Charter.'],
        ['Why is a demand to open learning and culture different from a demand to share the country’s wealth?', 'One is about access to education and culture. The other concerns who benefits from the country’s resources.'],
        ['Give two Charter demands that address people’s living conditions directly.', 'Examples are access to work and security, and safe homes and comfort.'],
        ['Which Charter themes address the needs of people who farm and people who cannot find secure work?', 'Sharing land among those who work it, and providing work and security.'],
        ['How could the Charter call for equal group rights and equality before the law at the same time?', 'Different groups should enjoy equal rights, and individuals should receive equal treatment in the legal system.'],
        ['What does the Charter demand about who should govern, and what other demand addresses relations between people or nations?', 'It calls for government by the people and calls for peace and friendship.'],
        ['Which came first, the adoption of the Charter or the arrests associated with the Treason Trial, and how far apart were they?', 'The Charter was adopted in 1955 and the activists were arrested in 1956, a year later.'],
        ['Why were the people involved in the Congress of the People targeted by the government?', 'The government believed the document adopted at the gathering promoted treason.'],
        ['Why is “charged with treason” a different statement from “found guilty of treason”?', 'A charge is an accusation. The verdict after the trial was that none of the accused were guilty.'],
        ['What do the duration and outcome of the Treason Trial tell us about the accused activists’ experience?', 'They faced a process that dragged on for four years and were eventually cleared.'],
        ['How did the names “reference book” and “dompas” relate to the control of workers?', 'They were names for the pass book used to control movement.'],
        ['Give two different ways pass rules interfered with African men’s routines.', 'They could have to queue for hours to renew a pass and be stopped in the street or woken at night by police.'],
        ['What does the discriminatory treatment of Indian and Coloured people show about apartheid beyond the pass requirements described for Africans?', 'Apartheid also denied those groups the same rights white people had.'],
        ['Explain how the strategy of divide and rule could weaken resistance even when several groups faced discrimination.', 'By keeping groups apart, the government made it harder for them to combine their numbers and organise a common protest.'],
        ['How much time passed between the announcement of passes for African women and the start of implementation?', 'Four years, from 1952 to 1956.'],
        ['Which women decided to organise the march when the pass requirement began to be implemented?', 'Women in the Congress Alliance.'],
        ['Why take a petition to Pretoria rather than return it to the Kliptown gathering?', 'The petition was directed at the prime minister. The Union Buildings housed the government responsible for the pass rules.'],
        ['How do the numbers of marchers and petition signatories show different kinds of participation?', 'About 20,000 took part in person. Many more women supported the protest by signing.'],
        ['What did Ngoyi do even though the head of government would not meet the marchers?', 'She knocked on Strijdom’s door in an attempt to hand over the petitions.'],
        ['Name two women besides Ngoyi who were identified as march organisers or leaders.', 'Examples include Helen Joseph, Albertina Sisulu, Sophia Williams-De Bruyn and Rahima Moosa.'],
        ['Which leader links the Congress of the People with the Women’s March, and which leader links trade union organisation with the march?', 'Rahima Moosa helped organise the Congress of the People. Sophia Williams-De Bruyn was a founding member of the South African Congress of Trade Unions.'],
        ['What organisation links Ngoyi with Helen Joseph, and what part did each play?', 'The Federation of South African Women. Ngoyi helped launch it and was its president. Joseph was a founding member.'],
        ['Give two pieces of evidence that enforcement continued after the march.', 'Nearly four million women had registered by 1960, and by 1963 most African women carried passes.'],
        ['Identify one reason the protest can be seen as a setback and one reason it can be seen as an achievement.', 'It did not stop the pass requirement, but it showed that women could organise nationally and across racial groups.'],
        ['How did solidarity during the march run counter to the government’s strategy of divide and rule?', 'Women from different groups united around the rights of African women even though the new requirement did not target every marcher.'],
        ['What does the participation of women outside the group targeted by the law suggest about their understanding of rights?', 'They treated equal human rights as a concern they shared with others rather than as a concern only for those required to carry passes.'],
        ['Why does National Women’s Day fall on the same calendar date each year?', 'It marks the anniversary of the march to Pretoria on 9 August 1956.'],
        ['How did the status of 9 August change in South Africa’s new democracy?', 'It became a public holiday that recognises women and commemorates the protest.'],
        ['Name the setting in which Ngoyi earned a living and one setting in which she held a political leadership role.', 'She worked in a clothing factory and held a leadership role in the ANC or the Federation of South African Women.'],
        ['How did Ngoyi’s election change who was represented on the ANC executive committee?', 'It was the first time a woman was elected to that committee.'],
        ['What quality made Ngoyi influential when she spoke to colleagues?', 'She was known as a strong public speaker who inspired others.'],
        ['Which forms of repression did Ngoyi face in custody and afterwards?', 'She spent time in solitary confinement and was later banned and confined to her house.'],
        ['Where was Ngoyi’s house restriction imposed, and what does it mean to be restricted to a house?', 'In Soweto. The authorities limited her ability to leave her home.'],
        ['Compare the kinds of public input used to prepare the Charter and to oppose the women’s pass requirement.', 'The Charter’s consultation communicated what people wanted for a future society. The petition demonstrated support for ending the pass requirement.'],
        ['Which two events show the gap between the government’s immediate response and what activists achieved through organisation?', 'The government charged activists after Kliptown, yet the Charter captured shared demands. Strijdom would not meet the marchers, yet they demonstrated national mobilisation.'],
        ['How do the alliance, the Charter and the march show three distinct forms of collective action?', 'The alliance joined organisations, the Charter brought public demands into one document, and the march and petition made opposition to passes visible.']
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
