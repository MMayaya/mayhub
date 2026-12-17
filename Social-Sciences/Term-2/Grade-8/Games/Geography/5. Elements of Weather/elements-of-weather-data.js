'use strict';

// Questions use the text, comparison table and illustrations on slides 2–9.
window.MayGrade8Term2Content = (() => {
    const definitions = [
        ['Weather', 'The day-to-day conditions of the atmosphere, which can change within hours or days.'],
        ['Climate', 'A place’s typical weather based on averages over a long period, usually 30 years or more.'],
        ['Weather forecast', 'A prediction about upcoming atmospheric conditions, such as possible heavy rain tomorrow.'],
        ['Climate trend', 'A pattern in typical conditions that becomes visible over many years.'],
        ['Temperature', 'A measure of how hot or cold the air is.'],
        ['Thermometer', 'The instrument used to measure air temperature.'],
        ['Humidity', 'The amount of water vapour in the air.'],
        ['Hygrometer', 'The instrument that measures humidity.'],
        ['High humidity', 'Moist conditions in which sweat does not evaporate easily and people may feel hotter.'],
        ['Low humidity', 'Conditions with less water vapour, making the air feel dry.'],
        ['Evaporation of sweat', 'Sweat changing to vapour, which happens less easily in humid air.'],
        ['Wind', 'Air moving from an area of high pressure towards an area of low pressure.'],
        ['Wind speed', 'How fast the air moves.'],
        ['Wind direction', 'The direction of air movement indicated by a wind vane.'],
        ['Anemometer', 'The instrument that measures how fast the wind is moving.'],
        ['Wind vane', 'The instrument used to find the direction of the wind.'],
        ['Precipitation', 'Water falling from the sky in forms such as rain, snow, hail or sleet.'],
        ['Rain gauge', 'The instrument listed for measuring rainfall on the precipitation slide.'],
        ['Agriculture', 'Farming, one of the activities that depends on precipitation.'],
        ['Water supply', 'Water available for people to use, which precipitation helps replenish.']
    ];

    const terms = [
        ['Durban', 'Which place is the PDF’s example of a warm and wet climate?'],
        ['Karoo', 'Which place is used to contrast Durban with a dry, hot climate?'],
        ['Atmosphere', 'What is the name of the layer of air whose day-to-day conditions the weather describes?'],
        ['30 years or more', 'How long is the usual period for a climate average in the PDF?'],
        ['Hours or days', 'How quickly can weather change according to the introduction?'],
        ['Degrees Celsius', 'Which temperature unit is indicated by °C on the thermometer illustrations?'],
        ['40°C', 'What is the Celsius reading on the illustrated hot day?'],
        ['−10°C', 'What is the Celsius reading on the illustrated cold day?'],
        ['Shivering', 'Which reaction is labelled on the illustrated cold day?'],
        ['Water vapour', 'What does the humidity slide call the moisture already in the air?'],
        ['Sweat', 'What is harder to evaporate from your skin when humidity is high?'],
        ['High pressure', 'Which pressure condition is at the starting end of the wind movement in the lesson?'],
        ['Low pressure', 'Which pressure condition is at the receiving end of that air movement?'],
        ['Plant growth', 'Besides temperature and weather patterns, what living process does the wind slide say wind affects?'],
        ['Calm day', 'What is the label for the scene contrasted with the windy day?'],
        ['Rain', 'Which of the four forms is pictured with falling liquid droplets?'],
        ['Snow', 'Which form is pictured with snowflake symbols?'],
        ['Sleet', 'Which form is labelled between snow and hail in the illustration?'],
        ['Hail', 'Which form is pictured with round pellets beneath a cloud?'],
        ['Water falling', 'What movement explains why rain, snow, hail and sleet all fit the same weather element?']
    ];

    // Put the correct answer first for review. Display order is set below.
    const spinChoice = [
        ['Which part of a report would you update after a prediction of heavy rain turns into observed rain?', 'Replace the prediction with an observation of what actually happened.', 'Replace Durban’s climate example with the predicted rain.', 'Class the rain as a change in the usual climate.', 'List the prediction as a rain-gauge reading before it is observed.'],
        ['Which change fits the weather column of the comparison table?', 'Rain today and sunshine tomorrow', 'A trend appearing across many decades', 'Average temperatures measured over 30 years', 'A place’s long-term warm and wet pattern'],
        ['Which claim could a single thermometer reading support?', 'How hot or cold it was when the reading was taken', 'What a place’s climate will be over the next 30 years', 'Whether wind comes from high or low pressure', 'How much water vapour is in the air'],
        ['Which detail belongs in the long-term description of a place?', 'Its usual wet or dry conditions across many years', 'Whether tomorrow will be rainy', 'How strongly the wind is blowing at this moment', 'How hot the air feels this afternoon'],
        ['What do the examples of Durban and the Karoo have in common?', 'Both describe typical conditions in named places.', 'Both are forecasts for tomorrow.', 'Both show two readings from the same thermometer.', 'Both identify a place as having a warm and wet climate.'],
        ['Which data entry would complete a table of the four weather elements if the other rows were temperature, humidity and wind?', 'Precipitation', 'Climate', 'Forecast', 'Plant growth'],
        ['Which element helps explain why people choose different clothing on a hot and a cold day?', 'Air temperature', 'Long-term rainfall alone', 'Wind direction alone', 'Water vapour alone'],
        ['What would you measure to compare how hot the air actually is, rather than just how hot it feels?', 'Temperature', 'Humidity', 'Precipitation', 'Wind direction'],
        ['Which comparison in the temperature slide uses two contrasting landscapes?', 'Hot day at a tropical latitude and cold day in Arctic tundra', 'Windy coast and calm coast', 'Low-humidity city view and high-humidity city view', 'A street during snow and a road after hail'],
        ['Why can a humid day feel hotter even if the thermometer reading is unchanged?', 'Sweat does not evaporate as easily.', 'The hygrometer increases the temperature.', 'Wind always blows towards higher pressure.', 'Precipitation changes from rain to snow.'],
        ['What would low humidity help explain when skies give no obvious clue?', 'Why the air feels dry', 'Why a wind vane measures air speed', 'Why the rain gauge reports a wind direction', 'Why a warm and wet climate must always be rainy'],
        ['Which statement distinguishes humidity from precipitation?', 'Humidity is vapour in the air, while precipitation is water falling from the sky.', 'Humidity always consists of falling water.', 'Precipitation is the amount of vapour in the air.', 'Both measure exactly the same thing in the same instrument.'],
        ['Which instrument would help you check whether the air is more humid today than yesterday?', 'Hygrometer', 'Anemometer', 'Wind vane', 'Rain gauge'],
        ['What should a student draw between an area of higher pressure and one of lower pressure?', 'An airflow arrow pointing towards lower pressure', 'An airflow arrow pointing towards higher pressure', 'A thermometer reading labelled as pressure', 'A rainfall total pointing away from low pressure'],
        ['A wind report gives the direction but leaves out how fast the air is moving. What does it still need?', 'A wind-speed reading', 'A second wind-direction reading', 'A longer climate average', 'A measurement of moisture in the air'],
        ['Which change could a weather observer describe after comparing the two tree scenes without using an instrument?', 'The trees show more visible movement on the windy day.', 'The thermometer now reads 40°C.', 'The wind changes its direction by a measured amount.', 'The air has a measured increase in humidity.'],
        ['Which tool should be used to find the amount of rain that fell, rather than whether the air feels dry?', 'Rain gauge', 'Thermometer', 'Hygrometer', 'Wind vane'],
        ['Which choice contains only forms of precipitation named in the PDF?', 'Rain, snow, hail and sleet', 'Rain, wind, snow and temperature', 'Hail, humidity, sleet and wind direction', 'Snow, climate, humidity and wind'],
        ['Which pair explains why precipitation matters, even after the day’s weather has passed?', 'It supports farming and the water supply.', 'It measures wind speed and direction.', 'It makes the thermometer and anemometer identify the same condition.', 'It gives the pressure difference between two places.'],
        ['A lesson summary mentions hotter or colder air, moisture, moving air and falling water. What is it summarising?', 'The four elements of weather', 'Four different types of climate', 'Four possible wind directions', 'Four different forms of precipitation']
    ];

    const trueFalse = [
        ['The PDF treats a report of heavy rain tomorrow as short-term information.', true, 'A prediction for tomorrow concerns weather.'],
        ['Climate usually describes conditions averaged over only a week.', false, 'The presentation gives 30 years or more as the usual span.'],
        ['Typical conditions can be described even though any particular day may differ.', true, 'Climate shows a long-term pattern.'],
        ['The warm, wet example and the hot, dry example describe the same place.', false, 'The presentation uses Durban and the Karoo as different examples.'],
        ['Rainy conditions can change to sunny conditions by the next day.', true, 'The comparison table uses this change to illustrate weather.'],
        ['In the PDF, it is the forecast for today that shows trends over many years.', false, 'The table links longer-term trends to climate.'],
        ['The temperature slide says hotter or colder conditions can affect food choices.', true, 'It lists what we wear, eat and do.'],
        ['The tropical-latitude photograph is labelled as a cold-day example.', false, 'The cold-day photograph is labelled Arctic tundra.'],
        ['The hot-day illustration uses both °C and °F.', true, 'The illustration displays a reading on each scale.'],
        ['An anemometer measures how much water vapour is in the air.', false, 'A hygrometer measures how humid the air is.'],
        ['Feeling dry can be a sign of low humidity.', true, 'Less water vapour makes the air feel dry.'],
        ['Sweat evaporates more easily when humidity is high, according to the lesson.', false, 'The lesson says it evaporates less easily.'],
        ['Wind can influence broader weather patterns as well as conditions people experience.', true, 'The wind slide lists weather patterns among its effects.'],
        ['The direction of airflow described in the lesson is from low pressure towards high pressure.', false, 'The air moves from higher pressure towards lower pressure.'],
        ['Wind speed and wind direction can be recorded separately.', true, 'The presentation gives a different instrument for each.'],
        ['The picture labelled “calm day” is used as the stronger-wind example.', false, 'The stronger-wind example is labelled “windy day”.'],
        ['Snow counts as water falling from the sky in the lesson’s classification.', true, 'Precipitation includes forms other than rain.'],
        ['The diagram shows rain and hail with identical symbols.', false, 'It shows droplets for rain and pellets for hail.'],
        ['The lesson connects falling water to the water supply.', true, 'Water supply is one reason precipitation is important.'],
        ['Farming is listed as depending only on wind direction and has no connection to precipitation.', false, 'The precipitation slide describes it as vital for agriculture.']
    ];

    const sections = [
        {
            title: 'Weather and Climate',
            memory: [
                ['Today is hot and sunny', 'An example of observed conditions in the introduction'],
                ['Possible heavy rain tomorrow', 'The introduction’s example of predicted conditions'],
                ['Daily or hourly', 'How often the short-term conditions in the table can change'],
                ['30 years or more', 'Usual length of time used to describe typical conditions'],
                ['Durban', 'Warm and wet in the climate examples'],
                ['Karoo', 'Dry and hot in the climate examples'],
                ['A climate trend', 'Visible by comparing conditions across many years'],
                ['The atmosphere', 'What changes when weather changes']
            ],
            drag: [
                ['Report from just before lunchtime', 'Use it to tell what the weather was like then.'],
                ['Prediction of sunshine tomorrow', 'Use it to plan for a possible short-term change.'],
                ['Records combined across many years', 'Use them to identify the usual conditions.'],
                ['A long record shifting over time', 'Use it to look for a climate trend.']
            ],
            snake: [
                ['Which timescale would you use to check whether the rain has stopped since this morning?', 'Part of a day', 'Thirty years or more', 'Several decades', 'A long-term climate average'],
                ['What can change quickly even in a place whose usual conditions stay broadly similar?', 'The weather', 'The 30-year length of the climate record', 'The meaning of temperature', 'The names of the instruments'],
                ['Which clue tells you that a description is about climate, even when it mentions heat?', 'It describes what is typical over many years.', 'It gives today’s afternoon temperature.', 'It predicts how hot it might be tomorrow.', 'It mentions the current thermometer reading.'],
                ['Which pair of typical conditions goes with the Karoo in the comparison?', 'Hot and dry', 'Warm and wet', 'Cold and wet', 'Cold and dry'],
                ['What feature would be different in describing Durban’s climate and the weather there today?', 'How much time the description covers', 'Whether Durban is a real place', 'Whether the air can have a temperature', 'Whether the topic can include rain'],
                ['A learner sorts “today was rainy” and “tomorrow is expected to be sunny”. Which heading fits both?', 'Weather', 'Climate trends', 'Weather instruments', 'Wind direction'],
                ['Which statement makes a useful climate comparison between places?', 'Compare their typical temperature and rainfall patterns.', 'Compare the wind direction during one minute.', 'Compare tomorrow’s forecast with this morning’s temperature.', 'Compare two thermometer drawings without any records.']
            ]
        },
        {
            title: 'Temperature and Humidity',
            memory: [
                ['Thermometer', 'Tool shown with the hot-day and cold-day readings'],
                ['40°C and 104°F', 'The two scales shown for the hot day'],
                ['−10°C and 14°F', 'The two scales shown for the cold day'],
                ['Arctic tundra', 'Landscape labelled as the cold-day contrast with tropical latitude'],
                ['Hygrometer', 'Tool to monitor changes in the air’s water vapour'],
                ['Dry-feeling air', 'A clue that humidity may be low'],
                ['Sweat stays on the skin longer', 'Effect of slower evaporation in humid air'],
                ['Food, clothing and activities', 'Three choices the lesson links to air temperature']
            ],
            drag: [
                ['Find out how cold it is', 'Measure temperature directly to check the air’s warmth or coldness.'],
                ['Choose a warmer layer', 'Adjust what you wear to the day’s temperature.'],
                ['Check moisture without looking for rain', 'Use a reading of water vapour in the air.'],
                ['Explain why two equally warm days feel different', 'Check whether greater humidity makes sweating less effective at cooling.']
            ],
            snake: [
                ['Which instrument reading could support replacing “feels cold” with a measured value?', 'Thermometer reading', 'Wind-vane direction', 'Rain-gauge reading', 'Anemometer reading'],
                ['Which unit marks the numbers 104 and 14 on the two illustrated days?', 'Degrees Fahrenheit', 'Degrees Celsius', 'Hours', 'Years'],
                ['On which illustrated day is the Celsius reading below zero?', 'The day labelled cold', 'The day labelled hot', 'Both illustrated days', 'Neither illustrated day'],
                ['What does measuring humidity tell you about air on a day without rain?', 'How much water vapour the air contains', 'Which direction any future rain will fall', 'Whether the place has hot winters over 30 years', 'The speed of any wind'],
                ['What is less likely to happen easily when the air is very humid?', 'Sweat evaporating from the skin', 'The wind vane showing direction', 'The thermometer showing a reading', 'A rain gauge collecting rain if it falls'],
                ['What is the label on the hazier of the two city comparison photographs on the humidity slide?', 'High humidity day', 'Low humidity day', 'Windy day', 'Cold day'],
                ['Which two readings would help explain both measured heat and how moist the air feels?', 'Temperature and humidity', 'Rainfall and wind direction', 'Wind speed and climate averages', 'Precipitation and weather forecasts']
            ]
        },
        {
            title: 'Wind and Its Instruments',
            memory: [
                ['High pressure', 'Starting end of the airflow described'],
                ['Low pressure', 'End towards which the airflow moves'],
                ['Wind speed', 'The result from an anemometer'],
                ['Wind direction', 'The result from a wind vane'],
                ['Bent trees', 'A prominent feature of the scene labelled windy day'],
                ['Calm day', 'The contrast shown with the scene of stronger wind'],
                ['Changes in temperature', 'One effect of wind on the air’s warmth'],
                ['Plant growth', 'A process involving living things that the wind slide says can be affected']
            ],
            drag: [
                ['Complete the sentence: Air moves towards…', 'The lower pressure area.'],
                ['Find out how fast the air is moving', 'Take an anemometer reading.'],
                ['Find out which way the air is moving', 'Use the information given by a wind vane.'],
                ['Explain a change in a weather pattern', 'Consider wind as one element that can influence that pattern.']
            ],
            snake: [
                ['Suppose the lower pressure region is to the left and the higher pressure region is to the right. Which way should the airflow arrow point?', 'From right to left', 'From left to right', 'Away from the lower pressure at both ends', 'No movement because the pressures are different'],
                ['If you only have a wind vane, which of the following can you record?', 'The direction of the wind', 'The exact speed of the wind', 'The amount of rain', 'The amount of moisture in the air'],
                ['A report says the wind is faster this afternoon than this morning. What kind of measurement changed?', 'Wind speed', 'Wind direction', 'Humidity', 'Climate'],
                ['What living thing shown in the windy-day comparison helps make the wind’s effect visible?', 'A tree', 'A snowflake', 'A thermometer', 'A rain gauge'],
                ['Which two atmospheric features does the PDF explicitly link to the effects of wind?', 'Temperature and weather patterns', 'Temperature and the length of the climate record', 'Humidity and the labels on the instruments', 'Rain-gauge readings and the year the record starts'],
                ['Which pair of tools could a learner use to study both aspects of wind in the lesson?', 'Anemometer and wind vane', 'Thermometer and rain gauge', 'Hygrometer and thermometer', 'Rain gauge and hygrometer'],
                ['Which field would be out of place under “wind” in a weather table?', 'Amount of water falling from the sky', 'A note that the air speed changed', 'A record of the direction of moving air', 'A description of movement towards lower pressure']
            ]
        },
        {
            title: 'Precipitation, Farming and Water',
            memory: [
                ['Rain', 'The illustration uses drops to show this form.'],
                ['Snow', 'The illustration uses flakes to show this form.'],
                ['Sleet', 'The caption immediately to the left of hail in the four-form diagram.'],
                ['Hail', 'Ice pellets shown beneath the last cloud in the diagram.'],
                ['Rain gauge', 'Instrument named beside the explanation of falling water.'],
                ['Agriculture', 'Farming activity listed among the reasons falling water matters.'],
                ['Water supply', 'A resource that falling water helps maintain.'],
                ['Water vapour', 'Moisture present in air that does not have to be falling.']
            ],
            drag: [
                ['Droplets falling from a cloud', 'The drawing labels this form rain.'],
                ['A fall of snow or sleet', 'Both forms can fit under precipitation.'],
                ['A day of steady rain in a farming area', 'Rainfall is relevant to the water available for agriculture.'],
                ['A record for water supply planning', 'Include observations of precipitation over time.']
            ],
            snake: [
                ['What makes the four examples on the precipitation slide part of one group?', 'They all involve water falling from the sky.', 'They all involve only water vapour in the air.', 'They are all instrument readings.', 'They all measure how fast air moves.'],
                ['Which pictured form is shown with shapes different from both raindrops and round hail pellets?', 'Snowflakes', 'A wind arrow', 'A thermometer scale', 'A city haze label'],
                ['Which type of reading helps check a report that one shower left more rain than another?', 'Amount of rain', 'Direction of the wind', 'Amount of vapour in the air', 'Temperature of the air'],
                ['Which form is at the right end of the illustration that compares four kinds of falling water?', 'Hail', 'Rain', 'Snow', 'Sleet'],
                ['What part of the weather would a farm record to track the water falling on its fields?', 'Precipitation', 'Wind direction alone', 'Air temperature alone', 'Humidity alone'],
                ['Which observation would count as precipitation even if there were no raindrops?', 'Hailstones falling', 'Moist air that feels humid with nothing falling', 'Trees bending in the wind', 'A higher thermometer reading'],
                ['What additional detail makes “water is present in the air” a description of precipitation?', 'The water is falling from the sky.', 'The air is moving toward low pressure.', 'The air is warmer than on the cold-day slide.', 'The water stays in the air as vapour.']
            ]
        }
    ];

    const millionaire = [
        ['Which observation could you write down as weather even if no rain falls?', 'The wind is moving fast this afternoon.', 'The average winter conditions over 30 years', 'The typical wetness of Durban over a long period', 'The Karoo’s usual hot, dry conditions', 'Look for a current atmospheric condition.'],
        ['Which description is about typical moisture and heat together?', 'Durban is normally warm and wet.', 'The rain may begin tomorrow.', 'The wind speed increased an hour ago.', 'The thermometer fell this evening.', 'Look for a usual pattern instead of a single event.'],
        ['What does a prediction for tomorrow add that a statement about this morning does not?', 'An expectation about later conditions', 'A long-term climate record', 'The exact meaning of humidity', 'The actual amount of rain that will be recorded', 'Separate a forecast from an observation already made.'],
        ['Which temperature choice can be made by comparing hot and cold conditions in the lesson?', 'Decide whether to change an outdoor activity.', 'Find which direction the air moves without checking the wind.', 'Read the amount of falling water directly.', 'Measure how much vapour the air contains.', 'Consider the PDF’s list of daily decisions.'],
        ['The temperature illustration shows 40°C on the hot day and −10°C on the cold day. What is the difference?', '50°C', '30°C', '40°C', '10°C', 'Count from −10 to zero and then from zero to 40.'],
        ['The same pictures give 104°F and 14°F. What is the difference between those two labels?', '90°F', '118°F', '50°F', '14°F', 'Subtract the smaller Fahrenheit reading from the larger one.'],
        ['Which instrument-and-property pair would help you check if someone’s feeling of heat might be linked to moisture in the air?', 'Hygrometer and water vapour', 'Rain gauge and wind direction', 'Thermometer and wind speed', 'Wind vane and falling water', 'Check moisture in the air rather than heat alone.'],
        ['What could remain the same even if a person felt hotter as humidity increased?', 'The temperature reading', 'The amount of water vapour', 'How easily sweat evaporates', 'The relative humidity condition from before the change', 'Distinguish heat as measured from the way it feels.'],
        ['Two learners suggest a thermometer and a hygrometer. What does the second tool add?', 'A reading of how moist the air is', 'A reading of how hot the air is from a second scale', 'The amount of rain that has fallen', 'A record of wind direction', 'The two instruments answer different questions.'],
        ['What would you record to tell whether the air moved faster but continued in the same direction?', 'An increase in anemometer reading and an unchanged wind vane direction', 'An unchanged anemometer reading and a change in vane direction', 'A higher rain gauge reading and falling temperature', 'A lower hygrometer reading and unchanged rainfall', 'Pick separate observations for speed and direction.'],
        ['If the high-pressure and low-pressure positions swap, what happens to the arrow that represents the movement described?', 'It points the other way, towards the new low-pressure area.', 'It keeps pointing at the original area regardless of pressure.', 'It points away from both regions at once.', 'It always points towards whichever area used to be high pressure.', 'The arrow’s destination follows the pressure difference.'],
        ['What should you record with an anemometer if the trees in the two scenes seem to move differently?', 'Whether the wind speeds differ', 'Which scene has the wetter long-term climate', 'Whether the water is falling as snow or hail', 'Whether the scene with calm trees had hotter air all year', 'The picture suggests differences in wind strength. The tool checks them.'],
        ['What distinguishes the pavement covered in snow from the pictured falling rain as examples?', 'They show different forms of precipitation.', 'Only the falling rain fits the category of precipitation.', 'One measures wind opposite to high pressure.', 'Both show the amount of vapour in the air.', 'Look at the form of water in each photograph.'],
        ['Why can the table say precipitation occurred when a weather report names sleet rather than rain?', 'Sleet is one of the separately labelled forms of falling water.', 'Only droplets are counted as falling water.', 'Sleet is the term used for moisture with nothing falling.', 'A type of wind is labelled sleet in the table.', 'Look at whether rain is the only form in the group.'],
        ['What could a water-supply team learn from a rain gauge that a hygrometer would not tell them?', 'How much rain fell', 'How much vapour remained in the air', 'Whether the wind blew towards lower pressure', 'Whether it was warmer than on the cold-day slide', 'Think about the water reaching the ground.'],
        ['For a day that is warm and rainy, what two kinds of measurements describe the conditions most directly?', 'Air temperature and rainfall', 'Only wind speed and wind direction', 'Humidity and climate trend', 'Wind direction and water supply', 'One part of the description is heat and the other is falling water.'],
        ['What set of readings would compare a humid, windy morning with a drier, calmer one?', 'Water vapour in the air and wind speed', 'Only the amount of rain and the direction of wind', 'Only the atmosphere’s temperature and the climate average', 'Only yesterday’s weather and tomorrow’s forecast', 'Check both moisture and how quickly the air moves.'],
        ['A student writes “the air is moist” and “hail is falling”. How should the two observations be sorted?', 'Humidity, then precipitation', 'Precipitation, then humidity', 'Temperature, then wind', 'Wind, then temperature', 'Distinguish moisture already in air from water coming down.'],
        ['What would help you tell whether two rainy days have different long-term significance?', 'Compare them with a record showing the usual rainfall pattern.', 'Treat the two days alone as the full climate record.', 'Measure the direction of wind instead of looking at any longer record.', 'Class every rainy day as a climatic change.', 'A short observation needs a longer context.'],
        ['If a day in the Karoo is unusually wet, why does that observation not overturn the PDF’s climate description?', 'An individual wet day can occur within a climate described by long-term averages.', 'The description says air cannot contain any water vapour there.', 'Climate is determined by the newest reading only.', 'The label hot and dry can only refer to the current wind speed.', 'Think about how one day fits into a much longer record.'],
        ['Which comparison of Durban’s and the Karoo’s climates is supported without claiming which is hotter?', 'Both are described with words for warmth, but their usual wetness differs.', 'Both are described as equally wet.', 'Durban is given as dry and the Karoo as wet.', 'Both places have a cold climate throughout the presentation.', 'Compare the moisture descriptions without adding numerical temperatures.'],
        ['Which combination helps explain both how hot a person feels and the way the air is moving?', 'Temperature, humidity and wind', 'Precipitation alone', 'Only the wet or dry climate category', 'Only the amount of rain in a gauge', 'Add the element for moving air to the two that affect heat and comfort.'],
        ['Two groups record wind direction and humidity. Which tool would add the missing temperature measurement?', 'Thermometer', 'Anemometer', 'Another wind vane', 'Rain gauge', 'Measure the warmth of the air independently of the other readings.'],
        ['Which observation would fit two different weather records at once?', 'A hot, windy afternoon can have a temperature reading and a wind reading.', 'Hail falling is automatically measured by a wind vane.', 'A hygrometer must be entered as both wind speed and rainfall.', 'A forecast is automatically a record of rain already measured.', 'One afternoon can have several measured conditions.'],
        ['How should a science group decide which instrument to read first?', 'Identify the condition it wants to measure and match the tool to it.', 'Pick whichever instrument shows the largest number.', 'Use a wind vane to read all the weather elements.', 'Use the weather forecast to replace every measurement.', 'The presentation pairs each reading with a specific kind of tool.'],
        ['If the research question concerns rainfall for crops, which observations would directly help answer it?', 'Rainfall measurements linked to water available for farming', 'Only tomorrow’s expected wind direction', 'Only the cold-day Celsius label', 'Only a long-term record of daily wind speeds', 'Connect the falling water to its purpose in the lesson.'],
        ['Which pairing gives two different ways weather can matter to plants?', 'Wind can affect plant growth and precipitation provides water for farming.', 'A thermometer measures plant growth and a wind vane measures water supply.', 'Humidity and temperature are both forms of water falling on plants.', 'Only long-term wind direction matters to farming and rain plays no role.', 'Combine an effect of wind with a use of precipitation.'],
        ['Which data plan covers all four weather elements described?', 'Record air temperature, air moisture, wind speed and direction, and rainfall.', 'Record only rain and snow each day.', 'Use temperature and rainfall alone, with no air or wind measurements.', 'Record climate trends and tomorrow’s forecast without any weather readings.', 'Check that the plan has an entry for each element.'],
        ['Which inference can you make if the wind vane turns but the thermometer stays at the same value?', 'The direction changed while the measured air temperature stayed the same.', 'The air became hotter because the vane turned.', 'The wind became faster because the thermometer did not move.', 'It must have begun raining at the same time.', 'Read each instrument only for the condition it measures.'],
        ['Which conclusion links the instrument slides to the weather-and-climate comparison?', 'Individual readings describe conditions at a time. Many readings together can show a typical long-term pattern.', 'A single reading from each instrument is enough for a climate record.', 'The instruments only measure forecasts and cannot measure present conditions.', 'It is impossible to compare climate because weather can change within hours.', 'Think about how today’s measurements could become part of a long record.']
    ];

    const jeopardy = [
        ['In the two short-term examples given in the introduction, which refers to something happening now and which is a possibility?', 'Today’s heat and sunshine are current conditions. Tomorrow’s heavy rain is a possibility.'],
        ['What word in “usual conditions” makes that phrase different from a one-day report?', '“Usual” points to a typical pattern over time.'],
        ['What could a person learn from a thirty-year average that a report for tomorrow would not give them?', 'The conditions that are typical over the long term.'],
        ['Which place does the comparison table itself name in its climate column?', 'Durban.'],
        ['What do the labels warm and wet, and dry and hot, show about the kinds of conditions a climate description can include?', 'It can describe both typical temperature and how wet or dry a place is.'],
        ['Why can an hourly change in rain be recorded even if the climate is still described by the same words?', 'The hourly change affects the weather. The climate reflects usual conditions over a long period.'],
        ['What does the comparison table say climate shows even when day-to-day conditions are hard to predict from it?', 'Long-term trends.'],
        ['Which four elements are named before the presentation explains their measurements and effects?', 'Temperature, humidity, wind and precipitation.'],
        ['Name all three kinds of daily decisions the PDF links to temperature.', 'What people wear, eat and do.'],
        ['Which Celsius value is above zero and which is below zero in the hot-day and cold-day illustration?', '40°C is above zero and −10°C is below zero.'],
        ['What action is shown in the hot-day drawing that illustrates a response to the heat?', 'The person is drinking water.'],
        ['Which of the two landscape labels is paired with cold conditions?', 'Arctic tundra.'],
        ['Which scale in the temperature drawings has the cold-day value 14 instead of −10?', 'The Fahrenheit scale.'],
        ['What kind of value would allow two learners to compare how hot the air was without relying on how it felt?', 'A measured air-temperature reading from a thermometer.'],
        ['A person reports feeling hotter and an observer sees sweat lingering. What part of the air could you measure to investigate both clues?', 'How much water vapour is in the air. Greater humidity makes sweat evaporate less easily.'],
        ['Why is “water is present” insufficient for telling humidity from rainfall?', 'The water could be vapour already in the air or it could be falling as rain.'],
        ['Where in the humidity comparison is the clearer city view placed relative to the hazier one?', 'The clearer low-humidity view is shown on the left of the hazier high-humidity view.'],
        ['Suppose a learner only describes air as dry. What instrument reading would let them test whether it has little moisture?', 'A hygrometer reading.'],
        ['What is the difference between water vapour and a measurement of humidity in the description?', 'Water vapour is the moisture present. Humidity says how much of it is in the air.'],
        ['Why should the labels on the two city photographs be used alongside a measurement when describing how humid the air is?', 'The labels identify the two examples visually, while a hygrometer provides a measurement of the air’s moisture.'],
        ['What must differ between two areas for the air movement in the wind definition to have a high-to-low direction?', 'Their air pressure.'],
        ['What does the word speed add to a description that already gives wind direction?', 'It says how fast the air is moving, independently of where it is going.'],
        ['If an anemometer reading rises and then falls, what has the wind done?', 'It has sped up and then slowed down.'],
        ['What does the comparison between the two coastal scenes keep broadly similar so the movement of the trees stands out?', 'Both scenes show trees beside a path near the sea.'],
        ['Which panel on the wind slide gives a comparison for the visible effects of the wind on the trees?', 'The scene labelled “calm day”.'],
        ['Why can recording wind be useful beyond deciding how breezy it feels today?', 'Wind can affect temperature, patterns of weather and plant growth.'],
        ['What kind of wind change could a wind vane detect even if how fast the air is moving stays the same?', 'A change in the direction of the wind.'],
        ['Name the two precipitation labels that appear between rain and hail in the illustration, in order.', 'Snow, then sleet.'],
        ['How does the diagram distinguish what rain looks like from what snow looks like?', 'It uses falling droplets for rain and snowflakes for snow.'],
        ['What do the wet scene, snowy street and hail on the ground illustrate together?', 'Several different forms of precipitation shown in the same lesson.'],
        ['Where should a student write an observed shower in a record that also has columns for humidity and wind?', 'Under precipitation because water fell from the sky.'],
        ['How would you explain to someone why a record of rain matters beyond the shower itself?', 'Precipitation helps supply water and supports agriculture.'],
        ['A student used only a hygrometer on a rainy day. What kind of result would still be missing?', 'The amount of rain that fell, which could be recorded with a rain gauge.'],
        ['What is one example of a way of describing air and one example of a way of describing falling water?', 'Air can be described by its temperature, humidity or movement. Falling water can be described by how much falls or by its form.'],
        ['Which pair of weather elements would you mention if you saw leaves moving and snow falling?', 'Wind and precipitation.'],
        ['What does a comparison of thermometer and rain-gauge records tell you that watching leaves by itself does not?', 'How hot or cold the air is and how much rain has fallen.'],
        ['What two entries would let you distinguish a humid day with rain from a humid day with no rain?', 'Record the humidity and whether any precipitation fell.'],
        ['If a forecast mentions “hot and sunny”, which of the four elements does “hot” describe directly?', 'Temperature.'],
        ['How could records made with weather instruments one day at a time eventually be useful for studying climate?', 'Many years of observations can be averaged to identify typical conditions and trends.'],
        ['Which measurement needs two different entries in an instrument list, and what should those entries record?', 'Wind has separate measurements for speed and direction.']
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
