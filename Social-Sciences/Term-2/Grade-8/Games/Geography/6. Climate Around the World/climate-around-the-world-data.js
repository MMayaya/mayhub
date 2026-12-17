'use strict';

// Source: the merged Climate Around The Wolrd.pdf, pages 2–14 and 18–22.
window.MayGrade8Term2Content = (() => {
    const definitions = [
        ['Climate region', 'An area where places experience similar weather patterns over a long period.'],
        ['Tropical climate', 'A hot climate near the Equator with heavy rainfall and often dense forest.'],
        ['Subtropical climate', 'A climate just beyond the tropical zones with hot summers, mild winters and frequent summer thunderstorms.'],
        ['Temperate climate', 'A mid-latitude climate with mild summers, cool winters and regular rain through the year.'],
        ['Desert climate', 'A hot, very dry climate with sparse vegetation and a large difference between day and night temperatures.'],
        ['Semi-desert climate', 'A dry climate that gets somewhat more rain than a desert and can support some shrubs and grasses.'],
        ['Continental climate', 'A climate in the interior of large continents with hot summers and very cold winters.'],
        ['Polar climate', 'An extremely cold climate near the poles with little precipitation, mostly snow.'],
        ['Mediterranean climate', 'A climate with hot, dry summers and mild, wet winters.'],
        ['Tundra climate', 'A cold climate near the Arctic Circle with a short, cool summer and often frozen ground.'],
        ['High Mountain climate', 'A climate made cold by high altitude, with snow that can remain on peaks in summer.'],
        ['Latitude', 'Position north or south of the Equator, which affects how directly sunlight reaches a region.'],
        ['Altitude', 'Height above sea level. It explains why high mountains can be cold even near the Equator.'],
        ['Distance from the sea', 'A climate factor that helps explain why coastal temperatures tend to be more moderate than inland temperatures.'],
        ['Ocean current', 'Moving seawater that can make nearby coastal climates warmer or cooler.'],
        ['Relief', 'The shape and height of the land, including mountains that create wetter and drier sides.'],
        ['Permafrost', 'Ground that remains frozen, common in tundra areas in the lesson.'],
        ['Temperature range', 'The difference between warmer and colder conditions, such as summer and winter inland or day and night in a desert.'],
        ['Rainforest', 'The dense forest often found where it stays hot and rainfall is heavy near the Equator.'],
        ['Sparse vegetation', 'Plant cover that is thin or limited, as in the desert example.']
    ];

    const terms = [
        ['Equator', 'Which line are the tropical regions closest to in the lesson’s map notes?'],
        ['Mid-latitudes', 'What does the presentation call the latitude zone where temperate climates occur?'],
        ['30° north and south', 'Around which latitude in both hemispheres does the map guidance often place deserts?'],
        ['30° to 60° north and south', 'Which latitude band is given for temperate regions in the map guidance?'],
        ['Arctic and Antarctic', 'Which two polar areas does the presentation name together?'],
        ['Arctic Circle', 'Which line of latitude is used to locate tundra areas?'],
        ['Amazon Basin', 'Which low-altitude tropical example is inland but still receives a lot of rain?'],
        ['Sahara Desert', 'Which example is linked to about 30°N and a subtropical high-pressure belt?'],
        ['Cape Town', 'Which city in the examples table has a Mediterranean climate?'],
        ['Mediterranean Sea', 'Which sea gives its name to a climate with dry summers and wet winters?'],
        ['Western Cape', 'Which part of South Africa is mentioned as having some areas with Mediterranean conditions?'],
        ['Himalayas and Drakensberg', 'Which two mountain ranges are grouped together as examples of very high altitude?'],
        ['Andes', 'Which mountain range does the presentation use to show how relief affects South American climates?'],
        ['Agulhas Current', 'Which named current is given as an example of a warm current?'],
        ['Benguela Current', 'Which named current is given as an example of a cold current?'],
        ['Summer thunderstorms', 'What often brings rain to subtropical regions in their hot season?'],
        ['Shrubs and grasses', 'Which plants are mentioned as surviving where a semi-desert receives some extra rain?'],
        ['Slanted rays', 'What kind of sunlight reaches the polar regions in the latitude comparison?'],
        ['Arid', 'Which term in the legend is used for very dry areas such as the desert belts?'],
        ['Millimetres', 'What unit is printed beside the precipitation scale on the right of the sample graph?']
    ];

    // Each multiple-choice row starts with the correct answer. The converter sets its display position.
    const spinChoice = [
        ['Why do geographers in the presentation use both temperature and rainfall to group climates?', 'Two places can be warm but differ in how much rain they receive or when it falls.', 'Every warm place receives the same amount of rain.', 'Rainfall alone shows how cold winter is.', 'Temperature alone gives the timing of every rainy season.'],
        ['Which observation would separate a tropical region from a subtropical one?', 'The tropical region remains hot all year, while the subtropical pattern includes mild winters.', 'Both have extremely cold winters.', 'The tropical region has a short, cool summer.', 'The subtropical region is described as dry all year.'],
        ['What explains the strong heating received by many places near the Equator?', 'Sunlight strikes more directly.', 'Sunlight always travels at the same slant as near the poles.', 'These places must all be on high mountains.', 'A cold current heats every tropical coast.'],
        ['Which pair best matches a temperate summer and winter in the lesson?', 'Mild summer and cool winter', 'Hot summer and extremely cold winter', 'Short, cool summer and very cold conditions for most of the year', 'Hot, dry summer and mild, wet winter'],
        ['A region is hot and dry, but scattered shrubs and grasses survive. What detail would support classifying it as semi-desert?', 'It receives slightly more rain than a typical desert.', 'Its summer rainfall is heavy enough for dense rainforest.', 'Its ground is permanently frozen.', 'Its winters are wet and mild while every summer is dry.'],
        ['Which observation is most useful for recognising the desert temperature pattern described?', 'Compare daytime heat with night-time conditions.', 'Compare the height of snow-covered peaks.', 'Check whether winters are wet and summers dry.', 'Check whether winters in an inland continent are very cold.'],
        ['What feature best explains why interiors of large continents can have pronounced seasons?', 'They are far from the moderating influence of the sea.', 'They all receive concentrated Equatorial sunlight.', 'Their temperatures depend only on ocean currents.', 'They all have frozen ground year-round.'],
        ['Which clue distinguishes polar precipitation from the heavy rain of tropical areas?', 'Very little falls, and it is mostly snow.', 'Frequent summer thunderstorms supply most of the rain.', 'It falls regularly throughout the year as mild rain.', 'The wettest period is a mild winter.'],
        ['Two places have hot summers. Which observation helps distinguish a Mediterranean one?', 'Its summer is dry and its winter is mild and wet.', 'It stays hot and wet all year.', 'Its winters are very cold and it lies far inland.', 'It is extremely cold in every season.'],
        ['Why does having a short, cool summer help distinguish tundra from the polar description?', 'The tundra description includes a brief summer, while polar regions are described as extremely cold all year.', 'Tundra summers are hot and dry.', 'Polar regions are described as having mild, wet winters.', 'The presentation gives regular rainfall all year as the main sign of tundra.'],
        ['Which clue would explain snow on a summit in summer without placing the location near a pole?', 'Very high altitude', 'Slightly greater rain than in a desert', 'A position just beyond the tropical zone', 'A large difference between day and night temperatures alone'],
        ['The map shows blue areas at high latitudes near the poles. Which climate label fits that position?', 'Polar', 'Tropical', 'Arid', 'Mediterranean'],
        ['A map zone sits between warm tropical areas and the cold polar areas. Which example is described as a mid-latitude climate?', 'Temperate', 'Tropical', 'Polar', 'Tundra'],
        ['What does the Mediterranean category on the world map help a reader locate?', 'Other areas with conditions like hot, dry summers and mild, wet winters', 'The month with the most rainfall at a particular site', 'The exact height of the highest peak', 'The total yearly rain at each individual location'],
        ['When using the slide’s general convention rather than the pictured sample legend, what would a higher rainfall bar represent?', 'A greater amount of rainfall', 'A higher average temperature', 'A higher altitude above the ground', 'A location farther from the Equator'],
        ['Using the sample graph’s own key, which series should you read to follow the changes in precipitation?', 'The line', 'The orange bars', 'The month labels on their own', 'The temperature scale used with the bars'],
        ['According to the case-study table, which factor accompanies latitude and the high-pressure belt in the Sahara example?', 'Distance from the sea', 'Heavy summer thunderstorm rain', 'Low altitude near the Equator', 'Snow on high summer peaks'],
        ['Which three factors are listed for the Cape Town example?', 'Proximity to the sea, latitude and ocean currents', 'Very high altitude, permafrost and polar latitude', 'Summer thunderstorms, frozen ground and distance from the poles', 'Low altitude, Equatorial latitude and dense inland rainforest'],
        ['What contrast can a mountain range create even when both slopes belong to the same broad region?', 'A wetter side and a drier side', 'A polar zone on both sides regardless of height', 'A summer on one slope and a winter on the other at the same time', 'A warm current on one slope and a cold current on the other'],
        ['Which statement about the Amazon Basin prevents overgeneralising about inland places?', 'An inland place can still receive heavy rainfall, as this tropical basin does.', 'Every inland place must have a continental climate.', 'All places far from the coast are cold all year.', 'No inland place can have low altitude.']
    ];

    const trueFalse = [
        ['Location is one of the reasons climates vary around the world in the introduction.', true, 'The introduction also lists altitude, distance from the sea and ocean currents.'],
        ['The climate regions in the lesson are based on temperature alone.', false, 'They are grouped using temperature and rainfall patterns.'],
        ['The world map shows a tropical belt rather than putting all tropical areas near the poles.', true, 'Tropical areas lie near the Equator.'],
        ['The presentation places most temperate regions right along the Equator.', false, 'The map notes give a band of 30° to 60° north and south.'],
        ['Subtropical winters are described as mild.', true, 'The subtropical slide contrasts mild winters with hot summers.'],
        ['The temperate slide says that only the winter months get rain.', false, 'It describes regular rainfall throughout the year.'],
        ['Dense forest is common in the tropical climate described.', true, 'The lesson links heavy rainfall and year-round heat with rainforests.'],
        ['Semi-deserts get less rainfall than deserts in the lesson.', false, 'They get slightly more rainfall.'],
        ['Day-time and night-time temperatures can differ greatly in deserts.', true, 'The desert slide highlights this daily contrast.'],
        ['A typical continental summer in the PDF is very cold.', false, 'Summers are hot, while winters can be very cold.'],
        ['Most precipitation mentioned for polar areas is snow.', true, 'Very little precipitation falls overall.'],
        ['The Mediterranean season with the main rainfall is described as summer.', false, 'The lesson describes wet winters and dry summers.'],
        ['The tundra has a summer, although the season is short and cool.', true, 'Its brief summer is part of the tundra description.'],
        ['Snow on a high mountain peak is presented as impossible in summer.', false, 'The presentation says snow can remain on high peaks even in summer.'],
        ['The Benguela example illustrates how a cold current can cool a coastal climate.', true, 'The lesson contrasts it with the warm Agulhas Current.'],
        ['The map legend distinguishes Mountains from Mediterranean climates.', true, 'Black is labelled Mountains, while Mediterranean is orange.'],
        ['The slide’s general directions say a line can be used to show temperature.', true, 'The bullet points give the bar-for-rainfall, line-for-temperature convention.'],
        ['The labelled number scale on the right of the sample graph is temperature in degrees Celsius.', false, 'That scale is precipitation in millimetres.'],
        ['The examples table groups the Himalayas and Drakensberg with desert climates.', false, 'Both are examples of High Mountain climate because of altitude.'],
        ['The Amazon Basin is listed as an example of a cold ocean current near a coast.', false, 'It is listed as a tropical basin near the Equator, at low altitude and with high rainfall.']
    ];

    const sections = [
        {
            title: 'Tropical, Subtropical and Temperate',
            memory: [
                ['Direct Equatorial sunlight', 'Reason given for high tropical temperatures'],
                ['Amazon Basin', 'Low-altitude, inland example with high rainfall'],
                ['Year-round heat', 'Temperature pattern of the tropical zone'],
                ['Rainforest', 'Dense vegetation associated with the tropical zone'],
                ['Just beyond the tropical zones', 'Location given for subtropical climates'],
                ['Summer thunderstorms', 'Frequent source of subtropical rain'],
                ['30° to 60° in both hemispheres', 'Latitude band linked to temperate regions'],
                ['Rain in all seasons', 'Rainfall pattern described for the temperate example']
            ],
            drag: [
                ['Moving from the Equator just beyond the tropical belt', 'Look for the change from year-round heat to hot summers and mild winters.'],
                ['Comparing tropical and temperate vegetation descriptions', 'The tropical description specifically mentions dense forests.'],
                ['Identifying a more direct angle of sunlight', 'Use it to explain stronger heating in low latitudes.'],
                ['Recording temperature and rainfall together', 'Distinguish between similar temperature patterns that have different rain patterns.']
            ],
            snake: [
                ['Which region would you encounter first if you started at the Equator and moved into the next zone described?', 'Tropical before subtropical', 'Polar before tropical', 'Temperate before tropical', 'Tundra before subtropical'],
                ['Which part of the year has especially heavy rainfall in the tropical description?', 'Summer', 'Only winter', 'No part because it is dry throughout the year', 'Only the short, cool summer characteristic of tundra'],
                ['Which weather event makes the subtropical rainfall description more specific than just saying the region is wet?', 'A summer thunderstorm', 'Snow remaining on high peaks', 'Permafrost forming beneath the ground', 'A wet Mediterranean winter'],
                ['What would you expect if you sampled every season in a temperate region rather than only its warmest season?', 'Regular rainfall and a change from mild summers to cool winters', 'No rainfall throughout the whole year', 'Year-round extreme cold with almost all precipitation as snow', 'Brief, cool summers following cold most of the year'],
                ['Which combination fits the climate table’s Amazon row?', 'Near the Equator, low in altitude and rainy despite its inland location', 'Far from the Equator, high and dry', 'Coastal, with a dry summer and wet winter', 'Near 30°N, within a high-pressure belt'],
                ['What common feature would support grouping separated places in the same climate region?', 'Similar long-term patterns of temperature and rain', 'Identical weather during one afternoon', 'Identical height even when their recorded climates differ', 'Being on the same continent even if rainfall and temperature differ'],
                ['Which place description fits subtropical more closely than continental?', 'Hot summers followed by mild winters', 'Hot summers followed by very cold winters', 'Constant extreme cold in all seasons', 'Cool summers above permanently frozen ground']
            ]
        },
        {
            title: 'Desert, Semi-Desert, Continental and Mediterranean',
            memory: [
                ['Very little rain', 'Key moisture limit for deserts'],
                ['Day-to-night contrast', 'Temperature range highlighted for deserts'],
                ['More rain than a desert', 'Feature separating a semi-desert from a desert'],
                ['Shrubs and grasses', 'Plant cover mentioned for a semi-desert'],
                ['Sahara', 'Example linked to 30°N and subtropical high pressure'],
                ['Interior of a large continent', 'Setting indicated for continental climates'],
                ['Wet winters and dry summers', 'Mediterranean rainfall pattern'],
                ['Western Cape', 'South African area with some Mediterranean climates']
            ],
            drag: [
                ['Almost no rain in a hot setting', 'Sparse plant growth fits the desert description.'],
                ['Somewhat more rain in the same kind of dry setting', 'Semi-desert conditions can support some more plants.'],
                ['Temperature compared between summer and winter far inland', 'The continental range includes hot summers and very cold winters.'],
                ['A mild winter that is also wetter than summer', 'Climate clues that together fit a Mediterranean region.']
            ],
            snake: [
                ['How does a semi-desert differ from the Sahara-type example when you compare the amount of rain alone?', 'It has a little more rain.', 'It always has heavy rain through all seasons.', 'It receives even less rain.', 'It has the same rainfall as a rainforest.'],
                ['Which line of evidence in the examples table is separate from the Sahara’s distance from the sea?', 'Its subtropical high-pressure belt', 'Its snow remaining on high peaks', 'Its wet, mild winters', 'Its cool summers and frozen ground'],
                ['Which time span is most relevant to the main temperature contrast given for continental climates?', 'From summer to winter', 'From day to night in a single desert day', 'From two thunderstorms in the same month', 'From a high summit to sea level'],
                ['Which of the named climate types best fits a hot summer followed by a mild, wet winter?', 'Mediterranean', 'Polar', 'Tundra', 'Continental'],
                ['What evidence would make a dry summer alone insufficient to identify a Mediterranean climate?', 'You also need to find out whether winters are mild and wet.', 'You only need to know whether it is snowy at the summit.', 'Desert and Mediterranean regions always have identical winters.', 'All places with a dry summer have permafrost.'],
                ['What effect of location is illustrated by comparing Cape Town with a continental interior?', 'The sea can moderate coastal temperatures, while inland settings can have greater extremes.', 'The interior is more moderated by the sea than Cape Town.', 'Both show extreme cold throughout the year.', 'Both are used as inland desert examples.'],
                ['Which map guidance would support looking for deserts away from the Equator without going as far as the poles?', 'The notes point to locations around 30° north and south.', 'The notes place deserts only inside the polar zones.', 'The notes place deserts only on high snow-covered peaks.', 'The notes give the Equator as the only location with dry conditions.']
            ]
        },
        {
            title: 'Polar, Tundra and High Mountain',
            memory: [
                ['The poles', 'Location of the Arctic and Antarctic examples'],
                ['Slanted sunlight', 'Reason given for weaker heating in polar regions'],
                ['Little precipitation, mostly snow', 'Moisture pattern described near the poles'],
                ['Arctic Circle', 'Location mentioned for tundra'],
                ['Permafrost', 'Ground that stays frozen'],
                ['Short, cool summer', 'Tundra season that contrasts with the polar description'],
                ['Summer snow on peaks', 'Sign of the cold conditions at high altitude'],
                ['Himalayas and Drakensberg', 'Named examples of the High Mountain climate']
            ],
            drag: [
                ['Cold explained by a location near a pole', 'The latitude comparison identifies incoming rays at a slant.'],
                ['Extreme cold with almost no rain', 'Compare the polar example’s low precipitation and mainly snowy conditions.'],
                ['A short cool season above frozen ground', 'The combination points to tundra.'],
                ['Cold on a high peak at low latitude', 'Height can produce cold conditions despite being close to the Equator.']
            ],
            snake: [
                ['Which comparison explains a cold region without using distance from the Equator?', 'The summit is cold because it stands at a much higher altitude.', 'The region is cold because it receives the direct Equatorial rays.', 'It receives more rain than a desert.', 'Its mild winter is the rainy season.'],
                ['What ground clue would strengthen a tundra identification if the climate is already known to have a brief cool summer?', 'The ground is often permanently frozen.', 'Dense rainforests cover the area.', 'The area is far from the sea and has hot summers.', 'Shrubs grow because there is slightly more rain than in a desert.'],
                ['How can a hot season at lower elevation and snow high on the same mountain be consistent?', 'High altitudes remain cold enough for peaks to retain snow.', 'Once a peak has snow, all lower elevations must be polar.', 'Snow at the summit means the area has a dry summer and a wet winter.', 'Latitude changes completely from the base to the peak.'],
                ['Which seasonal description fits the polar example rather than tundra’s short cool summer?', 'Extremely cold throughout the year', 'Hot in summer and mild in winter', 'Mild in summer and cool in winter', 'Hot, dry summers with wet winters'],
                ['What would you compare to tell whether a very cold site is a High Mountain or a polar example?', 'Its height and its position relative to the poles', 'Only whether the winter is wet', 'Only whether a desert has more shrubs', 'Only whether it has summer thunderstorms'],
                ['Which principle connects the examples of the Himalayas and the Drakensberg?', 'Altitude can help explain why mountains are cold.', 'Cold ocean currents control both locations.', 'They mark the latitude where deserts always occur.', 'The two ranges are both named in the coastal Mediterranean row.'],
                ['Why is the presence of snow alone insufficient to choose one of the cold-climate groups?', 'Both polar regions and high mountains are described as having snow.', 'Snow occurs only during Mediterranean summer.', 'Tundra always has hot summers in the lesson.', 'Deserts all receive a great deal of snow.']
            ]
        },
        {
            title: 'Climate Factors, Maps and Graphs',
            memory: [
                ['Warm Agulhas Current', 'Example linked to warmer coastal air'],
                ['Cold Benguela Current', 'Example linked to cooler coastal air'],
                ['Andes', 'Mountain example used to show relief affecting South American climates'],
                ['Yellow in a dry belt near 30°', 'The world map uses this colour for Arid areas.'],
                ['Red near the Equator', 'The world map uses this colour for Tropical regions.'],
                ['Black along high ranges', 'The world map uses this colour for Mountains.'],
                ['Degrees Celsius', 'Unit beside the sample graph’s left scale'],
                ['January to December', 'What the sample graph labels across its horizontal axis']
            ],
            drag: [
                ['Warm and cold sea currents', 'Help account for temperature differences along coasts.'],
                ['A line in the slide’s general graph convention', 'Follow it to read how temperature changes across the months.'],
                ['The orange bars in the pictured graph’s own legend', 'That specific example identifies the bars as temperature.'],
                ['Contrasting regions on either side of a mountain range', 'Relief can block rain and leave one side drier.']
            ],
            snake: [
                ['To trace the red belt close to the Equator, which part of the key do you follow?', 'Tropical', 'Polar', 'Mountain', 'Arid'],
                ['What could you learn by following the mountains category on a climate map?', 'Where the map locates mountain climates', 'What exact height each peak reaches', 'How much rain falls in a particular month', 'The exact temperature in degrees Celsius on each slope'],
                ['Which graph feature would help you compare different months rather than different climate regions?', 'The month labels along the bottom', 'The green areas in the climate map legend', 'The orange colour used for a map category', 'The high-pressure belt in the Sahara row'],
                ['Using the sample graph key, what do the below-zero orange bars near the start of the year represent?', 'Temperatures below zero', 'Less than zero precipitation in millimetres', 'A location south of the Equator', 'A month with no climate records'],
                ['Which factor would you investigate to find out why one side of the Andes is wetter than the other?', 'Relief', 'A difference in yearly calendars', 'The sample graph’s colour key', 'The degree labels on a thermometer'],
                ['How do the named ocean currents contribute different temperature effects?', 'Agulhas warms coastal climates, while Benguela cools them.', 'Both make nearby coasts warmer.', 'Agulhas brings cooler conditions while Benguela warms them.', 'Neither water current can alter nearby air temperature.'],
                ['If two coastal readings differ in temperature, which factor should you compare besides their latitude?', 'Whether a warm or cold current influences each coast', 'Which month appears first in a graph', 'How much permafrost appears in a desert', 'Whether the polar area is labelled blue on the world map']
            ]
        }
    ];

    const millionaire = [
        ['Which kind of evidence helps tell a wet climate from a dry one when temperatures are similar?', 'How much precipitation the regions receive', 'The region names alone', 'The colour of the temperature axis', 'The number of months printed in the year', 'A weather pattern has more than one feature.'],
        ['How could you tell a tropical region from a polar one without seeing their vegetation?', 'Compare year-round heat with year-round extreme cold.', 'Check which region shows hot summers and very cold winters.', 'Look for mild winters in both places.', 'Find which one has slightly more rain than a desert.', 'The PDF describes opposite temperature conditions for the two regions.'],
        ['Which comparison correctly pairs a typical tropical plant cover with the desert description?', 'Dense forest in the tropics and sparse vegetation in deserts', 'Dense forest in deserts and no plant cover in tropical regions', 'Frozen ground in deserts and shrubs only in tropical regions', 'Snowy peaks in every desert and every tropical forest', 'Think of the contrast between heavy rain and very little rain.'],
        ['Which observation would suggest that a hot place belongs just beyond the tropical zone rather than inside it?', 'Its summers are hot, but its winters are mild.', 'It has extremely cold conditions in all seasons.', 'It has high rainfall and stays hot throughout the year.', 'It has a short cool summer above frozen ground.', 'Look for a seasonal change in temperature that goes with the named zone.'],
        ['Which claim links the temperate region’s temperature and rainfall correctly?', 'A place may have cool winters while still receiving regular rain in both warmer and cooler months.', 'A place with cool winters always has snow and very little precipitation.', 'Temperate rainfall is confined to the summer storms.', 'A cool winter requires a dry summer and a wet winter.', 'Keep the temperature pattern and the rainfall pattern as separate clues.'],
        ['A label says that a place is extremely dry. What extra detail would help decide between desert and polar descriptions?', 'Whether it is hot or extremely cold throughout the year', 'Whether it also receives very little precipitation', 'Whether the title is printed above a map', 'Whether rainfall is measured on a monthly graph', 'Both descriptions can involve very little precipitation.'],
        ['Which factor would help explain why a coastline does not have the large seasonal extremes of a continental interior?', 'Proximity to the sea', 'Being located near frozen tundra', 'The presence of a high-pressure belt in the Sahara', 'The difference between a desert’s day and night', 'Identify the climate factor that changes between a coastline and a large interior.'],
        ['How do a hot desert day and a hot continental summer differ as clues about temperature range?', 'One is part of a daily contrast. The other is part of a seasonal contrast.', 'Both describe the difference from summer to winter only.', 'They only measure how much rain falls.', 'Both involve short cool summers and frozen ground.', 'Separate a day/night swing from a summer/winter swing.'],
        ['Which description would let you rule out both tropical and continental climates in a place with hot summers?', 'The summers are dry and the winters are mild and wet.', 'The climate is hot all year and there is heavy rainfall.', 'The winter is very cold and the region lies far inland.', 'The place has hot summers, with no other evidence.', 'Look for an observation that fits a third type.'],
        ['What source detail could help distinguish dry Mediterranean summers from desert dryness?', 'Mediterranean winters can be mild and wet.', 'Every Mediterranean season receives very little rain.', 'Deserts are identified by being wet throughout winter.', 'The two labels are interchangeable regardless of season.', 'Compare the annual rainfall pattern, not just a hot day.'],
        ['Which climatic feature can remain through the tundra’s short, cool summer?', 'Permanently frozen ground', 'Dense tropical forests', 'Hot, dry conditions in the summer typical of Mediterranean areas', 'Warmer sea currents heating the inland ground', 'The word for the ground condition contains a clue about how long it lasts.'],
        ['A mountain is near the Equator. Which outcome in the lesson shows that latitude does not explain everything?', 'Its very high peak is cold and can retain snow during summer.', 'Every elevation is equally hot through the year.', 'Its summit must have the temperate rainfall description because it is a mountain.', 'Its location necessarily puts it in the polar zones.', 'Consider the effect of elevation independently of latitude.'],
        ['Which description contrasts a cold current with a high mountain as influences on temperature?', 'One cools coastal climates through surrounding water, while the other is cold because of height.', 'Both cool a place for the sole reason that it is nearer the poles.', 'A cold current changes the altitude of the coast.', 'High mountains cool only when the Benguela Current flows past their summits.', 'Identify the two different factors in the lesson.'],
        ['Which feature would show that this map groups areas by climate rather than by political borders?', 'One climate colour can cover land in several different places.', 'Each climate colour identifies one country by name.', 'The legend lists twelve months.', 'The map gives a single temperature for each national capital.', 'Think about what the colours represent rather than what they are drawn over.'],
        ['What should a learner use to decide whether an unlabelled yellow patch is arid on the world map?', 'The legend beside the map', 'The precipitation scale on the climate graph', 'The monthly line on the sample graph', 'The list of seasons in the temperate paragraph', 'Read the key for the same visual.'],
        ['The notes place some dry regions around 30° in both hemispheres. What does the Sahara row add to that broad pattern?', 'It identifies 30°N and adds subtropical high pressure and distance from the sea to the example.', 'It says 30°S is the only possible latitude for an arid region.', 'It puts the Sahara in a low-altitude tropical basin close to the Equator.', 'It gives permafrost as the main cause of the Sahara’s dryness.', 'Compare the world pattern with the table’s site-specific factors.'],
        ['According to the sample graph’s own legend, what do you use to compare the temperatures of January and July?', 'The heights of the orange temperature bars relative to the Celsius scale', 'The precipitation line matched to the Celsius scale', 'The right-hand precipitation scale read as degrees', 'The world map’s temperature colours', 'The pictured graph’s key differs from the general convention in the slide text.'],
        ['In the pictured graph, the orange bars start below zero and rise above zero by spring. What type of change does that show?', 'Warming, because those bars represent temperature in this example', 'A change from negative rainfall to positive rainfall', 'The location moving from the southern to the northern hemisphere', 'A change in the symbols on the world map', 'Check the plotted series against its own legend.'],
        ['Why would reporting the precipitation line as a Celsius reading be wrong for the pictured graph?', 'The line represents precipitation, which uses the right-hand scale in millimetres.', 'Both axes measure temperature in Celsius.', 'The orange bars on the left represent rainfall in millimetres.', 'The month names are used as the units of precipitation.', 'Match the unit to the series.'],
        ['What should you check before using the slide’s bar-for-rainfall convention to read an unfamiliar climate graph?', 'Confirm what its own legend and scales say.', 'Assume every graph with bars must use that convention.', 'Read only the legend of the world map.', 'Ignore which numbers use rainfall units.', 'The chapter itself includes an example where the roles are reversed.'],
        ['How can the graph show one pattern for temperature and another for rainfall in the same place?', 'It plots separate measurements across the same months.', 'It changes a temperature value into a rainfall value.', 'It assigns each month a separate climate region without data.', 'It uses the same number and unit for both variables.', 'The measurements share the time labels but keep their own series.'],
        ['What could you examine to decide whether rain is regular or mainly seasonal on a climate graph?', 'How the precipitation measurements are distributed through the months', 'Whether polar climates are blue on the world map', 'How many degrees the temperature rises from the lowest point', 'Whether the month labels are printed under bars or a line', 'A rainfall pattern takes more than one month to describe.'],
        ['Which reading sequence correctly distinguishes two influences on Cape Town’s climate in the examples table?', 'Consider its ocean influence from currents and the sea, then consider its latitude as a separate factor.', 'Use its frozen ground to determine both ocean currents and latitude.', 'Treat altitude and the Arctic Circle as the factors listed for it.', 'Use the subtropical high-pressure belt listed for the Sahara as its only explanation.', 'The Cape Town row gives several factors, including position and ocean influence.'],
        ['What different role does relief have in the Andes example compared with warm currents?', 'Mountains can create wet and dry sides, while warm currents affect coastal temperature.', 'Both are examples of very cold winters in a continental interior.', 'Relief changes ocean water temperature in the same way as the Agulhas Current.', 'Both factors cause cold all year whether or not there are mountains.', 'One example focuses on rainfall and the other on temperature.'],
        ['Why are Himalayas and Drakensberg grouped together even though they are different places?', 'Their examples illustrate the same influence of very high altitude.', 'They are both near the Arctic Circle and must be tundra.', 'They share a winter-rain pattern alongside the Mediterranean Sea.', 'They are the two examples of cold ocean currents.', 'Find the common factor, not a shared place name.'],
        ['Which comparison shows why latitude is useful without making it the only explanation?', 'Near-Equator lowlands can be hot, yet a high-mountain peak can still be cold.', 'All low-latitude areas must have identical temperatures and rainfall.', 'Climate varies only because of the height of mountains.', 'The latitude of the poles gives the exact temperature of every place.', 'Compare a general latitude effect with the altitude exception.'],
        ['Which conclusion correctly relates the Amazon Basin to the idea of ocean influence?', 'Being inland does not prevent the heavy rainfall shown in this low-latitude example.', 'Distance from the sea stops the basin from receiving rain.', 'All inland climates match the Sahara regardless of latitude.', 'The basin’s precipitation is mostly snow because it is far from the sea.', 'The location column lists more than whether the basin is inland.'],
        ['Which two examples provide the best contrast between a place with low altitude and a place made cold by height?', 'Amazon Basin and Himalayas', 'Cape Town and the Mediterranean Sea', 'Agulhas Current and Benguela Current', 'The Arctic and Antarctic', 'Look for a lowland in one row and very high altitude in another.'],
        ['A region shows mild, wet winters, but a nearby side of a mountain is drier. Which explanation uses both parts of the lesson?', 'The regional pattern can be Mediterranean, and relief can account for different rainfall on either side of mountains.', 'If there is a drier slope the whole region must be a desert.', 'A mild, wet winter makes relief irrelevant to rainfall.', 'Any rainfall difference must come entirely from high altitude making the climate polar.', 'Combine a broad seasonal pattern with a local rainfall factor.'],
        ['Which method would give the strongest support for naming an unfamiliar climate region?', 'Use its place on the map and compare its temperature and rainfall patterns with the region descriptions.', 'Choose a label based only on the colour of a temperature graph.', 'Use one warm month as proof that the region is tropical.', 'Assign every coastal place the same climate because it is near water.', 'Use the location alongside the two kinds of data used to classify climate.']
    ];

    const jeopardy = [
        ['How is a climate region different from a list of today’s conditions in one town?', 'It groups an area by similar weather patterns over a long period.'],
        ['Which two kinds of data would you collect before assigning a region one of the climate types?', 'Temperature and rainfall.'],
        ['Name two temperature factors in the introduction that involve an area’s physical position, excluding ocean currents.', 'Any two of location or latitude, altitude and distance from the sea.'],
        ['What does the tropical description say about dense forests when temperature and rainfall are considered together?', 'Year-round heat and heavy rainfall are associated with dense rainforests.'],
        ['What distinguishes the seasons of the region just beyond the tropics from a temperate region?', 'Subtropical regions have hot summers and mild winters. Temperate regions have mild summers and cool winters.'],
        ['Compare the timing of rain given for subtropical and temperate climates.', 'Subtropical rain often comes in summer thunderstorms. Temperate rain is regular throughout the year.'],
        ['The temperate band is given as 30° to 60° north and south. How many degrees wide is that band in each hemisphere?', '30 degrees.'],
        ['What does the word “often” tell you about the description of deserts near 30° north and south?', 'That is a common location in the map notes, without saying all deserts are at exactly that latitude.'],
        ['Which two pieces of evidence support calling the Sahara example dry, one from its climate category and one from its influencing factors?', 'It is classified as a desert, which receives very little rain. The table also lists a subtropical high-pressure belt, latitude around 30°N and distance from the sea.'],
        ['Why would you expect some shrubs in semi-desert but much sparser cover in the desert example?', 'The semi-desert receives slightly more rainfall, which supports some shrubs and grasses.'],
        ['If a record covers only mid-afternoon in a desert, what important contrast in the lesson would it miss?', 'The difference between daytime and night-time temperatures.'],
        ['What information about a continental region would a summer-only record leave out?', 'How cold the winter can be and therefore how large the seasonal temperature range is.'],
        ['Which factor helps explain why an inland continental winter can be more extreme than a coastal winter?', 'Distance from the sea. A continental interior lacks as much moderating influence from the ocean.'],
        ['What seasonal clues would you look for in Cape Town’s rainfall record to connect it with its named climate?', 'Look for a dry summer and a wet winter, the Mediterranean rain pattern.'],
        ['Why is Western Cape a useful example alongside the Mediterranean Sea?', 'It shows that Mediterranean conditions also occur in part of South Africa, beyond the sea that gives the climate its name.'],
        ['Why is “cold and dry” not enough to distinguish a polar climate from the partly overlapping cold descriptions?', 'Check location and seasonality. The polar description is extremely cold all year near the poles, while tundra has a short, cool summer and high mountains are cold because of altitude.'],
        ['Besides being cold, how is polar precipitation different from the tropical pattern in the lesson?', 'Very little falls in polar areas and it is mostly snow, while the tropical description has heavy rainfall.'],
        ['What kind of polar sunlight produces less concentrated heating than at the tropical locations?', 'Slanted rays spread out more than direct Equatorial rays.'],
        ['What would change in a description that shifted from tundra to a High Mountain climate?', 'It would use elevation to explain the cold rather than the tundra location near the Arctic Circle, and might mention snow remaining on peaks in summer.'],
        ['The slides describe both a frozen surface and snow. Which of those is the clue about ground beneath a tundra region?', 'Permafrost, or permanently frozen ground.'],
        ['How does the Himalayas example show a limitation of predicting temperature from latitude alone?', 'High altitude can make mountain climates cold even at low latitudes or nearer the Equator.'],
        ['On the map the tropical areas are red and polar areas blue. Where are the red areas generally found in relation to the blue ones?', 'Closer to the Equator. The blue areas are nearer the poles.'],
        ['What difference in rainfall would you investigate near a boundary between an arid area and a Mediterranean area?', 'Whether rain stays very limited through the year or increases in a mild, wet winter.'],
        ['Why would you identify mountain areas on the map before assigning a climate based only on latitude?', 'Altitude can make high places cold at latitudes where nearby lowlands are warmer.'],
        ['What information can the broad climate-region map give you, and what monthly detail does it leave to a graph?', 'The map shows where climate types occur. A graph can show how temperature or rainfall varies across the months at a place.'],
        ['Following the general convention in the slide text, name the two visual methods and indicate what each represents.', 'Rainfall is shown with bars and temperature with a line.'],
        ['The pictured graph labels the orange bars “temperature” and the line “precipitation”. What is different from the bullet-point convention?', 'The pictured example swaps the usual roles given in the bullets. Its bars represent temperature and its line represents precipitation.'],
        ['The sample labels July’s orange temperature bar slightly higher than August’s. Which of the two months is warmer, and which scale do you check?', 'July is warmer. Check the left-hand scale in degrees Celsius.'],
        ['In the sample, the December temperature bar is below zero. What can you conclude about that month’s temperature?', 'The plotted temperature is below 0°C. The bar does not indicate negative rainfall.'],
        ['From November to December the sample’s precipitation line rises while its temperature bar falls. What does that show about the two measures?', 'A month can become wetter on the graph while its temperature decreases.'],
        ['What two factors besides its latitude does the examples table give for Cape Town?', 'Proximity to the sea and ocean currents.'],
        ['Name the warm current and say what it does to nearby coastal conditions.', 'The Agulhas Current contributes to warmer coastal conditions.'],
        ['If you were investigating the lower temperatures on a coast next to the Benguela Current, what property of the water would matter?', 'The Benguela is cold, so it contributes to a cooler coastal climate.'],
        ['How could you tell that a difference in coastal temperature is a current effect rather than just a coast-versus-inland difference?', 'Compare two coastal settings and check whether they are influenced by currents with different temperatures.'],
        ['Which continent’s climates are used to illustrate the impact of the Andes?', 'South America.'],
        ['What rainfall difference would you expect to find across a range if it blocks rain?', 'A wetter side and a drier side.'],
        ['Give one way mountains can modify temperature and one way they can modify rainfall.', 'High altitude makes temperatures colder. Relief can block rain and produce wetter and drier sides.'],
        ['What does the example table give as a counterexample to the idea that high rainfall requires a coastal location?', 'The Amazon Basin is inland but has high rainfall.'],
        ['Which climate groups provide examples of lasting cold, and what extra geographical clue can help tell them apart?', 'Polar, tundra and High Mountain. Look for proximity to a pole, tundra near the Arctic Circle with frozen ground, or a very high mountain range.'],
        ['What five factors does the climate-regions section link to differences in temperature and rainfall?', 'Latitude, altitude, distance from the sea, ocean currents and relief.']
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
