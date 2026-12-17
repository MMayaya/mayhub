'use strict';

// Source: The End Of World War II In The Pacific.pdf. Reasons and estimates
// presented in the debate are treated as arguments, not proven outcomes.
window.MayGrade9Term2Content = (() => {
    const definitions = [
        ['Nuclear Age', 'The era the lesson links to the first wartime use of atomic weapons in 1945.'],
        ['Scientific theory', 'An explanation based on scientific ideas. The PDF distinguishes Einstein’s theories from building the bomb.'],
        ['Manhattan Project', 'The secret US wartime programme that worked on the first atomic bomb.'],
        ['Code name', 'A substitute name used to conceal an identity. “The Gadget” is the example used in the PDF.'],
        ['Atomic test', 'The trial in New Mexico that showed scientists the weapon’s destructive power before it was used in Japan.'],
        ['Immediate effects', 'Harm that occurred at the time of the bombings or shortly afterwards.'],
        ['Long-term effects', 'Harm that continued or appeared in the years after the bombings.'],
        ['Radiation sickness', 'Illness caused by exposure to radiation, described in the eyewitness section.'],
        ['Civilian', 'A person who is not a member of the armed forces. Civilian deaths form part of the argument against the bombings.'],
        ['Invasion', 'Entry by armed forces into another country. A US invasion of Japan was the alternative considered in the lesson.'],
        ['Casualty estimate', 'A prediction of the human losses an event might cause, such as the losses forecast for a possible invasion.'],
        ['Surrender', 'Accepting defeat and giving up the fight, as Japan did in August 1945.'],
        ['War production', 'Making supplies for a war effort, described in the slide about the two Japanese cities.'],
        ['Military strength', 'The power a country can show through its armed forces or weapons.'],
        ['Soviet influence', 'The role or power of the USSR, which the lesson says US leaders wanted to limit.'],
        ['Intimidation', 'Using fear or a display of power to pressure someone else.'],
        ['Psychological weapon', 'In the lesson, a weapon intended to influence decisions through fear as well as physical destruction.'],
        ['Justified', 'Supported by reasons that are considered good enough.'],
        ['Fact', 'A claim about something that can be proved, such as the occurrence of the attacks.'],
        ['Opinion', 'A judgement or belief, such as whether using the bombs was right or wrong.']
    ];

    const terms = [
        ['Albert Einstein', 'Which scientist’s theories helped make nuclear energy possible, although he did not build the bomb?'],
        ['Germany', 'Which country did Einstein leave because he was Jewish and feared Nazi persecution?'],
        ['Nazis', 'Which group did Einstein fear when he left his home country?'],
        ['The Gadget', 'What secret name does the PDF give for the device used in the first test?'],
        ['Robert Oppenheimer', 'Who led the Manhattan Project team in the presentation?'],
        ['New Mexico', 'In which US state did the first atomic test take place?'],
        ['16 July 1945', 'On which date did scientists carry out the test described in the lesson?'],
        ['Glass', 'What did the force and heat of the explosion turn some of the sand into, according to the test slide?'],
        ['Germany and Italy', 'Which two countries had surrendered by May 1945 in the presentation’s Pacific timeline?'],
        ['Japan', 'Which country kept fighting after the two European countries named in the timeline surrendered?'],
        ['Hiroshima', 'Which city was bombed first in the August timeline?'],
        ['Nagasaki', 'Which city was bombed three days after Hiroshima?'],
        ['6 August 1945', 'What date is attached to the attack on Hiroshima?'],
        ['9 August 1945', 'What date is attached to the attack on Nagasaki?'],
        ['Emperor Hirohito', 'Who said continuing the war could lead to Japan’s total destruction?'],
        ['USSR', 'Which other power features in the lesson’s account of the US wish to avoid sharing victory?'],
        ['Children', 'Which group of young victims is specifically mentioned in the arguments against the bombings?'],
        ['Burns', 'Which kind of injury from intense heat is reported in the eyewitness section?'],
        ['Birth defects', 'What effects on babies born after the attacks are listed among the long-term concerns?'],
        ['Eyewitness evidence', 'What kind of evidence comes from accounts of people who experienced or saw what happened?']
    ];

    // Correct answers are listed first in the source and moved when the bank is built.
    const spinChoice = [
        ['What personal experience helps explain Einstein’s concern about dangerous regimes?', 'He left Germany because he feared the Nazis as a Jewish scientist.', 'He led the Japanese government during the war.', 'He was sent to negotiate Japan’s surrender.', 'He travelled to Britain to share victory with the USSR.'],
        ['How does Einstein’s role differ from Oppenheimer’s?', 'Einstein contributed scientific ideas and encouragement. Oppenheimer led the project.', 'Einstein led the project, while Oppenheimer left Germany to avoid the Nazis.', 'Both were identified as leaders of Japan’s surrender.', 'Oppenheimer argued that his theories alone had built the bomb.'],
        ['Why did the USA put scientists to work on a project that lasted years?', 'It wanted an atomic bomb before other countries developed one.', 'It was trying to postpone the end of the war until Japan invaded.', 'It aimed to have Japan oversee US research.', 'It wanted to conduct research only after Japan surrendered.'],
        ['Why does the code name “The Gadget” belong in the story of the project?', 'It illustrates the secrecy surrounding the research.', 'It names one of the cities in Japan.', 'It records a forecast of casualties from an invasion.', 'It describes a survivor’s long-term illness.'],
        ['Which of the following was Oppenheimer’s mixed response to the successful test?', 'Relief that it worked and fear of what it could do', 'Anger at the scientists and pride that the test had failed', 'Relief that Japan had surrendered and fear of losing the election', 'Confidence that using it could cause no lasting harm'],
        ['What problem remained in the Pacific after the surrenders noted in May?', 'The war against Japan was still continuing.', 'Italy and Germany refused to stop fighting in Europe.', 'Japan had already surrendered and then joined the USSR.', 'The USA still had to decide whether the Manhattan Project had taken place.'],
        ['Which event in the timeline occurred before either Japanese city was attacked?', 'The first test in New Mexico', 'The bombing of Nagasaki', 'Japan’s surrender', 'The return of survivors to cities that had stayed damaged for decades'],
        ['How did the order of August events influence the sequence in the lesson?', 'Both attacks took place before Japan announced it would surrender.', 'Japan surrendered before Hiroshima was attacked.', 'Nagasaki was attacked first and Japan never surrendered.', 'The New Mexico test occurred after both Japanese cities were bombed.'],
        ['Which pair contrasts damage that could be seen right away with damage that could emerge over time?', 'Ruined buildings and later radiation illness', 'The secret project and the test site', 'The name of the device and its location in New Mexico', 'The dates of the European surrenders and the start of research'],
        ['Which word in the case for avoiding an invasion explains why its predicted deaths cannot be treated as a verified outcome?', 'Estimated', 'Surrendered', 'Destroyed', 'Developed'],
        ['Which of the three reasons in the presentation concerned relations with another major power?', 'Limiting Soviet influence', 'Japan’s refusal to surrender', 'The estimate of loss of life during an invasion', 'The impact on children in the cities'],
        ['What belief did the PDF attribute to Japan’s military as an obstacle to a quick end to the war?', 'A commitment to keep fighting rather than surrender', 'A wish to join the Manhattan Project', 'An expectation that Germany and Italy would fight in the Pacific', 'A plan to end all fighting before May 1945'],
        ['Which goal relates to the psychological effect of the attacks?', 'Frighten Japanese leaders into ending resistance quickly.', 'Record the number of injured people after the attack.', 'Make the scientific project public before the test.', 'Cause the surrender of Germany and Italy in Europe.'],
        ['Which concern did Hirohito’s explanation stress?', 'Continuing to fight could bring the destruction of Japan.', 'Japan might be asked to oversee the Manhattan Project.', 'The USSR had already shared victory with Japan.', 'The bombing gave Japan greater military power.'],
        ['Which proposed benefit appears in the arguments for using the bombs?', 'The war could end sooner than if it continued towards invasion.', 'The attacks avoided all civilian deaths.', 'Radiation injuries did not continue after the war.', 'It would remove all disagreements among historians.'],
        ['Which evidence is most directly relevant to the argument against civilian harm?', 'Accounts of children and other civilians killed or injured', 'The location of the first test', 'The secret name of the device', 'The length of time scientists worked on the project'],
        ['Which statement describes an effect on both people and places after the fighting had ended?', 'Some people died later, and the cities remained damaged for decades.', 'The attacks stopped all harm on the day of surrender.', 'Only the device’s secret name changed.', 'Japan continued fighting because city damage never occurred.'],
        ['Which statement is a fact rather than a judgement in the lesson’s example?', 'The USA dropped atomic bombs on Japan.', 'It was right to drop the bombs.', 'The attacks were the fairest option.', 'Using the bombs was more morally acceptable than every alternative.'],
        ['Which question asks for a judgement supported by reasons?', 'Was the use of the bombs justified?', 'Where did the first test take place?', 'Which city was bombed on 6 August?', 'Who led the wartime project team?'],
        ['Which change in international behaviour does the lesson associate with the arrival of nuclear weapons?', 'Countries began competing to develop stronger weapons.', 'Countries agreed weapons and military power could no longer affect decisions.', 'The two Japanese cities stopped all manufacturing before the war.', 'The debate over military decisions ended immediately.']
    ];

    const trueFalse = [
        ['Einstein’s influence and the actual work of building the bomb were separate roles in the lesson.', true, 'His theories and encouragement are distinguished from the work of the project team.'],
        ['Einstein encouraged the USA to develop the bomb because he wanted dangerous regimes to gain an advantage.', false, 'The presentation explains his encouragement as a response to the danger he saw in those regimes.'],
        ['The Manhattan Project brought scientists together for several years of work.', true, 'The project was a sustained effort, rather than a single event in July 1945.'],
        ['The first successful test described in the lesson took place in Japan.', false, 'The test took place in New Mexico, USA.'],
        ['Oppenheimer’s reaction included concern about the future, even after the team’s work succeeded.', true, 'The lesson describes both relief and fear and says he expected the world to change.'],
        ['Japan stopped fighting at the same point in the lesson’s timeline as Germany and Italy.', false, 'Japan continued to fight after the surrenders noted by May.'],
        ['The gap between the attacks on Hiroshima and Nagasaki was three days.', true, 'The dates given are 6 and 9 August 1945.'],
        ['The presentation places Japan’s surrender between the two bombings.', false, 'Japan surrendered after both attacks.'],
        ['Injuries and later deaths were part of the human impact in addition to immediate deaths.', true, 'The lesson includes survivors who suffered and people who died later.'],
        ['The predicted losses if Japan were invaded are presented as deaths that definitely took place.', false, 'They were an estimate used in discussing a possible invasion.'],
        ['The USSR mattered to the reasoning about the decision even though Japan was the country attacked.', true, 'The presentation identifies limiting Soviet influence as one of the motives.'],
        ['All three reasons given for the attacks were about the same country’s relationship with the USSR.', false, 'They also include avoiding invasion casualties and forcing Japan to surrender.'],
        ['Fear and panic could affect decisions in addition to the physical damage caused by the attacks.', true, 'The lesson calls this the psychological effect.'],
        ['Hirohito argued that continuing the war would protect Japan from destruction.', false, 'He warned that continuing could lead to total destruction.'],
        ['The arguments in favour include an uncertainty about lives saved, because the alternative invasion did not happen as imagined.', true, 'The lesson says the attacks may have saved lives compared with an invasion.'],
        ['The main objections in the PDF only concern the cost of the scientific project.', false, 'The objections concern civilian deaths, harm to children and long-term suffering.'],
        ['The eyewitness section adds information about what survivors experienced personally.', true, 'It includes descriptions of severe injuries and sickness after the attacks.'],
        ['A claim such as “the decision was right” is classed as a fact because the attacks can be proved to have happened.', false, 'The event is verifiable. Whether it was right is a judgement.'],
        ['The presentation connects nuclear weapons with a growing emphasis on power and fear.', true, 'It also says countries began competing to develop stronger weapons.'],
        ['The PDF says historians have reached one agreed judgement on whether the bombings were justified.', false, 'It describes an ongoing debate with arguments on both sides.']
    ];

    const sections = [
        {
            title: 'Einstein, the Manhattan Project and the Test',
            memory: [
                ['Einstein’s theories', 'The intellectual contribution distinguished from building the weapon'],
                ['Fear of the Nazis', 'Part of the explanation for Einstein’s departure from Germany'],
                ['US research programme', 'The country’s organised response to a race against other countries'],
                ['The project’s scientific team', 'The group that worked over a number of years'],
                ['The Gadget', 'The name that concealed what the device was'],
                ['Robert Oppenheimer', 'Leader who had mixed feelings about the project’s result'],
                ['New Mexico', 'US state where the test took place'],
                ['Sand turned to glass', 'Visible evidence from the test of the explosion’s power']
            ],
            drag: [
                ['Einstein encouraged the USA', 'His concern was that dangerous regimes should not gain the advantage.'],
                ['Scientists worked on a secret project', 'The US effort aimed to develop a bomb ahead of other countries.'],
                ['A test showed extraordinary destruction', 'The test ran before the attacks on Japanese cities.'],
                ['Relief alongside fear', 'Success solved a research problem but left concerns about the future.']
            ],
            snake: [
                ['Which claim would overstate Einstein’s involvement?', 'He built the bomb himself.', 'He supplied ideas that proved important.', 'His theories helped make nuclear energy possible.', 'He encouraged the USA to develop an atomic weapon.'],
                ['Which detail shows that the work was completed by a team over time?', 'Scientists worked on it for years as part of a project.', 'The whole effort began and ended on the day Japan surrendered.', 'The bomb was developed by the cities it was used against.', 'The test in New Mexico took place without earlier work.'],
                ['Which country started the research project discussed?', 'The USA', 'Japan', 'Germany', 'Italy'],
                ['Which part of the story is about scientific work rather than a political decision or a wartime action?', 'Researchers working together for years on the Manhattan Project', 'Japan deciding to surrender', 'US leaders weighing the cost of an invasion', 'The USA wanting to limit Soviet influence'],
                ['Why could the researchers feel relieved on the day of the test?', 'The test succeeded after years of work.', 'The test proved the weapon could cause no serious damage.', 'The war had already ended before the test.', 'The need to study the consequences had disappeared.'],
                ['Which reaction points most clearly to a concern about effects beyond the research project?', 'Oppenheimer felt fear about the weapon’s power.', 'The team was glad to complete the work successfully.', 'Einstein was identified as a scientist.', 'The project had used a code name.'],
                ['What detail of the test helps explain why scientists took its impact seriously?', 'The explosion changed sand into glass.', 'The test produced no visible change at the site.', 'The team expected the weapon to affect only public opinion.', 'The result showed that no one could be harmed.']
            ]
        },
        {
            title: 'The August Timeline and Human Impact',
            memory: [
                ['By May 1945', 'When the lesson says Germany and Italy had surrendered'],
                ['6 August', 'Date attached to Hiroshima’s bombing'],
                ['9 August', 'Date attached to Nagasaki’s bombing'],
                ['14 August 1945', 'The date the presentation gives for Japan’s decision to surrender'],
                ['Injury', 'Harm that may have been survived even when it was severe'],
                ['Later deaths', 'Loss of life that continued beyond the initial attack'],
                ['Cities damaged for decades', 'An example of long-term effects on places'],
                ['Nuclear Age', 'The period associated with the new scale of destruction']
            ],
            drag: [
                ['In Europe, the named countries had surrendered', 'In the Pacific, the USA was still fighting Japan.'],
                ['Hiroshima was attacked', 'It was the first of the two cities in the lesson’s timeline.'],
                ['Nagasaki was next', 'The second attack followed three days later.'],
                ['Japan decided to surrender', 'The presentation links this to the end of the war.']
            ],
            snake: [
                ['Why are the two attacked cities discussed together in the lesson’s choice-of-targets explanation?', 'Both were important for war production.', 'Both had hosted the scientific test.', 'Both had already been abandoned before the war.', 'Both were locations of battles with the USSR after Japan surrendered.'],
                ['Looking only at the dates, which event lies between the Hiroshima bombing and Japan’s surrender?', 'The Nagasaki bombing', 'The first test in New Mexico', 'Einstein’s departure from Germany', 'The start of the research project'],
                ['What separates the destruction of city buildings from the example of people who died from radiation sickness years later?', 'The buildings could be destroyed at once, while some deaths came much later.', 'All effects on people lasted only for the attack itself.', 'The buildings were affected only after the cities had been repaired.', 'The two effects were both casualties predicted for an invasion.'],
                ['What does a comparison of Hiroshima before and after the attack illustrate?', 'How sharply the city changed as a result of the destruction.', 'Where the first test had taken place in the USA.', 'How people judged the long-term success of the Soviet government.', 'How many people an invasion would definitely have killed.'],
                ['What kind of evidence would show city damage outlasted the initial destruction?', 'Reports that cities stayed damaged for many years.', 'The name the team gave the device.', 'The day on which Germany and Italy surrendered.', 'The fact that the team worked on a secret project.'],
                ['Which heading would fit a record that followed people who lived through the attacks?', 'Survivors’ injuries and health after the bombings', 'Estimated monthly deaths in a possible invasion', 'The code name given to the device', 'Soviet influence at the end of the war'],
                ['Which link between the bombings and surrender is supported by the dates alone?', 'The attacks preceded Japan’s surrender.', 'The dates alone establish that all historians agreed the attacks were justified.', 'The dates alone show how many lives an invasion would have cost.', 'The surrender came before both attacks.']
            ]
        },
        {
            title: 'US Reasons and Japan’s Surrender',
            memory: [
                ['Avoid more casualties', 'Reason based on expected human losses in an invasion'],
                ['Around 250,000 per month', 'The number the PDF gives as a predicted death toll if an invasion went ahead'],
                ['Limit Soviet influence', 'US goal about the post-war position of the USSR'],
                ['Avoid sharing victory', 'Outcome US leaders wanted in their dealings with the USSR in the lesson'],
                ['Force surrender', 'Aim of getting Japan to give up the fight'],
                ['Fear and panic', 'Expected psychological effects of the bombings'],
                ['Break resistance', 'What US leaders hoped to make Japan do before a full invasion'],
                ['Hirohito’s warning', 'Concern that Japan could be destroyed if it kept fighting']
            ],
            drag: [
                ['Predicted cost of invading', 'Supports the argument about avoiding greater loss of life.'],
                ['A display of US military power', 'Fits the aim of pressuring another major power.'],
                ['Refusal to give up the fight', 'Explains why US leaders hoped shock might change Japan’s decision.'],
                ['Fear of total destruction in a Japanese explanation', 'Evidence used to discuss why Japan decided to stop fighting.']
            ],
            snake: [
                ['Why would a decision-maker consider an estimated death toll for an invasion?', 'To compare likely losses from continuing the war with those of trying to end it sooner.', 'To count confirmed deaths from the first test in New Mexico.', 'To find out how much the project cost.', 'To prove an invasion already took place.'],
                ['Which option shows the US objective that went beyond reacting to Japan’s battlefield position?', 'Preventing the USSR from gaining more influence through a shared victory.', 'Creating more time for Japanese forces to keep fighting.', 'Keeping scientists employed only once the war was over.', 'Giving the Soviet Union leadership of the project.'],
                ['How could the same attack send different messages to Japan and the USSR in the explanation?', 'It put pressure on Japan to surrender and signalled US military power to the USSR.', 'It asked both countries to share victory as allies of the USA.', 'It had exactly the same military goal for both countries.', 'It ended warfare in Europe while warning neither country.'],
                ['What made the hope of breaking Japanese resistance a psychological goal?', 'The desired result was a change in how leaders felt and decided.', 'The goal was to count how many buildings stood afterwards.', 'The US was only interested in the date of the test.', 'Success meant no one would fear the weapons.'],
                ['Which part of the explanation connects the risk of destruction to Japan itself?', 'Hirohito’s warning about the consequences of continuing the war.', 'Einstein’s explanation for leaving Germany.', 'Oppenheimer’s assessment of the success of the test.', 'The description of the project’s code name.'],
                ['Which reason would still make sense even if concerns about the USSR were removed from the decision?', 'The USA wanted Japan to stop resisting and end the war quickly.', 'The USA wanted to intimidate the USSR.', 'The USA was determined to avoid sharing victory with the USSR.', 'The USA sought to restrict Soviet influence after the war.'],
                ['Which part of the chronology helps explain why US leaders were considering more ways to end the fighting in 1945?', 'Japan remained in the war despite the European surrenders.', 'Japan’s surrender came before the test and both bombings.', 'Germany and Italy had both remained at war with the USA until after Japan surrendered.', 'The USSR had already ended every disagreement about victory.']
            ]
        },
        {
            title: 'Eyewitness Evidence and the Debate',
            memory: [
                ['Fact', 'A type of claim checked by establishing what happened'],
                ['Opinion', 'A belief or judgement a person holds about an event'],
                ['Judging justification', 'Deciding whether the reasons given are good enough'],
                ['Ending the war quickly', 'One of the benefits put forward by supporters of the decision'],
                ['Mass civilian deaths', 'A major cost raised by opponents of the decision'],
                ['Severe burns', 'Injuries repeatedly mentioned in the human-impact account'],
                ['Radiation sickness', 'Illness identified in accounts of people who died slowly'],
                ['Different points of view', 'Reason the debate does not have a single accepted judgement']
            ],
            drag: [
                ['The occurrence of the attacks', 'Can be verified without deciding whether the choice was right.'],
                ['A leader calling the option the best available', 'A wartime judgement made by the people choosing what to do.'],
                ['A survivor describing injuries', 'Provides evidence about what the bombing was like for a person who experienced it.'],
                ['A conclusion after weighing arguments', 'Should compare the reasons for the decision with the harm it caused.']
            ],
            snake: [
                ['What does the PDF say you need before calling the use of the bomb justified?', 'Reasons good enough to support that judgement.', 'The location of the test without any further evidence.', 'A count of the number of dates in the timeline.', 'Only a name for the device.'],
                ['Which question would lead you to civilian evidence rather than to an argument about Soviet influence?', 'Who was injured or killed in the attacks?', 'How much influence did the USA want the USSR to have after the war?', 'Why did the USA want to avoid sharing victory?', 'How did the weapon display US military power to the USSR?'],
                ['What can a witness describing severe injuries add that an argument about ending the war quickly does not?', 'A personal account of the harm people experienced.', 'Proof of what an invasion would have cost.', 'A count of all weapons developed after the war.', 'A final judgement accepted by every historian.'],
                ['Which claim should be marked as a belief held at the time rather than a conclusion everyone must accept?', 'Leaders believed the bomb was the best option.', 'Two Japanese cities were bombed.', 'Einstein left Germany.', 'Japan surrendered in August 1945.'],
                ['Which is an example of a harm that extended beyond the original generation of people injured in the blast?', 'The lesson mentions birth defects in children born later.', 'The first test succeeded in New Mexico.', 'The European surrenders happened before August.', 'The code name kept the project secret.'],
                ['Which would make an essay for or against the decision stronger?', 'Using the evidence for quick surrender and weighing it against civilian harm.', 'Treating the number of possible invasion deaths as an exact count of actual deaths.', 'Assuming that all harm ended when the war ended.', 'Removing all accounts that disagree with its point of view.'],
                ['Why is “may have saved lives” different from “the war ended” as evidence?', 'One is an argument about what might have happened otherwise. The other describes an event.', 'Both are measured counts of actual deaths in an invasion.', 'Both classify a personal reaction as a scientific observation.', 'They both mean there was no uncertainty about what an invasion would have caused.']
            ]
        }
    ];

    const millionaire = [
        ['What question ties the scientific section of the presentation to the Pacific war section?', 'How the development and use of the atomic bomb related to Japan’s defeat', 'How Japanese cities ran the project in New Mexico', 'How to calculate how many researchers worked on the project', 'Why Germany’s surrender ended fighting in the Pacific immediately', 'The opening question links the weapon with the end of the war.'],
        ['Which account separates Einstein’s scientific contribution from his personal reasons for leaving Germany?', 'His theories helped lay the groundwork for nuclear energy, and he fled because he feared the Nazis.', 'He left Germany to announce Japan’s surrender.', 'He provided eyewitness evidence from Nagasaki and then moved to the test site.', 'He left Germany after leading the project as its director.', 'Distinguish the contribution of ideas from the reason he left.'],
        ['What did keeping the project secret help the USA pursue?', 'An advantage in getting the weapon before other countries', 'A public contest announced to every country', 'An agreement that neither side should end the war quickly', 'A shared victory planned by Japan and the USSR', 'Connect the secrecy with the race described in the presentation.'],
        ['How did the test change what the scientists knew?', 'They had direct evidence that the device could produce extraordinary destruction.', 'They could use the result to count exact deaths from an invasion.', 'The test proved the weapon could be used without serious harm.', 'The team learned Japan had already surrendered on 16 July.', 'Look for what could be observed after the test.'],
        ['Which description distinguishes the location of research testing from the locations of wartime use?', 'The test occurred in New Mexico. The wartime attacks were on cities in Japan.', 'The test occurred in Nagasaki and both attacks were in New Mexico.', 'The test and the attacks all happened in Europe.', 'The test and the first attack both took place in Hiroshima.', 'Separate the US test site from the cities in the August timeline.'],
        ['What is the earliest event among these four?', 'The decision to start the secret research project', 'The successful test on 16 July 1945', 'The bombing of Hiroshima on 6 August 1945', 'Japan’s surrender in August 1945', 'Put the beginning of the research before the results of that research.'],
        ['How long after the second attack did Japan surrender, using the dates printed in this lesson?', 'Five days', 'Three days', 'Eight days', 'Fourteen days', 'Subtract the date of the second attack from the surrender date.'],
        ['How should a careful reader compare the two immediate death figures from the slides?', 'The threshold reported for Hiroshima is higher than the one reported for Nagasaki.', 'The slide gives exact final totals for both cities including every later death.', 'The estimated invasion toll supplies the same figure for each city.', 'The figures only count damage to buildings.', 'The numbers are both introduced with “over”.'],
        ['The slide says “over 90,000” for Hiroshima and “over 60,000” for Nagasaki. What does the word “over” prevent you from concluding?', 'That these numbers are exact counts.', 'That the figures describe human loss.', 'That the presentation reports immediate deaths.', 'That different figures are given for the two cities.', 'Look at the precision of the wording, rather than adding the values.'],
        ['Which inference about the choice of targets can be drawn without overlooking the human impact?', 'They were important to war production, yet the attacks also harmed civilians.', 'Their role in production meant only armed forces were harmed.', 'Their residents had already left both cities before the attacks.', 'They were chosen only because they had hosted the first test.', 'Consider why the cities were chosen and who was hurt.'],
        ['Which description explains why ending combat did not end the suffering described?', 'Radiation illness and other harms could continue long after the fighting stopped.', 'Japan’s surrender made all serious injuries disappear.', 'Once the war ended, the cities were immediately safe and completely rebuilt.', 'The only later effect was another test on the same day.', 'Distinguish the end of the fighting from the end of its effects.'],
        ['Which evidence would best show that harm reached children born after the attacks?', 'The presentation’s account of later birth defects', 'The days of the attacks on the two cities', 'The years spent on the research project', 'The US decision about sharing victory', 'Think about effects that could appear after the day of the blast.'],
        ['Which question can the before-and-after photographs of Hiroshima help answer?', 'How much the scene of the city changed after the attack', 'How many deaths an invasion would have caused', 'Why every US leader supported the decision', 'Which date marked the start of the research project', 'The images help with a visible comparison.'],
        ['What kind of conclusion can the war-production explanation support?', 'A claim about a stated reason the cities were targeted', 'An exact count of all people killed there', 'A conclusion that every resident was part of the armed forces', 'Proof that the decision was morally right', 'A reason for selection is a different question from who was harmed.'],
        ['How did the argument about saving lives compare two possible courses of action?', 'It weighed trying to end the war quickly against the predicted losses of an invasion.', 'It compared death tolls from two invasions that had already occurred.', 'It assumed there could be no harm from using the bombs.', 'It treated the armies in Europe as the main target.', 'One option relied on an estimate of what could happen.'],
        ['Why would a figure stated per month matter if decision-makers believed an invasion would go on for some time?', 'It suggested losses could continue over each month of fighting.', 'It proved how many people had already died in each city.', 'It meant casualties were counted only on one day.', 'It showed the predicted losses would stop as soon as an invasion began.', 'Consider the time period in the estimate.'],
        ['Which distinction separates the two diplomatic and military motives described for Japan and the USSR?', 'The USA hoped to end Japan’s resistance and wanted to limit the USSR’s role in the victory.', 'It wanted the USSR to surrender and Japan to share the victory.', 'Both were targeted with the same demand to surrender.', 'The USA sought to protect Japan’s war production and expand Soviet influence.', 'The lesson gives different US goals for the two countries.'],
        ['Which step links a display of power to fear?', 'A country sees the potential destruction and worries what that power could mean for it.', 'The military advantage makes fear impossible.', 'The display guarantees agreement about what happened.', 'The target’s fear must have existed only before the test.', 'Think of influence that goes beyond physical damage.'],
        ['What evidence can Hirohito’s statement supply in a discussion of surrender?', 'It expresses a Japanese leader’s fear about what continued fighting could do to Japan.', 'It gives an exact prediction of US casualties during an invasion.', 'It proves which route US troops would have taken.', 'It reports the results of the New Mexico test as a witness.', 'Consider whose point of view the statement represents.'],
        ['Which contrast links Japan’s earlier military stance to its later decision?', 'Continued fighting was valued, but leaders later faced the risk of total destruction.', 'The military sought surrender in May, but later the Emperor dismissed the idea.', 'The Japanese military first backed the USSR, then took over the US project.', 'Japan’s leaders feared no damage in August and demanded the war continue.', 'Compare the refusal to give up with the warning near surrender.'],
        ['Which sentence combines evidence and judgement most clearly?', 'The USA dropped the bombs, and I think the civilian harm made the decision wrong.', 'Whether the bombs were dropped is just a matter of belief.', 'Because the attacks occurred, they automatically become morally right.', 'Historians cannot have different views on an event that happened.', 'One part states an event, and the other evaluates it.'],
        ['What does the wording “best option at the time” tell you about the argument in favour?', 'It reports how leaders assessed their choices at the time.', 'It establishes that all later historians held the same opinion.', 'It counts the precise number of lives an invasion would have saved.', 'It shows there was no alternative to consider.', 'Whose assessment is being reported?'],
        ['How might someone argue against the claim that ending the war quickly is enough to justify the attacks?', 'They could point to civilian deaths and suffering that continued after the war.', 'They could argue that the war only ended before both cities were attacked.', 'They could treat the testing location as proof that no one was harmed.', 'They could rely on the name of the project to decide the moral question.', 'Weigh a consequence other than the speed of surrender.'],
        ['Which conclusion would go beyond the evidence supplied by the eyewitness accounts?', 'They prove exactly how many people would have died in an invasion.', 'They describe severe injuries suffered by individuals.', 'They help show personal suffering after the attacks.', 'They describe effects that remained serious after the initial blast.', 'A witness describes an experience rather than measuring an event that never happened.'],
        ['Why might two people who agree on the dates still disagree about whether the bomb was justified?', 'They may weigh quick surrender, possible invasion losses and civilian suffering differently.', 'They have to disagree about whether August came after July.', 'They cannot both accept that Japan surrendered.', 'They must each believe a different city hosted the first test.', 'Sharing facts does not ensure the same judgement about a decision.'],
        ['Which combination would best support a balanced account of the decision?', 'Arguments about avoiding an invasion alongside accounts of civilian harm and radiation sickness', 'Only the secret name used by the researchers', 'Only the statement that the attack had occurred, without discussion of its effects', 'Only the argument for saving lives, presented as a proven count', 'Consider the stated benefits and the documented costs together.'],
        ['Why does the lesson move from the bombs’ physical effects to a discussion of power and fear?', 'Their destructive capacity could influence countries even after they were used.', 'Fear was the only consequence and no cities were destroyed.', 'Power and fear only mattered before the test.', 'The weapons became less significant once countries knew their effects.', 'Think about how knowing what a weapon can do may affect decisions.'],
        ['What evidence in the closing slides concerns competition beyond the decision to surrender?', 'Countries tried to develop stronger weapons.', 'Scientists first used a secret name for the project’s device.', 'Einstein left Germany.', 'Germany and Italy had surrendered by May.', 'Choose the development that followed the new level of destructive power.'],
        ['Why is neither one event nor one motive sufficient for explaining the Pacific ending as the presentation does?', 'It connects the attacks and surrender with several military, human and international concerns.', 'Every reason described was simply the name of a city.', 'All reasoning ended once one location had been chosen for the test.', 'The political decisions were unrelated to what happened in August.', 'Use the chronology and the three stated reasons together.'],
        ['Which conclusion best follows the PDF while leaving space for historical debate?', 'The attacks helped bring about surrender and also caused harm. Whether that harm was justified remains debated.', 'Because Japan surrendered, the attacks definitely saved the exact number of predicted invasion casualties.', 'Because the attacks harmed civilians, they could have had no influence on surrender.', 'Since opinions differ, the dates and effects cannot be studied as evidence.', 'Separate the historical sequence and harm from the judgement about necessity.']
    ];

    const jeopardy = [
        ['What two subjects does the opening slide ask learners to connect in explaining the end of the war?', 'The atomic bomb and the defeat of Japan.'],
        ['What personal threat and what concern about international power help explain Einstein’s actions?', 'He feared the Nazis because he was Jewish, and he wanted the USA to prevent dangerous regimes from gaining an advantage.'],
        ['What were the two different ways Einstein contributed, one through science and one through advocacy?', 'His theories helped make nuclear energy possible, and he encouraged the USA to develop the bomb.'],
        ['Who was responsible for the practical work of creating the device over several years?', 'The scientists working on the Manhattan Project.'],
        ['What contrast does the presentation draw between the time people spent on the project and the time it took the weapon to cause devastation?', 'Development took years, but the attacks caused destruction immediately.'],
        ['What distinction does the lesson make between a successful test and a successful end to the war?', 'The test showed the weapon worked. The war in the Pacific ended only after Japan surrendered.'],
        ['Why is Oppenheimer’s relief compatible with expecting the world to change?', 'The project had succeeded, but the power demonstrated by the test made him fear its consequences.'],
        ['Which fact lets you place the test in the same year as the Japanese attacks without confusing the locations?', 'The test took place in New Mexico on 16 July 1945. The attacks took place in Japan in August 1945.'],
        ['What everyday material did the scientists see changed at the test site, and what did that change demonstrate in the account?', 'Sand was turned into glass, demonstrating the explosion’s great power.'],
        ['What does it mean to say that the European surrenders were only part of the wartime picture in May?', 'Germany and Italy had surrendered in the timeline, while fighting against Japan continued.'],
        ['If you started a timeline with Hiroshima on 6 August, how many days would it cover up to the surrender date printed in the PDF?', 'Eight days, from 6 to 14 August 1945.'],
        ['Which event closes the timeline in the lesson, and what wider turning point does the presentation associate with it?', 'Japan’s surrender ended the war in the lesson and marked the world’s entry into the Nuclear Age.'],
        ['What common feature of Hiroshima and Nagasaki would go under “why these cities?” in a source table?', 'Their importance to the wartime production effort.'],
        ['Why would a record of people killed immediately and a record of people injured have different purposes?', 'One records immediate deaths. The other documents harm suffered by those who survived the initial attacks.'],
        ['If you had only the before-and-after image of Hiroshima, which part of the human story would still need other evidence?', 'Illness, suffering and deaths that developed after the attack.'],
        ['Give one example from the eyewitness section of a type of injury and one example of illness.', 'For example, severe burns as an injury and radiation sickness as an illness.'],
        ['Which kind of evidence in the lesson could show personal suffering that a count of deaths does not describe?', 'Eyewitness accounts of injuries and of what survivors experienced.'],
        ['What distinguishes the city damage described in the long-term slide from the first reports of destruction?', 'The later slide says that damage remained for decades rather than reporting the initial destruction alone.'],
        ['Which example shows that a long-term consequence could appear in people who were not born when the attacks happened?', 'The presentation lists birth defects in children born later.'],
        ['Name the three reasons the lesson gives for the US decision.', 'Avoiding potential invasion casualties, limiting Soviet influence and forcing Japan to surrender.'],
        ['What rate of loss was estimated for an invasion, and what period does that rate refer to?', 'Around 250,000 deaths per month, according to the estimate given in the presentation.'],
        ['What has to be assumed before using a monthly forecast to estimate the total losses of a planned invasion?', 'How many months the invasion and fighting would last.'],
        ['What would be wrong with adding a month of projected invasion deaths to the reported deaths in the two cities and calling that the actual toll?', 'The invasion figure is a prediction for a different course of action. It cannot be counted as deaths that happened.'],
        ['What did the USA want the USSR to see about the military balance?', 'The USA wanted the bomb to demonstrate US military strength.'],
        ['Which desired outcome involving victory is separate from the wish to intimidate the USSR?', 'The USA wanted to avoid having to share victory with the USSR.'],
        ['What had to change in Japan’s position for the US aim of ending the war quickly to be met?', 'Japan would have to stop resisting and agree to surrender rather than continue fighting.'],
        ['What reactions did the presentation say could put pressure on leaders apart from damage to their cities?', 'Fear and panic about what further attacks or continued fighting could mean.'],
        ['Whose warning connects continuing the war with the possibility of complete collapse, and which country did it concern?', 'Emperor Hirohito’s warning concerned the possible destruction of Japan.'],
        ['Why does quoting Hirohito supply a different point of view from citing US plans about the USSR?', 'It shows the Japanese leader’s explanation for surrender, rather than a US strategic goal about another power.'],
        ['What would you need to assess when deciding whether something was “justified” in the PDF’s sense?', 'Whether there were good enough reasons for doing it.'],
        ['How could a supporter and a critic both use evidence about loss of life while arguing for different conclusions?', 'A supporter could point to possible deaths from an invasion. A critic could point to the civilian deaths actually caused by the attacks.'],
        ['Which part of the argument against the attacks considers who was affected rather than when harm occurred?', 'It draws attention to civilians, including children.'],
        ['What concern from the case against the attacks is supported by accounts of people dying slowly from radiation sickness?', 'The attacks led to suffering and deaths beyond the immediate destruction.'],
        ['Name two arguments in favour that concern the outcome of the war or the lives at stake.', 'It helped end the war quickly and may have saved lives compared with an invasion.'],
        ['Why does the fact that leaders believed the bomb was the best option belong in a discussion of their point of view?', 'It tells us how those leaders judged their choices at the time.'],
        ['Turn a moral claim about the bombing into a factual question someone could check in this lesson.', 'For example, change “The bombing was wrong” to “When was Hiroshima bombed?” or “Which cities were bombed?”'],
        ['From “Nagasaki was bombed on 9 August” and “the choice was necessary”, which tells you about an event and which evaluates it?', 'The date describes a verifiable event. Necessity is a judgement that needs supporting reasons.'],
        ['What makes events after the end of the war relevant to a chapter about its ending?', 'The effects continued through injury, illness and city damage, and the weapons changed the way countries thought about power and fear.'],
        ['What kind of international competition followed the arrival of greater destructive power?', 'Countries began competing to develop stronger weapons.'],
        ['What three categories would let you explain the attacks without reducing the chapter to dates or to a single opinion?', 'What happened and when, the stated reasons for the decision, and the immediate and long-term consequences.']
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
