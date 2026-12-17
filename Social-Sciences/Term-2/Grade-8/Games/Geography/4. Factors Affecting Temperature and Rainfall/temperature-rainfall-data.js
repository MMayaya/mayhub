'use strict';

// Based on the text and diagrams on slides 2–12 of Factors Affecting Temp and Rainfall.pdf.
window.MayGrade8Term2Content = (() => {
    const definitions = [
        ['Weather', 'Atmospheric conditions on a particular day, including temperature, rain and wind.'],
        ['Climate', 'Average weather conditions over a long period, usually 30 years or more.'],
        ['Latitude', 'Distance north or south of the Equator. In this lesson it helps explain differences in heating.'],
        ['Equator', 'The line shown where the Sun’s rays reach Earth more directly and heat a smaller area.'],
        ['Direct rays', 'Sunlight that strikes the surface more straight on and concentrates energy into a smaller area.'],
        ['Slanted rays', 'Sunlight that strikes at an angle and spreads heating across a larger area.'],
        ['Solar energy', 'Energy received from the Sun. More reaches each square metre where the rays are concentrated.'],
        ['Distance from the sea', 'A factor that affects temperature because land changes temperature more quickly than seawater.'],
        ['Temperature moderation', 'Reduction of hot and cold extremes, such as the effect of the sea on the coast.'],
        ['Coastal area', 'A place near the sea, where the sea helps keep summers cooler and winters warmer than inland.'],
        ['Inland area', 'A place away from the moderating influence of the sea, where summer and winter temperatures can be more extreme.'],
        ['Altitude', 'Height above sea level. In the lesson, temperatures generally fall as altitude increases.'],
        ['Sea level', 'The zero-metre reference from which altitude is measured.'],
        ['Thin air', 'The less dense air found at higher altitudes. It holds less heat in the explanation given in the lesson.'],
        ['Ocean current', 'Moving ocean water that can warm or cool the air above it and affect nearby land.'],
        ['Relief', 'The shape and height of the land, including mountains that affect temperature and rainfall.'],
        ['Windward side', 'The side of a mountain that faces the approaching wind, where air is forced upwards.'],
        ['Leeward side', 'The side beyond a mountain crest, where air descends after crossing the mountain.'],
        ['Condensation', 'The process shown as rising moist air cools and forms cloud on the mountain diagram.'],
        ['Rain shadow', 'A dry area on the far side of a mountain where air sinks and warms.']
    ];

    const terms = [
        ['Mbombela', 'Which of the two places compared for latitude is closer to the Equator?'],
        ['George', 'Which place is the cooler example in the comparison with Mbombela?'],
        ['Cape Town', 'Which city is used to illustrate moderate coastal temperatures?'],
        ['Johannesburg', 'Which city appears both as the inland example and as the higher-altitude example?'],
        ['Durban', 'Which coastal city does the presentation link to the Agulhas Current?'],
        ['Port Nolloth', 'Which town is shown as a cool example because of the Benguela Current?'],
        ['Agulhas Current', 'What is the name of the warm current shown in the Indian Ocean on the map?'],
        ['Benguela Current', 'What is the name of the cold current along the western side of South Africa on the map?'],
        ['Indian Ocean', 'Which ocean is labelled next to the warm current on the map?'],
        ['Denser air', 'What kind of air does the altitude slide describe as trapping more heat near the ground?'],
        ['Sea', 'What natural feature is compared to an air conditioner in the distance-from-the-sea example?'],
        ['Land', 'Which surface heats and cools more quickly in the coastal comparison?'],
        ['Atmosphere', 'What layer is labelled around Earth in the diagram showing the Sun’s rays?'],
        ['Wind', 'What carries air warmed or cooled above an ocean current onto nearby land?'],
        ['Mountains', 'What barriers force approaching air to rise in the rainfall example?'],
        ['Rain', 'What falls on the slope where rising moist air cools and condenses?'],
        ['Karoo', 'Which place is used as an example of hot, dry rain-shadow conditions?'],
        ['Small area', 'In the latitude diagram, how much surface does the near-Equator bundle of rays cover compared with the slanted bundle?'],
        ['Shorter path', 'How does the near-Equator route through the atmosphere compare with the route of the rays striking at a slant?'],
        ['30 years or more', 'What period does the introduction give as usual for a climate average?']
    ];

    // Correct answers are listed first here. The converter rotates their display position.
    const spinChoice = [
        ['Which observation belongs in a daily weather report?', 'The wind was strong this afternoon.', 'The average conditions recorded over 30 years.', 'The height of the town above sea level.', 'The direction of a mapped ocean current.'],
        ['Which evidence would help describe climate rather than one day’s conditions?', 'Average temperature and rain recorded over decades', 'The temperature at this morning’s break', 'Wind during one afternoon', 'The rain recorded during one storm'],
        ['What happens to solar heating when the same bundle of rays is spread out?', 'Each square metre receives less heat.', 'A larger area makes each square metre receive more heat.', 'All areas automatically receive the same heating.', 'The heating becomes stronger only because the rays are slanted.'],
        ['At which location should more solar energy reach each square metre, based on latitude alone?', 'A place nearer the Equator with direct rays', 'A place farther away with the rays spread out', 'A high place because of the thin air', 'An inland place because land cools quickly'],
        ['Which feature would have to differ for latitude to explain a temperature difference between two places?', 'Their distances from the Equator', 'The names given to their nearby ocean currents', 'The direction air moves down a mountain', 'Whether the records were taken over 30 years'],
        ['Why is an inland winter likely to be colder than a coastal winter in the lesson’s example?', 'Land loses heat quickly and there is less influence from the sea.', 'Seawater cools faster than land.', 'Winter rays always strike inland places more directly.', 'Cold currents always travel through inland regions.'],
        ['Which comparison follows from the slower warming of the sea?', 'In summer, places near the sea tend to stay cooler than places inland.', 'In summer, the sea makes nearby places heat up faster than inland land.', 'Coastal summers and winters always have exactly the same temperature.', 'Inland places receive more rain because land heats quickly.'],
        ['What does a small summer-to-winter temperature difference suggest, with the other factors held constant?', 'A stronger influence from the sea', 'A complete absence of ocean influence', 'A place in a mountain rain shadow', 'Air that becomes thinner near sea level'],
        ['What difference between Cape Town and Johannesburg is used to illustrate the sea’s effect?', 'Cape Town has more moderate seasonal temperatures.', 'Johannesburg is more strongly moderated by the sea.', 'Cape Town has hotter summers and colder winters in the example.', 'Both are identified as seaside cities.'],
        ['How does air density change as altitude increases, according to the lesson?', 'Air becomes thinner.', 'Air becomes denser.', 'Air changes into seawater.', 'Air has the same density at all heights.'],
        ['Which place illustrates the warmer conditions often found at a low altitude?', 'Durban', 'Johannesburg', 'George in the latitude example', 'The crest of the mountain in the altitude diagram'],
        ['In the altitude illustration, which plotted height has the lowest temperature?', '3,000 m', '2,000 m', '1,000 m', 'Sea level'],
        ['A wind reaches shore after passing over a warm current. What kind of air does it bring?', 'Warmer air', 'Cooler air because the water lost heat', 'Air that must sink on the far side of a mountain', 'Air that has been cooled by a cold current'],
        ['What sequence shows the effect of a cold current on the land?', 'Cold water cools the air above it, then wind carries the cooler air ashore.', 'Wind first warms the water, then the cooled water heats the land.', 'Cold water makes air rise over a mountain before the wind forms.', 'The current cools land without affecting the air.'],
        ['What would be missing from an explanation that mentioned Port Nolloth’s cold water but stopped there?', 'How the water cools the air that winds carry onto the land', 'The heights in the altitude illustration', 'The amount of rain behind the mountain in the Karoo', 'How long it takes to measure climate'],
        ['What forces moist air to rise in the relief example?', 'The mountain blocks its path.', 'Air always rises when it reaches a colder current.', 'The rays spread over a large area.', 'Air sinks after crossing the crest.'],
        ['What happens to moist air as it climbs a windward slope?', 'It cools and can condense to form rain.', 'It warms and makes a rain shadow immediately.', 'It sinks and stays dry.', 'It loses its contact with the mountain and stops moving.'],
        ['Why is the area beyond a mountain generally drier in the diagram?', 'Air descends and warms after crossing the crest.', 'Moist air begins to rise there for the first time.', 'The Sun’s rays become less direct at the crest.', 'Warm seawater moves beneath the mountain.'],
        ['Which place comparison illustrates the rainfall effect of mountains?', 'Durban receives more rain, while the Karoo is dry under a rain shadow.', 'The Karoo gets more rain than Durban because air rises there.', 'Port Nolloth is wet only because it is inland.', 'Johannesburg gets a rain shadow because it is a high-altitude city.'],
        ['What explains both “cooler” and “wetter” on the windward side?', 'Higher ground is cooler and the uplifted air cools enough to produce rain.', 'Air sinks, warms and produces rain in the dry air behind the mountain.', 'Cold seawater makes all high ground wet.', 'Strong direct rays spread heat across a larger area.']
    ];

    const trueFalse = [
        ['Rain and wind observed on one day are examples of weather conditions.', true, 'Weather describes daily conditions.'],
        ['One unusually hot day is enough to describe the climate of a place.', false, 'Climate is based on averages over a long period.'],
        ['The near-Equator rays in the diagram travel a shorter distance through the atmosphere.', true, 'The more slanted route is labelled as the longer distance.'],
        ['The Sun’s rays heat a smaller area when they strike at a slant.', false, 'Slanted rays spread heating over a larger surface.'],
        ['In the latitude example, George is farther from the Equator than Mbombela.', true, 'The two places illustrate cooler and warmer conditions at different latitudes.'],
        ['The sea heats and cools more rapidly than the land in the lesson’s coastal comparison.', false, 'Land changes temperature faster.'],
        ['In the day/summer coastal diagram, the land is labelled warm and the sea cool.', true, 'The diagram shows the relative temperatures of the two surfaces.'],
        ['In the night/winter panel, the sea is shown as cooler than the land.', false, 'The sea is labelled warm and the land cool.'],
        ['The sea’s slow cooling helps moderate cold conditions at the coast in winter.', true, 'The water retains warmth longer than land.'],
        ['The altitude diagram labels 2,000 m as warmer than 1,000 m.', false, 'It labels 2,000 m as 17°C and 1,000 m as 23.5°C.'],
        ['The two altitude examples place Johannesburg higher than Durban.', true, 'Johannesburg is the higher-altitude example.'],
        ['The air at a greater altitude is shown as denser in the explanation.', false, 'The lesson describes it as thinner.'],
        ['An ocean current affects the temperature of the air directly above it.', true, 'Warm water warms that air and cold water cools it.'],
        ['The map puts both the Benguela and Agulhas currents along the same side of South Africa.', false, 'They are shown on opposite sides.'],
        ['Onshore wind can transfer the temperature influence of a current to nearby land.', true, 'The wind carries the air above the current inland.'],
        ['Durban is the cold-current example and Port Nolloth the warm-current example.', false, 'Durban is linked to warm Agulhas water and Port Nolloth to cold Benguela water.'],
        ['Rising air cools before it condenses in the rain-shadow diagram.', true, 'Cooling and condensation are shown above the windward slope.'],
        ['Air stays on the windward slope after crossing the crest.', false, 'The side after the crest is the leeward side.'],
        ['The arrows on the leeward slope show drier air moving downslope.', true, 'The air has crossed the mountain and advances into the rain shadow.'],
        ['The Karoo is the example of a wetter place on the windward slope.', false, 'It illustrates dry, hot conditions associated with a rain shadow.']
    ];

    const sections = [
        {
            title: 'Weather, Climate and Latitude',
            memory: [
                ['Rain on one afternoon', 'An example of a daily condition'],
                ['Temperatures averaged over decades', 'A long-term pattern rather than an individual reading'],
                ['Distance from the Equator', 'Factor 1 in the lesson'],
                ['More direct sunlight', 'Rays arrive closer to straight on'],
                ['Heating over a wider surface', 'Effect of rays coming in at a slant'],
                ['Mbombela', 'The warmer place in the latitude example'],
                ['George', 'The place compared with Mbombela that is farther from the Equator'],
                ['Longer route through the atmosphere', 'Path taken by the slanted bundle of rays in the diagram']
            ],
            drag: [
                ['Reporting today’s wind and rainfall', 'Describes the state of the atmosphere on one day.'],
                ['Averaging decades of observations', 'Describes a typical pattern of conditions.'],
                ['Direct rays on a small area', 'More solar energy reaches each part of the surface.'],
                ['Slanted rays with a wider footprint', 'The same bundle of rays spreads its heat more thinly.']
            ],
            snake: [
                ['Which word describes the combination of today’s temperature, rain and wind?', 'Weather', 'Climate', 'Altitude', 'Latitude'],
                ['Which detail in a record would suggest it describes climate?', 'It averages conditions across many years.', 'It reports one rain shower.', 'It gives the time the wind changed this afternoon.', 'It describes the air above a current at one moment.'],
                ['Which factor measures a place’s position relative to the Equator?', 'Latitude', 'Relief', 'Distance from the sea', 'Altitude'],
                ['Where do the less direct rays strike in the latitude example?', 'Farther from the Equator', 'Nearest the Equator', 'Where they cover the smallest area', 'Only on the beaches of Cape Town'],
                ['Which type of heating would produce a warmer place nearer the Equator?', 'More concentrated heating', 'Heating spread more thinly', 'A longer route for more slanted rays', 'Less heating per square metre'],
                ['Which two labels show how the footprint of a bundle of sunlight changes in the latitude drawing?', 'Small area for more direct rays and large area for slanted rays', 'Small area for both bundles', 'Large area for direct rays and small area for slanted rays', 'Only the higher-altitude location has a labelled footprint'],
                ['A learner draws sunlight taking the longer route shown through the atmosphere. How should those rays strike the surface?', 'At a slanted angle', 'Straight on at the Equator', 'Perpendicular to the ground where heating is most concentrated', 'On the smallest possible patch of ground']
            ]
        },
        {
            title: 'Distance from the Sea and Altitude',
            memory: [
                ['Cape Town', 'Coastal example with moderate temperatures'],
                ['Johannesburg', 'Inland example with hot summers and cold winters'],
                ['Slow warming and cooling', 'How the sea changes temperature compared with land'],
                ['Cool sea and warm land', 'Temperature labels in the day/summer panel'],
                ['Warm sea and cool land', 'Temperature labels in the night/winter panel'],
                ['0 m', 'Height labelled sea level in the altitude diagram'],
                ['17°C', 'Temperature labelled at 2,000 m in that diagram'],
                ['10.5°C', 'Temperature marked at the highest point in the diagram']
            ],
            drag: [
                ['The sea warms slowly in summer', 'Nearby coastal places heat less strongly than inland places.'],
                ['Water retains its warmth longer in winter', 'Places on the coast are less affected by cold extremes.'],
                ['Smaller influence from the sea', 'The land heats and cools rapidly, producing more seasonal contrast.'],
                ['Moving to higher ground', 'Temperatures generally decrease as height above sea level increases.']
            ],
            snake: [
                ['What makes the sea a useful comparison with an air conditioner?', 'It moderates the temperature of nearby places.', 'It gives all places a rain shadow.', 'It warms and cools faster than land.', 'It makes nearby places hotter in summer and colder in winter.'],
                ['Which type of area is more affected by rapid heating and cooling of land?', 'An inland area', 'A coast strongly influenced by the sea', 'An area beneath a warm ocean current', 'The Equator itself'],
                ['The day/summer arrows near the surface move from the cool sea toward the warm land. Where does the return flow higher up go?', 'From land back toward the sea', 'In the same direction as the surface flow', 'Straight down without crossing the shore', 'Only inland, parallel to the surface flow'],
                ['Which way do the arrows near the surface point in the night/winter panel?', 'From cool land toward warm sea', 'From warm sea toward cool land', 'Straight up above the coast at all points', 'Only toward the cool land, as in the day/summer panel'],
                ['What do Johannesburg and Durban show when compared for altitude?', 'A higher location can be cooler than a lower one.', 'Higher ground is always warmer than lower ground.', 'The higher example is the one nearer sea level.', 'Altitude measures distance from the Equator.'],
                ['Which is the warmest label in the altitude diagram?', '30°C', '23.5°C', '17°C', '10.5°C'],
                ['Based on the diagram’s values, would the air at 2,000 m or sea level be warmer?', 'Sea level', '2,000 m', 'Both are shown at 17°C.', 'Both are shown at 30°C.']
            ]
        },
        {
            title: 'Ocean Currents and Coastal Air',
            memory: [
                ['Agulhas Current', 'Warm current linked to Durban'],
                ['Benguela Current', 'Cold current linked to Port Nolloth'],
                ['Indian Ocean', 'Ocean label beside the Agulhas Current'],
                ['Western side of South Africa', 'Side of the map where the Benguela Current is drawn'],
                ['Warm water', 'Raises the temperature of the air above a warm current'],
                ['Cold water', 'Lowers the temperature of air above a cold current'],
                ['Wind blowing onto land', 'Carries the current’s effect on air to the coast'],
                ['Temperature of coastal land', 'Condition affected when warm or cool air blows in']
            ],
            drag: [
                ['Air passes over the Agulhas Current', 'Contact with warm water can warm the air before it reaches land.'],
                ['Air passes over the Benguela Current', 'Contact with cold water can cool the air before it reaches land.'],
                ['Durban as a current example', 'Shows the warmer conditions associated with a warm current.'],
                ['Port Nolloth as a current example', 'Shows the lower temperatures associated with a cold current.']
            ],
            snake: [
                ['Which part of the surroundings is directly warmed by a warm current before the land is affected?', 'The air immediately above the water', 'The top of a mountain far inland', 'The ground on the far side of the mountain', 'The air over a different cold current'],
                ['What follows after a cold current changes the temperature of the air above it?', 'Winds can carry the cooler air ashore.', 'That air becomes warmer when it crosses the same cold water.', 'Rain stops everywhere along the coast.', 'The current carries the land offshore.'],
                ['Which direction do the Benguela arrows point on the western side of the diagram?', 'Towards the top of the map, away from the southern tip', 'Towards the bottom of the map, directly into the southern tip', 'Across the interior of South Africa', 'East along the whole southern coastline'],
                ['How is the Agulhas Current depicted on the map compared with the Benguela?', 'It approaches from the Indian Ocean side.', 'It is drawn along the same western stretch.', 'It is shown travelling across land.', 'It is the cold current drawn beside Port Nolloth.'],
                ['What changes if the water under a wind is cold instead of warm?', 'It can lower rather than raise the air temperature.', 'It always warms the air more strongly.', 'It determines the altitude of the land.', 'It keeps the wind from moving onto the coast.'],
                ['What paired evidence shows that proximity to the sea is only part of the explanation for coastal temperatures?', 'Durban and Port Nolloth are affected by currents with different temperatures.', 'The air becomes thinner at altitude.', 'George is farther from the Equator than Mbombela.', 'The Karoo lies in a rain shadow.'],
                ['Which observation from the PDF would you use to check whether a coastal difference is linked to currents?', 'Compare the kind of current near each coast and whether its air reaches the land.', 'Compare a single afternoon of rainfall on two inland mountain slopes.', 'Read only the climate averaging period.', 'Compare the direction of the two rays closest to the Equator.']
            ]
        },
        {
            title: 'Mountains, Rainfall and Rain Shadows',
            memory: [
                ['Prevailing winds', 'Arrows carrying air towards the mountain in the rain-shadow diagram'],
                ['Warm moist air', 'Air approaching the mountain from over the water in the diagram'],
                ['Uplift', 'Air being forced up the side that faces the wind'],
                ['Cloud and rain', 'What appears where air cools and condenses on the uphill side'],
                ['Air crossing the crest', 'Movement connecting the rising and sinking stages'],
                ['Descending air', 'Air that warms while moving down the far side'],
                ['Durban', 'The place used to illustrate more rain linked to mountains'],
                ['Karoo', 'The example of hot, dry conditions in the rain shadow']
            ],
            drag: [
                ['Air reaches a mountain barrier', 'The approach is blocked and air is lifted up the slope.'],
                ['Moist air loses heat on the uphill slope', 'Condensation and rainfall can follow.'],
                ['Air descends after crossing the mountain', 'It warms as it moves down the leeward side.'],
                ['Dry air advances away from the mountain', 'The land behind the mountain lies in a rain shadow.']
            ],
            snake: [
                ['Which kind of air approaches the mountain in the rainfall illustration?', 'Warm moist air', 'Cool dry air already descending', 'Dry air from inside the mountain', 'Thin air sinking from the highest point'],
                ['At what point in the diagram are clouds shown forming?', 'Where the moist air rises and cools', 'After dry air has reached the flat land beyond the slope', 'Before moist air starts to rise over the water', 'At the warmest part of the leeward descent'],
                ['What happens to the direction of air movement after the crest?', 'It starts to descend.', 'It continues climbing the same windward slope.', 'It turns back over the water before descending.', 'It stops moving.'],
                ['How does the temperature of the air change as it sinks?', 'It increases.', 'It decreases.', 'It becomes the same as rising air at every point.', 'It stays fixed at the same temperature as at the crest.'],
                ['Which side is likely to get less rain as prevailing winds bring moist air to the mountain?', 'The side sheltered behind the crest', 'The slope facing the incoming moist winds', 'The uphill side where the air condenses', 'The location where rain is pictured'],
                ['What does the description of the Karoo illustrate about areas behind mountains?', 'They can be hot as well as dry.', 'They are generally wetter and colder than the uphill slope.', 'They always receive stronger winds carrying moist air uphill.', 'They have the same conditions as the crest.'],
                ['Which pair of processes goes with the two different slopes?', 'Cooling during ascent and warming during descent', 'Warming during ascent and cooling during descent', 'Condensation only after sinking and warming', 'Dry air rising first, followed by moist air only on the far side']
            ]
        }
    ];

    const millionaire = [
        ['Which pair belongs together as examples of the same factor?', 'Mbombela and George for latitude', 'Durban and Port Nolloth for altitude', 'Cape Town and Johannesburg for rain shadow', 'Durban and the Karoo for ocean currents', 'Look for the two places compared by distance from the Equator.'],
        ['Which comparison puts daily observations and long-term patterns in the right order?', 'Today’s rainfall is weather. The average pattern over decades is climate.', 'Today’s rainfall is climate. The average pattern over decades is weather.', 'Both describe climate because they refer to rainfall.', 'Neither applies unless the rainfall is measured at altitude.', 'Look at how much time each description covers.'],
        ['A school averages wind and temperature over 30 years. Which comparison would use those results correctly?', 'Compare the school’s usual conditions with another place’s long-term averages.', 'Use the averages as the exact temperature at noon today.', 'Record them as the wind direction during one afternoon.', 'Use them to determine whether a place is above sea level.', 'Think about the difference between usual conditions and one reading.'],
        ['Two groups draw the same number of sunlight arrows. One spreads them over more ground. What should its diagram show?', 'Less heating at each point in the larger area', 'More heating at each point in the larger area', 'Less heating only on the smaller area', 'The same amount of heating at every point on both drawings', 'Compare the energy received per square metre.'],
        ['If the Sun’s rays strike both places at similar angles, which comparison would test the effect of distance from the sea?', 'Compare a coastal town and an inland town with otherwise similar conditions.', 'Compare two towns equally far from the sea only by their height.', 'Compare both slopes of a mountain only for rainfall.', 'Compare the two sides of an ocean current without looking at the land.', 'Keep the angle similar and change proximity to the sea.'],
        ['Which pair of summer and winter conditions would show a wide seasonal range?', 'A hotter summer and a colder winter', 'A cooler summer and a warmer winter', 'Equal summer and winter temperatures', 'A cool sea and warm land on the same summer day', 'Look for the combination with the biggest difference between the seasons.'],
        ['Suppose an inland town gained the sea’s moderating influence. Which pair of changes would the lesson predict?', 'Cooler summers and warmer winters', 'Hotter summers and colder winters', 'Warmer summers and warmer winters', 'Cooler summers and colder winters', 'Think of what the sea does to both extremes.'],
        ['Which sequence links the relative temperatures in the day/summer diagram to the vertical arrows?', 'Warm air rises over land and cooler air sinks over the sea.', 'Warm air sinks over land and cool air rises over the sea.', 'Air rises over both surfaces at once.', 'Air sinks over both surfaces and never returns.', 'Consider where the diagram shows upward and downward motion.'],
        ['What reverses between the day/summer and night/winter panels?', 'The surface flow moves towards land in the first and towards sea in the second.', 'The sea and land swap locations.', 'Water starts heating faster than the land.', 'Both panels begin showing winds blowing only over water.', 'Follow the arrows closest to the two surfaces.'],
        ['Which day-to-night change is consistent with land changing temperature quickly?', 'The surface marked warm in the day/summer panel is marked cool at night/winter.', 'The land stays warmer than the sea in both panels.', 'The land is marked cool by day and warm at night.', 'The label on the land is unchanged between panels.', 'Compare the land temperature labels in the two panels.'],
        ['The altitude diagram labels 0 m as 30°C and 1,000 m as 23.5°C. What is the difference?', '6.5°C', '3.5°C', '10°C', '23.5°C', 'Subtract the temperature at the higher point from the sea-level value.'],
        ['At sea level the altitude diagram gives 30°C. At 2,000 m it gives 17°C. What direction and amount of change does that show?', 'A decrease of 13°C with height', 'An increase of 13°C with height', 'A decrease of 17°C with height', 'An increase of 30°C with height', 'Compare the values rather than assuming the same temperature everywhere.'],
        ['Between 2,000 m at 17°C and 3,000 m at 10.5°C, which location is colder and by how much?', '3,000 m is colder by 6.5°C.', '2,000 m is colder by 6.5°C.', '3,000 m is colder by 10.5°C.', 'Both are equally cold.', 'The greater height has the smaller labelled temperature.'],
        ['Which conclusion is supported by all four plotted altitude levels?', 'Temperature falls at each step from sea level to the top.', 'Only the first step gets cooler.', 'The highest two points become warmer with height.', 'Sea level has a lower temperature than 3,000 m.', 'Follow the whole set of values from bottom to top.'],
        ['Two places are equally far from the sea and have similar latitudes. One is much higher. What does the lesson suggest checking first?', 'Whether the higher place is cooler because of altitude', 'Whether the higher place has stronger sea moderation', 'Whether the Equator has moved closer to the higher place', 'Whether a cold current flows through the land at the higher place', 'Use the factor that differs in this comparison.'],
        ['A place on a slope has cooler conditions but no rainfall information is given. What does the PDF let you conclude?', 'Higher ground can help explain the cooler temperature. More information is needed to identify a rainfall pattern.', 'Any cooler place must be in a rain shadow.', 'Any higher place always receives more rain on both slopes.', 'Cooler temperatures prove that a cold current reaches the slope.', 'Temperature and rainfall need different evidence.'],
        ['Which evidence distinguishes the altitude comparison from the ocean-current comparison that also names Durban?', 'Altitude compares Durban with Johannesburg. The current comparison uses Port Nolloth.', 'Both comparisons use only Cape Town and Johannesburg.', 'The current comparison uses Durban and the Karoo.', 'The altitude comparison uses Durban and George.', 'Look at which other place is paired with Durban in each case.'],
        ['What makes an ocean current different from the wind in the temperature example?', 'The current moves water. The wind carries air affected by that water.', 'Both are described as water travelling toward the mountain.', 'The current carries air and the wind carries only seawater.', 'Both simply describe temperature with height.', 'Identify what is moving in each case.'],
        ['Which observed change would be the first effect expected after air passes over the warm Agulhas Current?', 'The air above the water warms.', 'The land warms before the air above the water changes.', 'The air above the current becomes thinner because altitude increases.', 'The rainfall behind mountains increases immediately.', 'Follow the transfer from water to air and then to land.'],
        ['What could happen if wind no longer carried air from a current onto the land?', 'The link that transfers the current’s temperature influence to land would be weakened.', 'The sea would start heating and cooling as fast as the land.', 'The normal decrease of temperature with height would reverse.', 'The Sun’s rays would spread over a wider area near the Equator.', 'Think about which part of the water-to-air-to-land chain has changed.'],
        ['Which contrast between warm and cold currents should appear in a diagram of two nearby coastlines?', 'The air over one current warms while the air over the other cools.', 'Both currents warm the air above them by the same amount.', 'The warm current cools only the air directly above it.', 'The cold current transfers warmth and the warm current transfers cooling.', 'The water can change the temperature of the air in opposite directions.'],
        ['Which comparison uses the current map together with the written examples?', 'The Agulhas Current on the Indian Ocean side helps explain Durban’s warmth. The western Benguela Current helps explain Port Nolloth’s cool conditions.', 'The Agulhas flows along the western side near Port Nolloth and cools it.', 'The Benguela flows along the Indian Ocean side and warms Durban.', 'Both currents are drawn along the same coastline and make both places warmer.', 'Match each map position to the named example.'],
        ['Moist air is blowing toward a mountain. Which event must happen before the rain shown on the windward slope?', 'The air rises and cools.', 'The air has already sunk into the rain shadow.', 'The warm air moves downslope first.', 'The cool air is carried onto land by the cold Benguela Current.', 'Follow the uphill arrows before looking for rainfall.'],
        ['Which part of the rain-shadow diagram best supports the conclusion that the drier air has crossed the mountain?', 'The arrows showing dry air moving down the far slope', 'The incoming arrows over the water', 'The rain on the slope facing the wind', 'The clouds where air first rises on the near slope', 'Look for the label on the side after the crest.'],
        ['If the incoming moist wind reached the other side of an otherwise similar mountain, which side would become windward in this model?', 'The side that now faces the incoming wind', 'The side permanently labelled leeward, regardless of direction', 'Always the warmer and drier side after the crest', 'Neither side, because a mountain never affects wind', 'Windward is defined by the direction from which wind arrives.'],
        ['Which statement explains why a mountain can produce a sharp rainfall contrast over a short distance?', 'Air rises and produces rain on one slope, then sinks and warms on the other.', 'Air warms the same way on both sides.', 'Both slopes get their rain exclusively from a cold ocean current.', 'Rainfall depends on latitude alone even across the same mountain.', 'Follow the same airflow across the crest.'],
        ['What extra information would help decide which slope receives more rain in the diagram’s model?', 'The direction that the prevailing moist wind approaches from', 'The length of a climate record alone', 'The name of the highest plotted altitude', 'The prevailing temperature of the atmosphere near the Equator', 'First identify the slope the wind reaches.'],
        ['Why is it possible for the side behind a mountain to be dry even though moist air approaches the mountain?', 'Rain forms during the earlier ascent. Drier air then descends on the other side.', 'All moisture first condenses behind the peak and returns uphill.', 'The sea heats and cools more quickly than land.', 'The highest part of the mountain blocks sunlight only at the Equator.', 'The uphill and downhill stages have different effects.'],
        ['Which explanation uses two separate ideas from the PDF to describe Durban?', 'A warm current helps explain its warmth and mountain uplift helps explain more rain.', 'High altitude and a cold current make it cold and rainy.', 'Distance from the sea explains both its warmth and the Karoo’s rain shadow.', 'The Benguela Current and sinking air account for both features.', 'Use an ocean factor for the temperature and a land factor for the rain.'],
        ['A warm coast can have cooler summers than inland areas. Which two effects explain how both can be true?', 'A warm current can warm coastal air while the sea’s slow heating moderates summer temperatures.', 'A warm current warms only inland areas and the sea heats faster than the land.', 'Latitude causes both effects regardless of seawater.', 'Warm currents change altitude and colder summers follow automatically.', 'Distinguish the temperature of the current from how quickly the sea warms.']
    ];

    const jeopardy = [
        ['What could you call the conditions recorded on Tuesday even if you do not know the long-term average?', 'Tuesday’s weather.'],
        ['What must be done with many years of observations before they describe climate in the lesson’s sense?', 'Calculate or describe the average conditions over that long period.'],
        ['Give one element that can be part of both a daily report and a long-term climate average.', 'Temperature, rain or wind.'],
        ['Why is the area covered by the Sun’s rays more informative than simply counting rays in the latitude diagram?', 'The same rays can concentrate their energy on a small area or spread it over a larger one.'],
        ['What two features of the near-Equator bundle distinguish it from the slanted bundle in the diagram?', 'The rays travel a shorter path through the atmosphere and cover a smaller area.'],
        ['Which location is warmer in the latitude example, and what is its relative position?', 'Mbombela is warmer and closer to the Equator than George.'],
        ['If you drew the rays to show the comparison between George and Mbombela, which place would have the wider heating footprint?', 'George, because it is farther from the Equator and the rays arrive at a greater slant.'],
        ['Why does a slanted bundle of rays have a wider footprint in the diagram?', 'It meets Earth’s surface at an angle, so the bundle spreads across more ground.'],
        ['Which feature of the sea accounts for both cooler coastal summers and warmer coastal winters?', 'It heats and cools slowly.'],
        ['Which town in the coastal contrast has the larger seasonal extremes, and what surface drives those extremes?', 'Johannesburg. Inland land heats up and cools down quickly.'],
        ['Why is cooler in summer a comparison between places rather than a claim that coastal summers are colder than coastal winters?', 'The PDF compares the coast with inland locations during each season.'],
        ['What do the day/summer and night/winter panels show about the return flow above the surface?', 'It runs in the direction opposite the arrows near the surface in each panel.'],
        ['Where does air rise near the warmer surface in the night/winter diagram?', 'Above the relatively warm sea.'],
        ['In the day/summer panel, which labelled surface lies beneath the downward arrows?', 'The relatively cool sea.'],
        ['Which of the two factors, distance from the sea or altitude, is illustrated by the different seasonal extremes of Cape Town and Johannesburg?', 'Distance from the sea. The coastal location is moderated while the inland location experiences greater extremes.'],
        ['What does height above sea level tell us that distance from the sea does not?', 'How far above the sea-level reference a place is, rather than how far it is from the coast.'],
        ['How does the altitude slide link denser air to warmer conditions?', 'At low altitude, denser air traps more heat near the ground in the lesson’s explanation.'],
        ['Between the illustration’s 1,000 m and 3,000 m labels, how much elevation is gained?', '2,000 m.'],
        ['The diagram labels 1,000 m as 23.5°C and 3,000 m as 10.5°C. How much cooler is the higher point?', '13°C cooler.'],
        ['The altitude illustration marks sea level at 30°C and 3,000 m at 10.5°C. What is the temperature range between those labels?', '19.5°C.'],
        ['At which labelled altitude in the illustration is the temperature still above 20°C but below the sea-level value?', '1,000 m, where the diagram gives 23.5°C.'],
        ['Which result stays consistent whether you read the altitude text or look at the illustration?', 'Temperatures decrease with increasing altitude.'],
        ['Why does calling Durban the lower-altitude example tell us something different from calling it the warm-current example?', 'One description concerns its height and the other concerns the ocean water that influences its air.'],
        ['Name the two currents in the PDF and identify which one is cold.', 'Agulhas and Benguela. Benguela is cold.'],
        ['Describe the path shown by the Agulhas arrows as they approach the southern end of South Africa.', 'They move down along the Indian Ocean side and curve around the southern coast.'],
        ['On which side of the outline is the Benguela Current, and what does that current do to the air?', 'It is on the western side and cools the air above it.'],
        ['If winds move from a cool current onto the land, why would saying the current flows across the land be misleading?', 'The water stays in the ocean. It is the cooler air that the wind carries onto land.'],
        ['What two pieces of evidence would link a named coastal place to a particular current?', 'Identify the current near that coast and whether its water warms or cools the air, as in the Durban and Port Nolloth examples.'],
        ['Which two different roles does air play in the ocean-current and mountain examples?', 'It carries the current’s temperature influence onto land and rises, cools or descends when it meets mountains.'],
        ['What does the direction of the prevailing winds tell us about where the rainy slope is likely to be?', 'The slope facing the incoming moist air is the one on which that air rises and can produce rain.'],
        ['Which two arrows in the mountain diagram show opposite vertical movements?', 'The rising flow on the windward slope and the sinking flow on the leeward slope.'],
        ['What evidence shows that the rain-shadow diagram involves more than a change in temperature?', 'The illustration also shows cloud and rain on the windward side and dry air beyond the crest.'],
        ['Name the stage between cooling on the rising slope and rainfall.', 'Condensation.'],
        ['Why does the diagram show condensation before the air reaches the leeward slope?', 'Condensation happens while moist air rises and cools on the windward slope. After the crest, drier air descends.'],
        ['What evidence identifies the drier side as a rain shadow, rather than simply a place far from the sea?', 'The dry area is behind a mountain, after the air has risen and brought rain on the windward side.'],
        ['In which order do the main stages of airflow appear in the rain-shadow diagram?', 'Moist air approaches, rises and cools, condenses and produces rain, then drier air sinks and warms on the other side.'],
        ['Which feature separates the area of cooling and condensation from the area where dry air moves downward?', 'The mountain crest.'],
        ['Why might two places at a similar height on opposite sides of the same mountain still get different rainfall?', 'One side faces rising moist air and the other is in a rain shadow after the air crosses the mountain.'],
        ['Which factor best explains a change in rain across a single mountain, and which explains a change in heating with distance from the Equator?', 'Relief explains the rainfall change. Latitude explains the change in heating.'],
        ['What are the five named factors covered after the introduction?', 'Distance from the Equator, distance from the sea, altitude, ocean currents and mountains or relief.']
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
