'use strict';

// Based on The Nuclear Age & The Cold War.pdf, slides 2–36.
window.MayGrade9Term2Content = (() => {
    const definitions = [
        ['Nuclear Age', 'The period the lesson dates from the 1945 atomic bombings, when the destructive potential of warfare changed.'],
        ['Atomic bombing', 'The use of a nuclear weapon against a target, as in the attacks on Japan in 1945.'],
        ['Immediate effects', 'Harm that occurred during or just after an explosion, such as fires and blast damage.'],
        ['Long-term effects', 'Harm that continued after the explosion, including illness and deaths years later.'],
        ['Radiation', 'An effect released by the bombs that caused serious illness and lasting health problems.'],
        ['Blast winds', 'Powerful winds from the explosion that destroyed buildings.'],
        ['Allies', 'The countries that worked together during the war and later disagreed about the post-war settlement.'],
        ['Yalta Conference', 'The February 1945 meeting where leaders planned for post-war Europe and agreed on the division of Germany.'],
        ['Occupation zone', 'A section of Germany placed under the control of one Allied power.'],
        ['Potsdam Conference', 'The July–August 1945 meeting at which Allied leaders discussed how to punish and manage Germany.'],
        ['Defensive measure', 'An action presented as protection against attack, the reason Stalin gave for Soviet control in Eastern Europe.'],
        ['Potsdam Declaration', 'The July 1945 warning calling on Japan to surrender or face destruction.'],
        ['Military superiority', 'An advantage in military power, which the successful US atomic test gave the United States in the lesson.'],
        ['Superpower', 'A state with major international power, such as the USA or USSR after the war.'],
        ['Ideology', 'A set of beliefs about how a country should be run, including its government, economy and society.'],
        ['Communism', 'The system that the lesson associates with state control of resources and the goal of equality through shared wealth.'],
        ['Capitalism', 'The system that the lesson associates with private businesses, profit and limited government control of the economy.'],
        ['Private ownership', 'The ability of individuals to own property or businesses.'],
        ['The West', 'The name the lesson uses for the allies of the USA.'],
        ['Cold War', 'A period of tension and competition between the USA and USSR without direct fighting between the two powers.']
    ];

    const terms = [
        ['1945', 'In what year did the USA drop atomic bombs on Japan?'],
        ['Hiroshima and Nagasaki', 'Which two Japanese cities are named as the places affected by the atomic attacks?'],
        ['Fires', 'What spread across the city as a result of the intense heat?'],
        ['Germany and Italy', 'Which two countries had been defeated by May 1945 in the lesson’s summary?'],
        ['Japan', 'Which country was still fighting when the other two major opponents named in the lesson had been defeated?'],
        ['Berlin', 'Which German city was split into four parts, in addition to Germany itself being divided?'],
        ['USA, Britain and USSR', 'Which three powers sent leaders to plan post-war Europe at Yalta?'],
        ['Stalin, Truman and Attlee', 'Which three leaders are named as the main figures at Potsdam?'],
        ['Central and Eastern Europe', 'Which part of Europe did Soviet troops occupy and remain in after the war?'],
        ['Joseph Stalin', 'Which leader described Soviet control in Eastern Europe as protection against future attacks?'],
        ['Clement Attlee', 'Who became British prime minister after Churchill’s party lost the election?'],
        ['Harry Truman', 'Who became US president after Roosevelt died?'],
        ['Franklin D. Roosevelt', 'Which US president had a more cooperative relationship with Stalin in the presentation’s comparison?'],
        ['New Mexico desert', 'Where did the USA carry out its successful July 1945 atomic test?'],
        ['26 July 1945', 'On what date was the warning to Japan issued in the Potsdam Declaration?'],
        ['1917', 'Which year does the lesson give for the Russian Revolution?'],
        ['Lenin', 'Which Soviet leader is named before Stalin in the lesson’s account?'],
        ['Working-class people', 'Alongside poorer people, which group does the lesson say found communism’s promises appealing?'],
        ['Profit', 'What gain does the lesson identify as a motive for people in a capitalist economy?'],
        ['Politics, military power and ideology', 'What three areas of competition are listed in the closing Cold War definition?']
    ];

    // The correct option comes first in the source. The converter varies its position in the game.
    const spinChoice = [
        ['Which observation best supports the claim that the bombings marked a new era in warfare?', 'A single attack caused widespread destruction within seconds and could harm survivors years later.', 'A city could be divided into occupation zones.', 'A new British prime minister took office.', 'Competition focused only on profit.'],
        ['Which effect does the lesson attribute specifically to the intense heat?', 'Fires spreading across the city', 'Occupation of Eastern Europe', 'Division of Berlin', 'Illness appearing years later from radiation'],
        ['Which example best shows the difference between immediate and delayed harm?', 'Buildings fell in the blast, while some people died years later.', 'Both effects ended within seconds.', 'Political disagreement and electoral change were damage from the blast.', 'The causes of both effects were the occupation zones.'],
        ['What combination helps explain why nuclear weapons became weapons of fear?', 'Destruction at once and suffering from radiation long afterwards', 'Leadership changes in Britain and the USA alone', 'Rebuilding Germany and dividing Berlin', 'Private ownership and an election result'],
        ['What problem were the Yalta leaders planning for?', 'How to organise Europe after the war', 'How to end the British election', 'Which US party should lead the USSR', 'How to divide Japan’s two bombed cities into zones'],
        ['What arrangement applied to both Germany and Berlin?', 'Each was divided into four parts or zones.', 'Each was controlled as a single Soviet territory.', 'Each was left entirely outside Allied control.', 'Each was governed by the United States alone.'],
        ['Why did the Allies divide Germany?', 'They wanted to prevent Germany from becoming powerful again while they controlled and rebuilt it.', 'They agreed that Germany should control Eastern Europe.', 'They planned to make Germany one of the two rival superpowers.', 'They wanted Germany to run the British government.'],
        ['Which agenda item belongs with Potsdam in the presentation?', 'How Germany should be punished and managed', 'Introducing private businesses in the Soviet Union', 'Making Japan the fourth zone of Berlin', 'Electing a new US president at the conference'],
        ['What turned the Soviet presence in Central and Eastern Europe into a lasting concern for the West?', 'Soviet troops stayed instead of withdrawing.', 'The troops left before the war ended.', 'The USSR withdrew all interest in the area.', 'The USA agreed to put the region under the control of Japan.'],
        ['How did Stalin defend the Soviet position in Eastern Europe?', 'He said it guarded against future attacks from the West.', 'He said it encouraged private businesses in the West.', 'He said it would reverse Britain’s election result.', 'He said it would require the USA to leave its own territory.'],
        ['What helped change Britain’s approach to Stalin during Potsdam?', 'A general election brought in Attlee, who was less trusting of Stalin.', 'Churchill became the new US president.', 'Roosevelt won the British election.', 'Stalin left the Soviet leadership to take office in Britain.'],
        ['Which change in US leadership meant greater suspicion of Soviet intentions?', 'Truman succeeded Roosevelt.', 'Attlee succeeded Churchill.', 'Stalin followed Lenin.', 'Churchill took over from Truman.'],
        ['Which result of the July atomic test mattered to the balance between the USA and USSR?', 'It strengthened the USA militarily and increased Soviet concern.', 'It ended all mistrust between the two countries.', 'It put the Soviet Union in charge of US policy.', 'It made the Western governments adopt communism.'],
        ['Which country was the Potsdam Declaration asking to surrender?', 'Japan', 'Italy', 'Britain', 'The USSR'],
        ['Which description captures the breakdown of Allied unity?', 'Countries that cooperated during the war became suspicious of one another afterwards.', 'The countries remained fully united over power and control.', 'Their wartime differences ended permanently at Potsdam.', 'Both superpowers adopted the same ideology after the war.'],
        ['Which policy fits the lesson’s description of capitalism?', 'Individuals may own businesses and seek profit.', 'Only the state may run large businesses.', 'All wealth must be shared equally.', 'The state controls all resources as its main economic principle.'],
        ['Which promise helps explain why communism drew support?', 'Fairness and equality', 'Greater wealth differences between owners and workers', 'Unlimited power for private businesses', 'New Allied occupation zones in Germany'],
        ['How did Western countries tend to view the spread of communism?', 'As a threat', 'As the same as capitalism', 'As unrelated to Soviet influence', 'As the goal of the US government'],
        ['What goal did the superpowers share even though their policies differed?', 'Each wanted to be the most powerful.', 'Both wanted communism to spread everywhere.', 'Both wanted to withdraw from international affairs.', 'Both aimed to use German zones to elect British leaders.'],
        ['Which example best fits the term Cold War as defined in the PDF?', 'Rivals compete through ideas and power without directly fighting one another.', 'The two superpowers fight each other directly as their main strategy.', 'The Allies agree to stop all political and military competition.', 'Cold weather brings the remaining battles in Japan to a halt.']
    ];

    const trueFalse = [
        ['The lesson connects the emergence of the superpowers with a shift in power after World War II.', true, 'It identifies the USA and USSR as the superpowers that emerged.'],
        ['The bombed cities named in the introduction were in Germany.', false, 'Hiroshima and Nagasaki are in Japan.'],
        ['Damage to buildings from the blast happened quickly.', true, 'The presentation puts blast damage among the immediate effects.'],
        ['People who survived the explosion were free from later health problems.', false, 'Some survivors suffered serious illness and other lasting health effects.'],
        ['The lesson describes some deaths occurring years after the explosions.', true, 'Radiation caused suffering beyond the day of the attack.'],
        ['Germany and Italy were still fighting when Japan had already been defeated by May 1945.', false, 'The chronology in the presentation puts the defeat of Germany and Italy before the end of fighting with Japan.'],
        ['One Allied power was to control each German zone.', true, 'That was part of the plan agreed on at Yalta.'],
        ['The division of Germany removed tension between the Allies.', false, 'The lesson says the decision increased tensions.'],
        ['Potsdam followed the February meeting at Yalta.', true, 'Yalta was in February and Potsdam in July–August 1945.'],
        ['A British election during Potsdam kept Churchill’s party in office.', false, 'Churchill’s party was defeated, and Attlee became prime minister.'],
        ['Roosevelt’s relationship with Stalin is described as more cooperative than Truman’s.', true, 'Truman is described as more cautious and suspicious.'],
        ['Soviet occupation of Eastern Europe made Western leaders less suspicious.', false, 'The continued presence of Soviet troops increased Western concerns.'],
        ['The atomic test took place before the Potsdam Declaration was issued.', true, 'The lesson gives 16 July for the test and 26 July for the declaration.'],
        ['The USA immediately informed Stalin about its successful atomic test.', false, 'The lesson says Truman did not immediately tell Stalin.'],
        ['Ideology can include beliefs about the economy and society as well as government.', true, 'All three areas are included in the definition.'],
        ['The slide on communism allows private ownership of large businesses as a main feature.', false, 'The lesson describes state control and no private ownership of large businesses in that system.'],
        ['The lesson says government control of the economy is limited under capitalism.', true, 'Capitalism is presented as allowing individual ownership and profit.'],
        ['Truman’s main aim was to help the USSR expand communist influence.', false, 'The presentation says the USA wanted to stop the spread of communism.'],
        ['Military power remained part of the rivalry even without direct fighting between the two powers.', true, 'Military power is listed alongside politics and ideological competition.'],
        ['The Cold War was caused by the USA and USSR agreeing on the same system of government and economy.', false, 'The lesson connects their ideological differences with the rivalry.']
    ];

    const sections = [
        {
            title: 'The Nuclear Age and Its Human Impact',
            memory: [
                ['The USA', 'Country that carried out the 1945 atomic attacks'],
                ['Japan', 'Country in which both affected cities were located'],
                ['Hiroshima and Nagasaki', 'The two cities affected in the introduction'],
                ['1945', 'Year the lesson identifies as the beginning of the Nuclear Age'],
                ['Intense heat', 'Immediate cause of fires spreading across the city'],
                ['Powerful blast winds', 'Immediate cause of damage to buildings'],
                ['Radiation', 'Cause of serious illness that could persist after the explosion'],
                ['A weapon of fear', 'Role nuclear weapons took on during the Cold War']
            ],
            drag: [
                ['Atomic attacks on Japan', 'The lesson places the start of a new, more destructive era of warfare here.'],
                ['Damage in seconds', 'Destruction occurred while the attack was happening.'],
                ['Deaths years later', 'The impact continued long after the day of the attack.'],
                ['Destroyed and unsafe cities', 'The aftermath affected whole communities as well as survivors’ health.']
            ],
            snake: [
                ['Who carried out the wartime atomic attacks in the introduction?', 'The USA', 'The USSR', 'Britain', 'Germany'],
                ['Which was an immediate danger to people in the city?', 'Fires caused by the heat', 'The division of Berlin', 'Decisions about rebuilding Germany', 'A British election'],
                ['Which would count as evidence of longer-term effects?', 'Survivors living with illness well after the explosion', 'Winds destroying buildings at the moment of impact', 'Fires breaking out during the attack', 'Damage visible within seconds'],
                ['What detail shows nuclear harm could continue even after the blast itself stopped?', 'Exposure to radiation could lead to serious health problems.', 'The blast winds only affected buildings immediately.', 'The Allies could divide Germany into four zones.', 'The US president met the British prime minister.'],
                ['What does the discussion of unsafe cities add to the account of people injured during the bombing?', 'The harm also affected the places where people lived.', 'Only isolated buildings were affected.', 'Cities became safe as soon as the fires started.', 'It replaces the account of health problems entirely.'],
                ['After the attacks on Japan, what role does the lesson emphasise for nuclear weapons in the Cold War?', 'They became a source of fear.', 'They were used in direct fighting between US and Soviet armies.', 'They were tools for rebuilding German cities.', 'Their power was considered too small to matter.'],
                ['Why can calling nuclear weapons a source of fear be accurate even if they are not used in a battle?', 'Their known effects made the possibility of their use frightening.', 'Their effect was limited to political disagreements.', 'They had caused no harm to cities or people.', 'Their only effect was to change the people in government.']
            ]
        },
        {
            title: 'Yalta, Germany and Potsdam',
            memory: [
                ['February 1945', 'When the leaders met at Yalta'],
                ['July–August 1945', 'When the leaders met at Potsdam'],
                ['Plans for post-war Europe', 'The overall purpose of the Yalta meeting'],
                ['Four occupation zones', 'The parts into which Germany was to be divided'],
                ['Four parts of Berlin', 'A similar division applied to the German capital'],
                ['Rebuilding Germany', 'One of the reasons to give the Allies control'],
                ['Managing and punishing Germany', 'Issue discussed by leaders at Potsdam'],
                ['Power and control', 'Topics over which disputes revealed growing mistrust']
            ],
            drag: [
                ['Germany and Italy defeated by May', 'The war was not over for Japan, which was still fighting.'],
                ['A shared wartime alliance', 'Cooperation during the conflict did not guarantee unity after it.'],
                ['The division agreed at Yalta', 'Post-war authority in Germany would be distributed among Allied powers.'],
                ['The disputes at Potsdam', 'Mistrust became visible when the leaders met again.']
            ],
            snake: [
                ['Which conference took place before the defeat of Germany and Italy stated for May 1945?', 'Yalta', 'Potsdam', 'The Potsdam Declaration', 'The meeting of the post-war superpowers described in the closing definition'],
                ['What were the leaders doing in February 1945 when they met at Yalta?', 'Planning what should happen in Europe after the war', 'Announcing that Japan had already surrendered', 'Arranging a British general election', 'Planning direct combat between the USA and USSR'],
                ['How was control of Germany organised in the decision described?', 'It was shared by dividing Germany into zones administered separately.', 'Germany was to keep control of every zone without Allied involvement.', 'All zones were placed under one leader from Japan.', 'The Allies divided Japan into four German zones.'],
                ['Which city was divided within the country that was also divided?', 'Berlin', 'Hiroshima', 'Nagasaki', 'The site of the test in New Mexico'],
                ['Which two aims for Germany can coexist in the lesson’s explanation?', 'Preventing a return to its former power and rebuilding it under Allied control', 'Restoring its wartime power and excluding Allied control', 'Using government elections to end all rebuilding', 'Dividing its enemies into zones while leaving Germany untouched'],
                ['Which describes the mood at the later meeting compared with the wartime alliance?', 'Leaders showed more distrust and less unity.', 'Leaders agreed about all questions of power.', 'The disputes were over how to name the Japanese cities.', 'The two future superpowers agreed to adopt identical ideologies.'],
                ['Why did dividing Germany fail to settle every problem between the Allies?', 'They still disagreed over power and control.', 'They had agreed that the division would restore Soviet–Western trust entirely.', 'Germany was divided because no Allied countries wanted to control any part.', 'All disagreements had been resolved by May 1945.']
            ]
        },
        {
            title: 'Leadership Changes and Growing Suspicion',
            memory: [
                ['Soviet troops stayed', 'Reason Western countries grew suspicious in Central and Eastern Europe'],
                ['Protection from the West', 'Stalin’s stated reason for keeping control'],
                ['General election', 'Event that brought a change in who led Britain'],
                ['Winston Churchill', 'The British leader whose party lost the election'],
                ['Clement Attlee', 'The leader whose appointment strengthened British concern about Soviet actions'],
                ['Roosevelt’s death', 'The event that brought Truman into office'],
                ['New Mexico desert', 'Location of the successful US atomic test mentioned at Potsdam'],
                ['Potsdam Declaration', 'Warning to Japan to surrender or face destruction']
            ],
            drag: [
                ['Soviet occupation was presented as defensive', 'Stalin said it protected the Soviet Union from an attack from the West.'],
                ['Change of British prime minister', 'A new leader took office during the conference after an election defeat.'],
                ['Change of US president', 'A more suspicious president took office after Roosevelt died.'],
                ['Success of the US atomic test', 'It changed military power and contributed to distrust between the USA and USSR.']
            ],
            snake: [
                ['What did the continued presence of Soviet troops make Western leaders question?', 'Soviet intentions in Eastern Europe', 'Whether Japan was one of the German zones', 'Whether Roosevelt had founded communism in 1917', 'Which Japanese city was the seat of British power'],
                ['What interrupted the continuity of British leadership during Potsdam?', 'A general election during the conference', 'The death of the US president during the conference', 'The Soviet occupation of Berlin alone', 'An election in the USSR'],
                ['What is the main contrast between Roosevelt and Truman in dealing with Stalin?', 'Roosevelt had been more cooperative, while Truman was more cautious and suspicious.', 'Truman was described as more trusting in every respect.', 'Both took office after the July British election.', 'Truman and Roosevelt led the USSR in succession.'],
                ['Which change came earlier in the July chronology?', 'The successful US test on 16 July', 'The surrender warning to Japan on 26 July', 'The later issuance of the declaration', 'Both events are listed on the same date'],
                ['What kind of advantage did the successful test give the USA in the lesson?', 'A military advantage', 'Control of Britain’s elections', 'The right to divide Japan into four occupation zones at Yalta', 'An agreement ending all ideological disagreement'],
                ['What did Truman avoid doing immediately after the test?', 'Informing Stalin about the bomb', 'Acknowledging that the USA had a new president', 'Meeting any other Allied leaders', 'Putting forward a warning aimed at Japan'],
                ['What consequence does the lesson mention when the USA gained the advantage and Stalin was not immediately informed?', 'More distrust between the USA and USSR', 'A return to complete cooperation', 'An agreement to share identical economic systems', 'The end of Western worries about Soviet influence']
            ]
        },
        {
            title: 'Ideologies and the Cold War',
            memory: [
                ['USA and USSR', 'The two superpowers at the centre of the rivalry'],
                ['Russian Revolution', 'The 1917 event used to introduce Soviet communism'],
                ['Government control of resources', 'The organising principle of the economy under communism as described'],
                ['Fairness and equality', 'Promises that appealed to some people with less wealth or power'],
                ['Profit', 'An incentive for individuals and businesses in capitalism'],
                ['Unequal wealth', 'A feature listed in the lesson’s capitalism description'],
                ['Expansion of influence', 'A goal attributed to the USSR'],
                ['No direct fighting between the superpowers', 'The reason given for calling their rivalry cold']
            ],
            drag: [
                ['Ownership mainly by the state', 'This matches the lesson’s description of how communism organises resources.'],
                ['Ownership by individuals', 'This matches the lesson’s description of how capitalism organises businesses.'],
                ['The US aim of stopping communism', 'It clashed with the Soviet aim of expanding its influence.'],
                ['Different beliefs about society and the economy', 'Ideological disagreement was part of the broader struggle for power.']
            ],
            snake: [
                ['Which two powers gained the position described in the lesson after World War II?', 'The United States and the Soviet Union', 'Germany and Italy', 'Britain and Japan', 'Germany and Japan'],
                ['What issue could an ideology answer besides who should lead the government?', 'How resources and businesses should be organised', 'What the names of Japanese cities are', 'How many months are in the year', 'How large the blast damage was'],
                ['What appeal is highlighted for people who had little wealth under existing systems?', 'The promise of a more equal distribution of wealth', 'Requirements to earn more private profit', 'Dividing Berlin as an economic goal', 'Allowing all wealth to remain with a few business owners'],
                ['Which feature belongs with capitalism in the lesson rather than communism?', 'Individuals owning property and businesses', 'Government controlling the economy and resources', 'Wealth being divided equally as an aim', 'No private ownership of large businesses'],
                ['What did the USSR want to do while the USA sought to stop communism from spreading?', 'Extend its influence', 'Accept a single capitalist system for both countries', 'End all competition for power', 'Give Germany control of Eastern Europe'],
                ['What kind of disagreement can exist without US and Soviet armies fighting one another directly?', 'Political and ideological competition backed by military power', 'Only a conflict over the weather', 'A series of direct battles between the two superpowers', 'Only a friendly debate with no struggle for influence'],
                ['Why did different economic beliefs become part of a worldwide rivalry?', 'The superpowers sought influence for systems that aimed at different outcomes.', 'Both systems made equal wealth and private profit the same objective.', 'Their wartime alliance ended the need to compete for influence.', 'The discussion was about reconstruction alone and never involved ideas.']
            ]
        }
    ];

    const millionaire = [
        ['What change gives the first part of the chapter its title?', 'The start of the Nuclear Age after atomic bombs were used in Japan', 'Germany’s election of new leaders at Yalta', 'The spread of private business ownership in the USSR', 'A decision to restore the German alliance', 'Start with the first event the chapter describes.'],
        ['Why could an account of the damage to buildings tell only part of the story?', 'It may leave out health problems and deaths that occurred later.', 'It can show every illness caused by radiation immediately.', 'Building damage was entirely separate from the attack.', 'It measures which Allied leaders agreed on post-war policy.', 'Distinguish what can be seen on the day from what can develop later.'],
        ['If you sorted the impacts by cause, which would go with the shock from the blast rather than the heat?', 'Damage to buildings from powerful winds', 'Fires caused by intense heat', 'Serious illness due to radiation', 'Disputes over how to rebuild Germany', 'Choose a physical force produced by the explosion.'],
        ['Which report would show why following survivors beyond 1945 was necessary?', 'Some became ill after exposure and some people died years after the explosion.', 'All survivors’ health returned to normal straight away.', 'Germany and Berlin both had four occupation areas.', 'The Cold War took its name from the weather.', 'Look for evidence that harm continued across time.'],
        ['Which statement links the wartime chronology with Japan’s position?', 'The defeat of Germany and Italy by May did not mean Japan had stopped fighting.', 'Japan had been defeated before Germany and Italy by May.', 'The USSR was still fighting alongside Germany against Japan in May.', 'Japan signed the agreement that divided Germany into four parts.', 'Identify the country the PDF describes as still fighting.'],
        ['Which statement would be accurate if it separated the countries at Yalta from the political leaders named at Potsdam?', 'The USA, Britain and USSR met at Yalta, while the later account names Stalin, Truman and Attlee at Potsdam.', 'The USSR did not attend Yalta, but Roosevelt names all three Potsdam leaders.', 'Germany, Italy and Japan hosted Yalta, then left Potsdam.', 'Only Britain and the USA planned what should happen at both meetings.', 'Think of the governments rather than expecting exactly the same leaders.'],
        ['Which change makes Potsdam different from Yalta in its main focus?', 'Leaders returned to discuss how to manage and punish Germany after the earlier plans for post-war Europe.', 'Leaders abandoned Germany and discussed Japan’s city boundaries only.', 'Leaders concentrated on replacing the Russian Revolution.', 'Leaders had already settled every question at Yalta and had nothing to discuss.', 'Compare the February meeting with the later one.'],
        ['Why does the four-zone plan suggest that post-war control was meant to be shared?', 'Each Allied power was to administer one zone.', 'A single leader was supposed to govern all four zones.', 'Each defeated state was allowed to take an Allied zone.', 'The plan gave Berlin independent control of all four Allied countries.', 'Think about who would run each part.'],
        ['What tension could arise when a plan to prevent German power from returning had to be carried out by several former wartime allies?', 'Cooperation was needed even though the Allies were becoming suspicious of one another.', 'The division automatically guaranteed that each decision would be unanimous.', 'The Allies no longer had any role once the plan was made.', 'All of them agreed to surrender their zones to Germany immediately.', 'The plan depended on governments that still disagreed.'],
        ['Which interpretation shows the difference between Stalin’s explanation and Western reaction to the occupation?', 'Stalin described it as protection, while Western countries saw cause for suspicion.', 'Both sides described the continued occupation as a sign of trust.', 'Stalin considered the occupation unnecessary and withdrew immediately.', 'Western countries claimed the occupation was intended to protect Britain from Japan.', 'Separate the purpose Stalin stated from how other countries reacted.'],
        ['Which development connects an election in one country to the mood at an international conference?', 'Attlee’s arrival strengthened British concern about Soviet actions.', 'Britain’s vote removed the Soviet troops from Eastern Europe.', 'The election made Truman more cooperative than Roosevelt.', 'The election ended disputes about who should govern Germany.', 'Look at the British change during Potsdam.'],
        ['What is important about the timing of Roosevelt’s death relative to the later US approach?', 'It brought Truman into office before the war was over and changed how the USA dealt with Stalin.', 'It happened after the Cold War had already ended.', 'It left Roosevelt to lead the USA throughout Potsdam.', 'It had the same effect as Britain’s general election because Truman became prime minister.', 'Compare the presidents and when their approach changed.'],
        ['How did the two Western leadership changes differ?', 'Churchill’s party lost an election, while Truman took office after Roosevelt died.', 'Both took office as a result of one British general election.', 'Roosevelt replaced Truman after a vote, while Stalin replaced Attlee.', 'Both leaders took office because of an agreement to divide Berlin.', 'Identify how Attlee and Truman each came to power.'],
        ['Which statement describes what the British and US changes had in common in their approach to the USSR?', 'The new leaders were less trusting of Stalin or Soviet intentions.', 'Both changes strengthened cooperation in exactly the way the Western governments expected.', 'Neither change mattered to concerns about Soviet actions.', 'Both changed their policy to support the spread of communism.', 'Compare the attitudes rather than the reason each leader took office.'],
        ['Which ordering correctly places the US test and Potsdam Declaration in July 1945?', 'Test on 16 July, then surrender warning on 26 July', 'Warning on 16 July, then test on 26 July', 'Both on 26 July', 'Both at Yalta in February', 'The test came ten days before the warning.'],
        ['Which two leaders does the presentation name as agreeing to use the bomb against Japan?', 'Truman and Churchill', 'Roosevelt and Stalin', 'Attlee and Lenin', 'Stalin and Truman', 'Use the names on the slide about the atomic test.'],
        ['How did the US atomic test change more than the military balance?', 'It also increased Soviet fears and tensions in the relationship.', 'It solved the dispute over Soviet troops in Europe.', 'It made the British election unnecessary.', 'It ended the need to decide how Germany should be managed.', 'Consider how the other superpower might react.'],
        ['Which claim best distinguishes the two audiences in the lesson’s account of the bomb and declaration?', 'The declaration warned Japan publicly, while Truman had not immediately informed Stalin about the bomb.', 'The declaration demanded that Stalin surrender and was hidden from Japan.', 'Truman made the declaration to announce the Allied zones to Germany.', 'Both communications demanded military action from Britain.', 'Identify who was warned and who was left without immediate information.'],
        ['Which sequence fits the change from Allied cooperation to Cold War tension?', 'They worked together in the war, then disagreed and grew suspicious after it.', 'The countries never cooperated in the war, then agreed completely afterwards.', 'They first united under one ideology and then held a British election to divide Europe.', 'The Cold War had already ended when the Allies became suspicious.', 'Distinguish wartime cooperation from post-war competition.'],
        ['How can ideologies create disagreement even when both countries seek more power?', 'They give different answers about how a country should be governed and how its economy should work.', 'They are technical labels describing the same approach to ownership and wealth.', 'They can only describe the names of leaders, without any effect on policy.', 'They remove the reasons for political competition.', 'Think about the beliefs beneath each country’s goals.'],
        ['In the account of Soviet communism, which political change comes before the leadership of Lenin and Stalin?', 'The Russian Revolution and the emergence of the USSR', 'The founding of the United States as the leader of the West', 'The Yalta decision to divide Berlin', 'The surrender warning issued to Japan', 'Use the earliest date listed in the ideology section.'],
        ['Why could state control of resources fit the goal of shared wealth stated in the presentation?', 'The state would be responsible for how economic resources were managed and wealth shared.', 'Private owners alone would plan exactly how wealth was divided.', 'State control meant no one would aim at equality.', 'The only goal of managing resources would be individual profit.', 'Connect the economic means with the stated goal.'],
        ['What could a person looking for individual business profit do under the model of capitalism described?', 'Own a business and earn profits from it.', 'Only run a business owned entirely by the state.', 'Require that every person receive exactly the same wealth.', 'Give up private ownership of property as the first step.', 'Which system lets individuals own businesses?'],
        ['What happens to the idea of wealth being shared equally when you move from the communist ideal in this lesson to the capitalist description?', 'It gives way to a system where individuals can make profits and wealth is not shared equally.', 'It remains exactly the same under both systems.', 'It changes from private profit to complete equality.', 'It becomes a rule for dividing Germany into zones.', 'Compare the aim of equality with the place of individual profit.'],
        ['What makes a promise of equality potentially more appealing to poorer workers than to people with a successful private business?', 'It offers a more equal share to people with less wealth.', 'It promises every wealthy person more private control.', 'It puts no value on how wealth is distributed.', 'It gives the same priority to unlimited private profit as capitalism.', 'Think about who might benefit from sharing resources more evenly.'],
        ['What point of conflict follows when the USA views communism as a threat and the USSR wants more influence?', 'An expansion that the USSR seeks is a development the USA wants to resist.', 'Both sides would find their goals met by spreading communism.', 'There is no reason for either state to care what happens outside its borders.', 'More influence for the USSR would by itself end US concerns.', 'Put the two aims side by side.'],
        ['Why would calling this conflict a disagreement about private business alone be incomplete?', 'It also involved politics, the balance of military power and influence between the superpowers.', 'All political and military disputes had been resolved at Potsdam.', 'The term Cold War applies only to income from private companies.', 'It was only a contest over how to run a British election.', 'Recall the three kinds of competition described.'],
        ['Which example shows where the word “cold” draws the line in describing this rivalry?', 'Military competition can occur without direct fighting between the two superpowers.', 'Neither side could use military power to influence the other.', 'Every disagreement counted as a direct battle.', 'Only a conflict involving freezing weather would count.', 'Distinguish direct combat from the forms rivalry can take.'],
        ['Which pairing explains both a short-term source of suspicion and a longer-term reason the two powers competed?', 'The disputes at Potsdam increased mistrust, and different ideologies gave the powers conflicting goals.', 'The British election ended suspicion, and common beliefs removed competition.', 'The start of the Nuclear Age eliminated military rivalry, and all leaders agreed to control the same territories.', 'The defeat of Germany removed all disagreements about the Soviet position in the East.', 'Bring together one event and one deeper disagreement.'],
        ['Which summary best connects the chapter’s three central developments?', 'The bombings showed a new level of destructive power, disputes weakened Allied unity, and opposing ideologies fed US–Soviet rivalry.', 'The bombings restored Allied unity, both powers accepted one ideology, and competition stopped.', 'Ideological conflict caused the Allies to agree on everything about Germany.', 'The Cold War began as direct fighting over Germany before the bombings took place.', 'Use the Nuclear Age, the post-war meetings and the ideological conflict together.']
    ];

    const jeopardy = [
        ['What did the atomic attacks show about the nature of warfare by 1945?', 'A single attack could cause mass destruction in a very short time and harm people long afterwards.'],
        ['Which two immediate causes explain different kinds of damage during the attacks?', 'Intense heat caused fires, and powerful blast winds destroyed buildings.'],
        ['Why would counting lives lost on the first day leave out part of the human impact?', 'Some people died years later after suffering effects of radiation.'],
        ['Describe one effect on survivors and one on the places where they lived.', 'Survivors could face serious illness, and the cities were left damaged and unsafe.'],
        ['What does the chapter use to explain why nuclear weapons were feared long after World War II?', 'Their capacity to cause sudden destruction and prolonged suffering from radiation.'],
        ['How did the position of Japan differ from that of Germany and Italy by May 1945?', 'Japan was still fighting. The other two had been defeated by then in the lesson’s timeline.'],
        ['Put Yalta, the position of Germany and Italy by May, and Potsdam in order.', 'Yalta in February, the defeat of Germany and Italy by May, then Potsdam in July–August.'],
        ['What agreement made the same number important for both Germany and its capital?', 'Germany was divided into four zones and Berlin into four parts.'],
        ['Why could rebuilding Germany and preventing a return to its former power be part of the same plan?', 'Allied control let the Allies take part in rebuilding while limiting Germany’s renewed power.'],
        ['What would an occupation-zone plan allocate that a map showing only borders would not?', 'Responsibility for governing the separate areas. One Allied power was to control each zone.'],
        ['Name two distinct questions about Germany the Allies were still addressing at Potsdam.', 'How to punish Germany and how to manage it.'],
        ['What at Potsdam indicated the wartime partners no longer agreed about the future?', 'They distrusted one another and disagreed about power and control.'],
        ['What did Soviet troops do that made the question of control more than a discussion at a conference?', 'They remained in Central and Eastern European countries instead of withdrawing.'],
        ['What sort of threat did Stalin say the Soviet position was meant to guard against?', 'Future attacks from the West.'],
        ['What did the British election change about its representation during Potsdam?', 'Churchill’s party lost, and Clement Attlee became the new prime minister.'],
        ['How did Truman’s attitude suggest the US–Soviet relationship would become harder to manage?', 'He was more suspicious and cautious of Soviet intentions than Roosevelt had been.'],
        ['What happened before the war ended that brought a new president to the USA?', 'President Franklin D. Roosevelt died and Harry Truman became president.'],
        ['Give the date of the successful US test mentioned in the lesson, without describing how it was carried out.', '16 July 1945.'],
        ['What was the point of mentioning the successful test in the section on relations at Potsdam?', 'The test gave the USA a military advantage and increased Soviet concern.'],
        ['What choice did the declaration present to Japan?', 'Surrender or face destruction.'],
        ['Which two July events were ten days apart?', 'The US atomic test on 16 July and the issue of the Potsdam Declaration on 26 July.'],
        ['What, apart from the success of the test itself, added to mistrust about the atomic bomb?', 'Truman did not immediately inform Stalin about it.'],
        ['Name one source of suspicion involving Soviet actions and one involving Western leadership.', 'For example, Soviet troops remained in Eastern Europe, and Attlee or Truman took a less trusting approach to Stalin.'],
        ['Why is the post-war period described as the collapse of an alliance rather than the first time these countries had met?', 'They had cooperated during the war and became suspicious of one another afterwards.'],
        ['Which three parts of life does the PDF say an ideology can address?', 'Government, the economy and society.'],
        ['What event does the lesson connect to the origins of Soviet communism?', 'The Russian Revolution of 1917.'],
        ['Who led before Stalin in the presentation’s sequence of Soviet leaders?', 'Lenin.'],
        ['What ownership rule for large businesses does the presentation include under communism?', 'Large businesses are not privately owned in the description.'],
        ['How does the goal of equality relate to what the lesson says about wealth under communism?', 'The lesson presents equality as the goal and shared wealth as part of that model.'],
        ['If a learner says poor workers were drawn to communism mainly by private profit, how would you correct that claim?', 'The appeal described was fairness and equality, while pursuing private profit is associated with capitalism.'],
        ['What name for the US allies also identifies the countries that saw communism as a threat in the lesson?', 'The West, or Western countries.'],
        ['What can an individual own in the lesson’s description of capitalism?', 'Property and businesses.'],
        ['Compare the role of government in the two economic systems described.', 'Communism gives government control of the economy and resources. Government control of the economy is limited in the capitalism description.'],
        ['Which aim is about money or success for an individual rather than equality of wealth?', 'The capitalist aim of individual success and profit.'],
        ['What did both superpowers seek even though only one wanted communism to expand?', 'Both sought to become the most powerful or to gain the upper hand.'],
        ['Why would the US policy towards communism conflict with the Soviet goal for its influence?', 'The USA wanted to stop communism from spreading, while the USSR wanted to extend its influence.'],
        ['Give an example from the lesson of how military power raised political tension without direct fighting between the superpowers.', 'The successful US atomic test gave the USA a military advantage and increased distrust with the USSR.'],
        ['What would have to change for the rivalry to stop matching the reason the lesson calls it “cold”?', 'The two superpowers would have to fight each other directly.'],
        ['Name one disagreement over territory and one over how society should be organised.', 'For example, Soviet control in Eastern Europe and the disagreement between communism and capitalism.'],
        ['How do the conferences and ideology slides complement each other as explanations of tension?', 'The conferences show where disagreements over post-war control arose, while the ideology slides explain longer-term differences in beliefs and goals.']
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
