window.MayGrade11Term2SlopeDevelopment = (() => {
    const definitions = [
        ['Slope development', 'Change in the shape or condition of a slope over time.'],
        ['Slope stability', 'How well a slope stays in place when forces or changes act on it.'],
        ['Weathering', 'The breakdown of rock where it is before any fragments are carried away.'],
        ['Erosion', 'The wearing away and removal of material from a slope or its base.'],
        ['Meltwater', 'Water produced when snow or glacier ice melts.'],
        ['Freeze–thaw weathering', 'The splitting of rock as water in openings freezes, expands and forces the rock apart.'],
        ['Avalanche', 'Rapid movement of a mass of snow down a slope.'],
        ['Rock resistance', 'How well a rock withstands weathering and erosion.'],
        ['Landslide', 'Downslope movement of a mass of rock or soil.'],
        ['Saturated soil', 'Soil whose spaces are filled with water.'],
        ['Unsaturated soil', 'Soil whose spaces are only partly filled with water.'],
        ['Surface runoff', 'Water that flows across the ground surface.'],
        ['Gully erosion', 'Erosion in which concentrated surface runoff cuts channels into the ground.'],
        ['Mudslide', 'Downslope movement of wet, muddy material.'],
        ['Deforestation', 'Removal of forest cover from an area.'],
        ['Overgrazing', 'Grazing that removes too much plant cover and can leave the surface soil loose.'],
        ['Road cut', 'An excavation into a hillside to make space for a road.'],
        ['Quarrying', 'Removal of rock from an excavation, which can weaken a slope if it takes place near the base.'],
        ['Irrigation', 'Water supplied by people to land, which can contribute to soil saturation.'],
        ['Scarp', 'The steep face shown at the front of the slope profiles in the time diagram.']
    ];

    const terms = [
        ['Climate', 'Which factor in the recap groups heavy rain, freezing and snowfall?'],
        ['Rock type', 'Which factor does the recap use to explain differences in resistance between two hillsides?'],
        ['Soil thickness', 'Apart from water content, which property of the soil cover does the recap link to stability?'],
        ['Vegetation', 'Which factor in the recap includes both below-ground binding and surface protection by leaves?'],
        ['Human activities', 'What broad heading in the PDF covers actions such as building, extracting rock and clearing trees?'],
        ['Added weight', 'Which direct effect of rainfall on the slope material can increase its chance of collapse?'],
        ['River at the slope base', 'Which feature can become a stronger erosion agent when rainfall is high?'],
        ['9%', 'What increase in volume is printed in the middle panel of the freeze–thaw diagram?'],
        ['Granite', 'Which resistant rock named on the rock-type slide is also named in the left-hand slope photograph?'],
        ['Dolerite', 'Which resistant rock is listed alongside the rock that captions the left-hand photo?'],
        ['Shale', 'What is the captioned rock type on the right-hand side of the rock-slope comparison?'],
        ['Roots', 'Which plant structures bind the soil in the vegetation slide?'],
        ['Leaves', 'Which plant structures does the PDF link to slowing runoff?'],
        ['Poor ploughing', 'Which soil-working practice is grouped with overgrazing on the human-activities slide?'],
        ['Building on steep slopes', 'Which construction activity in the PDF involves putting structures on the hillside itself and can disturb its natural structure?'],
        ['Heavy traffic vibration', 'Which effect can continue after a road opens, even when no new excavation is taking place?'],
        ['Snow or glacier ice', 'Which two frozen stores does the climate slide name as possible sources of extra water for erosion?'],
        ['Pediment', 'Which label on the time diagram identifies the gentler ground just below the scarp?'],
        ['Pediplain', 'Which term labels the flatter area drawn farther from the steep face than the pediment?'],
        ['Present day', 'What label identifies the most recent profile in the diagram that also shows stages 1, 2 and 3?']
    ];

    const spinChoice = [
        ['Two otherwise similar slopes receive equal rainfall. One has rainwater collecting in its soil, while the other drains between showers. Which direct effect should be greater on the first slope?', 'The extra load from retained water', 'An increase in bedrock resistance', 'The loss of forest to tree cutting', 'The vibration from heavy vehicles'],
        ['Rain falls in the river catchment rather than directly on a particular slope. What indirect effect could still change that slope?', 'The river can erode more strongly at its base', 'The rock must turn into granite', 'Its soil must gain plant roots instantly', 'A road cut will deepen without any work'],
        ['A slope has recently thawed and a river at its foot suddenly carries more water. Which PDF explanation fits when no new rain fell?', 'Melting snow or ice can raise the river’s erosive power', 'Tree roots are causing the rise in water level', 'Traffic loosens the river water from the rock', 'Shale hardens and displaces the river sideways'],
        ['In a simplified version of the freeze–thaw diagram, trapped water starts at 100 volume units. What volume does the diagram’s stated expansion imply when it freezes?', '109 units', '91 units', '100 units', '190 units'],
        ['Which observation would help distinguish rock broken by freezing water from rock moved by a rush of snow?', 'New fractures widening at water-filled cracks', 'Downhill movement after heavy snowfall', 'Snow visible on the surrounding hillsides', 'A steep gradient on the same slope before and after winter'],
        ['Which pair distinguishes a rapid snow movement from slower breakdown within a rock?', 'An avalanche and repeated freeze–thaw weathering', 'Freezing inside a single crack and widening of that same crack', 'Meltwater in a stream and increased erosion by that same stream', 'Two different records of soil saturation'],
        ['On two slopes exposed to similar weather, material is removed easily from one and persists on the other. What should a team compare first under the rock-type factor?', 'The resistance of the two rock types', 'The names of the routes used to reach them', 'The width of the photographs', 'The number of days since the slopes were labelled'],
        ['A field site is underlain by resistant rock, but loose surface soil moves after irrigation. Which interpretation fits the lesson?', 'The rock can resist erosion while wet soil above it still moves', 'Resistant rock prevents all movement of waterlogged soil', 'Irrigation changes resistant bedrock into shale immediately', 'The soil movement proves all the rock beneath it is soft'],
        ['Two plots have the same soil material and vegetation. One has a much thinner soil cover. What factor varies even before watering begins?', 'Soil thickness', 'Soil water source', 'Rock composition', 'Traffic vibration'],
        ['A soil comparison uses waterlogged and less waterlogged samples. Which extra observation would support a link between saturation and movement?', 'More material moves from the wetter sample when both slopes are otherwise treated alike', 'The labels on one sample are larger', 'The wetter sample is tested on flatter ground with no matched comparison', 'Only the rock beneath the two samples is described'],
        ['A hillside has dense low plants but no tall trees. Which observation would best test whether plant roots still help stabilise its soil?', 'Check whether roots hold soil together along the slope surface', 'Assume low plants cannot have roots', 'Measure only the height of the plants', 'Count how many trucks pass at the foot'],
        ['A before-and-after image shows slower runoff once dense cover returns. Which role of vegetation is most directly visible in that change?', 'Leaves and surface cover reduce the speed of water flow', 'Plants cause the bedrock to become a new rock type', 'Roots can stop snow from melting', 'Forest cover removes heavy traffic from the slope'],
        ['A bare patch begins with water spreading across it. After repeated runoff, deep narrow channels appear. What new form of erosion does this show?', 'Gully erosion as flow cuts into the soil', 'Freeze–thaw expansion in a rock crack', 'Weakening at the bottom of a quarry only', 'Rock resistance increasing in the bare patch'],
        ['A bulldozer cuts a new uphill bank for a road. Which change should surveyors check on the cross-section?', 'Whether the cut made the bank steeper than before', 'Whether the slope changed from granite to dolerite', 'Whether snow fell on the hillside long ago', 'Whether the roots of removed trees are now longer'],
        ['A hillside is unchanged at the top, but rock is removed at its foot. Which activity from the PDF matches that position and effect?', 'Quarrying near the base can weaken the hillside', 'Passing traffic increases the cover of plants', 'Building a house at the top replaces the soil at the base', 'Poor ploughing adds a layer of resistant rock below the slope'],
        ['Two otherwise similar road banks have the same profile, but heavy vehicles regularly pass just one. What additional stress should be recorded there?', 'Vibrations from the vehicles', 'A deeper layer of bedrock', 'A change to the natural rock resistance', 'A higher rate of snowfall by definition'],
        ['Which pairing links two human activities to the different ways they disturb a slope?', 'Deforestation removes plant cover, while a road cut changes the slope profile', 'Deforestation cuts a road bank, while a road cut adds plant roots', 'Both activities change only the type of bedrock', 'Both activities depend on water freezing in joints'],
        ['A hillside receives rain after the forest is cleared. Which observation would connect the two factors in one explanation?', 'Faster runoff removes more soil because natural cover was lost', 'The rain has no route over bare ground', 'The slope cannot change once people clear it', 'Roots bind the soil more strongly just because trees are removed'],
        ['The older profiles in the PDF sit farther out than the current steep face. Which type of change can be read directly from that diagram?', 'The scarp’s position changes over time', 'The amount of irrigation used at each stage', 'The precise material in every rock layer', 'The vibration recorded at the base'],
        ['A site report begins with “soft rock” and then describes “more frequent small movements.” Which distinction makes the report clearer?', 'Rock type is a factor, and the small movements are an observed effect', 'Small movements are the rock material, and soft rock is the movement', 'Both phrases describe only the colour of the slope', 'The presence of movement identifies the exact rock without inspection']
    ];

    const trueFalse = [
        ['The introduction separates slope shape from stability as two outcomes that can change.', true, 'It lists shape and stability separately, along with weathering and erosion processes.'],
        ['Heavy rain can only affect the top of a slope, even if a river runs along the foot.', false, 'A river at the base can erode more strongly when rainfall is high.'],
        ['Freeze–thaw can begin when water is trapped in a joint as well as when it occupies a visible crack.', true, 'The diagram lists pores, joints and cracks as possible places for water to be trapped.'],
        ['In the freeze–thaw drawing, the rock breaks before the water exerts stress as it expands.', false, 'The middle panel shows freezing and expansion before the final break.'],
        ['The rock comparison slide presents visible slopes of both granite and shale.', true, 'It pairs a granite slope with a shale slope for visual comparison.'],
        ['The PDF describes less resistant rock as generally less prone to movement than resistant rock.', false, 'Less resistant rock weathers and erodes more easily and can be more prone to movement.'],
        ['A soil sample can be saturated by irrigation even if no rain fell at the site.', true, 'The soil slide names both rainfall and irrigation as possible water sources.'],
        ['The recap says soil stability depends on thickness alone.', false, 'The table includes both thickness and water.'],
        ['The vegetation comparison uses a sparsely covered eroded slope and a more densely covered slope.', true, 'The photos contrast visible erosion with an area protected by vegetation.'],
        ['The benefits of roots and leaves refer to the same visible action of holding soil particles together.', false, 'Roots bind the soil, while leaves slow water running over it.'],
        ['A single slope can experience added water weight and faster erosion at its foot during one wet period.', true, 'Rain can affect the weight of slope material and the erosive power of rivers.'],
        ['Heavy snowfall rules out the possibility of rapid slope change in the climate section.', false, 'Where heavy snow falls, avalanches are listed as a rapid form of change.'],
        ['A change in farming practice can loosen slope material without requiring any change in the underlying rock type.', true, 'Poor ploughing acts on the surface soil. The bedrock is a separate factor.'],
        ['Heavy traffic changes a slope only if the vehicles are digging into the hillside.', false, 'Vibration alone is listed as a factor that can increase movement risk.'],
        ['The position of mining or quarrying matters in the PDF because work near the foot can weaken the slope.', true, 'The human-activity slide specifically mentions extraction near the base.'],
        ['Building on a steep slope is described as automatically strengthening its natural structure.', false, 'The slide says building there can destabilise it.'],
        ['More surface water on ground with little vegetation can contribute to erosion by gullies.', true, 'The vegetation slide links bare ground, increased surface water and gullies.'],
        ['The diagram with several scarp outlines shows that every part of the slope stays in the same horizontal position.', false, 'The intermediate and present profiles have different positions.'],
        ['Some changes act by loosening material while others remove support at the slope base.', true, 'Poor ploughing can loosen soil, while quarrying at the base can weaken support.'],
        ['Observing runoff from a waterlogged slope establishes whether the water came from rain or irrigation without other evidence.', false, 'The PDF lists both possible water sources. The runoff alone does not show which supplied it.']
    ];
    const sections = [
        {
            title: 'Climate, Water and Slope Change',
            memory: [
                ['Rainfall loading', 'Wet slope material weighs more'],
                ['River erosion', 'Can remove material at the foot of a slope'],
                ['Meltwater', 'Snow or glacier ice turns into water'],
                ['Water in joints', 'Starting condition in the freeze–thaw figure'],
                ['Freezing expansion', 'Pushes against the sides of the crack'],
                ['Heavy snowfall', 'Condition linked to avalanche occurrence'],
                ['Avalanche', 'Snow moves quickly down the slope'],
                ['Scarp outlines', 'Show changes in position through successive stages']
            ],
            drag: [
                ['Water retained in slope material makes it heavier', 'Rainfall loading'],
                ['River water removes rock and soil at the foot', 'Erosion at the slope base'],
                ['Ice presses against the walls of a crack', 'Freeze–thaw weathering'],
                ['Snow moves rapidly down the hillside', 'Avalanche']
            ],
            snake: [
                ['A field exercise warms a frozen catchment and samples river flow before new rain begins. What result would support the source’s meltwater explanation?', 'More water reaches the river as snow or ice melts', 'River flow increases only after the traffic count doubles', 'The river stops flowing while snow disappears', 'The surrounding slope rock becomes more resistant each time water melts'],
                ['Two blocks contain similar cracks, but one of the cracks stays dry. Which comparison tests the role of trapped water during freezing?', 'Keep both at the same temperature and compare how their cracks change', 'Cool only the wet block and heat the dry block', 'Compare their labels instead of inspecting the cracks', 'Start with one granite block and one block that is already split apart'],
                ['Between the freezing and breaking panels, forces act on both sides of the crack. How would you draw arrows for the force exerted by the expanding ice?', 'Point the arrows outward against both crack walls', 'Point both arrows inward away from the walls and into the ice', 'Draw one arrow following the river at the foot', 'Place an arrow pointing uphill outside the rock'],
                ['A field log says water entered the rock, expanded when frozen, and then a block split. Which observation would record the next stage if soil also began to move?', 'Loose surface material shifted down the slope', 'The original fissure stopped being part of the rock', 'The rock changed from shale into dolerite', 'The broken edges turned into living roots'],
                ['A river remains high after snow melts. One bank runs along a hillside and the other is away from any slope. At which place would undercutting directly affect hillside support?', 'Along the slope’s foot where it borders the river', 'At an unrelated plateau crest above dry ground', 'In a frozen crack far from either bank', 'At the top of a slope separated from the channel'],
                ['A fresh ridge of snow and an earlier photograph are used to investigate an avalanche. What evidence would separate an actual movement event from snow simply accumulating?', 'The snow’s position changed rapidly down the slope', 'A thick snow cover exists in both pictures', 'The camera zoom was different in the second picture', 'Both scenes show no new evidence of downslope movement'],
                ['The same scarp is drawn at stages 1, 2, 3 and present day. What reference would let you check where the older face used to stand?', 'Use a fixed position on the lower ground across every outline', 'Measure each stage from a different part of its own moving crest', 'Use the size of the letters in the caption', 'Compare an earlier profile with an unrelated slope']
            ]
        },
        {
            title: 'Rock, Soil and Stability',
            memory: [
                ['Granite', 'Resistant rock featured in the slope comparison'],
                ['Dolerite', 'Other resistant rock listed in the source'],
                ['Less resistant rock', 'Can break down and be removed more readily'],
                ['Thin cover', 'Soil thickness condition associated with less stability'],
                ['Unsaturated sample', 'Comparison soil that is not waterlogged'],
                ['Irrigation', 'Human water source that can saturate a slope'],
                ['Mudslide', 'Movement involving wet, muddy material'],
                ['Soil movement', 'Possible response when the ground becomes saturated']
            ],
            drag: [
                ['Bedrock holds up well under comparable erosion', 'Rock resistance'],
                ['Water fills the soil spaces after prolonged wetting', 'Soil saturation'],
                ['A shallow surface layer is measured above the rock', 'Thin soil'],
                ['Waterlogged soil moves downhill as mud', 'Mudslide']
            ],
            snake: [
                ['A comparison is meant to show the effect of rock type. Both slopes have the same gradient, but only one is bare. Which condition should be matched before drawing a conclusion about the rocks?', 'Vegetation cover', 'The labels the study gives to granite and dolerite', 'The number of letters in the rock names', 'The number of slides in the PDF'],
                ['A wetter and a drier strip lie on a single granite slope. Which outcome would help isolate soil moisture from rock resistance?', 'Only the waterlogged surface strip moves after wetting', 'Both strips are described by the name granite without any record of movement', 'Only the drier strip has been quarried', 'The wetter strip is also on a much steeper slope with all plants removed'],
                ['A team found loose material on a softer slope but did not check whether it moved. What evidence would add an erosion observation rather than just a weathering observation?', 'Some of the loose material was transported away from the site', 'The surface at the same location looks cracked', 'Fragments are still exactly where they broke off', 'Rock type was recorded twice with no change in position'],
                ['A slope is irrigated on dry days. What record would help tell whether wet soil coincides with irrigation rather than with rainfall?', 'Compare watering dates, rain records and the dates of saturation', 'Compare only the photograph’s brightness with the bedrock’s name', 'Choose a different slope that receives snow and omit the watering dates', 'Measure only the height of each plant after watering'],
                ['If thin soil and saturation are both proposed as causes, which trial would isolate thickness?', 'Compare different soil thicknesses under the same wetting and slope conditions', 'Change thickness and water supply together in the same comparison', 'Use the same thickness with different rock, water and plant cover', 'Contrast a hill on granite with a distant mining site'],
                ['A rock slope has a stable body but loses loose grains from one thin surface patch. Which part of the profile is changing most directly?', 'The soil cover over the rock', 'The entire bedrock body must be sliding', 'Every crack is expanding due to ice', 'The base is being removed by quarrying'],
                ['Which combination supports a mudslide diagnosis more clearly than a photograph of a newly exposed rock face alone?', 'Wet soil has shifted downslope, leaving muddy displaced material', 'A new vertical bedrock joint is visible with no displaced soil', 'Leaves and roots remain undisturbed after a shower', 'The soil lies unchanged above a dry river bank']
            ]
        },
        {
            title: 'Vegetation, Runoff and Erosion',
            memory: [
                ['Root network', 'Holds soil particles together'],
                ['Leaves', 'Slow water moving over the ground'],
                ['Dense plant cover', 'Helps protect a slope against erosion'],
                ['Bare ground', 'More exposed to moving surface water'],
                ['Loose soil', 'Condition linked to instability when plant cover is missing'],
                ['Surface runoff', 'Water travelling downhill across the ground'],
                ['Gullies', 'Channels left where runoff concentrates and cuts soil'],
                ['Eroded slope photo', 'Shows exposed channels as evidence of material loss']
            ],
            drag: [
                ['Soil remains held together by plant structures below the surface', 'Root binding'],
                ['Plant cover slows the water travelling across the hillside', 'Runoff reduction'],
                ['More bare soil is exposed after plants are lost', 'Loss of vegetation protection'],
                ['Flow leaves narrow cuts extending downslope', 'Gully erosion']
            ],
            snake: [
                ['Two equal slopes receive the same rain. At the end, the water running off one carries more loose soil. Which observation could connect the difference to vegetation?', 'That slope has fewer plants and fewer roots binding the ground', 'That slope’s water contains no visible grains at all', 'Both slopes retain the same cover while only the rock type is different', 'The greener slope was photographed closer to the camera'],
                ['A plant-covered patch has its stems and leaves removed, but the roots are still in place during a demonstration. Which protection is most directly reduced at first?', 'Interference with water flowing across the surface', 'Every bit of binding within the soil disappears immediately', 'Resistance of the underlying bedrock changes', 'Cold water can no longer expand when it freezes'],
                ['A comparison leaves foliage on both patches but one soil sample has fewer roots holding it together. Which effect can differ even if runoff speed looks similar?', 'How readily the soil loosens', 'Whether the river is fed by melting snow', 'How quickly the ground changes into granite', 'The arrival time of traffic at the foot'],
                ['A photographer needs to show whether existing channels are getting deeper. Which pair of images is most helpful?', 'Repeat views of the same gullies with a consistent size reference', 'One close-up of a rock and one wide view of a different valley', 'Two photos of the sky above the hillside', 'Pictures of two unrelated sides of the hill without a baseline'],
                ['The lower part of a bare slope carries more surface water after an afternoon shower. Which next observation would connect that flow to soil loss?', 'Water carries sediment out through the channels it has cut', 'The distance to the nearest forest appears in the caption', 'Water stops at the top without reaching the bare section', 'The bedrock gains a layer of untouched topsoil'],
                ['A bare strip separates two vegetated patches. Where would a field team first look for faster runoff if gradient and soil were much the same?', 'On the exposed strip between the patches', 'In the middle of the densest patch by default', 'In an underground joint with no surface connection', 'Only at the site with more resistant rock, regardless of cover'],
                ['A team records the speed of runoff and the depth of new channels. Why keep two columns?', 'One records water movement and the other records the erosion it may cause', 'The figures are interchangeable whenever it rains', 'Depth records the names of plant roots instead of erosion', 'Runoff speed identifies the exact age of the slope']
            ]
        },
        {
            title: 'Human Activities and Combined Effects',
            memory: [
                ['Deforestation', 'Removes the forest’s stabilising influence'],
                ['Road construction', 'Can cut into and steepen the hillside'],
                ['Mining at the base', 'Removes material that helps support the slope'],
                ['Overgrazing', 'Leaves soil less protected and can loosen it'],
                ['Poor ploughing', 'Can contribute to loose surface soil'],
                ['Building on a steep slope', 'Can destabilise the original structure'],
                ['Heavy traffic', 'Can make the slope vibrate'],
                ['Multiple factors', 'Natural processes and human actions can act at the same site']
            ],
            drag: [
                ['A new bank is cut above the route', 'Road excavation'],
                ['Machines extract material from the hillside foot', 'Mining or quarrying'],
                ['Trees are cleared and the slope loses cover', 'Deforestation'],
                ['Repeated shaking from passing lorries adds risk', 'Traffic vibration']
            ],
            snake: [
                ['A bare eroding slope is pictured without a date or any site history. What would make it possible to identify deforestation as a cause?', 'Evidence that trees formerly covered that ground and were cleared', 'A clear photo of the soil colour alone', 'A high traffic count with no record of tree cover', 'A label saying that any bare area must once have been forested'],
                ['A road cut is stable while work stops, but a nearby bank begins to move more often once a heavy route opens. What detail would help investigate the difference?', 'Compare the timing of movements with the heavier vehicles passing', 'Compare only the names of the roads', 'Assume any movement proves fresh material was being excavated', 'Record that both banks were visible on the same day without taking measurements'],
                ['A construction outline marks work on the upper slope and excavation at its foot. Which location is most relevant to the PDF’s warning about losing support at the base?', 'The excavation at the foot', 'Only the highest point of the roof drawn above the slope', 'An unrelated road beyond the whole valley', 'The undisturbed crest at a different site'],
                ['A grazed patch and a heavily ploughed patch show similarly loose soil. What should be kept separate in an answer?', 'The similar effect and the different activities that caused it', 'The soil condition and whether loosened soil can ever move', 'The road angle and the range of rock resistance only', 'The original landscape and changes unrelated to either patch'],
                ['After a hillside is cleared, the photos were taken before and after storms of very different intensity. Why is it difficult to assign all new gullies to clearing alone?', 'Both vegetation cover and rain changed, so either can contribute to the outcome', 'Rainfall ceases to affect the slope once a plant is removed', 'The slope must be stable if two photographs exist', 'The camera can identify the exact cause of a gully without a rainfall record'],
                ['On a slope where a building and a road are added, which observation identifies the road-cut effect most directly?', 'The side of the route now has a sharper cut profile', 'A roof appears high above the crest', 'Water reaches the site from melting glaciers in a different region', 'Soil has been wetted without any record of where work took place'],
                ['A report distinguishes a trigger that happened on one day from a long-running weakness already present. Which pair shows that distinction?', 'A heavy downpour and soil long loosened by overgrazing', 'Two different names for the same photo of bare ground', 'An undisturbed granite ledge and the original road name', 'Two photographs taken before any wetting or land use change']
            ]
        }
    ];

    const millionaire = [
        ['A before-and-after photograph shows a different hillside outline, but the report says nothing about movement risk. What has the photograph established directly?', 'The shape changed', 'The slope is now safe in every season', 'The rock is resistant granite', 'The soil can never become saturated', 'The introduction treats shape and stability as separate outcomes.'],
        ['A rock fragment has split but is still lying against the outcrop. Which label describes the recorded change before any transport?', 'Weathering', 'River erosion at the slope base', 'Irrigation', 'Gully erosion', 'Identify the breakdown that has already happened.'],
        ['A dry tray of slope material weighs 8 kg. After rain it holds 2 kg of water without losing any soil. What load is carried in total?', '10 kg', '6 kg', '8 kg', '16 kg', 'Add the retained water to the original material.'],
        ['A rain model raises the river beside the slope but drains water from the slope’s own soil. Which effect can still be observed in that setup?', 'Stronger removal at the foot by the river', 'Weight added by water trapped in the soil', 'Plant roots being cut during deforestation', 'Snow breaking away in an avalanche', 'Distinguish river action from water retained in the soil.'],
        ['Snow disappears on the upper land and the stream rises downhill. What timing would strengthen the case that melting supplied the additional flow?', 'The rise coincides with melting while there is no new rain', 'The stream rises weeks before the snow begins melting', 'The only rise occurs during a downpour with no melting', 'The stream stays unchanged throughout the melt period', 'Look for evidence connecting the discharge change to the source of water.'],
        ['Two similar cracks in the same block are wet before a cold night. One opens wider and the other stays unchanged. What comparison tests the mechanism in the source?', 'Check how much water was trapped and froze inside each crack', 'Assume the cracks received identical amounts of ice because the rock type matched', 'Use the width of the page to decide how the two cracks formed', 'Check whether trees had been cleared from a different hillside', 'The breaking stress comes from expanding ice within the opening.'],
        ['What would fail first in a freeze–thaw demonstration if the water drained out just before the temperature dropped?', 'Ice could not expand inside that crack to push against its sides', 'The slide could not show the presence of a crack before cooling', 'The rock could no longer be weighed', 'The ground could never erode in a later wet period', 'The water has to remain in the opening during freezing.'],
        ['Which time record would best capture the rapid slope change described for avalanches?', 'A short sequence showing snow moving from high ground to lower ground', 'One winter photograph of unchanged snow cover', 'A yearly count of rocks containing crystals', 'A list of plants growing on a dry slope beside a road', 'Distinguish a rapid movement from a static snowy scene.'],
        ['A learner ranks all slopes by rock type alone. Which result would expose a weakness in that ranking?', 'Two slopes on comparable rock react differently because one is waterlogged and bare', 'Two equally dry slopes are both identified as dolerite', 'One rock sample is described using the same term twice', 'Both samples have been drawn at the same scale', 'Use a second factor that can change stability without changing the rock.'],
        ['A photograph compares granite with shale. What information would turn the two labels into a stronger comparison of how fast rock is wearing away?', 'Comparable observations of material lost over time', 'A second list of rock names', 'A different page border for each rock', 'An elevation reading taken at just one site', 'A rate requires observations that can be compared over time.'],
        ['One plot has less resistant rock. Which conclusion stays within the comparison in the PDF?', 'It may be more prone to movement under otherwise similar conditions', 'It will fail on a known date regardless of the other factors', 'It must have been destabilised by heavy traffic', 'A photograph identifies which exact particle will move first', 'The PDF describes increased susceptibility.'],
        ['At the same site, a thin, dry soil layer becomes saturated after watering. Which entry on its record should change immediately?', 'Water content, while the measured thickness may remain the same', 'The identity of the underlying rock', 'The recorded presence of irrigation as the type of bedrock', 'The slope’s entire geological history', 'The recap treats thickness and water as different properties.'],
        ['A wet-soil demonstration records downslope movement. Why is a second equally wet but vegetated sample useful?', 'It can show how vegetation affects stability when the water condition is similar', 'It makes the two samples have different rainfall histories automatically', 'It shows that roots determine which rock is granite', 'It removes the need to observe whether material moves', 'Keep moisture similar and vary the cover.'],
        ['A mudslide is reported on an irrigated hillside. Which evidence would help trace the material rather than only naming a possible cause?', 'An earlier patch of wet soil is missing and muddy material is present lower down', 'Irrigation started somewhere in the region last year', 'The nearby river has a name printed on the map', 'The same soil is seen in place at the same height before and after', 'Compare where the wet material started and where it ended.'],
        ['Which observation would point more directly to runoff slowed by plants than to roots binding a soil sample?', 'Water takes longer to travel over the covered surface', 'A clump comes out with many roots still holding it together', 'The sample keeps its shape after it is lifted from the ground', 'The root network keeps the soil together below the surface', 'Compare surface water movement with below-ground support.'],
        ['A patch loses its cover but roots remain for a time. Which explanation most directly follows from the source’s two vegetation effects?', 'Runoff protection at the surface may fall before all below-ground binding is lost', 'All root binding and rock resistance must disappear the moment leaves are lost', 'The change immediately stops any water flow across the soil', 'The slope must gain new cover because the roots are still present', 'Leaves and roots protect the slope through different actions.'],
        ['A cleared plot has two narrow runoff channels that join lower down. Where would a learner look for the result of the combined flow?', 'Below the junction where water from both channels passes together', 'Above both channels where neither flow has arrived', 'Only on the dry surface of an unrelated ridge', 'Inside a crack sealed off from surface flow', 'Follow the water after the two paths join.'],
        ['An image shows erosion on open ground and dense vegetation farther away. What should a fair field comparison also record?', 'Whether the sites differ in gradient, soil or rainfall as well as in cover', 'Only which way the photographer faced', 'Whether the same camera was used to print both labels', 'Just the names of the plants without examining the ground', 'Check other factors that could explain the difference.'],
        ['A road is moved to a new route that avoids cutting one bank but still carries heavy lorries nearby. Which factor has been reduced at the original bank?', 'Direct steepening by excavation', 'All shaking from passing vehicles', 'The soil’s ability to hold water', 'The local amount of snowfall', 'Distinguish what the work removes from what traffic may still cause.'],
        ['Extraction removes two separate sections of rock. One is beside the slope base and one is on level ground far from it. Which comparison matches the human-activities slide?', 'The removal at the base is the one directly associated with weakening the slope', 'Both excavations necessarily weaken the same slope equally', 'Only the level-ground removal can affect support at the foot', 'The removal at the base makes the slope stronger by adding support', 'Location is part of the source’s explanation.'],
        ['After construction, a house site shows disturbed ground, but the adjacent forest has not been cleared. Which human influence should remain in the explanation?', 'Building can destabilise the hillside by disturbing its structure', 'Forest clearance must be inferred because the site changed', 'Only rock resistance can affect it once the roof is built', 'The house directly increases the amount of snow melting upstream', 'Building and tree removal are separate entries in the PDF.'],
        ['A grass-covered hillside and a grazed hillside have the same underlying rock. What should be inspected to explain greater movement on the grazed site?', 'Check how much cover was lost and whether the surface soil loosened', 'Choose a different rock name for the grazed area automatically', 'Count houses in the distance without looking at the ground', 'Treat every visible channel as proof of a quarry', 'Look for changes produced by grazing.'],
        ['A field table lists “poor ploughing” and “looser surface soil” as two separate factors. How should they be recorded?', 'Put the practice under human activity and the loosened soil under its effects', 'List both as rock types', 'Treat the soil as a road vibration and the practice as snowfall', 'Keep them as two names for exactly the same observation', 'Separate an action from the condition it creates.'],
        ['A truck-count survey finds movement only during an extended wet spell even though heavy vehicles pass in every season. What is a sensible interpretation?', 'Vibration may be acting together with the wetter condition', 'The vehicles are proved to be the only possible factor', 'Rain has to be irrelevant because lorries are present', 'The records prove rock type changed when the trucks arrived', 'The introduction allows factors to act together.'],
        ['A photograph shows a road bank and a bare forest clearing. Which clue would help establish that there are two different disturbances?', 'The cut bank’s angle changed near the road while the clearing lost plant cover', 'The trees and road have different colours in the photo', 'Every visible change lies within one camera frame', 'The rock was named on one panel and not the other', 'Use evidence of terrain reshaping and evidence of cover loss separately.'],
        ['An erosion study starts with a heavily used hillside and takes all measurements after the change. What could an older site image add to the study?', 'A baseline for the former profile or level of cover', 'The exact amount of water inside every pore today', 'A guarantee that traffic was the only cause of change', 'The composition of every rock without a sample', 'An earlier view can show what changed.'],
        ['A profile shows the scarp moving inland over time. It gives no information about rainfall, vegetation or land use. Which claim is still justified?', 'The steep face has changed position, although the diagram alone does not identify the cause', 'One particular storm caused every recorded shift', 'The present slope is certainly more saturated than the earlier one', 'The erosion was caused by clearing the entire slope', 'Use the evidence shown by the profile without supplying a missing cause.'],
        ['Two observers describe one failure. One reports wet soil and the other reports a river scraping away the base. Why keep both observations?', 'They show different pathways that could have made the same slope less stable', 'Wet soil proves the river stayed unchanged', 'Only the first observation can ever matter during rainfall', 'Only the steepness of the photo can decide between the two', 'Consider added load and lost support separately.'],
        ['A slope has dense cover, softer rock and an excavation near its base. Which conclusion follows from the source?', 'Plant cover may protect the surface while the rock and excavation still affect stability', 'Dense cover guarantees that extraction cannot weaken the base', 'Soft rock always cancels any benefit from vegetation completely', 'An excavated slope can no longer have vegetation', 'Several factors can have effects at different locations on the slope.'],
        ['To compare a bare quarry slope with a vegetated hillside after a storm, which field plan uses the most relevant evidence?', 'Record cover, water conditions, rock type and what happened at the base of each slope', 'Compare only the width of the roads leading to the sites', 'Assume the storm caused exactly the same changes on both slopes', 'Measure the size of each photograph in place of the terrain', 'Use more than one row of the recap to account for different changes.']
    ];

    const jeopardy = [
        ['Why could two surveys show different slope shapes without proving the slopes also differ in stability?', 'Shape is the outline at the time of each survey. To judge stability, look for evidence of movement or conditions that make material more likely to move.'],
        ['What two different routes can extra rainfall take to affect a slope even if there has been no human activity?', 'Water retained in the slope can add weight, while extra flow in a river can increase erosion at its foot.'],
        ['In a storm comparison, a hillside becomes wet but the stream at its foot gains little flow. Which rainfall mechanism still belongs in the report and why?', 'Retained water can increase the weight of the hillside even if stronger erosion by the stream is not observed.'],
        ['What comparison would make the claim about snowmelt and erosion stronger than just noting that nearby hills lost their snow?', 'Compare river flow and evidence of erosion at the slope base before and during melting. Check other water sources when attributing the change.'],
        ['How does the freeze–thaw diagram connect weathering of a rock to later changes on a hillside, even though its last panel shows only the rock?', 'It explains how solid rock can break into loose pieces. Breaking supplies material that can later move on a slope, linking weathering to slope change.'],
        ['How do the first and the third panels in the rock-breaking diagram differ in the condition of the rock itself?', 'The first shows water trapped in an opening while the rock remains connected. The third shows separated pieces after expansion has forced the rock apart.'],
        ['Why would it be misleading to apply the freeze–thaw figure’s percentage to the rock block as a whole?', 'The 9% refers to the expansion of the water on freezing. The rock is stressed by the change in the trapped water.'],
        ['What observation shows that a snowfall episode has led to a rapid slope process rather than just a change in how the hillside looks?', 'The snow can be seen or traced moving down the slope over a short time, as in an avalanche, rather than merely coating the surface.'],
        ['A surface has a fresh split and the nearby river has carried rock fragments from the hillside. How would you separate the two processes in a caption?', 'The split is evidence of breakdown where the rock lay. Carrying material away is evidence of erosion by the river.'],
        ['How can a measured retreating scarp supply stronger evidence of slope development than naming the scarp on one field sketch?', 'Repeated measurements give its different positions over time. A single label identifies the feature but does not show change.'],
        ['What conditions would you keep similar when comparing the erosion of the granite and shale slopes shown in the PDF?', 'Try to compare slopes with similar exposure to weather, gradients and surface cover, so differences in removal can more reasonably be related to rock type.'],
        ['Why can the PDF use granite and dolerite as examples in the same row without saying they are the same rock?', 'The grouping concerns their relatively high resistance to erosion. The names still identify different rock types.'],
        ['One report lists “soft rock” and another lists “rock moved downslope”. What evidence connects the material’s resistance to the change rather than just assuming a link?', 'Show that the softer rock weathered or eroded readily and record where material moved, preferably against a comparable site or earlier condition.'],
        ['What could make a surface patch prone to moving even when the exposed ledge below it remains intact?', 'Its soil can be thinner, wetter or less well bound by plants. Resistance of the ledge does not establish the stability of that soil.'],
        ['How could a team record soil thickness without confusing it with the amount of water in the soil?', 'Measure the depth of the soil layer above the rock and record its moisture or saturation separately.'],
        ['How would notes about rainfall and irrigation explain why two similar soils are both saturated even though they have different histories?', 'One can be waterlogged by rain and the other by applied water. The present wet condition can be similar even though the sources differ.'],
        ['Which pair of observations would separate a mudslide from surface runoff carrying only a little loose material?', 'Record whether a mass of muddy soil moved from its original position or whether water mainly flowed over the surface with smaller amounts of material.'],
        ['A shallow bare plot and a shallow planted plot are watered equally. What comparison would show an effect of cover without relying on colour or labels?', 'Compare how much soil stays in place and how much is carried away in each plot under the same watering conditions.'],
        ['Explain why “plants stabilise slopes” has two mechanisms in the source rather than one.', 'Roots hold soil together beneath the surface. Leaves and cover slow the water moving over the ground, reducing another cause of erosion.'],
        ['A patch loses roots without a big change in the surface water measurement. What change in the soil could still matter for stability?', 'The soil can become less bound together and looser even if the measured rate of surface runoff stays similar.'],
        ['Why is a gully a more specific observation than simply writing “the slope is wet”?', 'A gully is a channel cut by concentrated surface water, so it shows erosion. Wetness alone only describes the amount of water present.'],
        ['A class only counted gullies after one storm. What earlier information would help it say whether runoff has cut new channels rather than reusing old ones?', 'A map, photo or measurement of where gullies already existed before the storm, using the same reference points.'],
        ['How can leaf cover change what happens after rainfall even if the storm supplies the same amount of water to the area?', 'Water travelling over the covered landscape can flow more slowly. Equal rainfall does not require equal runoff speed or erosion.'],
        ['What does the side-by-side vegetation image illustrate, and what can it not measure on its own?', 'It illustrates a contrast between a bare eroded slope and a more covered slope. It cannot measure rates of erosion without comparable measurements over time.'],
        ['How would you label a cross-section so that loss of support by cutting the base is distinguishable from adding water weight farther up?', 'Mark the missing material at the slope foot and show where retained water increases the load above it. The two causes act differently on the same section.'],
        ['What evidence would distinguish a taller bank created by road excavation from a natural straight edge that happened to be beside the road?', 'Compare the cross-section before and after work or trace where the cut coincides with the construction. The new bank should show where material was removed.'],
        ['A slope begins to move beside a road on which no excavation has taken place since opening. Which road-related observation could still account for some of the change?', 'Monitor the presence of heavy traffic and whether movement coincides with vibration from passing vehicles.'],
        ['Why are deforestation and overgrazing different entries in a field record even when both leave some bare soil?', 'Deforestation removes trees. Overgrazing removes too much plant cover through grazing and can loosen soil. Both can leave soil less protected.'],
        ['A hillside has loose soil but trees are still largely present. How could the history help check the suggested role of poor ploughing?', 'Record how the soil was worked and whether the loosened surface is concentrated on ploughed ground, rather than attributing the condition to forest clearance automatically.'],
        ['If two sites have similar excavations but only one is at the base of a steep slope, why would they be treated differently for this lesson?', 'Removing rock near that foot can weaken support for material above it. The other excavation is not in the same supporting position.'],
        ['How would you explain a difference between buildings being present and building activity being implicated in destabilising a slope?', 'Record whether the structures were put on the steep slope and how building work disturbed its original shape or material. Their presence alone does not describe what changed.'],
        ['Why could the loss of a supporting section at the foot matter even when an inspection finds intact vegetation directly above it?', 'Vegetation can still help bind the surface soil. It does not replace the material that was removed from the base and had supported the slope.'],
        ['Give an example from the source in which human action changes how a natural process affects the slope.', 'After deforestation, rain can produce faster runoff and more erosion because cover is lost. Another example is irrigation increasing saturation and susceptibility to movement.'],
        ['A researcher finds that rock at the foot erodes easily and movement follows a heavy rainstorm. What distinct contribution could each factor make?', 'Less resistant rock can be removed more easily. Rain can add weight and increase runoff or river erosion, contributing to movement.'],
        ['When a report lists thin soil, weak rock and bare ground, which belongs to each of the three different factors?', 'Thinness describes the soil cover, weakness describes the rock’s resistance, and bare ground describes lack of vegetation.'],
        ['A slope has been heavily grazed, but rainfall records show two different years. What would you compare to see whether climate changed the effect of the land use?', 'Compare movement or erosion on similarly grazed ground across the wetter and drier years, while recording changes in cover and soil conditions.'],
        ['Why can a photograph of a sink of muddy soil at the bottom of a slope support a finding about movement without revealing the complete cause?', 'It may show where material ended up. Slope conditions, water source, cover and land-use history are needed to explain why it moved.'],
        ['If the subject of a comparison is erosion above and below the same road, why should the record say where each change occurs?', 'Location helps distinguish changes on the cut bank, loose material moving downhill and loss of support at the foot. Each can affect the slope in a different way.'],
        ['Give examples of one effect that can happen quickly and one that could be revealed through a more gradual series of profile changes.', 'An avalanche can rapidly alter a snowy hillside. Progressive changes in the position of the scarp can be identified on repeated surveys.'],
        ['For one hillside case, describe how you could report a natural factor, a human action and an observed effect without claiming one automatically proves the other two.', 'For example, record prolonged rain, earlier tree clearing and newly cut gullies as separate observations. Compare dates and conditions to evaluate how they may be related.']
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
