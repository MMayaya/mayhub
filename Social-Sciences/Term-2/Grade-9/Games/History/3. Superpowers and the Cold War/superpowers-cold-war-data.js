'use strict';

// Uses the merged Superpowers & The Cold War presentation. The closing section
// separates the 1989 declaration, 1990 German reunification and 1991 dissolution.
window.MayGrade9Term2Content = (() => {
    const definitions = [
        ['Superpower', 'A country with a strong economy, great military strength and influence around the world.'],
        ['Cold War', 'The US–Soviet rivalry involving fear and competition without direct battlefield fighting between the two powers.'],
        ['Hot war', 'A conflict involving direct fighting, which the superpowers sought to avoid.'],
        ['Ideology', 'The political and economic beliefs a country seeks to promote, such as capitalism or communism in the lesson.'],
        ['Western Bloc', 'The USA and the countries aligned with it.'],
        ['Eastern Bloc', 'The USSR and the countries aligned with it.'],
        ['Arms race', 'Competition to build more powerful nuclear weapons and possess more of them.'],
        ['Mutual Assured Destruction', 'The idea that a nuclear attack would bring a response capable of destroying both sides.'],
        ['Nationalisation', 'The government taking control of privately owned businesses, as in Castro’s Cuba.'],
        ['Cuban exiles', 'Cubans outside their country who were backed by the USA in the attempt to remove Castro.'],
        ['Naval blockade', 'The use of ships to prevent more weapons from being brought into Cuba by sea.'],
        ['Negotiation', 'Reaching an agreement through discussion, as the powers did to resolve the missile crisis.'],
        ['Space Race', 'US–Soviet competition in space exploration and technology.'],
        ['Satellite', 'An object launched into orbit, like the first one the USSR sent into space in 1957.'],
        ['Berlin Wall', 'The barrier started in 1961 that separated East and West Berlin and became a symbol of Cold War division.'],
        ['Perestroika', 'Gorbachev’s restructuring of the Soviet economy.'],
        ['Glasnost', 'Gorbachev’s policy of openness and greater freedom of speech.'],
        ['Reunification', 'Joining separate parts back together, as Germany did in 1990.'],
        ['Historical cartoon', 'A source that communicates an opinion or idea about history through symbols.'],
        ['Context', 'The circumstances surrounding an event, needed to work out the message of a historical cartoon.']
    ];

    const terms = [
        ['USA and USSR', 'Which two countries emerged as the superpowers after World War II?'],
        ['Germany, Italy and Japan', 'Which three countries did the wartime allies fight against in the overview?'],
        ['1949', 'By what year had the Soviet Union developed nuclear weapons?'],
        ['The 1980s', 'By which decade does the lesson say the world had tens of thousands of nuclear weapons?'],
        ['Florida', 'Which part of the United States lies about 150 km from Cuba in the presentation?'],
        ['Batista', 'Who ruled Cuba before the 1959 revolution?'],
        ['Fidel Castro and Che Guevara', 'Which two people led the Cuban Revolution?'],
        ['Bay of Pigs', 'Where did the US-backed Cuban exiles land in 1961?'],
        ['Spy photographs', 'What evidence revealed the Soviet missiles in Cuba to the USA?'],
        ['John F. Kennedy', 'Which US president demanded the removal of the missiles and also set the goal of reaching the Moon first?'],
        ['Laika', 'Which dog did the USSR send into space in 1957 to study effects on a living organism?'],
        ['Yuri Gagarin', 'Who became the first human in space and returned safely in 1961?'],
        ['Apollo 11', 'Which mission landed on the Moon on 20 July 1969?'],
        ['Neil Armstrong', 'Which astronaut became the first person to walk on the Moon?'],
        ['USA, Britain and France', 'Which three countries controlled West Germany in the division described?'],
        ['Barbed wire fence', 'What form did the Berlin barrier take before it became a solid wall?'],
        ['Erich Honecker', 'Which East German leader was forced to resign during the 1989 protests?'],
        ['Mikhail Gorbachev', 'Who became Soviet leader in 1985 and introduced two reforms to improve the system?'],
        ['George H.W. Bush', 'Which US leader met Gorbachev in December 1989?'],
        ['1991', 'In which year did the USSR dissolve, according to the closing section?']
    ];

    const spinChoice = [
        ['What best explains why wartime cooperation gave way to rivalry?', 'The shared enemy had united countries with different political and economic systems.', 'Both countries adopted the same system after the war.', 'Both countries permanently withdrew from world affairs.', 'Germany, Italy and Japan were still their common wartime opponents.'],
        ['What did having strong armies and large economies allow both countries to pursue?', 'Greater worldwide influence', 'The end of all international competition', 'The abandonment of their political systems', 'The return of one common wartime enemy'],
        ['What could two nuclear powers do to each other that made a direct war so dangerous?', 'Cause destruction on both sides', 'Guarantee that only the attacker would be harmed', 'End all global consequences of a conflict', 'Keep every other country outside the danger'],
        ['How could leaders compete even when their armies did not fight each other directly?', 'They could build weapons, promote their systems and seek influence abroad.', 'They could only fight each other in declared battles.', 'They could only support former wartime enemies.', 'They had to stop trying to influence other countries.'],
        ['Why is a historical cartoon evidence of a point of view?', 'It uses symbols and ideas to convey a message.', 'It records every historical event exactly as it happened.', 'It establishes the date of an event without other information.', 'It cannot express any opinion about the past.'],
        ['Why could the superpowers keep adding weapons even when each feared the results of a war?', 'Each feared a possible attack from the other side.', 'They no longer considered each other rivals.', 'They could no longer build weapons.', 'They had both chosen to spend only on development.'],
        ['Which cost of the arms race is distinct from its military dangers?', 'Spending on weapons diverted money from development.', 'Weapons made retaliation physically possible.', 'The threat of destruction helped deter direct fighting.', 'There was a greater fear of nuclear war.'],
        ['What helped create the conditions for revolution in Cuba before 1959?', 'Many people remained poor and unhappy despite economic ties with the USA.', 'The two superpowers had already agreed to remove Soviet missiles.', 'The USSR had already dissolved.', 'Castro had already introduced his post-revolution policies.'],
        ['What did taking control of American-owned businesses threaten from the US point of view?', 'US economic control in Cuba', 'Soviet plans for the Apollo mission', 'Berlin’s ability to open its border', 'The date of the first satellite launch'],
        ['What explains the rapid defeat of the Bay of Pigs invasion in the lesson?', 'Castro’s forces were ready for the attack.', 'Castro’s forces had left the island unprotected.', 'The exile forces were part of the Soviet military.', 'The USA had already agreed to defend Castro.'],
        ['Which event prompted Castro to seek protection from the USSR?', 'The failure of the Bay of Pigs invasion', 'The opening of the Berlin Wall', 'The fall of Batista alone, before any US action', 'The launch of Apollo 11'],
        ['How did the USSR explain placing missiles in Cuba partly as a response to US weapons?', 'The USA already had missiles near the USSR, and the Soviet Union wanted to balance that power.', 'The USA had removed all missiles close to the USSR.', 'Cuba was far beyond the range of either country’s weapons.', 'The USA and USSR had already ended their military competition.'],
        ['What was the immediate purpose of the US ships around Cuba?', 'To stop Soviet ships bringing more weapons', 'To launch the first artificial satellite', 'To withdraw all Soviet weapons already in place', 'To remove Castro from office by sending in the exiles'],
        ['What made the several days of high tension during the crisis more serious than an ordinary diplomatic dispute?', 'Both sides were preparing for possible war with global consequences.', 'The crisis affected only Cuba’s trade.', 'Neither side had any military means to act.', 'The rivalry had already ended.'],
        ['Why did the Soviet satellite launch worry the USA?', 'It suggested the USSR could be ahead in rocket and space technology.', 'It proved that American astronauts had already reached the Moon first.', 'It showed that space had no importance to either country.', 'It meant Cuba had joined the Western Bloc.'],
        ['What was the aim of sending Laika before the first human flight in the lesson?', 'Study how space flight affected a living organism.', 'Test whether a ship could maintain a blockade.', 'Prove that all space travel was already safe for humans.', 'Gather evidence about migration out of East Germany.'],
        ['How did workers and families use the crossings before the wall was built?', 'People could work across the boundary and visit family or friends.', 'They could cross only when Germany finished reunifying.', 'They had to abandon work and family visits every day.', 'Only tanks and soldiers were allowed to cross.'],
        ['Why was emigration from East Germany a problem for its government and the USSR?', 'It weakened the East German economy and embarrassed the USSR.', 'It strengthened the East German economy and reduced political embarrassment.', 'It ended capitalism in West Germany.', 'It led immediately to the Cuban Revolution.'],
        ['What did the senior official get wrong when announcing the new travel rules in November 1989?', 'He said the changes would take effect immediately.', 'He said the rules had ended in 1961.', 'He said they only applied to the Cuban border.', 'He said they would reverse German reunification.'],
        ['What weakened Soviet competition with the USA towards the end of the Cold War?', 'Economic weakness and declining control in Eastern Europe', 'A stronger Soviet economy and tighter political control', 'Stronger communist governments across Eastern Europe', 'The success of the reforms in saving the Soviet system']
    ];

    const trueFalse = [
        ['The US and Soviet political systems were already different when the countries fought on the same side in World War II.', true, 'They were capitalist and communist respectively, but shared enemies.'],
        ['Countries outside the USA and USSR had no connection to their rivalry.', false, 'Countries chose sides or came under the influence of one of the superpowers.'],
        ['Fear of retaliation could deter a nuclear attack.', true, 'An attack could trigger a response that destroyed both sides.'],
        ['The two powers responded to the arms race by continuously reducing their weapons.', false, 'The PDF describes a continued build-up.'],
        ['Cuba’s location made political changes there especially significant to the USA.', true, 'It is only about 150 km from Florida in the lesson.'],
        ['The 1959 revolution kept Batista in power.', false, 'Castro and Guevara led the movement that overthrew him.'],
        ['Castro gained political strength after the failed US-backed invasion.', true, 'The failure embarrassed the USA and strengthened Castro.'],
        ['Soviet support for Cuba was limited to economic help.', false, 'The USSR also agreed to provide military aid.'],
        ['Protecting Cuba from another attack was one Soviet motive for placing missiles there.', true, 'The PDF lists protection alongside balancing power and showing strength.'],
        ['The blockade settled the crisis without any agreement between the two powers.', false, 'The Soviet and US sides reached an agreement that prevented war.'],
        ['The crisis encouraged efforts to improve communication.', true, 'The lesson links that lesson to avoiding another direct conflict.'],
        ['In the presentation, the USA was first to launch a satellite into space.', false, 'The USSR did so in 1957.'],
        ['The USA publicised its space missions while the USSR kept its missions secret in the comparison.', true, 'The presentation contrasts their approaches to public information.'],
        ['The Moon landing is described only as a victory for the USA, with no wider significance.', false, 'It is also presented as an achievement for humankind.'],
        ['Berlin lay in East Germany even though part of the city was controlled by Western powers.', true, 'West Berlin and East Berlin were under different control.'],
        ['The Berlin Wall began as a solid wall before being replaced by barbed wire.', false, 'The barbed wire fence came first.'],
        ['Soviet reforms helped make it easier for people to express their views.', true, 'Greater freedom to speak was one of the changes described.'],
        ['Protesters in East Germany were demanding tighter restrictions on travel.', false, 'They demanded more freedom and the right to travel.'],
        ['Berliners took part in breaking the wall down themselves.', true, 'People celebrated and some began dismantling it.'],
        ['Germany remained divided in the year after the border opened, according to the final timeline.', false, 'The closing timeline places reunification in 1990.']
    ];

    const sections = [
        {
            title: 'Superpowers and the Arms Race',
            memory: [
                ['Common wartime enemies', 'Reason countries with different beliefs cooperated during World War II'],
                ['Strong armies', 'Military advantage both superpowers retained after the war'],
                ['Large economies', 'Economic capacity that supported their global role'],
                ['Countries choosing sides', 'How the rivalry produced Western and Eastern blocs'],
                ['1945', 'Year US use of the atomic bomb changed how countries saw nuclear danger'],
                ['Soviet nuclear development', 'Change by 1949 that increased nuclear competition'],
                ['Threat of a nuclear response', 'A reason an attack could destroy the country that started it'],
                ['Weapons spending', 'One reason governments had less money available for development']
            ],
            drag: [
                ['Power after World War II', 'Strong armies and large economies gave two countries worldwide reach.'],
                ['Distrust after wartime cooperation', 'Different systems and a struggle for influence pushed the former allies apart.'],
                ['Retaliation could destroy both powers', 'Fear discouraged either side from beginning a direct nuclear war.'],
                ['A cartoon’s symbols', 'Interpret the opinion they convey using historical context.']
            ],
            snake: [
                ['Which feature shows that a superpower’s influence extends beyond its own borders?', 'It can influence other countries worldwide.', 'It has no international interests.', 'It refuses to participate in international affairs.', 'It can influence only its own citizens.'],
                ['Which label fits the side associated with the Soviet Union?', 'Eastern Bloc', 'Western Bloc', 'West Berlin', 'West Germany'],
                ['How does the lesson distinguish a direct war from the superpowers’ usual rivalry?', 'Direct war would involve fighting each other on a battlefield.', 'Direct war would only involve economic influence.', 'Direct war would only decide which side launches a satellite.', 'Direct war would require neither side to use armed forces.'],
                ['Which two features of a weapons stockpile were part of the arms race?', 'Its size and the power of its weapons', 'The number and colour of its flags', 'Its involvement in the Berlin protests', 'The amount of money saved for development'],
                ['What was the worldwide mood as nuclear stockpiles grew?', 'Continuing fear and tension', 'Confidence that no weapons could threaten anyone', 'A belief that the rivalry no longer existed', 'Universal support for one bloc'],
                ['Why does a cartoon alone give limited evidence about exactly what happened?', 'It interprets events through symbols and opinions.', 'Its drawings always record events word for word.', 'It replaces the need to know any historical context.', 'It can never contain an opinion.'],
                ['Which disagreement remained after the allies defeated their shared enemies?', 'How countries should organise politics and the economy', 'Whether both sides had been on the same side at all', 'Whether Cuba was in Europe', 'Whether the Berlin Wall had fallen during World War II']
            ]
        },
        {
            title: 'Cuba and the Missile Crisis',
            memory: [
                ['150 km', 'Approximate distance given between Cuba and Florida'],
                ['Capitalist government', 'Political and economic system associated with Batista’s rule'],
                ['1959 revolution', 'The overthrow of Batista by Castro, Guevara and their supporters'],
                ['Socialist policies', 'Changes under Castro that included taking control of land and businesses'],
                ['Military and economic aid', 'Two forms of Soviet support for Cuba'],
                ['1962', 'Year the missile crisis took place'],
                ['Remove Soviet missiles', 'Kennedy’s demand once the weapons were discovered'],
                ['No invasion of Cuba', 'The US promise in the agreement ending the crisis']
            ],
            drag: [
                ['Overthrow of Batista', 'Castro’s new policies changed Cuba’s ties with US businesses.'],
                ['Failure at the Bay of Pigs', 'Castro feared another attack and turned to the Soviet Union.'],
                ['Evidence of missiles already in Cuba', 'US leaders demanded their removal and blocked further shipments.'],
                ['Agreement between the two powers', 'Soviet removal of missiles and a US promise allowed both sides to step back.']
            ],
            snake: [
                ['Which description fits Cuba’s economic relationship with the USA before 1959?', 'Strong economic ties alongside widespread poverty in Cuba', 'No economic links and no discontent in Cuba', 'A Soviet-led blockade of the USA', 'US businesses nationalised by Batista in the account'],
                ['What caused particular anger after Castro took power?', 'American-owned businesses were taken into state control.', 'Cuba returned control of all businesses to the USA.', 'The Soviet Union ended its relationship with Cuba.', 'The capital city of Germany was divided.'],
                ['Who supplied the invading force at the Bay of Pigs in the presentation?', 'Cuban exiles with US backing', 'Soviet troops backed by Castro', 'US astronauts returning from the Moon', 'East German protesters backed by Britain'],
                ['Which feature of the missiles made their location in Cuba a major US concern?', 'They could reach major US cities quickly.', 'They could not travel beyond Cuba.', 'They could only affect trade within the island.', 'They were visible on the Moon instead of near the USA.'],
                ['What did the Soviet side have to do under the agreement?', 'Withdraw its missiles from Cuba.', 'Support another invasion at the Bay of Pigs.', 'Take control of US ships around Cuba.', 'Remove Batista from power again.'],
                ['What did leaders learn about handling later conflicts after coming close to war?', 'Communication could help them manage tensions without direct conflict.', 'Removing communication would make future crises easier to resolve.', 'Preparing for war was the only way to agree.', 'The two countries could no longer talk about common risks.'],
                ['Why did the crisis matter to people outside Cuba and the USA?', 'A nuclear war could cause destruction and deaths worldwide.', 'Only those on the island could be affected.', 'The crisis concerned only the ownership of a few businesses.', 'Other countries faced no risk from a nuclear conflict.']
            ]
        },
        {
            title: 'The Space Race and Divided Berlin',
            memory: [
                ['1957 satellite launch', 'Soviet achievement that shocked the USA'],
                ['Overheating and stress', 'The explanation given for Laika’s death'],
                ['Safe return in 1961', 'Outcome of Gagarin’s pioneering human flight'],
                ['Buzz Aldrin and Michael Collins', 'The other two Apollo 11 crew members alongside Armstrong'],
                ['Public US missions', 'Contrast with the Soviet practice of secrecy described'],
                ['West Berlin', 'Part of the city controlled by the Western powers'],
                ['East Berlin', 'Part of the city controlled by the USSR in the lesson'],
                ['August 1961', 'When the barrier separating the two parts of Berlin began']
            ],
            drag: [
                ['First satellite in space', 'The Soviet milestone increased pressure on the USA to catch up.'],
                ['First human spaceflight', 'Gagarin’s safe return widened interest in human exploration.'],
                ['US landing on the Moon', 'A national victory that the lesson also describes as an achievement for everyone.'],
                ['The Berlin crossing closed', 'Work, family and friendship links across the city were suddenly interrupted.']
            ],
            snake: [
                ['How did the stated purpose of the Space Race differ from the earlier purpose of developing rockets?', 'Exploring space became a peaceful competition alongside the earlier military rivalry.', 'The Space Race made space exploration a direct war between the two countries.', 'Rocket development had never had a military purpose.', 'The two powers stopped competing as soon as they began exploring space.'],
                ['Which sequence puts the three milestones in order?', 'First satellite, first human in space, first Moon landing', 'First Moon landing, first satellite, first human in space', 'First human in space, first Moon landing, first satellite', 'All three happened in 1957.'],
                ['What changed in the focus of the Space Race after the early Soviet achievements?', 'The goals grew to include more human exploration.', 'The superpowers stopped caring about science and technology.', 'The sole remaining aim was to send the first satellite.', 'The United States had no longer-term goals.'],
                ['Which system was associated with each side of divided Germany?', 'Capitalism in the West and communism in the East', 'Communism in the West and capitalism in the East', 'The same capitalist system on both sides', 'The same communist system on both sides'],
                ['Which country controlled East Germany in the PDF’s account?', 'The USSR', 'France', 'Britain', 'The USA'],
                ['What detail shows the barrier put people at risk even though it was intended to stop movement?', 'Some who tried to escape were stopped or killed.', 'Everyone was able to continue daily crossings without difficulty.', 'The barrier only affected travel in Cuba.', 'People were able to dismantle it immediately in 1961.'],
                ['What did US and Soviet tanks facing one another in Berlin show?', 'A confrontation could bring the Cold War close to direct fighting.', 'The space race had ended peacefully on the Moon.', 'The two armies had already begun a long direct war.', 'The Berlin division had never caused tension.']
            ]
        },
        {
            title: 'Reform, Reunification and the End',
            memory: [
                ['Weak, inefficient Soviet economy', 'Situation that prompted Gorbachev to introduce reforms'],
                ['Openness and freedom of speech', 'Change that meant people could express more ideas'],
                ['Mass demonstrations in 1989', 'Pressure on the East German government over freedom and travel'],
                ['Thousands at the border', 'Crowds who arrived after the travel announcement'],
                ['Guards opened the gates', 'What made crossing possible that night'],
                ['Dancing at the wall', 'One of the ways people celebrated crossing freely again'],
                ['1990', 'Year Germany was reunited in the closing section'],
                ['US sole superpower', 'Result after the Soviet Union dissolved']
            ],
            drag: [
                ['Soviet reforms changed what people could say', 'Their influence extended into Eastern Europe and encouraged protests.'],
                ['East Germans demanded travel rights', 'The government struggled to maintain control and its leader resigned.'],
                ['The border opened in November', 'A crowd confronted the guards after hearing that new travel rules would begin immediately.'],
                ['The Soviet Union dissolved', 'The USSR could no longer remain a competing superpower.']
            ],
            snake: [
                ['Why did Gorbachev try to change the Soviet system in the 1980s?', 'Its economy was weak and inefficient.', 'It was stronger than ever and needed no improvement.', 'Germany had already been reunited by 1985.', 'The Cold War had ended before he became leader.'],
                ['Which demand at the East German demonstrations directly challenged a long-standing effect of the wall?', 'The right to travel', 'More restrictions on visiting family', 'An increase in military spending', 'A ban on crossing between the two sides'],
                ['How did the government’s response to demonstrations show its authority weakening?', 'It struggled to control protests, and its leader had to resign.', 'It gained complete control without any political change.', 'It won the support of every demonstrator for tighter travel restrictions.', 'It used the space race to end the protests.'],
                ['What did the guards do after crowds arrived expecting the rules to change immediately?', 'They eventually opened the gates.', 'They made the wall solid for the first time.', 'They sent the crowds to Cuba.', 'They waited for the Soviet Union to dissolve in 1991.'],
                ['Which event in the final timeline comes between the 1989 opening of the wall and the 1991 end of the USSR?', 'German reunification in 1990', 'The launch of the first satellite', 'The start of the Berlin Wall', 'Gorbachev becoming Soviet leader'],
                ['What did the leaders say when they met in December 1989 in the lesson?', 'The Cold War was over.', 'The Soviet Union had formally dissolved that day.', 'The Berlin Wall was to be built again.', 'The Cuban Missile Crisis was about to begin.'],
                ['What direction did many Eastern European countries take after the collapse described?', 'They moved away from communism.', 'They restored tighter Soviet control.', 'They formed a single government controlled by the USSR.', 'They closed every border with West Germany.']
            ]
        }
    ];

    const millionaire = [
        ['Which economic system did the USA follow while it was allied with the USSR during World War II?', 'Capitalism', 'Communism', 'The socialist policies introduced in Cuba after 1959', 'Perestroika', 'Compare the two labels on the wartime alliance slide.'],
        ['What made an Eastern or Western bloc larger than the superpower at its centre?', 'Other countries chose to support or align with that power.', 'Only one country could ever belong to a bloc.', 'Both blocs consisted solely of the USSR.', 'The blocs were the two halves of Cuba.', 'A bloc includes a power and its allies.'],
        ['What should you establish before treating an image of two tense leaders as a comment on the Cold War?', 'The historical context and what the symbols represent', 'The exact date solely by counting people in the picture', 'Which parts of the cartoon are photographs of an actual confrontation', 'Whether the artist agreed with every leader depicted', 'The PDF gives two steps for drawing a message from a cartoon.'],
        ['Why did US use of the atomic bomb in 1945 matter to the rivalry before both sides had nuclear weapons?', 'It demonstrated destructive power and made other countries feel threatened.', 'It brought nuclear rivalry to a permanent end.', 'It meant the USSR already had an equally large arsenal in 1945 in the lesson.', 'It established the Berlin border rules for 1989.', 'Consider the effect of seeing what a nuclear weapon could do.'],
        ['Why was the scale of the stockpile in the 1980s important beyond the number of weapons?', 'The presentation describes enough destructive power to destroy the planet many times over.', 'A large stockpile meant no country had to worry about nuclear war.', 'The weapons could affect only the country that produced them.', 'The stockpile gave more money to development instead of drawing money away from it.', 'The slide links the quantity to its potential effects.'],
        ['How could preparations for defence by one superpower create more insecurity for the other?', 'The other power could interpret a growing arsenal as a possible threat and build more weapons in response.', 'A growing arsenal could only reassure both sides.', 'The plans automatically led both sides to give up their weapons.', 'Preparing for defence stopped the superpowers from competing for influence.', 'Connect each side’s fear of attack with continued weapons spending.'],
        ['Why does the lesson describe a double effect of the arms race?', 'It raised global tension, but fear of destruction also discouraged direct war.', 'It ended fear immediately and made every form of conflict impossible.', 'It caused direct nuclear fighting and made later negotiation unnecessary.', 'It reduced weapons spending and led to less military competition.', 'Higher tension and deterrence can happen together.'],
        ['What US fear concerned ideas as well as ties to Cuba?', 'That communism could spread close to the United States', 'That Cuba’s capitalist government was attracting East Berliners', 'That Gorbachev might make space missions secret', 'That the USSR would end its support for Cuba before 1959', 'Separate the ideological concern from the economic one.'],
        ['Which policy change went beyond the fate of US businesses alone?', 'Castro’s government also took control of land and other businesses.', 'The US naval blockade changed East Germany’s economy.', 'The Soviet Union guaranteed that Batista would stay in power.', 'The land belonged to the USSR before and after the revolution.', 'Look for a broader policy described after the revolution.'],
        ['What political result for the invaders and their opponent followed their defeat in 1961?', 'The USA was embarrassed, while Castro’s position became stronger.', 'The USA took control of Cuba, while Castro’s strength grew.', 'Castro lost office and the exiles secured the support of the USSR.', 'The failure caused Gorbachev to take control of the USSR.', 'Compare who lost standing with who gained it.'],
        ['Where do the events belong in a causal timeline after the Cuban Revolution?', 'US-backed invasion fails, Castro seeks Soviet protection, then the USSR places missiles in Cuba.', 'The USSR removes its missiles, Batista is overthrown, then the first invasion fails.', 'Cuba agrees to defend the USA, then Castro is removed peacefully by exiles.', 'The first satellite launches, then Germany reunifies and Batista returns to Cuba.', 'Follow the events from the failed invasion into 1962.'],
        ['Which Soviet motive involved Cuba’s safety and which involved rivalry with the USA?', 'Protection against another attack and showing strength or balancing power', 'Taking businesses back from Cuba and restoring Batista', 'Ending its own alliance and joining the US side', 'Preventing an election in Britain and dividing Berlin', 'Choose one local aim and one aim about the superpower balance.'],
        ['What important difference separated discovering the missiles and preventing new supplies?', 'Spy photographs revealed weapons already in Cuba, while the blockade was meant to stop further deliveries.', 'Spy photographs removed the weapons and made a blockade impossible.', 'The blockade discovered the missiles, and photographs then forced ships to turn back.', 'Both actions were terms of the final agreement to reunify Germany.', 'Distinguish the job of gathering evidence from the job of stopping ships.'],
        ['What made the final agreement a compromise?', 'One side removed missiles and the other promised not to invade Cuba.', 'Both sides agreed to keep adding missiles until a war began.', 'The USA removed all forces from the Eastern Bloc and the USSR invaded Cuba.', 'Only Cuba made a commitment and neither superpower acted.', 'Recall what each side agreed to do.'],
        ['What does the response to the missile crisis suggest about the limits of military pressure?', 'Preparing for war did not settle the dispute by itself. An agreement was needed.', 'Military preparations made negotiation impossible and caused direct war.', 'Removing the missiles could only happen after an invasion.', 'World leaders decided communication was irrelevant to later crises.', 'Compare the confrontation to the way it ended.'],
        ['What changed in how rocket development was viewed when exploration became part of the rivalry?', 'A technology linked to delivering weapons also became a measure of scientific achievement.', 'Rocket technology became unrelated to competition between the powers.', 'Both sides refused to develop the technology for any other use.', 'Rocket development focused only on helping people cross the Berlin border.', 'Follow the shift from military use to a peaceful contest.'],
        ['What contrast shows that early Soviet flights did not all have the same outcome for those aboard?', 'Laika died, while Gagarin returned safely.', 'Gagarin died after landing on the Moon, while Laika returned.', 'Both returned safely after the same flight.', 'Neither space flight involved a living organism.', 'Compare the outcomes in the 1957 and 1961 examples.'],
        ['What did the presence of three names on the Apollo 11 slide tell a reader about the first Moon walk?', 'Armstrong’s first steps were part of a mission with a larger crew.', 'All three astronauts were the first to walk at exactly the same time.', 'Gagarin was the only person aboard.', 'The names were the leaders of the Cuban Revolution.', 'Distinguish the astronaut who took the first steps from the mission team.'],
        ['Why did Kennedy’s Moon goal have a deadline defined by a rival’s progress?', 'He wanted the USA to reach the Moon before the USSR.', 'He wanted to ensure both superpowers would end the contest by reaching the Moon together.', 'He wanted other countries to stop making their own plans for space.', 'He was trying to decide when the Berlin Wall should open.', 'The order of achievement mattered in the rivalry.'],
        ['Why was West Berlin an unusual point of tension geographically?', 'A part of the city governed by Western powers was located inside East Germany.', 'The whole city was part of West Germany and controlled only by Britain.', 'The capital was a single district governed by the same power as the whole of East Germany.', 'The Wall divided West Germany from Cuba.', 'Distinguish who controlled part of the city from where the city was located.'],
        ['How does the daily life described before 1961 help explain the impact of closing the border?', 'People who had crossed for work or personal visits could suddenly no longer do so.', 'The closure affected only government workers. Ordinary people had never crossed.', 'All families had already moved to West Germany before the Wall was built.', 'The change gave people greater freedom to choose jobs across the city.', 'Look at what ordinary people used to do every day.'],
        ['How did the same barrier support opposite political interpretations?', 'The USSR saw it as protection of its system, while the USA saw a lack of freedom.', 'Both governments agreed that the barrier meant complete freedom of movement.', 'The USA viewed it as protection of its own system, and the USSR declared it proof of victory on the Moon.', 'Neither power saw any connection between the barrier and ideology.', 'The views slide puts the two interpretations side by side.'],
        ['What do the confrontations in Berlin and Cuba have in common in the lesson?', 'Both showed the risk that political rivalry might become direct war.', 'Both occurred because the armies fought a long direct war.', 'Both divided Cuba into an eastern and western part.', 'Both show how the arms race lowered tension permanently.', 'The presentation describes moments when the rivalry came close to fighting.'],
        ['Which example distinguishes Perestroika from Glasnost by what they aimed to change?', 'One addressed the economy, and the other addressed openness and speech.', 'Both addressed only military spending in Cuba.', 'One built the Berlin Wall, and the other kept it closed.', 'Both named the same agreement about sending people to space.', 'Separate changes to the economy from changes in public life.'],
        ['How did changes inside the Soviet Union contribute to protests elsewhere?', 'Greater openness helped people challenge communist governments across Eastern Europe.', 'The reforms removed the ability to speak freely across the region.', 'The changes created stronger Soviet control in every Eastern European country.', 'People could speak freely only after Germany completed reunification.', 'The effects of reform extended beyond Soviet borders.'],
        ['What changed the effect of the travel announcement on that particular night?', 'People believed the changes applied immediately, so crowds arrived and the guards opened the gates.', 'Officials announced a new blockade and reopened the border several decades later.', 'The announcement said movement would stop for the first time, so the crowds left.', 'The government had already reunited Germany before announcing any travel changes.', 'Link what people heard with what they did.'],
        ['What made the opening of the Berlin Wall both a political and a personal turning point?', 'It weakened a system of separation and reunited people who could finally cross and celebrate together.', 'It strengthened the barrier and increased separation between relatives.', 'It gave governments a way to halt all contact between citizens.', 'It changed the name of the barrier without affecting travel.', 'Consider what the Wall stood for and what crossing meant to people.'],
        ['What did the economic weakness of the USSR mean when it faced competition with the USA near the end?', 'The USSR could no longer keep up with its rival as control of Eastern Europe was also weakening.', 'The USSR could compete more easily by expanding control in Eastern Europe.', 'The two powers gained equal strength and returned to wartime cooperation.', 'The Soviet economy became stronger when communist governments collapsed.', 'The closing section combines economic and political pressures.'],
        ['Which sequence follows the closing timeline rather than treating all three changes as one event?', 'Cold War end declaration in 1989, German reunification in 1990, Soviet dissolution in 1991', 'Soviet dissolution in 1989, wall construction in 1990, Cuban Missile Crisis in 1991', 'German reunification in 1989, Soviet dissolution in 1990, wall opening in 1991', 'All three occurred at the meeting in December 1989.', 'Start with the leaders’ declaration and end with the dissolution.'],
        ['What gives the strongest evidence that the rivalry did not end for only one reason?', 'Reform and protest weakened political control, the Soviet economy struggled, and negotiation helped end confrontation.', 'A single successful space mission ended the rivalry at once.', 'The Wall fell because the USSR gained stronger control over all neighbouring countries.', 'Only an economic rivalry existed, and people’s demands for travel played no part.', 'Use examples of both political change and economic pressure.']
    ];

    const jeopardy = [
        ['What three kinds of strength distinguish a superpower in the lesson?', 'Military strength, a strong economy and global influence.'],
        ['What mattered more than shared beliefs in keeping the USA and USSR on the same side during World War II?', 'They had common enemies to defeat.'],
        ['What did the two states want to do with their power after the war?', 'They wanted to extend their influence worldwide and outdo each other.'],
        ['If a source describes tension but no US–Soviet battlefield combat, which comparison explains the term used for the conflict?', 'It was “cold” because the rivalry did not turn into direct fighting between the two superpowers, as a hot war would.'],
        ['Give one way a country could participate in the rivalry without attacking the other superpower.', 'For example, build weapons, promote an ideology or persuade other countries to align with it.'],
        ['What two names did the presentation give the worldwide divisions, and who led them?', 'The Western Bloc aligned with the USA, and the Eastern Bloc aligned with the USSR.'],
        ['If a cartoon makes two figures represent countries, what should you interpret after identifying them?', 'The opinion or message the artist conveys about their relationship in its historical context.'],
        ['How does the early date for US atomic use differ from the date given for Soviet nuclear development?', 'The USA used the atomic bomb in 1945. The USSR had developed nuclear weapons by 1949.'],
        ['Why did a potential response matter to a country considering making the first nuclear attack?', 'In the idea of Mutual Assured Destruction, the other power could retaliate with equal or greater force and both sides could be destroyed.'],
        ['How can a weapons stockpile change what a government can spend on other priorities?', 'Paying for weapons can leave less money available for development.'],
        ['Why did the public danger of the arms race extend beyond the two countries’ own populations?', 'The presentation describes the threat of global destruction from the stockpiles.'],
        ['What contrast between international business links and everyday life helped create conditions for Cuba’s revolution?', 'Cuba had strong economic ties with the USA, but many Cubans remained poor and unhappy.'],
        ['What changed politically in Cuba in 1959?', 'Castro and Guevara led a revolution that overthrew Batista. Castro introduced socialist policies.'],
        ['What two sorts of US concern did Castro’s policies raise?', 'The USA worried about the spread of communism nearby and losing economic control over Cuban resources.'],
        ['Who did the USA support in 1961, and what did that group want to achieve?', 'It backed Cuban exiles who wanted to remove Castro from power.'],
        ['What gap between the invasion’s goal and its actual result strengthened Castro?', 'The invaders aimed to remove him, but they failed quickly against prepared defenders and he became stronger politically.'],
        ['What led Castro to request protection, and what support did the USSR offer?', 'Castro feared another attack after the Bay of Pigs. The USSR offered military aid and economic support.'],
        ['How did the source’s distance from Florida help explain why the events of 1962 concerned the USA?', 'Cuba was close to Florida, and missiles based there could reach major US cities within minutes.'],
        ['How did the action Kennedy demanded differ from what the blockade could do?', 'He demanded removal of the missiles already in Cuba. The blockade was intended to prevent more weapons reaching the island.'],
        ['What two risks were lowered by the promises to remove missiles and to avoid an invasion?', 'The immediate nuclear threat to the USA was reduced and Cuba gained a US promise against invasion.'],
        ['Which earlier fear made the confrontation off Cuba particularly dangerous in the lesson?', 'Both sides feared a nuclear conflict could cause destruction and deaths around the world.'],
        ['Which country led early rocket and space technology, and what launch demonstrated that in 1957?', 'The USSR, which launched the first satellite into space.'],
        ['What scientific question was Laika’s flight meant to help answer?', 'How travel in space affects living organisms.'],
        ['What did the first safe return by a human add to the earlier Soviet experiments?', 'Gagarin’s flight and safe return demonstrated a human milestone and pushed the contest towards human space exploration.'],
        ['Which crew members were named on the Moon-landing slide in addition to Armstrong?', 'Buzz Aldrin and Michael Collins.'],
        ['How many calendar years separate the first satellite launch and the Apollo 11 landing in the presentation?', 'Twelve years, from 1957 to 1969.'],
        ['Why did Soviet success in space affect the relationship even though the Space Race was peaceful?', 'It demonstrated scientific and technological strength, increasing competitive pressure on the USA without direct fighting.'],
        ['What were the political systems associated with West and East Germany, and how did they reflect Cold War rivalry?', 'The West was capitalist and the East communist. Each followed the system of the power or powers controlling it.'],
        ['Over what period and in what direction does the lesson report that more than three million people moved?', 'Between 1946 and 1961, more than three million people left East Germany for the West.'],
        ['What does the scale of pre-wall emigration help explain about the difference in living conditions?', 'The lesson says people left for a better life in the West, highlighting differences in conditions between East and West.'],
        ['What personal and ideological effects can you separate when explaining the Wall?', 'Families and friends were separated, and the Wall also became a symbol of the split between communism and capitalism.'],
        ['In the Berlin confrontation described, which forces faced one another?', 'American and Soviet tanks.'],
        ['Which aspect of the Wall would someone use to support the American view that it restricted freedom?', 'People could no longer cross freely to work or visit family and friends.'],
        ['What two problems or aims did the two reforms announced by Gorbachev address?', 'Perestroika aimed to restructure the weak economy. Glasnost introduced openness and greater freedom of speech.'],
        ['How did dissent over travel affect the position of the East German leadership?', 'Mass demonstrations weakened the government’s control and led to the resignation of Erich Honecker.'],
        ['What would you put between the official’s mistaken announcement and the guards opening the gates on a timeline?', 'Thousands of people rushed to the border expecting to cross.'],
        ['What two actions of ordinary Berliners show how they responded once the gates were open?', 'They crossed and celebrated together, and some began taking down parts of the Wall.'],
        ['What happened to the East German government in the period between the opening and German reunification?', 'It lost control and collapsed.'],
        ['According to the closing timeline, how do the event in December 1989 and the one in 1991 differ?', 'Bush and Gorbachev declared the Cold War over in 1989. The Soviet Union dissolved in 1991.'],
        ['What was Gorbachev trying to preserve, and what did the dissolution bring to an end within the USSR?', 'He tried to preserve the communist system. Its rule in the USSR ended when the Soviet Union dissolved.']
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
