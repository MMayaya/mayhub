'use strict';

// Based on slides 2–6 of A Turning Point in South Africa.pdf.
window.MayGrade8Term2Content = (() => {
    const definitions = [
        ['Mineral Revolution', 'The changes brought about by mining that shifted South Africa from an agricultural to an industrial society.'],
        ['Agricultural society', 'A society in which people mainly live from farming and produce much of their own food.'],
        ['Industrial society', 'A society in which people increasingly earn money through work and buy the goods they need.'],
        ['Goldfields', 'Areas where gold is mined. Control of these areas was valuable to Britain.'],
        ['Boer republics', 'The Transvaal and Orange Free State, which fought against Britain in the South African War.'],
        ['South African War', 'The 1899–1902 conflict between Britain and the Boer republics, also called the Anglo-Boer War.'],
        ['African Political Organisation', 'The organisation formed in 1902 to defend the rights of coloured people in the Cape.'],
        ['Transvaal Indian Congress', 'The organisation associated with Gandhi that opposed anti-Indian laws in the Transvaal.'],
        ['Poll tax', 'A tax charged per person. Its imposition in Natal helped trigger the Bambatha Rebellion.'],
        ['Bambatha Rebellion', 'The 1906 uprising against British colonial authority in the Mpanza Valley.'],
        ['Union of South Africa', 'The state formed in 1910 by uniting the Cape, Natal, Transvaal and Orange Free State.'],
        ['Parliament', 'The lawmaking body that remained closed to African and coloured representatives under the early Union.'],
        ['Limited voting rights', 'Voting rights restricted by conditions, such as the property and education requirements mentioned in the presentation.'],
        ['South African Native National Congress', 'The organisation founded in 1912 to oppose discrimination against Black South Africans under the Union government.'],
        ['Satyagraha', 'Gandhi’s method of non-violent resistance through truth and love.'],
        ['Non-violent protest', 'Opposing a policy without using violence, as in the APO’s appeals against restricting the vote.'],
        ['Recognition of marriages', 'Legal acceptance of marriages, one of the demands made during the Satyagraha Campaign.'],
        ['Land Act', 'The 1913 law that restricted Black South Africans to a small share of the country’s land.'],
        ['Reserves', 'Scattered areas of land set aside for Black South Africans under the land system described.'],
        ['Racial segregation', 'Separating people by race through rules such as those controlling land ownership.']
    ];

    const terms = [
        ['Gold mining', 'Which industry rapidly became the largest and most important part of the economy?'],
        ['Witwatersrand', 'Where did profitable deep-level mining reinforce Britain’s interest in controlling the republics?'],
        ['Britain', 'Which power won the war that ended in 1902 and secured control of the goldfields?'],
        ['Cape Colony and Natal', 'Which two colonies supported Britain during the South African War?'],
        ['Dr Abdurahman', 'Who led the organisation that defended the rights of coloured people in the Cape?'],
        ['Mahatma Gandhi', 'Who is associated with both the Transvaal Indian Congress and the later campaign for Indian rights?'],
        ['Natal Indian Congress', 'Which earlier organisation preceded the Transvaal Indian Congress in the presentation?'],
        ['Bambatha ka Mancinza', 'Which Zulu chief led the rebellion against British colonial authority in 1906?'],
        ['Mpanza Valley', 'Where in Natal did the uprising led by Bambatha take place?'],
        ['Louis Botha and Jan Smuts', 'Which two leaders does the presentation associate with the Union established in 1910?'],
        ['John Dube', 'Who was the first president of the SANNC?'],
        ['ANC', 'What name did the SANNC later become known by?'],
        ['England', 'Where did SANNC leaders travel in 1914 to protest the land law?'],
        ['R3 tax', 'Which charge on Indians did the government agree to remove in 1914?'],
        ['Transvaal', 'In which region did the 1914 agreement allow Indians to move freely?'],
        ['Transkei and Zululand', 'Which two areas does the presentation name as places where African farmers still owned land by 1910?'],
        ['13%', 'What share of the land was set aside for Black South Africans under the 1913 Act?'],
        ['1860', 'Which earlier year does the final slide compare with 1913 to show how control of land changed?'],
        ['1910', 'What year marks the creation of a single Union from four territories?'],
        ['Apartheid', 'Which later system does the lesson link to the segregation established through the Land Act?']
    ];

    // Multiple-choice rows list the correct answer first in the source for easy review.
    const spinChoice = [
        ['How did people’s access to everyday goods change as industry grew?', 'More people used earnings to buy what they needed.', 'More people became self-sufficient farmers.', 'Wage work disappeared from the cities.', 'Farming became the only source of goods.'],
        ['What drove more people to seek jobs in towns and mines?', 'The rise of gold mining and the need to earn money', 'An agreement ending all mining', 'A sharp increase in land available to African farmers', 'The decision to stop trade in the Cape'],
        ['Why did Britain want control of the Transvaal and Orange Free State?', 'The goldfields had become economically valuable.', 'The APO had promised to end protests.', 'Britain wanted to enforce the Satyagraha settlement.', 'The two republics controlled very little land in 1860.'],
        ['How did Black people take part in the South African War?', 'Some sided with the Boers and others with Britain.', 'They joined Britain as a single group.', 'They joined the Boers as a single group.', 'They did not participate on either side.'],
        ['Which right was at the centre of the APO’s appeals to Britain?', 'The right to vote without a whites-only restriction', 'The right of gold mine owners to keep their profits', 'The right of Britain to take control of the goldfields', 'The right of the colonies to levy a poll tax'],
        ['Which issue would fall outside the TIC’s focus on Indian rights in the Transvaal?', 'Restoring land lost in Natal, a demand made by Bambatha', 'Laws that discriminated against Indian traders', 'Laws that discriminated against Indian residents', 'Anti-Indian legislation in the Transvaal'],
        ['Which pair names the grievances behind the Bambatha Rebellion?', 'Loss of land and a poll tax', 'A £3 mining fee and low gold prices', 'The recognition of marriages and free movement', 'Parliamentary representation and a new province'],
        ['What happened to the Bambatha Rebellion?', 'It was crushed and Bambatha was killed.', 'The rebels returned all four territories to Boer rule.', 'The APO took control of the government.', 'It ended in an agreement to recognise Indian marriages.'],
        ['Which group made up the government of the Union at its formation?', 'White people only', 'Only the former leaders of African kingdoms', 'Members of the APO and Transvaal Indian Congress', 'Elected representatives from all population groups'],
        ['What distinction does the presentation make between voting and serving in Parliament under the Union?', 'Some African and coloured people could vote under conditions, yet were excluded from Parliament.', 'Every voter was automatically given a seat in Parliament.', 'African and coloured people could serve in Parliament but could never vote.', 'The Union removed conditions on voting for every group.'],
        ['What was one way the SANNC took its opposition to the land law beyond South Africa?', 'Its leaders travelled overseas to protest.', 'It restarted the South African War.', 'It joined the Union cabinet.', 'It became a local gold-mining company.'],
        ['Which marriage issue helped bring people into the Satyagraha Campaign?', 'Hindu and Muslim marriages were not recognised.', 'The government insisted that all marriages be recognised.', 'Colonial authorities abolished the R3 tax before the campaign started.', 'Indian residents were forced to vote before they could marry.'],
        ['What did many participants in Satyagraha face from the authorities?', 'Violence and imprisonment', 'Guaranteed entry into Parliament', 'Restoration of land reserves', 'Immediate recognition of the SANNC'],
        ['What did the campaign agree to do as part of the 1914 settlement?', 'Stop the Satyagraha Campaign', 'Start the Bambatha Rebellion again', 'Extend the South African War', 'Form the Transvaal Indian Congress for the first time'],
        ['What contrast shows the imbalance created by the Land Act?', 'About 70% of the population was restricted to 13% of the land.', 'About 13% of the population received 70% of the land.', 'All groups were given the same share of the land.', 'The available land was divided evenly between two republics.'],
        ['What condition of the reserves made their size only part of the problem?', 'They were scattered and generally of poor quality.', 'They contained all the major goldfields and cities.', 'They were joined into one continuous area.', 'They occupied most of the country’s best farmland.'],
        ['What does the evidence about African farmers in 1910 tell us?', 'Some still owned land before the Act imposed restrictions.', 'African ownership had ended everywhere before the South African War.', 'The provinces already used the 1913 land rules.', 'All farms had been replaced by mines.'],
        ['What had become of both the African kingdoms and the Boer republics by 1902?', 'They had been defeated.', 'They had formed an alliance and defeated Britain.', 'They shared power equally in the Union.', 'They all became part of Natal.'],
        ['How did the Mineral Revolution change Britain’s view of South Africa?', 'Britain saw the country as economically and strategically valuable.', 'Britain regarded the country as having no important resources.', 'Britain lost interest as soon as deep-level mining expanded.', 'Britain wanted to invest only in self-sufficient farming.'],
        ['Which change followed the creation of the Union in 1910?', 'The 1913 Land Act restricted Black land ownership.', 'The Boer republics went to war with Britain for the first time.', 'The APO was founded in the Cape.', 'The Bambatha Rebellion began in Natal.']
    ];

    const trueFalse = [
        ['The growth of industry changed how people obtained goods for daily life.', true, 'People increasingly bought goods with money earned at work.'],
        ['Gold mining became less important as the Mineral Revolution took hold.', false, 'It rapidly became the largest and most important part of the economy.'],
        ['Mining profits helped explain British interest in the Boer republics.', true, 'Britain sought to control the valuable goldfields.'],
        ['The Cape Colony and Natal fought on the Boer side.', false, 'Both supported Britain.'],
        ['Britain’s victory gave it control of the goldfields.', true, 'That victory also paved the way for further colonial control.'],
        ['The APO relied on armed attacks to challenge voting restrictions.', false, 'It used non-violent protest and appeals to the British government.'],
        ['The Transvaal Indian Congress followed the formation of an earlier Indian congress in Natal.', true, 'The Natal Indian Congress came first in the presentation’s account.'],
        ['Bambatha wanted the authorities to keep the poll tax in place.', false, 'He demanded that the poll tax be abolished.'],
        ['Bambatha’s demands included returning land.', true, 'The rebellion addressed both land loss and the new tax.'],
        ['The Cape and Natal were left out when the four territories formed the Union.', false, 'Both joined the Transvaal and Orange Free State.'],
        ['Access to the vote under the Union could depend on property and education.', true, 'The presentation describes limited voting rights tied to these conditions.'],
        ['The Union allowed African and coloured voters to become members of Parliament.', false, 'Limited voting rights did not give them access to Parliament.'],
        ['The SANNC was founded after the Union government was established.', true, 'The Union formed in 1910 and the SANNC in 1912.'],
        ['The Satyagraha Campaign took place before the start of the South African War.', false, 'The campaign ran from 1913 to 1914, after the war of 1899–1902.'],
        ['The Satyagraha agreement included government recognition of Indian marriages.', true, 'Marriage recognition was among the changes agreed to in 1914.'],
        ['In 1914 the government agreed to impose a new R3 tax on Indians.', false, 'The agreement was to remove the tax.'],
        ['The presentation connects the Land Act to later apartheid.', true, 'It describes the Act as an important foundation for racial segregation and apartheid.'],
        ['The Land Act reserved the remaining land for Black ownership.', false, 'It reserved the remaining land for white ownership.'],
        ['In 1860 many African kingdoms still governed themselves.', true, 'The final slide contrasts their earlier independence with their defeat by 1902.'],
        ['The political map was essentially the same in 1860 and in 1913.', false, 'The defeat of kingdoms and republics, the Union and the Land Act changed control of the land.']
    ];

    const sections = [
        {
            title: 'Mining and the South African War',
            memory: [
                ['Self-sufficient food production', 'A feature of the economy before it became industrial'],
                ['Wage work in towns and mines', 'A way people earned money to buy what they needed'],
                ['Deep-level mining', 'Work on the Witwatersrand that proved highly profitable'],
                ['Transvaal and Orange Free State', 'The two republics that resisted Britain during the war'],
                ['Support from the Cape and Natal', 'Help Britain received from two colonies during the war'],
                ['1899', 'Year the Anglo-Boer War began'],
                ['1902', 'Year the Boer republics were defeated'],
                ['Control of the goldfields', 'Economic gain Britain secured through victory']
            ],
            drag: [
                ['Growth of gold mining', 'Work in towns and mines became a major way to earn money.'],
                ['Highly profitable mines', 'Britain saw more value in taking control of the republics.'],
                ['Black participation in the conflict', 'People fought or supported opposing sides.'],
                ['British victory', 'Colonial power over the goldfields increased.']
            ],
            snake: [
                ['What provided food for many households in an agricultural society?', 'Their own farming', 'Wages from gold mining', 'British control of the goldfields', 'Goods bought in industrial cities'],
                ['Which description fits an industrial society in the presentation?', 'People increasingly work for money to buy goods.', 'Families mainly grow everything they need.', 'Mining and trade disappear.', 'Every household has a farm.'],
                ['Which two republics fought Britain over the period described?', 'Transvaal and Orange Free State', 'Cape Colony and Natal', 'Natal and Orange Free State', 'Transvaal and Cape Colony'],
                ['Which span covers the Anglo-Boer War?', '1899–1902', '1902–1906', '1910–1912', '1913–1914'],
                ['Which side had the support of the Cape Colony in that war?', 'The British side', 'The Boer republics', 'The Bambatha rebels', 'The Satyagraha Campaign'],
                ['What happened to the Boer republics when the war ended?', 'They lost to Britain.', 'They took control of Britain.', 'They became independent African kingdoms.', 'They replaced the British with the APO.'],
                ['What wider effect of victory is identified beyond control of the goldfields?', 'It helped Britain extend colonial power.', 'It ended all colonial power.', 'It restored the pre-war republics.', 'It ended discrimination throughout the Cape.']
            ]
        },
        {
            title: 'Early Resistance and the Union',
            memory: [
                ['APO in 1902', 'A response to discrimination against coloured people in the Cape after the war'],
                ['Appeals to Britain', 'An APO tactic for challenging a whites-only vote'],
                ['TIC around 1903', 'Gandhi’s organisation for opposing laws against Indian residents and traders'],
                ['Bambatha ka Mancinza', 'Zulu chief who led the Natal rebellion'],
                ['Mpanza Valley', 'Site of the uprising against British rule in Natal'],
                ['1910 unification', 'The joining of the Cape, Natal, Transvaal and Orange Free State'],
                ['Louis Botha and Jan Smuts', 'The leaders named in connection with the early Union'],
                ['Property and education', 'Two conditions linked to the limited vote described under the Union']
            ],
            drag: [
                ['Whites-only voting proposals', 'The APO challenged this restriction without taking up arms.'],
                ['Discrimination in the Transvaal', 'The TIC defended Indian traders and residents.'],
                ['Lost land and a poll tax', 'Together these grievances prompted an armed uprising.'],
                ['Political exclusion after unification', 'African and coloured people still could not serve in Parliament.']
            ],
            snake: [
                ['Which community’s rights was the APO formed to defend?', 'Coloured people in the Cape', 'British settlers on the goldfields', 'White mine owners in Natal', 'The government of the two Boer republics'],
                ['To which government did the APO appeal over voting restrictions?', 'The British government', 'The Natal Indian Congress', 'The Boer republics’ wartime alliance', 'The SANNC'],
                ['Which group opposed discrimination against Indians living and trading in the Transvaal?', 'The TIC', 'The APO', 'The SANNC', 'The Union government'],
                ['Against whose authority did Bambatha rebel?', 'British colonial authorities', 'The leaders of the APO', 'The former Boer leaders only', 'Indian traders'],
                ['What did Bambatha demand be done about land taken away?', 'It should be returned.', 'It should become a goldfield.', 'It should be taxed twice.', 'It should be set aside for white ownership.'],
                ['Which territory was the Orange Free State united with in 1910, alongside the Cape and Natal?', 'Transvaal', 'England', 'The Mpanza Valley', 'Transkei'],
                ['What could qualifying African and coloured voters still not do under the Union?', 'Serve in Parliament', 'Obtain an education', 'Appeal to the British government', 'Take part in non-violent protest']
            ]
        },
        {
            title: 'The SANNC and Satyagraha',
            memory: [
                ['1912', 'Year the SANNC was formed'],
                ['John Dube', 'First president of the SANNC'],
                ['1914 visit to England', 'SANNC journey to object to the land law'],
                ['Truth and love', 'The principles used to describe Gandhi’s non-violent resistance'],
                ['Hindu and Muslim marriages', 'Unions whose lack of legal recognition helped prompt the campaign'],
                ['Imprisonment', 'A consequence some Satyagraha participants faced'],
                ['Removal of the R3 tax', 'One change promised in the settlement'],
                ['Free movement in the Transvaal', 'An agreed change to where Indians could travel']
            ],
            drag: [
                ['Union discrimination against Black South Africans', 'An organisation later called the ANC was founded to oppose this.'],
                ['Restrictions on movement in the Transvaal', 'Indian campaigners wanted people to be able to travel freely.'],
                ['Marriage restrictions', 'The authorities agreed to recognise Indian marriages.'],
                ['Negotiated agreement in 1914', 'The campaign would stop in return for changes to the laws.']
            ],
            snake: [
                ['What was the founding aim of the SANNC?', 'To oppose discrimination against Black South Africans', 'To restore British control of the Cape', 'To introduce a poll tax', 'To grant gold concessions to the republics'],
                ['Which leader headed the SANNC delegation that travelled overseas to protest the Land Act?', 'John Dube', 'Louis Botha', 'Jan Smuts', 'Chief Bambatha'],
                ['Which campaign is dated 1913–1914?', 'Satyagraha', 'The Bambatha Rebellion', 'The South African War', 'The formation of the APO'],
                ['What method made Gandhi’s campaign different from an armed rebellion?', 'It used organised non-violent resistance.', 'It sought to win a military battle.', 'It relied on controlling gold production.', 'It attempted to overthrow the Boer republics.'],
                ['How many people took part in the Satyagraha Campaign according to the presentation?', 'Thousands', 'Only its founders', 'A single family', 'Fewer than ten'],
                ['Which discriminatory charge was separate from the Natal poll tax challenged by Bambatha?', 'The R3 tax on Indians', 'A tax on gold mine profits', 'A fee for becoming a member of Parliament', 'A tax on African farmers in Transkei'],
                ['What does the settlement reveal about how Satyagraha ended?', 'The protest ended through an agreement that included reforms.', 'It ended with the defeat of both Boer republics.', 'It ended because people were granted full parliamentary representation.', 'The authorities kept all the laws and agreed to no changes.']
            ]
        },
        {
            title: 'The Land Act and the Changing Map',
            memory: [
                ['African kingdoms in 1860', 'Many still had independence before Britain’s later victories'],
                ['Boer republics in 1860', 'Their territories were still comparatively small'],
                ['Transkei and Zululand', 'Two areas where some African farmers held land by 1910'],
                ['White ownership', 'The group for which the remaining land was reserved under the Act'],
                ['1913', 'Year land ownership was restricted through the Land Act'],
                ['About 70% of the population', 'The Black population’s approximate share when the Act passed'],
                ['13% of the land', 'The small share assigned to Black South Africans'],
                ['Poor, scattered reserves', 'The condition of much of the land set aside for Black South Africans']
            ],
            drag: [
                ['Before the Mineral Revolution', 'Many African kingdoms could still govern themselves in 1860.'],
                ['By the end of the war', 'Neither the African kingdoms nor the Boer republics held their earlier power.'],
                ['The Union was established', 'Four territories were brought under a whites-only government.'],
                ['The Land Act restricted ownership', 'Remaining land was reserved for white ownership and segregation deepened.']
            ],
            snake: [
                ['What did the African kingdoms and Boer republics have in common by the time Britain won the South African War?', 'Both had been defeated.', 'Both controlled the goldfields together.', 'Both had joined the Union ten years earlier.', 'Both had been given equal representation in Parliament.'],
                ['Which description fits the Boer republics’ land in 1860?', 'They controlled relatively little land.', 'They occupied nearly all the reserves.', 'They owned the land governed by the Union.', 'They ruled all four colonies.'],
                ['Which fact shows that African landholding had survived in some areas as late as 1910?', 'African farmers still owned land in places such as Transkei.', 'No African farmers could be found in Zululand.', 'The Act had already eliminated all ownership.', 'The Boers alone held the entire Orange Free State and Cape.'],
                ['Which group was restricted to the land set aside by the 1913 Act?', 'Black South Africans', 'Only white mine owners', 'All residents of England', 'Only the Union’s white members of Parliament'],
                ['What other disadvantage went with the limited area of land allotted to Black South Africans?', 'The land was generally poor and the reserves were scattered.', 'It was the most productive land in all four territories.', 'It included most of the goldfields.', 'It was one connected stretch of high-quality farmland.'],
                ['Why could the Land Act reinforce segregation?', 'It reserved different amounts of land for people according to race.', 'It gave every group access to the same land.', 'It reversed the defeat of the Boer republics.', 'It changed Indian marriage law in Britain.'],
                ['How long after the Union formed did the Land Act pass?', 'Three years', 'One year', 'Ten years', 'Fourteen years']
            ]
        }
    ];

    const millionaire = [
        ['Which event gives the chapter its title as a turning point?', 'The Mineral Revolution', 'The creation of the Natal Indian Congress', 'The start of Satyagraha', 'The SANNC visit to England', 'Look for the change that reshaped work and the economy.'],
        ['In 1906, which territory was the scene of the Bambatha Rebellion?', 'Natal', 'The Cape', 'The Transvaal', 'The Orange Free State', 'The Mpanza Valley was in this territory.'],
        ['Which other name does the presentation use for the Anglo-Boer War?', 'The South African War', 'The Mineral Revolution', 'The Bambatha Rebellion', 'The Satyagraha Campaign', 'It is the name used for the war that ended in 1902.'],
        ['What do the initials APO stand for?', 'African Political Organisation', 'African Parliamentary Opposition', 'African Poll-tax Organisation', 'Association for Provincial Ownership', 'It defended the rights of coloured people in the Cape.'],
        ['About when was the Transvaal Indian Congress established?', '1903', '1860', '1899', '1914', 'It was soon after the South African War.'],
        ['Which organisation later took the name ANC?', 'The SANNC', 'The TIC', 'The APO', 'The Natal Indian Congress', 'It was founded two years after the Union.'],
        ['Which description connects a law to its date?', 'The Land Act was passed in 1913.', 'The Land Act was passed when the war began in 1899.', 'The Land Act was abolished when the APO was founded in 1902.', 'The Land Act created the Union in 1910.', 'The law was passed one year after the SANNC was founded.'],
        ['What does the word “unified” describe in the account of 1910?', 'Four territories were brought together under one Union.', 'Four territories fought on opposing sides for the first time.', 'Four territories were set aside as poor reserves.', 'Four territories rose against a poll tax.', 'Think about how many territories became one state.'],
        ['What was the APO’s reason for opposing a whites-only vote?', 'It wanted to protect the political rights of coloured people in the Cape.', 'It wanted to extend Boer rule over Natal.', 'It opposed movement of Indian residents in the Transvaal.', 'It was defending control of the goldfields.', 'Think about whom the organisation was founded to defend.'],
        ['Which issue would most directly concern an Indian trader in the Transvaal under the laws challenged by the TIC?', 'Discrimination affecting how Indian traders could live and work', 'The size of Boer territories in 1860', 'Eligibility for the limited vote in the Cape', 'Responsibility for rebuilding farms in Zululand', 'Focus on the group the TIC represented.'],
        ['Which event does the presentation describe as the last Black armed resistance to colonial rule?', 'The Bambatha Rebellion', 'The founding of the SANNC', 'The APO’s appeals over the vote', 'Gandhi’s Satyagraha Campaign', 'Choose the event that involved an armed uprising.'],
        ['Which example illustrates both sides of the economic change in the lesson?', 'Someone earns wages at a mine and uses them to buy food that the household used to grow.', 'A household stops buying goods and grows all its own food.', 'Someone stops working in town and grows more food for their own household.', 'Families continue to produce all their own goods while the mines stop hiring.', 'Look for a move toward both paid jobs and buying goods.'],
        ['Which event helped Britain turn an economic interest in mining into political control?', 'Defeating the Boer republics in the South African War', 'Recognising Indian marriages in the 1914 agreement', 'Creating the APO after the war', 'The SANNC visit to England', 'Choose the event after which Britain controlled the goldfields.'],
        ['How were the two Boer republics similar in the account of the war?', 'Both were targets of British interest and both fought Britain.', 'Only one opposed Britain while the other was a British colony.', 'Both supported British forces alongside the Cape and Natal.', 'Both organised Satyagraha.', 'Compare the positions of the Transvaal and Orange Free State.'],
        ['Why is the role of the Cape and Natal useful when comparing the war with the Union?', 'They supported Britain in the war and later joined the former Boer territories in the Union.', 'They fought Britain and never joined the Union.', 'Both led the Boer forces and later set the Union’s voting rules on their own.', 'Both remained independent African kingdoms after 1910.', 'Compare how their position in a wartime alliance differed from later membership of one state.'],
        ['Which comparison shows how two organisations addressed different forms of discrimination?', 'The APO defended voting rights in the Cape, and the TIC opposed anti-Indian laws in the Transvaal.', 'The APO opposed marriage recognition, and the TIC tried to restore Boer control of the goldfields.', 'The APO defended a whites-only vote, and the TIC imposed a R3 tax.', 'Both organisations were formed solely to run gold mines.', 'Match each organisation to the people it represented and where they lived.'],
        ['What do the TIC and the Satyagraha Campaign have in common?', 'Both were associated with Gandhi and opposition to anti-Indian discrimination.', 'Both were led by Dr Abdurahman to defend voting rights in the Cape.', 'Both attempted to regain land through armed rebellion.', 'Both brought the four territories together in 1910.', 'Think of the leader and the laws each challenged.'],
        ['How did the demands of the Bambatha Rebellion and Satyagraha differ?', 'Bambatha demanded land and an end to a poll tax. Gandhi’s campaign challenged a tax, marriage discrimination and travel restrictions.', 'Both had as their only demand entry into Parliament.', 'Bambatha opposed marriage laws, while Satyagraha demanded control of the goldfields.', 'Both tried to preserve the same tax.', 'Compare demands about land with demands about marriage, tax and movement.'],
        ['Which statement shows that union in 1910 did not bring equal political power?', 'A single government was created, but only white people governed and other groups were excluded from Parliament.', 'Each group was guaranteed the same number of members of Parliament.', 'Parliament was opened to every voter without conditions.', 'The Union was led by the APO and TIC together.', 'Think about who was allowed to hold power under the new arrangement.'],
        ['What did the SANNC’s 1914 appeal have in common with the earlier actions of the APO?', 'Both took complaints about South African discrimination to Britain.', 'Both used an armed uprising to abolish the same tax.', 'Both fought Britain in the South African War.', 'Both negotiated the end of Satyagraha.', 'Think of where each organisation directed its protest.'],
        ['Which two events happened during 1914 in the presentation?', 'SANNC leaders went to England, and an agreement was reached to end Satyagraha.', 'The Boer republics were defeated and the Union formed.', 'The APO and TIC were both founded.', 'Bambatha rebelled and John Dube became the first president of the SANNC.', 'One event concerns land and the other anti-Indian laws.'],
        ['Which part of the 1914 agreement addressed a rule affecting families rather than travel or taxes?', 'Recognition of Indian marriages', 'A promise to free up Parliament', 'The redrawing of the reserves', 'An end to the South African War', 'Choose the reform affecting marital rights.'],
        ['What does the 1914 agreement show about how a non-violent campaign could influence law?', 'The government made concessions on several demands in exchange for ending the protest.', 'The protesters won by defeating government forces in battle.', 'All the laws were kept and the government made no agreement.', 'Every participant was immediately admitted to Parliament.', 'Look for the exchange of a commitment to stop and promises to change laws.'],
        ['What contrast shows the scale of Satyagraha despite the risks?', 'Thousands joined although authorities used violence and imprisonment.', 'The campaign was restricted to its two leaders.', 'The government introduced the campaign and protected everyone taking part.', 'Neither campaigners nor the government got involved.', 'Compare the turnout with the authorities’ response.'],
        ['If farm land is scarce, why would the scattered nature of the reserves make a difference?', 'The small share of land was split across separate areas.', 'The division turned the reserves into one continuous area.', 'It gave Black farmers access to the rest of the land set aside for white ownership.', 'It meant the reserves contained more than half of the country.', 'Consider how the land was distributed across the map.'],
        ['Which pair of events marks a move from conquest to restriction by law?', 'The defeat of the republics in 1902 and the Land Act of 1913', 'The abolition of the R3 tax and recognition of marriages', 'The creation of the TIC and a protest against the R3 tax', 'The founding of the SANNC and its visit to England', 'Choose one event decided by war and one by a law on land.'],
        ['Why do the earlier examples of land ownership make 1913 a significant change?', 'Some African farmers still owned land in 1910, before the Act confined Black ownership to a small share.', 'African kingdoms regained full land control after the Act.', 'Black farmers already owned no land before the changes of 1913.', 'The Act gave African farmers rights to most of the land.', 'Compare what farmers still owned with the later restriction.'],
        ['Which sequence tracks major political changes from the war to land segregation?', 'Boer defeat in 1902, Union in 1910, Land Act in 1913', 'Union in 1910, Land Act in 1913, Boer defeat in 1902', 'Land Act in 1913, Boer defeat in 1902, Union in 1910', 'Union in 1910, Boer defeat in 1902, Land Act in 1913', 'Use the dates for military defeat, unification and land legislation.'],
        ['Which conclusion brings the economic and political changes in the presentation together?', 'Mining expanded paid work and made the land more valuable to Britain. Changes in political control were followed by laws dividing land by race.', 'Mining left work unchanged and restored all African kingdoms to full independence.', 'The shift to industry made Britain abandon the goldfields and gave all groups equal land and political rights.', 'The Mineral Revolution was solely a change in farming and had no connection to war or land.', 'Connect changes in work, British interest and the rules on who could own land.'],
        ['Which events show that opposition continued as the government and laws changed?', 'After the Union formed, the SANNC organised against discrimination and Satyagraha challenged anti-Indian laws.', 'Once the Union formed, the war of 1899 began and both earlier congresses were created together.', 'All protests ended with the defeat of the Boer republics.', 'After 1910, only Bambatha’s 1906 rebellion took place.', 'Look for two examples of resistance after 1910.']
    ];

    const jeopardy = [
        ['Why did switching from producing food to buying goods make cash wages more important?', 'Households needed money to buy necessities that they had previously produced for themselves.'],
        ['Name the two types of places people went to find work after gold mining expanded.', 'Cities and mines.'],
        ['What kind of mining on the Witwatersrand proved especially profitable?', 'Deep-level mining.'],
        ['How many years apart were 1899 and 1902, the dates given for the start and end of the war?', 'Three years.'],
        ['Why is it inaccurate to say that all Black participants in the war supported the British?', 'Some were allied with Britain, while others supported the Boers.'],
        ['What did the British gain besides defeating their opponents when the war ended?', 'Control of the goldfields and a stronger position for further colonial dominance.'],
        ['What changed Britain’s view of South Africa from the situation shown in the earlier map?', 'The Mineral Revolution made the country economically and strategically valuable to Britain.'],
        ['Which post-war organisation challenged the proposal to restrict the vote to white people?', 'The African Political Organisation, or APO.'],
        ['Name both methods the APO used to press its case.', 'Non-violent protest and appeals to the British government.'],
        ['Which two groups of Indians in the Transvaal were defended by the TIC?', 'Indian traders and residents.'],
        ['What does the earlier Indian congress in Natal tell us about the start of organised resistance to anti-Indian laws?', 'The Transvaal Indian Congress followed an earlier organisation in Natal.'],
        ['What did Bambatha want colonial authorities to do about the new tax?', 'Abolish the poll tax.'],
        ['Why did abolishing the poll tax alone fall short of addressing the rebels’ demands?', 'Bambatha also demanded the return of land that had been taken.'],
        ['What happened to Bambatha when colonial authorities crushed the uprising?', 'He was killed.'],
        ['Which came first, the formation of the TIC or the Bambatha Rebellion?', 'The TIC was formed around 1903, and the rebellion took place in 1906.'],
        ['Name all four territories that made up the Union in 1910.', 'The Cape, Natal, Transvaal and Orange Free State.'],
        ['In the 1910 Union, which two members had previously fought against the British?', 'The Transvaal and the Orange Free State.'],
        ['According to the presentation, which two requirements could affect whether a person could vote under the Union?', 'Property and education.'],
        ['Why does the fact that some people could vote not establish that they could make laws in Parliament?', 'African and coloured voters were still excluded from Parliament.'],
        ['What does SANNC stand for?', 'South African Native National Congress.'],
        ['What specific law did the SANNC delegation to England oppose?', 'The 1913 Land Act.'],
        ['How many years after the creation of the Union did the SANNC form?', 'Two years, from 1910 to 1912.'],
        ['What two ideas give Satyagraha its meaning in the presentation?', 'Truth and love.'],
        ['Name the three issues raised by Gandhi’s Satyagraha Campaign.', 'Non-recognition of Hindu and Muslim marriages, the R3 tax and restrictions on Indian movement in the Transvaal.'],
        ['Which form of discrimination kept Indian residents from travelling freely?', 'Restrictions on Indian movement in the Transvaal.'],
        ['Why did taking part in non-violent protest not guarantee safety during Satyagraha?', 'The authorities responded with violence, imprisonment and brutality.'],
        ['What were the three changes the government agreed to in the 1914 settlement?', 'Remove the R3 tax, recognise Indian marriages and allow free movement in the Transvaal.'],
        ['What did both Bambatha’s rebellion and Gandhi’s campaign object to, even though the charges were different?', 'Both objected to a tax. Bambatha opposed the poll tax, and Gandhi’s campaign opposed the R3 tax on Indians.'],
        ['Which protest was crushed and which ended in a negotiated agreement?', 'The Bambatha Rebellion was crushed. The Satyagraha Campaign ended through an agreement in 1914.'],
        ['Which part of the chapter provides evidence that African land ownership did not end with the defeat of the republics?', 'Some African farmers still owned land in areas such as Transkei and Zululand by 1910.'],
        ['Who could own the land outside the share allocated to Black South Africans under the Act?', 'The remaining land was reserved for white ownership.'],
        ['If 13 of every 100 parts of land were set aside for Black South Africans, how many parts were left outside that allocation?', '87 of every 100 parts.'],
        ['Why is a figure for land area alone an incomplete description of the reserves?', 'It does not tell us that the reserves were scattered and generally of poor quality.'],
        ['Why is the 1913 law described as a foundation for later apartheid?', 'It made unequal land ownership by race part of the law and strengthened segregation.'],
        ['What did independence mean for many African kingdoms in 1860?', 'They still controlled their own affairs before being defeated.'],
        ['Which contrast does the earlier map description draw between African kingdoms and the Boer republics?', 'Many African kingdoms were still independent and the Boer republics controlled relatively little land.'],
        ['Why is 1902 an important date in both the war and the history of political organisations?', 'The Boer republics were defeated and the APO was formed in that year.'],
        ['Which side in the conflict received support from both the Cape and Natal, and which territories fought it?', 'The Cape and Natal backed Britain, which fought the Transvaal and Orange Free State.'],
        ['Compare one restriction on political power in 1910 with one restriction on land in 1913.', 'The Union excluded African and coloured people from Parliament. The Land Act restricted Black South Africans to a small portion of the land.'],
        ['Which three dates trace the change from independent kingdoms to a white-ruled Union and finally to legal limits on Black land ownership?', '1860, 1910 and 1913.']
    ];

    // Rotate correct positions for games that show options in bank order.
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
