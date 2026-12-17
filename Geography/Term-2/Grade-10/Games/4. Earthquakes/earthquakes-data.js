window.MayGrade10Term2Earthquakes = (() => {
    const definitions = [
        ['Earthquake', 'Ground shaking caused by a sudden release of energy in Earth’s crust.'],
        ['Focus', 'The point inside Earth where an earthquake begins. It is also called the hypocentre.'],
        ['Epicentre', 'The point on Earth’s surface directly above an earthquake’s focus.'],
        ['Seismic waves', 'Waves that carry energy away from an earthquake and cause shaking.'],
        ['Primary waves', 'The fastest seismic waves, which can travel through solids and liquids.'],
        ['Secondary waves', 'Seismic waves slower than primary waves that travel through solids only.'],
        ['Surface waves', 'Seismic waves travelling along Earth’s surface that the lesson associates with the most damage.'],
        ['Magnitude', 'A measure of the size of an earthquake at its source.'],
        ['Richter scale', 'A logarithmic magnitude scale based on the amplitude of seismic waves.'],
        ['Moment Magnitude Scale', 'A scale for estimating earthquake size from factors including fault size and how far the fault moves.'],
        ['Mercalli Intensity Scale', 'A twelve-level scale based on how an earthquake is felt and the effects it has at a given location.'],
        ['Seismograph', 'An instrument that detects and records seismic waves.'],
        ['Seismogram', 'The trace made when an instrument records seismic waves over time.'],
        ['Dilatancy', 'The theory that rocks can develop cracks and expand under stress before they break.'],
        ['Foreshock', 'A smaller earthquake that happens before a larger one in the same sequence.'],
        ['Tsunami', 'A series of large sea waves caused by a disturbance such as an undersea earthquake, volcanic eruption or landslide.'],
        ['Early warning system', 'A system that detects the start of a hazardous event and can send alerts ahead of some of its effects.'],
        ['Vulnerability', 'How susceptible people and settlements are to harm from a hazard.'],
        ['Population density', 'The number of people living in a given area.'],
        ['Preparedness', 'Steps taken in advance of a hazard, such as building awareness and planning evacuation.']
    ];

    const terms = [
        ['Pressure build-up', 'What takes place along a fault before the sudden release described on the causes slide?'],
        ['Mining and dams', 'Which two human activities does the lesson name as possible earthquake triggers?'],
        ['Amplitude', 'What word describes the wave size used in the Richter measurement?'],
        ['Logarithmic', 'Which structure describes the Richter scale when each whole-number step represents a tenfold change in wave amplitude?'],
        ['MMS', 'Which initials does the PDF give for the scale preferred for very large earthquakes?'],
        ['XII', 'What Roman numeral marks the destruction end of the Mercalli scale?'],
        ['Animal behaviour', 'Which possible clue does the lesson link to animals sensing vibrations or changes in gases?'],
        ['Groundwater levels', 'Which possible change beneath the surface involves whether underground water rises or falls as rock expands?'],
        ['Electrical properties', 'Which property of a rock may change as it cracks under stress, alongside changes in groundwater?'],
        ['Radon', 'Which gas does the PDF describe as a possible sign of crustal stress when its level increases in soil or water?'],
        ['GPS', 'Which tool does the lesson name for measuring movement along a fault from repeated position readings?'],
        ['Pacific Ring of Fire', 'What is the named zone of frequent earthquakes around much of the Pacific?'],
        ['Mid-ocean ridges', 'Which kind of underwater feature is listed as a major earthquake zone alongside the Ring of Fire and fault zones?'],
        ['Gas lines', 'Which damaged pipes can help explain a fire after ground shaking?'],
        ['Communication', 'The earthquake effects slide groups water and electricity with what other service that can be disrupted?'],
        ['Ports', 'Which coastal facilities used by vessels does the tsunami effects slide list as vulnerable to damage?'],
        ['Tourism', 'Besides fishing, which industry linked to trips and visitors can suffer from a tsunami?'],
        ['Portable equipment', 'Which item in the management slide is useful because responders can take it into a disaster area?'],
        ['Strong foundations', 'Which parts at the base of a building are highlighted for helping reduce shaking damage?'],
        ['Elevation', 'Which physical factor besides coastal location is listed under tsunami vulnerability and describes height above sea level?']
    ];

    const spinChoice = [
        ['Which sequence connects tectonic movement to the shaking people experience?', 'Pressure builds, energy is released, and seismic waves spread', 'Energy is released, the waves stop, and pressure begins to build', 'Surface shaking begins, the fault becomes still, and energy starts to gather', 'Sea waves flood the coast, and pressure along a fault always follows'],
        ['The focus in a cross-section is 12 km below the epicentre. How far vertically below the surface is the source in this diagram?', '12 km', '6 km', '24 km', '0 km'],
        ['A ray in a lesson diagram crosses from solid rock into liquid. Which wave type in the comparison could continue through both?', 'Primary wave', 'Secondary wave', 'A wave identified by its inability to pass through liquids', 'A wave confined to the ground surface'],
        ['A station receives P-waves and S-waves from the same earthquake. Which label belongs on the earlier arrival?', 'P-wave', 'S-wave', 'Mercalli intensity', 'Surface damage'],
        ['Which Mercalli observation matches the low end marked I?', 'The earthquake was not felt there', 'Only a GPS shift was measured', 'Severe destruction is evident across the area', 'The wave amplitude rose by a factor of ten'],
        ['Two earthquakes are compared on the Richter scale. Their readings differ by one whole point. How do the recorded wave amplitudes compare?', 'The higher reading corresponds to ten times the amplitude', 'The higher reading corresponds to twice the amplitude', 'The amplitudes are the same and only local damage changes', 'The higher reading corresponds to a hundred times the amplitude'],
        ['Which column should a worksheet add if it has a fault-size entry but lacks the other input described for moment magnitude?', 'Distance the fault moved', 'Time taken for residents to evacuate', 'Elevation of the nearest coastal town', 'Number of streets that lost power'],
        ['Why can two towns report different Mercalli intensities from one earthquake?', 'The shaking and damage experienced can vary by location', 'Each town is measuring a different earthquake at the source', 'The event must have acquired a new focus under each town', 'The Roman numerals increase whenever someone moves a recorder'],
        ['Which pair separates a commonly used recorder from the output it produces?', 'Seismograph and seismogram', 'Seismogram and seismograph', 'GPS and radon', 'Mercalli rating and focus'],
        ['Which reading could accompany expanding cracks under the dilatancy theory?', 'A change in the electrical properties of the rocks', 'A fixed earthquake magnitude already calculated for tomorrow', 'A permanent end to plate movement', 'A mandatory seawater warning for every inland settlement'],
        ['A team repeats GPS measurements on opposite sides of a fault. What is it primarily measuring?', 'Rock displacement', 'Radon concentration', 'Shaking intensity reported by people', 'The elevation of a tsunami wave'],
        ['Which observation would make unusual animal behaviour an unreliable warning by itself?', 'It can occur without a major earthquake following', 'It gives the exact time of every earthquake', 'It always coincides with a foreshock of known magnitude', 'It shows the size of the rupture and the displacement directly'],
        ['Which event pair illustrates a foreshock in hindsight?', 'A small earthquake followed by a larger one in the sequence', 'A major earthquake followed by a smaller one', 'Ground cracking followed by a GPS survey, with no recorded earthquakes', 'An earthquake followed by a recorded sea wave rather than another earthquake'],
        ['Which report describes a secondary effect of earthquake damage?', 'A fire starts after gas and electricity infrastructure breaks', 'The first ground vibration passes a recorder', 'Energy starts to spread outward from the focus', 'The epicentre is plotted on the surface map'],
        ['Which set contains only possible tsunami triggers listed in the PDF?', 'Undersea earthquakes, volcanic eruptions and landslides', 'Undersea earthquakes, seismograms and foreshocks', 'Building collapse, rising population density and landslides', 'Heavy traffic, electricity disruption and eruptions'],
        ['A report describes flooded coastal homes and casualties by drowning. Which main impact should head that report?', 'Large sea waves causing coastal flooding', 'Buildings collapsing solely from ground shaking', 'A change in wave amplitude on a drum recorder', 'Pressure building under a fault before rupture'],
        ['Two settlements have similar buildings and similar shaking. What could increase the number of people harmed in one settlement?', 'More people living in the same affected area', 'Both places having the same type of warning system', 'Fewer people being exposed to the shaking', 'Both places having the same average population density'],
        ['Two neighbourhoods have equal population and similar shaking. Which intervention directly reduces the chance of structural damage?', 'Improve foundations and use flexible construction materials', 'Issue a stronger magnitude reading for the same earthquake', 'Take a survey of unusual animal behaviour', 'Use a higher number for all reported Mercalli ratings'],
        ['What does the world map help explain when earthquakes form belts rather than an evenly spread pattern?', 'Many earthquakes are associated with plate boundaries', 'Every earthquake begins at the same surface point', 'Strong shaking only occurs at high coastal elevations', 'Every fault runs through the same plate’s centre'],
        ['Which resource would be most directly relevant to the difference between a prepared and an unprepared coastal settlement in the comparison table?', 'A plan for evacuation', 'A list of past P-wave arrival speeds only', 'A single picture of an old collapsed road', 'A magnitude reading from an unrelated earthquake']
    ];

    const trueFalse = [
        ['Both fault movement and volcanic activity are listed as possible causes of earthquakes.', true, 'The lesson names movement along faults as common and includes volcanic activity among the other possible causes.'],
        ['The hypocentre is located on the ground surface.', false, 'The hypocentre, or focus, is inside Earth. The surface point above it is the epicentre.'],
        ['A diagram can show seismic waves spreading outward from the source.', true, 'The source diagram depicts energy travelling away from the focus.'],
        ['Secondary waves travel faster than primary waves in the comparison.', false, 'Primary waves are listed as fastest. Secondary waves are slower.'],
        ['The lesson associates surface waves with the most damage.', true, 'The wave slide singles out surface waves for their damaging effects.'],
        ['A Richter reading is a description of the visible damage to a particular building.', false, 'Richter measures earthquake magnitude using wave amplitude. Mercalli describes local effects.'],
        ['The PDF describes moment magnitude as more accurate especially for large earthquakes.', true, 'It includes the size of the fault and the amount of movement in its measurement.'],
        ['The Mercalli scale has to be based on the size of the fault rupture.', false, 'Mercalli describes local effects. Fault size is used for moment magnitude.'],
        ['A record from a seismograph can help scientists determine location as well as magnitude.', true, 'The lesson lists both as uses of the seismic recording.'],
        ['The theory of dilatancy says rock under stress stays free of cracks until the main break.', false, 'It suggests cracks can form and the rock can expand before the main break.'],
        ['Radon can be investigated in water as well as in soil.', true, 'The PDF describes elevated readings in either as a possible clue about stress.'],
        ['A major earthquake always has a foreshock.', false, 'The lesson explicitly states that some earthquakes have no foreshock.'],
        ['Road and bridge damage can contribute to disruption even for people whose homes stay standing.', true, 'Earthquakes can damage transport infrastructure and interrupt everyday access.'],
        ['The tsunami comparison describes it principally as ground shaking with no coastal flooding.', false, 'It describes large sea waves that can flood the coast.'],
        ['Damage to the fishing industry can result from a tsunami.', true, 'The tsunami effects include harm to fishing, ports and tourism.'],
        ['The lesson presents earthquake warning as a guarantee that a city will have plenty of time to act.', false, 'Earthquakes usually offer little or no warning, even where systems detect early motion.'],
        ['Increased awareness is included because it can reduce panic during an emergency.', true, 'Education and awareness are listed as approaches to earthquake management.'],
        ['The vulnerability comparison gives the same risk from tsunami flooding to every coastal elevation.', false, 'It lists elevation as important, with particularly severe effects possible on low-lying coasts.'],
        ['Fault zones are included among places more vulnerable to earthquake damage.', true, 'The vulnerability slide names their location as a factor.'],
        ['All of the global earthquake zones listed in the PDF are on land.', false, 'The global distribution includes mid-ocean ridges.']
    ];
    const sections = [
        {
            title: 'Earthquake Origins and Waves',
            memory: [
                ['Plate motion', 'Can build stress in the crust along faults'],
                ['Sudden energy release', 'Starts the shaking process'],
                ['Focus', 'Underground starting point of an earthquake'],
                ['Epicentre', 'Surface point directly over the source'],
                ['P-waves', 'Arrive first and can pass through liquid'],
                ['S-waves', 'Slower waves restricted to solids'],
                ['Surface waves', 'Associated with the strongest damage in the lesson'],
                ['Human-induced shaking', 'Possible in connection with mining or dams']
            ],
            drag: [
                ['First wave to reach a distant station', 'Primary wave'],
                ['Interior wave that stops at liquid material', 'Secondary wave'],
                ['Point where the underground rupture starts', 'Hypocentre'],
                ['Most damaging wave type at ground level', 'Surface wave']
            ],
            snake: [
                ['Seismic rings in a block diagram are centred at a point inside Earth. Where should an epicentre marker be placed?', 'On the surface vertically above that point', 'At another underground point on the edge of a ring', 'At the far end of the fault line regardless of depth', 'Anywhere along the same surface contour'],
                ['In one drawing the earthquake starts deep underground and in another it begins closer to the ground. Both sources lie under the same surface spot. Which marker would stay in the same place?', 'The epicentre marker', 'The focus marker', 'The marker for the source depth', 'The marker at the origin of the underground waves'],
                ['What does the spread of waves mean for an area that lies outside the point where the shaking began?', 'Energy from the original event can reach and shake that area', 'The area must begin a separate earthquake before it can shake', 'The earthquake’s focus instantly moves to that area', 'The original waves remain fixed at the source'],
                ['A diagram has a solid-only path and a path that also crosses liquid. Which result would match the properties of S-waves?', 'They can take the solid-only path but cannot continue through the liquid', 'They can take either path just as easily', 'They can use only the liquid part of either path', 'They always travel only on the ground surface'],
                ['At one station a wave arrives 8 seconds after release and another arrives 14 seconds after release. If the two arrivals are primary and secondary waves, how long after the first does the second arrive?', '6 seconds', '8 seconds', '14 seconds', '22 seconds'],
                ['A tremor happens near a mine. Which conclusion uses the PDF’s list of causes carefully?', 'Mining is a possible trigger worth investigating', 'Every tremor near a mine must be caused by the mine', 'Human activity cannot ever have a role', 'The tremor confirms a tsunami happened first'],
                ['Which location would fit one of the regular earthquake zones described in the PDF even though it is not beside a town or on exposed land?', 'A mid-ocean ridge', 'An inland electrical substation', 'A foundation beneath a city library', 'A survey office using GPS']
            ]
        },
        {
            title: 'Recording and Measuring Earthquakes',
            memory: [
                ['Richter scale', 'Magnitude derived from the size of waves on the record'],
                ['Moment magnitude', 'Uses the size of the ruptured fault and the amount of slip'],
                ['Mercalli intensity', 'How strongly the event was felt and what it did locally'],
                ['Seismograph', 'The measuring instrument'],
                ['Seismogram', 'The waveform produced by the measuring instrument'],
                ['Mercalli I', 'The level where shaking was not felt'],
                ['Mercalli XII', 'The destruction end of the intensity scale'],
                ['One Richter unit', 'A tenfold difference in wave amplitude']
            ],
            drag: [
                ['Calculate from measured seismic amplitude', 'Richter magnitude'],
                ['Use fault dimensions and movement for a large event', 'Moment magnitude'],
                ['Assess what people felt and what was damaged', 'Mercalli intensity'],
                ['Read the line that shows wave motion over time', 'Seismogram']
            ],
            snake: [
                ['Two reporters rate the same earthquake differently. One interviewed residents and the other measured wave size. What could explain their different descriptions?', 'They are reporting different kinds of measurements', 'Both must have interviewed the same residents', 'Whichever report uses Roman numerals always describes wave amplitude', 'The earthquake must have started at two different points'],
                ['A printed wave trace is passed to a class after the machine has been put away. What can students still use from the recording process?', 'The seismogram', 'The seismograph itself', 'The Mercalli scale as an instrument', 'The fault plane on which the instrument moves'],
                ['Two seismogram traces have different peak heights, but the vertical scales are missing. What should a learner check before using them in a Richter comparison?', 'Whether the peaks are measured using the same amplitude scale', 'Whether the traces have identical start times on the page', 'Whether both printouts fit in the same folder', 'Whether both earthquake zones share the same number of residents'],
                ['A chart shows a recorded amplitude multiplied by ten, then multiplied by ten again. What is the final factor compared with the first amplitude?', 'One hundred', 'Twenty', 'Two', 'One thousand'],
                ['A building inspector labels a neighbourhood’s shaking using a Roman numeral. Which evidence should the inspector prioritise?', 'Reports of shaking and the observed damage there', 'The water level measured in an unrelated well', 'The number of years since the town was founded', 'The size of the fault somewhere else'],
                ['Fault maps give the same rupture size for two events but different amounts of slip. Why could the moment magnitude estimates differ?', 'The amount of movement is also part of the estimate', 'The scale uses only the number of eyewitness reports', 'The estimate is fixed whenever the fault areas match', 'Only the coastal elevation changes moment magnitude'],
                ['A recorder is working, but the display is showing no larger waves at one moment than just before it. Which conclusion is safest for a learner reading this trace?', 'The trace is evidence about motion over the period recorded', 'This proves no earthquake can ever happen there', 'The instrument can now calculate a settlement’s tsunami evacuation time', 'The trace alone gives a full account of the damage to every building']
            ]
        },
        {
            title: 'Possible Signs and Preparedness',
            memory: [
                ['Unusual animal movement', 'A possible clue that has limited reliability'],
                ['Dilatancy', 'Stressed rock develops cracks and expands'],
                ['Radon emissions', 'Possible change in gas released by stressed rocks'],
                ['Electrical readings', 'A property to compare before and after cracks develop'],
                ['GPS monitoring', 'Tracks changes in position along faults'],
                ['Foreshocks', 'Small earthquakes that can precede a major one'],
                ['Public education', 'Can reduce panic and improve readiness'],
                ['Flexible building materials', 'A construction choice meant to reduce damage']
            ],
            drag: [
                ['Repeat location readings across a fault', 'GPS displacement monitoring'],
                ['Measure changes in gas in soil or water', 'Radon monitoring'],
                ['Watch for small quakes before a larger event', 'Foreshock observation'],
                ['Check water levels as stressed rock develops cracks', 'A test related to dilatancy']
            ],
            snake: [
                ['A scientist investigates electrical changes in a sample while increasing stress. Which observation would link the readings to dilatancy?', 'Cracks develop and the sample expands', 'Its height relative to the ocean never changes', 'Its foundation is made more flexible', 'A radar warning names a coastal fishing port'],
                ['Radon readings rise in one area. Which entry would make a useful comparison for judging whether something changed?', 'Earlier measurements made in the same area', 'The Roman numeral for a distant town’s shaking', 'The total number of buildings on another coast', 'The colour of the recorder used to log waves'],
                ['Two GPS marks are installed on opposite sides of a fault. What would an increase in their relative movement suggest in the PDF?', 'Stress might be building in the crust', 'The exact time of the next major earthquake is known', 'The next magnitude reading will always be unchanged', 'Tsunami flooding has been measured directly'],
                ['Residents report unusual animal actions. What response could use the observation without treating it as a guaranteed prediction?', 'Compare it with other monitoring information', 'Announce an exact earthquake time from the behaviour alone', 'Treat every movement as a large quake already detected', 'Replace seismographs and other observations with animal reports'],
                ['An earthquake occurs without small preceding shocks. Which planning assumption would have failed?', 'A major event must always announce itself with foreshocks', 'The ground can shake when energy is released', 'A settlement can prepare even in the absence of an alert', 'People can be trained to react more calmly'],
                ['Which training result would show why the school includes earthquake awareness?', 'Learners know the plan and can act with less panic', 'Learners know that every earthquake can be predicted exactly', 'The training changes the source magnitude measured for the same quake', 'The training prevents every fault from moving'],
                ['Road damage makes a large fixed unit hard to reach after shaking. Which approach from the PDF is aimed at taking useful tools to the affected area?', 'Using portable equipment', 'Assigning a higher Richter value', 'Installing a tide gauge far from the coast', 'Rechecking the Roman numeral used for local intensity']
            ]
        },
        {
            title: 'Impacts and Vulnerable Settlements',
            memory: [
                ['Ground shaking', 'Can collapse structures and cause injuries'],
                ['Damaged gas and power lines', 'Can lead to fires after shaking'],
                ['Service interruption', 'Loss of water, electricity or communication'],
                ['Tsunami waves', 'Can flood coastal settlements'],
                ['Drowning', 'Main cause of death in the tsunami comparison'],
                ['Port damage', 'A coastal impact that can interrupt fishing and shipping'],
                ['Low coastal elevation', 'Increases exposure to flooding in the lesson'],
                ['High population density', 'Puts more people in the affected area']
            ],
            drag: [
                ['Falling walls after intense shaking', 'Direct impact on people during an earthquake'],
                ['Power and water stop after infrastructure is damaged', 'Disruption of services'],
                ['Water covers low-lying houses near the shore', 'Tsunami impact on settlements'],
                ['Warnings and evacuation plans are already in place', 'Preparedness that can reduce vulnerability']
            ],
            snake: [
                ['A hospital building remains intact, but its water supply and phones fail following an earthquake. What impact was still serious for the hospital?', 'Disruption of essential services', 'Direct collapse of the hospital', 'Formation of the earthquake focus under the hospital', 'Increased height of the coastal land'],
                ['A fishing village loses its port structures while some homes inland stay dry. What type of effect should be counted in addition to house damage?', 'Damage to infrastructure supporting fishing', 'A change in the earthquake’s underground starting point', 'A new wave appearing on an old seismic recording', 'A change in the density of crustal rock'],
                ['Two coastal communities are equally close to the sea, but one lies much lower. What added factor puts it at greater risk in the PDF’s comparison?', 'Its lower elevation', 'Its distance from any high school', 'Its use of the same warning system as its neighbour', 'Its location on the same coast'],
                ['Two towns receive the same early alert. Only one has practised its evacuation plan. Which advantage is likely to matter after the alert?', 'Residents in the practised town are more likely to know how to respond', 'The alert stops the waves from forming there', 'The practised town will have a smaller earthquake magnitude', 'Both towns become equally prepared because a message arrived'],
                ['A district’s population remains constant while it spreads across a bigger area. What factor decreases if the new distribution is more spread out?', 'Population density', 'The distance from Earth’s surface to every focus', 'The number of possible earthquake causes', 'The elevation of the entire district'],
                ['A coastal evacuation point is as low as the houses it serves. Which change follows from the lesson’s vulnerability comparison?', 'Choose a destination at higher elevation for the flood evacuation plan', 'Place the destination nearer the shore to match the reports of stronger flooding', 'Use the same low point and raise the earthquake’s magnitude rating', 'Move the emergency equipment into the harbour and leave the plan unchanged'],
                ['A country improves its warning coverage, but many buildings are still weak. Which problem requires a different measure from improved alerts?', 'The risk that weak structures will fail in strong shaking', 'The need to deliver warning messages to more people', 'The number of places connected to the detection system', 'The speed at which the original seismic waves travel']
            ]
        }
    ];

    const millionaire = [
        ['One recording marks the start of shaking and a diagram shows where energy was first released. Which event set the ground shaking in motion?', 'The sudden release of built-up energy at the source', 'The plotting of a point on a map after the event', 'The filling out of a damage questionnaire', 'The issue of a Roman numeral for observed intensity', 'Follow the event itself, before any record or report is made.'],
        ['A cross-section shows two separate events whose foci lie at different depths under one town. What does this show about an epicentre by itself?', 'It does not tell you how deep the source is', 'It always places the source exactly one kilometre below the surface', 'It gives the source’s total magnitude', 'It records the travel time of every wave', 'The same surface position can have more than one point directly below it.'],
        ['An earthquake diagram shows energy leaving the focus and reaching a house at ground level. Which arrows are most relevant to explaining why the house shakes?', 'Arrows representing seismic waves travelling from the source', 'Arrows showing the position of the house on a street map', 'Arrows measuring changes in sea level at a port', 'Arrows representing a plotted evacuation route', 'The cause travels away from the underground starting point.'],
        ['Which change could plausibly cause two interior wave paths to differ even if they began at the same source?', 'A liquid section allows P-waves through but blocks S-waves', 'A liquid section blocks both wave types in the same way', 'A solid section blocks primary waves while allowing secondary waves through', 'The wave types change their names when they cross the epicentre', 'Recall which materials each wave type can pass through.'],
        ['A report explains why a station received a signal early. A second report explains why the surface was badly damaged. Which wave labels fit those two explanations in order?', 'Primary waves and surface waves', 'Surface waves and primary waves', 'Secondary waves and primary waves', 'Surface waves and secondary waves', 'The fastest waves and the most damaging waves need separate labels.'],
        ['Which conclusion follows from two wave arrivals 5 and 9 seconds after the same release, if both travelled the same distance through solid rock?', 'The first recorded wave travelled the distance in less time', 'The second wave must have set out before the release', 'Both waves travelled at the same speed because they started together', 'The interval equals the local Mercalli intensity', 'Compare the two travel times without confusing them with intensity.'],
        ['A learner finds a newspaper’s Richter number and a building inspection’s Mercalli numeral in accounts of one event. Which interpretation is correct?', 'One describes earthquake size and the other describes effects at a location', 'Both describe the same local damage rating', 'Both estimate the time of the next shock', 'One gives the source depth and the other gives the length of a fault', 'The two scales use different information.'],
        ['An exercise says a recorded seismic amplitude is 1,000 times a reference amplitude. In a tenfold scale, how many whole-number steps are needed to reach it?', 'Three', 'Two', 'Four', 'Ten', 'Multiply by ten repeatedly until the factor reaches 1,000.'],
        ['A brief gives a damage rating of IX and calls it the preferred magnitude for a very large earthquake. Which correction fits both parts of the lesson?', 'Keep IX as a local intensity rating and use moment magnitude for the large earthquake’s size', 'Keep IX as moment magnitude and replace the damage rating with an evacuation time', 'Treat IX as a measure of source depth and put building damage on the Richter scale', 'Classify the event using IX as an exact count of waves reaching a station', 'The Roman numeral describes local effects. The lesson recommends a source measure for large events.'],
        ['A map needs to show how reports of one earthquake vary between neighbourhoods without suggesting there were several events. Where should the neighbourhood ratings go?', 'Beside the places where each group of people reported shaking or damage', 'All at the epicentre regardless of where the reports came from', 'In a column giving the size of a separate rupture beneath each inspected building', 'In the legend as ratings that apply equally to every neighbourhood', 'Keep the observations with the locations where the effects were experienced.'],
        ['The scale endpoints for I and XII are printed, but the observations have been removed. Which example belongs nearest the XII end?', 'Widespread destruction', 'No one felt any shaking', 'A small GPS change with no reported effects', 'A wave detector was installed before the event', 'The highest numeral represents the most severe local effects.'],
        ['A technician confirms the recording instrument moved during a shock. What would scientists ask to see in order to examine the shape and timing of the waves later?', 'The saved seismogram', 'A sample of radon in soil', 'A map of future building plans', 'A single eyewitness’s Mercalli numeral', 'Choose the record that contains the time-varying trace.'],
        ['A disaster report claims that more damage in one town proves the event released more energy there than elsewhere. Which revision is justified?', 'The damage supports a higher local intensity there for the same earthquake', 'Damage creates a second earthquake source under that town', 'Every town calculates a different source magnitude from the condition of its roads', 'The town must change from a fault zone into a coastal zone', 'Separate the event at its source from what was experienced locally.'],
        ['Under the dilatancy theory, which order should a diagram show?', 'Stress, development of cracks and expansion, then the main break', 'Main break, elimination of all stress, then uninterrupted rock expansion forever', 'Groundwater recording, a change in coastal elevation, and then no change to the rock', 'Wave recording, simultaneous closure of all cracks, then first application of stress', 'The theory concerns changes before the main break.'],
        ['An increase in radon and movement measured by GPS are reported together. What should the geographer avoid claiming?', 'The observations reveal the exact time of the next major earthquake', 'The observations are relevant to monitoring possible stress', 'The two methods look at different signs', 'The observations are worth investigating alongside other evidence', 'The lesson treats these indicators as possible signs.'],
        ['Two researchers each look for possible early signs. One tracks wells and electrical readings. What different evidence could the other collect using a receiver that repeats precise location measurements?', 'Displacement along a fault', 'An intensity survey of people after an earthquake', 'The number of injuries from flooding', 'The sensitivity of animals to changes in their surroundings', 'The lesson shows how GPS measures positional change.'],
        ['A small earthquake made a recorder move. Much later a major quake follows in the same sequence. Why is the earlier event easier to classify now than it was immediately?', 'It can now be connected to a known larger event that followed', 'The earlier event has changed from an earthquake into a tsunami', 'An instrument cannot detect small events as they happen', 'The earlier event is now larger than the main event by definition', 'The label depends on a relationship in time.'],
        ['Which monitoring observation belongs on the possible warning-sign list rather than the earthquake-damage list?', 'A change in the level of underground water while rocks are under stress', 'Collapsed buildings after the shaking', 'A road closed because a bridge has broken', 'Communication networks failing in an affected town', 'Distinguish a possible precursor from a consequence.'],
        ['An alert system detects initial ground motion, and a hazard notice is sent out. Which statement best describes the timing of detection?', 'It identifies early movement in an event already under way', 'It confirms an exact origin time days before any movement', 'It prevents the crustal fault from moving at all', 'It waits for every collapsed building to be counted first', 'The management slide says the system detects ground movement early.'],
        ['A new fire is reported soon after shaking. Which pair of damaged utilities from the PDF should investigators check as possible sources?', 'Gas supply and electrical infrastructure', 'The coast’s elevation and the location of the epicentre', 'The GPS receiver and the seismogram paper', 'Port buildings and tourism brochures', 'Look for utilities that can ignite fires when damaged.'],
        ['A tsunami damages fishing wharves and seaside visitor facilities. Which entry shows the broader impact beyond damage to individual homes?', 'Losses to coastal industries', 'A change in the rupture’s magnitude', 'A new number of plate boundaries', 'Accelerated speed of P-waves', 'The effects slide includes fishing and tourism as well as settlement destruction.'],
        ['An offshore event is followed by large waves at the coast. What distinguishes the direct impact of the original earthquake from the direct impact of the waves on homes?', 'The original event shakes the ground, while the waves can flood the homes', 'Both impacts are only a change of recorded amplitude', 'The sea waves damage homes only by a rise in wall flexibility', 'Ground shaking and incoming waves both affect only high inland slopes', 'Distinguish movement of the ground from movement of seawater.'],
        ['Two coastlines lie roughly the same distance from an offshore disturbance. One town is low-lying and the other is on higher ground. Which plan addresses the stronger flooding exposure in the low town?', 'Prioritise alerts and practised evacuation routes for residents on the low ground', 'Assume the two towns have identical exposure solely because both are coastal', 'Focus only on reporting the same magnitude for the whole offshore event', 'Replace evacuation planning with photographs of intact buildings', 'Both shoreline position and elevation matter in the comparison.'],
        ['Two equally dense neighbourhoods have the same warning coverage. One uses flexible materials and strong foundations. What difference could engineers expect in similar shaking?', 'The better-designed neighbourhood may experience less structural damage', 'The better design lowers the event magnitude at its source', 'Both neighbourhoods must experience identical building damage', 'The better design means none of the services can fail', 'Building quality remains important when the other factors are similar.'],
        ['The lesson discusses level of development. Which comparison is more useful than simply labelling the two countries?', 'Compare their building standards and the coverage of their warning systems', 'Compare only the total length of their country names', 'Compare the numbers of plate labels written on each map', 'Compare only the time the documents about them were printed', 'Use the resources and construction differences that explain vulnerability.'],
        ['A large quake affects a densely built town. Which two records would help explain severe losses using the vulnerability slide?', 'How many people were exposed and how well the buildings were designed', 'How many charts were printed and whether the town changed its name', 'The colour of the fault drawing and the size of the seismograph desk', 'The exact age of each modern map of the world', 'Consider who was in harm’s way and what protected them.'],
        ['Which conclusion follows from an area having a good evacuation plan and still being located in a fault zone?', 'Preparedness can lower vulnerability even where the hazard remains', 'The plan moves the fault away from the area', 'The area will never experience seismic waves', 'Every event that reaches the area will have a lower magnitude in the crust', 'Distinguish the physical hazard from the ability to respond.'],
        ['An emergency team wants to reduce the effect of the next disaster and deliver help after it. Which pair meets the two goals in that order?', 'Improve building design, then deploy portable equipment in the affected area', 'Calculate post-event damage, then ignore access to the affected area', 'Wait for a foreshock, then increase population density', 'Raise the recorded magnitude, then check animal behaviour only', 'Separate reducing damage beforehand from responding afterwards.'],
        ['How could learners check the PDF’s claim that earthquakes occur mainly along plate boundaries using a map?', 'Plot earthquake locations and compare their pattern with a map of plate edges', 'Compare the local weather with the colour of the scale', 'Look up the height of inland buildings and leave out earthquake locations', 'Plot only port towns and assume every one lies on a plate boundary', 'Look for where many epicentres group in relation to the plate map.'],
        ['A community uses several possible precursors and invests in warning and safer construction. Which statement describes a reasonable outcome?', 'It can improve readiness and reduce harm even though exact prediction remains uncertain', 'It eliminates the fault movement and guarantees no shaking', 'It turns every local damage assessment into the same number', 'Its instruments can now prevent any coastal flooding simply by recording it', 'Separate useful risk reduction from guarantees the lesson never makes.']
    ];

    const jeopardy = [
        ['Explain how rock movement along a fault can connect plate tectonics to the shaking felt at the surface.', 'Plate motion builds stress. Once rock moves or breaks along a fault, released energy travels as seismic waves that can reach the surface.'],
        ['Why does the lesson place mining, dams and volcanic activity in a separate part of the causes slide?', 'They are additional possible causes. The main tectonic explanation is the build-up and sudden release of stress along faults.'],
        ['A learner labels the start of an earthquake halfway between two cities on the surface map. What label can the map show there and what part of the source is still missing?', 'The surface point can be the epicentre. The location and depth of the underground focus need a cross-section or other source information.'],
        ['How would the two labels focus and epicentre move in a cross-section if the earthquake source moved south but stayed at the same depth?', 'The focus would move south under the surface and the epicentre would move south above it. Their vertical separation would stay the same.'],
        ['Why can one earthquake have one focus but produce shaking in several places?', 'The focus is where the event starts. Seismic waves travel outward from it, carrying energy to other places.'],
        ['If the fastest wave is received but a slower interior wave disappears at the start of a liquid layer, which two wave types fit the observations?', 'The faster wave can be a P-wave because it can pass through liquid. The missing slower wave can be an S-wave because it can travel only through solids.'],
        ['A seismogram labels an early P arrival and a later S arrival. What can be read directly from those labels without using any damage reports?', 'You can compare when each arrived and calculate the interval between the two arrivals.'],
        ['Why might the wave that first triggered a station’s equipment be different from the wave type implicated in the most damage?', 'Primary waves are fastest and can register first. The PDF associates surface waves with the most damaging shaking.'],
        ['What difference is there between the wave paths a P-wave can follow and the wave paths shown for surface waves?', 'P-waves can travel through solid and liquid materials within Earth. Surface waves travel along the surface, where they can cause substantial damage.'],
        ['How would you explain the direction of the wave rings on a quake cross-section drawn around a single underground point?', 'The rings spread outward because energy is released at the focus and moves away from it.'],
        ['Why can the map’s belts near plate edges guide an investigation without allowing you to state that every epicentre is on a plate boundary?', 'The PDF describes where earthquakes mainly occur. It also identifies other contributing activities, and a broad pattern does not fix the location of every event.'],
        ['Name one earthquake zone from the PDF defined by a broad belt and a second defined by underwater ridges.', 'The Pacific Ring of Fire is the named broad belt. Mid-ocean ridges form the underwater zone.'],
        ['Why would equal increases on a Richter number line be misleading if drawn as equal additions of amplitude?', 'The scale is logarithmic. Each one-unit increase multiplies amplitude by ten, so the absolute increase in amplitude changes from step to step.'],
        ['A learner multiplies an amplitude by ten to represent one Richter step and uses the same operation to claim there must be ten times as many damaged buildings. Explain the error.', 'The tenfold factor applies to recorded wave amplitude. Damage depends on local effects and vulnerability, and the scale gives no matching multiplier for damage.'],
        ['What would a scientific report lose if it gave the total movement along the fault but omitted the size of the rupture when discussing moment magnitude?', 'It would leave out the area or size of the fault that moved, a second factor the PDF says is part of estimating moment magnitude.'],
        ['Which detail would help choose between using a Mercalli intensity survey and using the moment magnitude method?', 'Choose Mercalli when describing observed local effects. Choose moment magnitude when the aim is to estimate source size using the rupture and its movement.'],
        ['What do Mercalli’s endpoints describe that the waveform on a seismogram does not show directly?', 'They describe what was experienced or damaged at a location, ranging from not felt to destruction. A trace shows recorded wave motion.'],
        ['How could the same magnitude be printed in two local reports even if one of them lists far more damage?', 'Both reports describe the same event at its source. Local intensity and observed damage can differ between places.'],
        ['What is the difference between storing a seismogram after an event and having a seismograph in a station?', 'Storing the seismogram preserves the record. The seismograph is the instrument that detects waves and produces that record.'],
        ['What kinds of data could an instrument help collect that an eyewitness survey alone cannot supply?', 'A seismic record shows the wave motion and timing. Scientists can use it to estimate magnitude and help locate the event.'],
        ['Why does the PDF give unusual behaviour an important qualification even when some animals appear to sense vibration or gas?', 'The changes are possible clues with limited reliability. They do not tell people with certainty that a major quake will follow.'],
        ['Explain why groundwater levels and the electrical behaviour of rock are listed together on the dilatancy slide.', 'Both can change as stress opens cracks and expands the rock. They are different observations related to the same proposed process.'],
        ['What makes radon monitoring and GPS monitoring complementary in an investigation of a fault?', 'Radon monitoring looks at a possible change in gas from rocks. GPS measures the actual change in position along the fault.'],
        ['What information about the order of events would be missing if a record called an isolated small quake a confirmed foreshock immediately?', 'Confirmation that a larger earthquake followed the small one as part of the sequence.'],
        ['Why would using “no foreshocks detected” to cancel all emergency preparation be an unsafe inference from the lesson?', 'Not all earthquakes have foreshocks, so there can still be a major event without that warning sign.'],
        ['Distinguish a hint of future stress release from a record that shows ground motion has already begun, using one example of each.', 'A changed radon or GPS reading is a possible precursor. A seismogram showing waves already arriving records motion from an event under way.'],
        ['How can a warning system help even though the comparison says an earthquake often gives little or no warning time?', 'It can detect initial motion and alert some people ahead of some effects, even though the possible time to respond may be short.'],
        ['Describe a chain linking a broken utility after an earthquake to a second hazard that did not come directly from ground movement.', 'The shaking can break a gas line or electrical equipment. Escaping gas or a damaged electrical system can start a fire.'],
        ['Give one direct effect of an earthquake on transport and one indirect effect for residents using the network.', 'A road or bridge can be damaged. It can then prevent residents from reaching work or services or delay people bringing help.'],
        ['What two kinds of human loss does the PDF connect to different immediate causes in the two hazards?', 'Earthquake injuries or deaths can result from collapsing buildings. Tsunami deaths are linked mainly to drowning in floodwater.'],
        ['Why can a tsunami cause financial problems in a coastal town even when a particular group of houses survives?', 'It can damage ports, fishing facilities and tourist areas that provide work and income to the town.'],
        ['How could an inland fault-zone town and a low coastal town each be vulnerable for a different geographical reason?', 'The inland town’s proximity to the fault makes it exposed to earthquake shaking. The coastal town’s shoreline position and low elevation make it exposed to tsunami flooding.'],
        ['Two towns receive comparable shaking and have equally strong buildings, yet the more crowded town reports more casualties. What explanation is consistent with the lesson?', 'With a higher population density, more people may have been exposed within the affected area.'],
        ['Give one construction change that could reduce damage and one communication or planning change that could improve response.', 'Examples include strong foundations or flexible materials for construction, and public awareness, warnings or an evacuation plan for response.'],
        ['Which contrast does the lesson use to explain why differences in development can affect casualties, without needing the stronger event to be in the less developed area?', 'Access to better construction and warning systems can reduce harm. Weaker structures or limited warnings can increase casualties even under similar shaking.'],
        ['A city buys portable equipment and trains the public before an event. How do those two measures help at different times?', 'Training builds awareness and helps people respond with less panic. Portable equipment can be taken into the affected area during the response.'],
        ['What must residents know or be able to do for a tsunami warning to be useful beyond simply telling them a hazard exists?', 'They should understand the warning and know how to use the planned evacuation routes to leave exposed areas.'],
        ['How could a strong building code improve earthquake readiness while still leaving a coastal town exposed to a different hazard?', 'Stronger buildings reduce some shaking damage, but they do not remove the exposure of a low coastal area to tsunami flooding.'],
        ['Why might an undersea disturbance appear in a report about the cause of a tsunami even when the text does not report direct repairs to buildings from ground shaking?', 'The disturbance can generate large sea waves. Coastal flooding may be the main damage that the tsunami report is describing.'],
        ['If you were preparing a short local hazard report, which information would you keep separate for the event, the effects and readiness?', 'Report the earthquake’s source or magnitude, the local damage and service disruptions separately, then describe factors such as construction, warnings and evacuation plans.']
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
