window.MayGrade10Term2Volcanoes = (() => {
    const definitions = [
        ['Volcano', 'An opening in Earth’s crust through which molten rock, ash and gases can escape.'],
        ['Magma', 'Molten rock below Earth’s surface.'],
        ['Lava', 'Molten rock that has reached Earth’s surface.'],
        ['Magma chamber', 'An underground region where magma collects.'],
        ['Volcanic vent', 'A passage through which magma and other eruption products can reach the surface.'],
        ['Crater', 'The opening at the top of the volcano in the lesson’s cross-section.'],
        ['Volcanic cone', 'A mound built around a volcanic opening by layers of lava and ash.'],
        ['Extrusive activity', 'Volcanic activity in which molten rock reaches the surface and forms features there.'],
        ['Intrusive activity', 'The formation of rock bodies when magma cools below the surface.'],
        ['Dyke', 'An intrusion that cuts across pre-existing rock layers.'],
        ['Sill', 'An intrusion that forms between and runs along pre-existing rock layers.'],
        ['Batholith', 'A large body of rock formed when magma cools underground.'],
        ['Active volcano', 'A volcano that is erupting or has erupted recently and is likely to erupt again.'],
        ['Dormant volcano', 'A volcano that has been quiet for a long time but may erupt again.'],
        ['Extinct volcano', 'A volcano no longer supplied with magma and not expected to erupt again.'],
        ['Hotspot', 'An area of volcanism that can occur away from a plate boundary.'],
        ['Pyroclastic material', 'Fragments of rock and ash ejected in volcanic activity.'],
        ['Geothermal energy', 'Energy obtained from heat inside Earth.'],
        ['Volcanic monitoring', 'Regular observation of volcanic activity to track changes.'],
        ['Evacuation plan', 'An advance plan for moving people away from a threatened area.']
    ];

    const terms = [
        ['Heat and pressure', 'Which pair of conditions does the formation slide link to magma rising?'],
        ['Weak spots', 'What does rising magma find in the crust before escaping through a vent?'],
        ['Partial melting', 'Which process is shown at the mantle end of the magma formation diagram?'],
        ['Secondary vent', 'Which labelled branch leads away from the main passage and towards the flank in the structure diagram?'],
        ['Parasitic cone', 'What is the label for the smaller cone on the flank of the main volcano in the structure diagram?'],
        ['Lava dome', 'What does the eruption diagram call the rounded mound beside the summit vent?'],
        ['Eruption column', 'Which label refers to the material rising directly above the vent before it spreads into a cloud?'],
        ['Ash fall', 'What is shown descending from the cloud on the downwind side of the eruption diagram?'],
        ['Prevailing wind', 'Which labelled factor explains the direction in which the eruption cloud spreads sideways on the diagram?'],
        ['Plutonic', 'What alternative name does the classification diagram give to rocks that cool slowly underground?'],
        ['Subduction zones', 'What name in the PDF specifies the settings where one plate sinks at some convergent boundaries and volcanoes develop?'],
        ['Mid-ocean ridges', 'Which setting does the PDF put in brackets after divergent boundaries?'],
        ['Pacific Ring of Fire', 'Which major volcanic zone is named on the global distribution slide?'],
        ['Sulphur dioxide', 'Which of the two example volcanic gases contains sulphur?'],
        ['Carbon dioxide', 'Which listed volcanic gas is represented by CO₂?'],
        ['Fertile soils', 'What benefit from volcanic activity provides the basis for growing crops in the PDF?'],
        ['Tourism', 'Which benefit comes through visitors creating jobs and bringing income?'],
        ['Mineral resources', 'Under which heading does the positive impacts slide group materials such as gold and diamonds?'],
        ['Air travel', 'Which type of transport is singled out as especially vulnerable to ash clouds?'],
        ['Early warning system', 'What measure would pass an alert to residents when a hazard has been identified?']
    ];

    const spinChoice = [
        ['Which sequence connects conditions below the surface to a new area of solid volcanic land?', 'Magma rises through a weakness, erupts, and the lava cools', 'Lava cools underground, then rises as magma and forms a surface opening', 'Magma first solidifies in the chamber, then erupts as an ash cloud only', 'Rock cools at the surface, then becomes magma only after it flows downslope'],
        ['Which label should be lower on a cross-section showing a volcano from its underground reservoir to its summit?', 'Magma chamber', 'Crater', 'Ash cloud', 'Eruption column'],
        ['A channel runs from below the crustal surface to an opening at the summit. Which parts of the labelled model are being described in order?', 'Vent then crater', 'Crater then magma chamber', 'Cone then sill', 'Eruption cloud then magma chamber'],
        ['What evidence in a cutaway would show how the main cone gained height over time?', 'Deposits of lava and ash stacked around the opening', 'A single underground chamber with no material above it', 'A line of wind arrows with no volcano below', 'Only a dyke running through older layers at depth'],
        ['On a cutaway, the magma in one branch cools underground. Another branch feeds a lava flow. Which description fits?', 'One branch forms an intrusion while the other produces an extrusive feature', 'Both branches are intrusive because the material initially came from underground', 'Both branches are extrusive because the branches are part of the same system', 'Only the depth of the main crater determines the classification of both branches'],
        ['Which three features belong to the underground cooling group in the PDF?', 'Dykes, sills and batholiths', 'Cones, lava flows and ash clouds', 'Craters, lava domes and eruption clouds', 'Dykes, eruption columns and cones'],
        ['A volcano erupted recently but is quiet during a field visit. How would the lesson classify it?', 'Active', 'Dormant because it is quiet at that exact moment', 'Extinct because there is no visible ash right now', 'Intrusive because nobody saw an eruption on the visit'],
        ['Which evidence is more important than a long quiet period when deciding whether a volcano is extinct?', 'Whether it has lost its magma supply', 'Whether visitors have stopped coming', 'Whether its cone looks steep or gentle', 'Whether it is daylight during the observation'],
        ['A survey studies a volcano near a mid-ocean ridge. Which plate setting in the source does this point to?', 'A divergent boundary', 'A convergent subduction zone', 'A plate interior with no nearby boundary', 'A place where the source identifies only ash settling'],
        ['Which observation shows why the lesson says volcanoes occur mainly along boundaries instead of saying every volcano does?', 'The lesson also lists volcanism at hotspots', 'It identifies the Pacific Ring of Fire as a major belt', 'It names two kinds of boundary associated with volcanism', 'Its global map uses triangles for volcanoes'],
        ['A map legend labels orange triangles as volcanoes and black dots as earthquakes. What does an orange triangle sitting near several black dots show?', 'A volcano is near recorded earthquake locations', 'Several volcanoes are near one earthquake marked by the triangle', 'The symbols all represent parts of one volcano', 'The volcano symbol represents the direction of a particular lava flow'],
        ['A town is downwind of the cloud in the eruption diagram. Which material is shown falling from the cloud towards the ground?', 'Ash', 'An underground sill', 'Molten rock still in the magma chamber', 'The solid body of a batholith'],
        ['Which group consists entirely of products listed on the Volcanoes PDF’s products slide?', 'Lava flows, ash clouds, gases and pyroclastic material', 'Lava flows, sills, tourism and geothermal energy', 'Magma chambers, batholiths, ports and gold', 'Ash clouds, evacuation plans, craters and visitors'],
        ['Which chain explains why some farmers benefit from living in a volcanic region?', 'Fertile soils help people grow crops', 'Ash clouds close flight routes and increase visitor numbers', 'A destroyed road improves access to farms', 'Blocked sunlight permanently makes the soil more productive'],
        ['What makes geothermal energy a different benefit from tourism at a volcanic site?', 'It uses underground heat instead of depending on visitors', 'It depends only on how many visitors travel to the cone', 'It comes specifically from ash blocking sunlight', 'It is a measure of how much rock has fractured at a vent'],
        ['A community reports homes destroyed and roads covered after an eruption. Which impact category captures what the two losses share?', 'Damage to settlements and infrastructure', 'A temporary reduction in global sunlight', 'An increase in renewable energy supply', 'An improvement in agricultural soils'],
        ['Which evidence shows harm to the environment as distinct from damage to buildings?', 'Vegetation is destroyed and animals are killed', 'A road is blocked and house roofs are damaged', 'Flights are delayed and a terminal building is closed', 'A town sends an early warning message'],
        ['Which sequence is consistent with the possible climate effect described?', 'Erupted ash and gases reduce incoming sunlight and temperatures temporarily drop', 'Erupted gases permanently block all sunlight and temperatures rise everywhere', 'Lava cools in a vent so sunlight increases and the whole planet warms immediately', 'Vegetation is damaged and therefore the temperature must stay unchanged globally'],
        ['Which management measure gives residents a way to leave a threatened place once they receive an alert?', 'An evacuation plan', 'A diagram classifying plutonic rock', 'A visitor income survey', 'A census of the minerals in the cone'],
        ['A community already receives alerts but many people do not understand what the messages mean. Which measure addresses that gap directly?', 'Educate residents about the warnings and how to respond', 'Count how many volcano symbols appear on a global map', 'Check the amount of mineral wealth under the market', 'Give the magma chamber a different label'],
    ];

    const trueFalse = [
        ['Molten material inside a passage leading up to the surface can still be called magma.', true, 'The lesson uses lava once the molten material reaches the surface.'],
        ['The vent in the structure diagram and the magma chamber refer to the same underground space.', false, 'The passage leads upwards, while the chamber holds magma below the surface.'],
        ['Cooling lava can add solid land to an area.', true, 'The lesson ends its formation sequence by explaining that cooled lava can make new land.'],
        ['The classification picture places intrusive rock only above the crustal surface.', false, 'Intrusive bodies form where magma cools below the surface.'],
        ['The diagram shows extrusive volcanic rock cooling more quickly than intrusive rock.', true, 'Its classification key gives quick cooling at the surface and slow cooling below the surface.'],
        ['A cone made entirely of deposit layers has to be labelled a magma chamber.', false, 'The cone is the outside mound of lava and ash deposits. The chamber is below the surface.'],
        ['A long gap since the last eruption is compatible with a volcano erupting again.', true, 'The dormant category includes volcanoes that may erupt again after a long quiet period.'],
        ['The lesson uses active, dormant and extinct to tell whether molten material solidified underground or at the surface.', false, 'Those categories describe eruption status. Intrusive and extrusive describe where the molten rock cools or reaches the surface.'],
        ['Both convergent and divergent settings are included in the source’s account of volcano distribution.', true, 'The lesson names subduction zones and mid-ocean ridges.'],
        ['The Ring of Fire is shown as a major belt around the Atlantic Ocean.', false, 'The named belt lies around much of the Pacific Ocean.'],
        ['Volcanic ash and gases can both contribute to air pollution.', true, 'The lesson links both emissions with air pollution and health concerns.'],
        ['Ash clouds make air travel more dependable during an eruption.', false, 'The lesson lists disruption to transport, especially flights in affected airspace.'],
        ['The volcanic products list includes gases as well as solid or molten material.', true, 'It includes carbon dioxide and sulphur dioxide alongside lava, ash and pyroclastic material.'],
        ['The lesson lists damage to houses as one of the agricultural benefits of volcanoes.', false, 'Damaged settlements are a cost. Fertile soils are the agricultural benefit.'],
        ['A volcanic region can support jobs through tourism even though eruptions can endanger people.', true, 'Tourism and risk appear on different sides of the impact comparison.'],
        ['The cooling described in the climate section must last permanently.', false, 'The lesson describes a temporary fall in temperature.'],
        ['The climate section considers effects that can extend beyond places next to the volcano.', true, 'It says volcanic material in the atmosphere can affect global climate.'],
        ['An evacuation plan stops magma from rising through the crust.', false, 'It is a way to move people away from danger. It does not change the movement of magma.'],
        ['Monitoring and education are both part of the safety measures listed in the PDF.', true, 'One tracks changes in activity, and the other helps people understand hazards and responses.'],
        ['In the global map key the same symbol represents both an earthquake and a volcano.', false, 'The map uses black dots for earthquakes and orange triangles for volcanoes.']
    ];
    const sections = [
        {
            title: 'Formation and Structure',
            memory: [
                ['Magma', 'Molten rock beneath the surface'],
                ['Main vent', 'Primary route from the magma chamber to the surface'],
                ['Magma chamber', 'Underground reservoir for molten material'],
                ['Secondary vent', 'A side branch from the main pathway'],
                ['Crater', 'Opening shown at the summit'],
                ['Layers of lava and ash', 'Deposits that build the cone'],
                ['Eruption column', 'Material rising directly above the vent'],
                ['Cooled surface lava', 'One way new solid land forms']
            ],
            drag: [
                ['Wide molten pocket under the volcano', 'Magma chamber'],
                ['Narrow channel leading up from the pocket', 'Main vent'],
                ['Opening where the main channel reaches the summit', 'Crater'],
                ['Sloping mound of eruption deposits', 'Volcanic cone']
            ],
            snake: [
                ['A sketch puts the label “magma” on a flow already travelling down the outside slope. What change matches the lesson?', 'Label the surface flow lava', 'Keep the label because it still has to reach the ground', 'Label it a magma chamber even though it is exposed', 'Label the flow a sill even though it is running along the ground surface'],
                ['A volcano cross-section stops at the ground surface and shows the cone only. Which part of the system cannot be checked from the drawing?', 'Whether a chamber below the surface feeds the volcano', 'Whether the mound has an outside slope', 'Whether the cone stands above the ground', 'Whether a summit is visible'],
                ['Part of the molten material stalls and collects before reaching the opening. Which stage has that material not yet reached?', 'Eruption onto the surface', 'Accumulation below the surface', 'Movement towards the crust', 'An underground storage stage'],
                ['Which line should be added to show a smaller pathway can leave the main one before the summit?', 'A branch leading from the main vent towards the flank', 'A cloud line suspended above the summit', 'A second line drawn along the outside edge of the eruption cloud', 'A line marking the top of the summit opening only'],
                ['A class draws a red band on a slope and a vertical orange route inside the cone. Which part represents the material building a surface layer as it cools?', 'The red band running down the slope', 'The internal route below the crater only', 'The empty air beyond the cloud', 'The reservoir at the bottom of the cross-section'],
                ['In a landscape diagram, how could you distinguish ash expelled into the air from the vent that released it?', 'Show the ash above the opening and the vent as a route through the rock', 'Show both as the underground reservoir', 'Draw ash as a line that cuts underground layers and label the cloud the vent', 'Draw the vent as material falling downwind and chart the ash as the opening'],
                ['An eruption-column arrow has been drawn horizontally away from the summit before the material has risen. What should be corrected first?', 'Show the column rising above the vent before the cloud spreads sideways', 'Turn the upward conduit into a downwind cloud', 'Place the ash cloud inside the magma chamber', 'Start the arrow in a sill that never reaches the ground'],
            ]
        },
        {
            title: 'Classification and Plate Settings',
            memory: [
                ['Extrusive feature', 'Molten rock reaches the ground surface before cooling'],
                ['Intrusive feature', 'Magma solidifies beneath the ground'],
                ['Dyke', 'Sheet that cuts across rock layers'],
                ['Sill', 'Sheet that follows a layer boundary'],
                ['Batholith', 'Large deep body of solidified magma'],
                ['Active', 'Erupting now or with a recent eruption'],
                ['Dormant', 'Quiet for a long time with a future eruption still possible'],
                ['Extinct', 'No further eruption expected because the magma supply is gone']
            ],
            drag: [
                ['Narrow intrusion crossing several strata', 'Dyke'],
                ['Sheet of cooled magma between layers', 'Sill'],
                ['Broad deep body of cooled magma', 'Batholith'],
                ['Deposit from lava that flowed outside the vent', 'Extrusive feature']
            ],
            snake: [
                ['A dyke crosses a stack of beds that all tilt to the left. In this diagram, which direction would a nearby sill follow?', 'It would follow the tilt of the beds', 'It would always run horizontally across all the tilted beds', 'It would follow the wind above the cone', 'It would point towards the bottom of the crater regardless of the beds'],
                ['Two bodies of rock form below ground. One is a broad mass and the other is a sheet following bedding. What feature changes in the classification?', 'Their shape and position relative to the surrounding strata', 'The need for magma to have cooled underground', 'The need to assign both to surface activity', 'Both must have reached the surface through the same opening'],
                ['A dormant volcano erupts. Which classification has changed based on the new event?', 'It is now active', 'It is now extinct', 'It no longer counts as a volcano', 'It is necessarily only an intrusion'],
                ['Two volcanoes are quiet on the same day. One erupted recently and the other has had a long lull but could erupt again. Which classification is justified in that order?', 'Active then dormant', 'Dormant then active', 'Extinct then dormant', 'Both extinct'],
                ['A description calls a volcano extinct because a tourist did not see smoke during a brief visit. What relevant evidence is missing?', 'Evidence about its magma supply and whether future eruptions are expected', 'The names of the tourist and the tour operator', 'The highest temperature reached in the visitor centre', 'The colour chosen for the volcano symbol'],
                ['A model shows an oceanic plate descending at the margin and volcanism above that setting. Which entry in the PDF explains where it belongs?', 'Convergent boundary in a subduction zone', 'Divergent boundary at a mid-ocean ridge', 'A hotspot that the model places far from all plate margins', 'An example of volcanic rock cooling at any location without tectonics'],
                ['A world map shows a band of volcanoes around an ocean’s rim. Why could an isolated volcano away from the band still fit the lesson?', 'The main distribution does not rule out volcanic activity at hotspots', 'A different symbol always turns an isolated site into an earthquake', 'All sites outside the band must be extinct', 'One isolated site proves there is no band around that ocean']
            ]
        },
        {
            title: 'Volcanic Products and Effects',
            memory: [
                ['Lava flow', 'Molten rock travelling across the surface'],
                ['Ash cloud', 'Airborne particles that can disrupt flights'],
                ['CO₂ and sulphur dioxide', 'Examples of volcanic gases in the products list'],
                ['Pyroclastic material', 'Fragments ejected by volcanic activity'],
                ['Fertile soil', 'Benefit that supports crop production'],
                ['Tourist visits', 'Can support work and local income'],
                ['Geothermal heat', 'A source of renewable energy'],
                ['Reduced sunlight', 'A possible link between eruption emissions and temporary cooling']
            ],
            drag: [
                ['Ash clouds reach routes used by aircraft', 'Flight disruption'],
                ['Volcanic materials help give farms productive soils', 'Agricultural benefit'],
                ['Visitors to a volcanic landscape create jobs', 'Tourism income'],
                ['Heat inside Earth is used as an energy source', 'Geothermal energy']
            ],
            snake: [
                ['The PDF’s eruption diagram shows a pyroclastic flow following a slope and an ash cloud above it. How do their paths differ in the picture?', 'The flow follows the ground while the cloud is airborne', 'Both are shown moving only inside an underground dyke', 'The ash cloud is below the magma chamber and the flow is above it', 'The ground flow circles the Earth while the cloud remains in the vent'],
                ['One plume contains gases and one feature is a layer of cooled rock on a slope. Which could affect breathing by directly adding material to the air?', 'The plume containing volcanic gases', 'Only the layer already cooled on the slope', 'A buried batholith with no pathway to the air', 'The hardened sheet in a sill'],
                ['An eruption kills animals and strips plants from an area that has no roads or houses. What does this show about harmful impacts?', 'Damage can extend to the environment without affecting settlements directly', 'All volcanic damage depends on buildings being present', 'Loss of animals proves the eruption provided a new renewable energy source', 'The area must have gained tourism jobs during the same event'],
                ['Which activity from the positive impacts slide depends most directly on visitors continuing to access the volcanic area?', 'Tourism', 'Heat inside Earth providing geothermal potential', 'Minerals being present in rocks', 'Soils being able to support crops'],
                ['Two teams study benefits. One measures crop output and the other records employment in guided visits. What difference are they looking at?', 'An agricultural benefit compared with a tourism benefit', 'Two ways to plot earthquake symbols only', 'A survey of lava and a survey of airborne gases', 'A renewable energy supply compared with an underground intrusion'],
                ['A report groups smaller harvests after plants were destroyed with cancelled flights under one heading. Which heading fits?', 'Negative consequences of an eruption', 'Examples of plutonic rocks', 'Evidence that all volcanic soil lacks fertility', 'Methods for naming an extinct volcano'],
                ['What measurement would best test whether a large eruption cloud is reducing the sunlight reaching an affected area?', 'Compare sunlight reaching the surface before and while the cloud is present', 'Count only the number of volcanoes marked in a textbook', 'Measure the shape of a crater without observing the air', 'Check how many jobs were available at nearby energy plants'],
            ]
        },
        {
            title: 'Climate, Distribution and Safety',
            memory: [
                ['Pacific Ring of Fire', 'Major belt of volcanism around much of the Pacific'],
                ['Subduction zone', 'Converging plates with one sinking beneath the other'],
                ['Mid-ocean ridge', 'Divergent setting listed for volcanism'],
                ['Hotspot', 'An additional setting for volcanic activity'],
                ['Monitoring', 'Track changes in volcanic activity'],
                ['Early warning', 'Communicate an identified danger in time to act'],
                ['Evacuation', 'Move people away from a threatened area'],
                ['Community education', 'Help residents understand hazards and how to respond']
            ],
            drag: [
                ['Observe and document changes in volcanic activity', 'Monitoring'],
                ['Pass a hazard alert to people who may be affected', 'Early warning'],
                ['Plan routes and a safer destination away from danger', 'Evacuation planning'],
                ['Teach the community what the hazards and alerts mean', 'Education'],
            ],
            snake: [
                ['Observations show that activity has changed, but no alert has been issued. Which link is missing between collecting data and asking residents to act?', 'A warning system to communicate the concern', 'A change from intrusive to plutonic terminology', 'A second legend for the continental outline', 'A calculation of the value of diamonds'],
                ['Authorities already send an alert and residents know where to go. Which measure would help detect changes before the next alert is needed?', 'Continue monitoring volcanic activity', 'Close every study of volcanic rock formation', 'Use the evacuation route as a substitute for observations', 'Record only the names of the tourists leaving'],
                ['A family knows the main danger but has never been shown a route out of the threatened area. What preparation needs more work?', 'The practical evacuation arrangements', 'Classifying a dyke by the layers it crosses', 'Explaining why molten surface rock is called lava', 'Finding the eruption symbol in a map legend'],
                ['A large eruption is followed by a cooler period where airborne material blocks light. What evidence would fit the lesson’s use of “temporary”?', 'Temperatures later recover as the blocking effect weakens', 'Every record of temperature remains permanently at one lower level', 'Cooling continues unchanged long after the conditions behind it are gone', 'Temperature never changes at any time'],
                ['The world map has many orange triangles in a belt along the western Americas. What is the simplest reading of that part of the map?', 'Many volcano locations are shown near the Pacific-facing side of the Americas', 'The orange marks are earthquakes listed in the legend', 'The triangle belt represents wind blowing ash east on the eruption diagram', 'It shows that every place in the Americas had an eruption at the same time'],
                ['If a reader hid the volcano triangles but left the earthquake dots, what claim could no longer be checked directly from the remaining symbols?', 'Whether the two kinds of location are concentrated near each other', 'Whether earthquake dots are visible on the coast', 'Whether some earthquakes were plotted far from land', 'Whether the map covers the Pacific Ocean'],
                ['Which activity can support long-term benefits without weakening readiness for future eruptions?', 'Allow tourism where appropriate and explain alerts and evacuation plans to visitors', 'Promote visits by stopping all monitoring', 'Cancel education as soon as a site earns income', 'Use the existence of jobs to assume the volcano cannot erupt'],
            ]
        }
    ];

    const millionaire = [
        ['A model starts at an orange reservoir and ends at the opening on top of a cone. What structure connects those two points?', 'The main vent', 'A lava flow on the slope', 'The ash cloud', 'The outside of the cone', 'Trace the route through the rock rather than the surface deposits.'],
        ['On a cross-section, an arrow points to the black-and-blue bands forming the sides of the volcano. Which materials should the caption name?', 'Layers of lava and ash', 'Only liquid stored underground', 'Two gases with no rock or ash', 'Deep intrusions that never reach the surface', 'Those bands were deposited around the volcanic opening.'],
        ['At the bottom of the formation diagram, only part of the mantle material melts. What volcanic material first appears at that stage?', 'Magma', 'A cooled lava flow', 'An ash cloud', 'A volcanic cone', 'The molten material is still well below the surface.'],
        ['A display has one arrow for the movement of molten rock and one for the release of volcanic gases. Which endpoints would match the two processes shown in the formation diagram?', 'The molten-rock arrow ends at a surface lava flow, and the gas arrow ends in the atmosphere', 'Both arrows end in the same buried sill', 'The molten-rock arrow ends in a cloud, and the gas arrow ends under the magma chamber', 'Both arrows end at a cooling batholith without reaching the surface', 'The formation diagram separates the lava at ground level from gases that mix with the air.'],
        ['A rock layer had formed before newer molten rock crossed it underground. Which relationship on the intrusion drawing identifies the newer structure?', 'The intrusion cuts through the existing layer', 'The eruption cloud is carried sideways by wind', 'The cone slopes down towards the ocean', 'The crater is situated directly above the pipe', 'Look for the line meeting the layer from a different direction.'],
        ['Which caption would properly place the rounded underground intrusion labelled “laccolith” on the classification diagram?', 'A body within the intrusive or plutonic group', 'A deposit carried into the eruption cloud', 'An opening at the top of the volcano', 'A type of lava flow on the surface', 'The body lies beneath the dividing line between the two groups.'],
        ['A museum puts a fast-cooled lava sample beside a slowly cooled body found underground. Which information is most useful for classifying them as extrusive and intrusive?', 'Where each sample cooled relative to the surface', 'Whether both cases have labels of the same size', 'How many volcanoes were active when the museum opened', 'How far both samples are now from the nearest town', 'The categories separate cooling at the surface from cooling below it.'],
        ['A map marks when each volcano was last observed erupting. Why would the oldest date alone be insufficient to classify that volcano as extinct?', 'A long quiet period does not establish that its magma supply has ended', 'Old dates always belong to volcanoes that are erupting today', 'The date tells you what shape the vent makes below the crater', 'Every ancient cone is made of a dyke and a sill', 'Use evidence about the future possibility of eruption.'],
        ['A report describes one volcano as both dormant and built from extrusive deposits. Why can both labels be correct?', 'One label describes eruption status and the other describes how surface deposits formed', 'Both labels mean its magma supply has ended', 'Dormancy means all lava cooled below the surface', 'A volcano must erupt at the moment an extrusive layer is examined', 'The two systems ask different questions about the same volcano.'],
        ['One site lies where plates are coming together, and another lies where they are separating. Which statement fits the PDF’s mapped settings?', 'Both motions can be associated with volcanism, in different settings', 'Only converging plates are ever linked to volcanoes', 'Only separating plates are ever linked to volcanoes', 'Neither location can host a volcano because hotspots are the only setting', 'Compare the subduction zone with the mid-ocean ridge.'],
        ['Two surveys cover comparable areas: one along the Pacific margin and one in the interior of a continent away from the margins. Which expectation follows from the map and the text?', 'The Pacific-margin survey is more likely to find a cluster of volcanoes', 'Both surveys must find exactly the same number of volcanoes', 'The survey inland should find every volcano on the map', 'The Pacific-margin survey should find only earthquake symbols', 'The PDF identifies a major volcanic belt around the Pacific.'],
        ['A map has a volcano symbol far from the nearest plate edge. Without more information, what is the most careful conclusion?', 'An inland or oceanic hotspot is a possibility to investigate', 'The map must be wrong because the source gives no other volcanic setting', 'The site must now lie in a subduction zone', 'The mark gives the exact date of its next eruption', 'Use “mainly along boundaries” as a pattern, not as a rule without exceptions.'],
        ['A teacher wants to show that volcanoes and earthquakes are both marked around the Pacific with one figure. What design preserves that evidence?', 'Plot each with a separate symbol and keep both at their mapped locations', 'Plot every event as an unlabeled symbol in the middle of the ocean', 'Remove the earthquake locations and keep only volcano names', 'Sort the events by shape of the volcano without plotting their locations', 'The map needs to show where events occur and which kind each mark represents.'],
        ['A column of erupted material rises above a cone. The broad cloud then extends to the west. Which information on the source diagram explains why the cloud is on that side?', 'The direction of the prevailing wind', 'The depth of a batholith', 'The age of the cone', 'The location of a sill under the slope', 'The atmospheric arrow shows where the plume spreads.'],
        ['Which field note identifies a product rather than just describing the volcano’s structure?', 'A fresh ash deposit lies downwind of the opening', 'A vent connects the chamber to the summit', 'The cone has an opening at its top', 'A chamber lies below the structure', 'Choose what came out of the volcano.'],
        ['A chemistry record lists carbon dioxide from an erupting volcano. Which other example from the PDF belongs in the same group?', 'Sulphur dioxide', 'Cooled lava', 'Pyroclastic fragments', 'Ash falling from the cloud', 'Look for the other gas in the list.'],
        ['A team wants separate boxes for products still airborne and molten material flowing over the land. Which combination belongs in the two boxes in that order?', 'Ash and gases in the air; lava on the land', 'Batholiths and sills in the air; ash clouds in the ground', 'Lava in the air; only gases in the underground chamber', 'An evacuation plan in the air; tourism on the land', 'Follow where the eruption products travel in the diagrams.'],
        ['A road crosses an area of lava flow but there are no homes near that section. Which impact can still be counted?', 'Damage to transport infrastructure', 'Loss of housing in the affected area', 'A confirmed loss of the volcano’s magma supply', 'Stronger volcanic monitoring coverage', 'The loss of a road matters separately from damage to houses.'],
        ['A community has breathing problems while buildings are still standing. Which pathway in the PDF can explain the problem?', 'Ash and gases pollute the air people breathe', 'A stronger foundation transmits climate effects', 'The cone provides new crop land at once', 'A dyke improves air circulation under the town', 'The impacts list includes health effects without structural collapse.'],
        ['Farmers replant after an eruption. Which pair shows a short-term environmental loss and a possible benefit on the same land over time?', 'Vegetation may be destroyed during the eruption, while volcanic soils can later support farming', 'Flights are cancelled, so the farm has no soil', 'Crop land becomes a sill and attracts more visitors', 'Animals are killed, so no crop can ever grow in volcanic soil', 'The same place can experience both harmful and beneficial effects.'],
        ['A region wants to show volcanic energy can be useful irrespective of visitor numbers. What project most directly supports that aim?', 'Use heat from below ground to provide geothermal energy', 'Increase visits to the crater by selling more tickets', 'Measure the number of orange triangles on a world map', 'Compare airline cancellations before and after an eruption', 'Look for a resource the PDF describes as renewable.'],
        ['A school needs one example of useful materials in the ground and one example of energy from underground heat. Which pair fits?', 'Mineral resources and geothermal energy', 'Tourism and flight cancellations', 'Fertile farming soils and damage to roads', 'A fall in temperatures and an evacuation warning', 'Look for a recoverable material category and a heat-based benefit.'],
        ['Which report records a transport disruption due to ash without relying on visible lava blocking a road?', 'A flight route is suspended as the ash cloud drifts into its airspace', 'A cone accumulates deposits around its crater', 'A new dyke cuts several beds below the surface', 'A station records how many people attended an evacuation drill', 'Look above the ground for the route affected by the cloud.'],
        ['A researcher plans to compare climate conditions before and after a major eruption. Which set of readings most directly matches the explanation in the PDF?', 'Sunlight reaching the surface and temperatures over time', 'The number of named volcanic vents and the height of the cone', 'Mineral prices and the length of evacuation routes', 'Jobs in tourism and the depth of a nearby dyke', 'Track the cause and the possible temperature response.'],
        ['A learner concludes that local changes in sunshine are proof of permanent cooling worldwide. What adjustment matches the PDF?', 'A large eruption can affect climate widely, with cooling described as temporary', 'The temperature must fall at every location for ever', 'Airborne products cannot travel beyond the volcano', 'A change in sunshine tells you exactly which vents will erupt next', 'Separate possible wide reach from how long the effect lasts.'],
        ['A warning exercise reaches homes near the crater but leaves out villages downwind. Which hazard in the PDF makes it important to include those villages?', 'An ash cloud can be carried towards them by the wind', 'A sill must rise vertically into every village', 'A batholith can travel through the sky above them', 'A map symbol moves to a village whenever a school issues an alert', 'Use the eruption picture’s wind direction to work out who might be exposed.'],
        ['An evacuation exercise gets residents to the agreed safe destination, but only by using a route the plan did not list. What should organisers improve before a real alert?', 'Update and teach a usable route in the evacuation plan', 'Stop issuing messages whenever a route changes', 'Classify the lava samples before explaining any directions', 'Postpone monitoring until all movement is complete', 'A practice run can reveal a weakness in the plan.'],
        ['Tour guides know the area’s benefits but have never been taught how to interpret an eruption alert. Which improvement supports both visitors and their guides?', 'Include the alert meanings and evacuation actions in community education', 'Remove the warning arrangements so more visitors come', 'Describe all tourist sites as extinct without checking', 'Keep only the climate slide and take away the safety instructions', 'Useful income can coexist with preparation for danger.'],
        ['The airport reopens after the ash cloud moves away, but covered roads still block access to two villages. What should the council record?', 'Air travel has recovered while transport on the ground is still disrupted', 'Every type of transport is available as soon as flights restart', 'The cone can now be classified as extinct', 'The roads were never disrupted because no plane uses them', 'Track the recovery of air and road transport separately.'],
        ['Which proposal addresses one economic benefit, one immediate hazard and one management step in the same volcanic district?', 'Support tourism where appropriate, account for airborne ash, and teach evacuation routes', 'Record mineral wealth, introduce a new name for the crater, and assume no eruption is possible', 'Count flights only, call all deposits plutonic, and remove warnings', 'Record vegetation damage, cancel education, and use visitor numbers as a safety guarantee', 'Include a benefit, a harmful effect and a practical response.']
    ];

    const jeopardy = [
        ['Explain why the reservoir, passage and summit opening have separate labels even though all three participate in one eruption.', 'The magma chamber stores the molten material. The vent is the passage it follows, and the crater is the opening at the top.'],
        ['Why could two branches of the same volcanic plumbing system leave different records in the rocks?', 'One branch may cool underground and leave an intrusion. Another may reach the surface and leave lava or other erupted deposits.'],
        ['How can a volcano add layers to a cone and also build new land beside the cone?', 'Lava and ash build deposits around the vent. Lava that runs farther across the surface can cool and form solid land there.'],
        ['An ash cloud appears above a crater, but the image shows no surface lava flow. What does this show about reading the products of an eruption?', 'Ash is itself an eruption product. The image gives evidence of ash leaving the volcano without establishing whether lava also flowed.'],
        ['If a secondary vent stops supplying material but the main vent stays open, how would the two paths be drawn differently?', 'Show the side branch ending without reaching an active outlet, while the main channel continues from below the cone to the summit opening.'],
        ['Which two places in the formation diagram can hold magma at different stages before it emerges?', 'It may accumulate near the base of the crust and can collect in a storage region higher in the crust before eruption.'],
        ['How does the formation diagram connect material shown in the mantle with the plume shown in the atmosphere?', 'Partial melting below supplies magma. It can rise through the crust and erupt, releasing volcanic gases that mix with the atmosphere.'],
        ['A teacher covers the part of an intrusion diagram below the surface. Which three examples disappear from view, and what process do they all record?', 'Dykes, sills and batholiths. They record magma cooling beneath the surface.'],
        ['A narrow intrusion turns at a layer boundary: one segment cuts across layers and the other runs along them. How would you label the two segments?', 'The segment that cuts across is a dyke. The part that runs along a layer boundary is a sill.'],
        ['Why would a broad underground batholith and a thin sill belong to the same group despite their different shapes?', 'Both form from magma that cools and solidifies before reaching the surface.'],
        ['What contrast in cooling shown in the PDF would help a learner choose between the words volcanic and plutonic?', 'The diagram shows volcanic or extrusive rock cooling relatively quickly at the surface and plutonic or intrusive rock cooling more slowly underground.'],
        ['Why could an old surface lava layer remain visible even after the volcano above its source is classified as extinct?', 'The layer records an earlier eruption. The extinct label refers to the magma supply and expectation of future eruptions.'],
        ['Sketch a timeline in words that would support three different activity labels for three volcanoes.', 'One has erupted recently or is erupting and is active. One has been quiet for a long time but may erupt and is dormant. One has lost its magma supply and is considered extinct.'],
        ['One researcher records the date of the last eruption. Another studies whether magma can still feed the volcano. Why are both observations useful?', 'The date helps distinguish recent activity from a long quiet period. The supply helps distinguish a volcano that may erupt again from one considered extinct.'],
        ['How could you distinguish an illustration of a volcanic site near convergence from one near a mid-ocean ridge using plate movement alone?', 'At convergence the plates approach, and the setting named in the PDF can involve subduction. At the ridge the plates move apart.'],
        ['What claim does the Ring of Fire support about volcanoes and earthquakes, and what information would you need to tell whether nearby events happened together?', 'Both kinds of feature are marked in many of the same broad zones. You would need dates and times for the eruptions and earthquakes to know whether they happened together.'],
        ['How would you test the PDF’s claim about where most volcanoes occur without focusing only on one famous belt?', 'Compare locations marked as volcanoes with plate boundaries across the whole map and look for a concentration near the edges.'],
        ['Why should a lesson diagram of global volcano patterns include both the common location and exceptions?', 'Most volcanoes form along plate boundaries, while hotspots give an additional setting. Both help explain the overall pattern and isolated locations.'],
        ['How would you tell apart a land-hugging pyroclastic flow and ash fall on the eruption picture?', 'The flow moves along a slope. Ash fall comes down from airborne material, which can be carried downwind.'],
        ['In the eruption picture, why are “eruption column” and “eruption cloud” useful as separate labels?', 'The column shows material moving upwards from the vent. The cloud shows erupted material spreading through the atmosphere.'],
        ['How could an eruption place fresh deposits on one flank and send an ash cloud away from it in another direction?', 'Lava can follow the slope after leaving a vent, while the wind can carry the ash cloud a different way.'],
        ['A team observes a flow hardening on a hillside and records chemicals released into the air. What different classes of volcanic products are represented?', 'The surface flow is lava. The airborne chemicals can include volcanic gases such as carbon dioxide and sulphur dioxide.'],
        ['Why would counting only lava-covered plots underestimate the range of damage from the same eruption?', 'Ash and gases can pollute the air, ash can disrupt flights, and other areas can suffer harm to people, vegetation and animals.'],
        ['Give one way an eruption can harm people even away from collapsing homes and one way it can harm the environment outside the settlement.', 'Ash and gases can cause breathing problems or other health effects. Eruptions can destroy vegetation and kill animals.'],
        ['A report includes cancelled flights and roads cut by volcanic debris. Which common sector do these affect, and what differs about the paths of the materials?', 'Both affect transport. Ash can reach flight routes in the air, while material on the ground can block overland routes.'],
        ['How can visitors represent both a benefit to local jobs and a group that must be covered by an emergency plan?', 'Tourism creates employment and income. Visitors in a volcanic area also need to receive alerts and know how to leave if necessary.'],
        ['Compare an agricultural use of a volcanic region with the renewable-energy use in the source.', 'Agriculture benefits from fertile soils. A geothermal project uses heat inside Earth as a renewable energy resource.'],
        ['Why would crop statistics be a poor way to measure whether a district is benefiting from mineral resources?', 'Crop statistics measure farming. A mineral-resource benefit instead concerns valuable materials, such as the gold and diamonds the PDF mentions.'],
        ['What makes a temporary drop in temperatures a different kind of outcome from the destruction of buildings beside the volcano?', 'The temperature effect can follow changes to sunlight in the atmosphere and extend over a large area. Damaged buildings are a direct local impact.'],
        ['Why would temperature readings taken only immediately after an eruption be insufficient for demonstrating the duration described in the PDF?', 'They might show a drop, but readings over a longer period are needed to see whether temperatures later recover.'],
        ['If a classroom demonstration blocks some light with a sheet, which part of the volcano and climate explanation does that represent, and what would still need to be observed?', 'It represents ash and gases reducing sunlight. Temperature readings would still be needed to show the effect on heating.'],
        ['Why can the PDF show both climate effects and local health problems from eruption emissions without treating them as the same effect?', 'Reduced incoming sunlight can affect temperature, while ash and gases inhaled or encountered near affected areas can harm health.'],
        ['Describe one observation that could connect a plume to conditions outside the immediate neighbourhood of the volcano.', 'Track the cloud or ash carried downwind, or compare changes in incoming sunlight in areas beyond the volcano’s immediate surroundings.'],
        ['How does knowing what a warning means help a family use an evacuation plan?', 'Education helps the family understand what the alert asks them to do, so they can act on the route and destination set out in the plan.'],
        ['A council prepares escape routes while a different team tracks volcanic activity. What separate safety problem does each team address?', 'Route planning helps people leave danger. Monitoring helps detect changes in volcanic activity and informs decisions about warnings.'],
        ['What problem can still exist if people hear an alert and understand it but the expected road has been damaged?', 'They may be unable to follow the evacuation route, so the plan needs an alternative way to reach safety.'],
        ['What could a planning exercise show about trying to warn a settlement and helping it leave, if one action succeeded but the other failed?', 'Receiving the message tests warning coverage, whereas reaching safety tests the route, coordination and evacuation plan. Success at one stage does not establish the other.'],
        ['A model classifies the volcano as dormant. Which aspect of community safety does that label leave unresolved?', 'It does not tell people when activity may return or how to respond. Monitoring, warnings and evacuation plans still have a role.'],
        ['Give one way people can benefit from the landscape without using volcanic products directly and one way they can benefit from a physical resource.', 'Visitors can support tourism employment. Physical resources include fertile soil, valuable minerals or geothermal heat.'],
        ['How could a short report organise observations of a volcano from formation through to community response?', 'Describe magma movement and the volcano’s structure first, then the products and their effects, and finish with monitoring, warning, education and evacuation measures.']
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
