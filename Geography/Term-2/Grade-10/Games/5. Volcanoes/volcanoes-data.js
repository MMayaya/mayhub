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
        ['Which chain describes an advantage that comes from surviving on and working the land?', 'Fertile soils help people grow crops', 'Ash clouds close flight routes and increase visitor numbers', 'A destroyed road improves access to farms', 'Blocked sunlight permanently makes the soil more productive'],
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
                ['A body of cooled magma appears as a thin sheet crossing three older layers. What evidence distinguishes it from a sill?', 'Its trend cuts across the older layers instead of following them', 'It contains material that was once molten', 'It formed below the surface', 'It is part of the intrusive group'],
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
})();
