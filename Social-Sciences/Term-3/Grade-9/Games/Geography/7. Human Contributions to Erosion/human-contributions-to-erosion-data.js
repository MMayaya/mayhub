'use strict';

// Core concepts come from Human Contributions to Erosion.pdf. Original practice scenarios apply and extend them.
window.MayGrade9Term3HumanErosion = (() => {
    const definitions = [
        ['Soil erosion', 'The wearing away and movement of soil by agents such as water or wind.'],
        ['Erosion agent', 'Something that can move exposed soil, such as water running over the ground.'],
        ['Agriculture', 'Growing crops or raising animals for food or other products.'],
        ['Grazing', 'Livestock feeding on vegetation.'],
        ['Overgrazing', 'Animals eating plants faster than the plants can grow back.'],
        ['Deforestation', 'Clearing trees from forested land.'],
        ['Vegetation', 'Plants growing in an area.'],
        ['Vegetation cover', 'The plants that cover and help protect the soil surface.'],
        ['Exposed soil', 'Soil left uncovered and directly accessible to erosion agents.'],
        ['Construction', 'Work that prepares and develops land for buildings or similar structures.'],
        ['Land clearing', 'Removal of existing surface cover to prepare a site for use.'],
        ['Development', 'Changing or preparing a site so it can be used for building.'],
        ['Runoff', 'Water that flows over the ground surface.'],
        ['Soil structure', 'The way soil particles are arranged together.'],
        ['Soil disturbance', 'Disruption of the soil’s original arrangement by activities such as building work.'],
        ['Mining', 'An activity that takes materials from the ground and can change the shape of the site.'],
        ['Extraction', 'The act of taking material out of the ground during mining.'],
        ['Soil cover', 'The outer layer of soil over the ground at a site.'],
        ['Landform', 'A physical feature or shape of the land.'],
        ['Landscape alteration', 'A change to the overall appearance and shape of an area, such as when a mine reshapes the ground.']
    ];

    const terms = [
        ["Livestock", "What collective name is used for farm animals such as cattle and sheep?"],
        ["Woodland", "What kind of land was cleared when a large area of trees was replaced by fields and roads?"],
        ["Tree canopy", "What overhead layer of branches and leaves can catch some rain before it reaches the ground?"],
        ["Building site", "What kind of site is a crew preparing if it has marked the spot for a new house and is digging its foundation?"],
        ["Mine pit", "What name describes the large open hole left when minerals are removed from the surface downwards?"],
        ["Topsoil", "What upper layer of soil might a mining crew save separately so plants can grow there later?"],
        ["Spoil heap", "What name is given to a mound of rock and soil that miners dug up and set aside?"],
        ["Bare ground", "What do we call the surface of a field after cattle have eaten its grass and left the earth uncovered?"],
        ["Plant roots", "What parts of grass grip the soil below the surface?"],
        ["Mud", "What does water mixed with fine soil often form around the entrance to a building site?"],
        ["Soil compaction", "What is the squeezing of soil particles closer together when heavy vehicles pass repeatedly?"],
        ["Cover crop", "What do we call a crop grown mainly to protect soil between plantings of the main crop?"],
        ["Mulch", "What layer of straw or leaves can a gardener spread to shield the soil from raindrops?"],
        ["Reforestation", "What is the planting of trees again in a formerly forested area?"],
        ["Buffer strip", "What is the narrow band of grass or other plants left between a field and a stream to slow runoff and catch soil?"],
        ["Silt fence", "What fabric barrier can a builder put at the lower edge of a slope to catch soil carried by runoff?"],
        ["Contour ploughing", "What farming method follows the lines of equal height across a hillside instead of ploughing straight downhill?"],
        ["Sediment", "What is material such as sand or fine soil called after it is carried by water?"],
        ["Land rehabilitation", "What is the work of restoring disturbed land after mining, such as reshaping the ground and bringing back plants?"],
        ["Erosion control", "What general term covers actions taken to limit the amount of soil that water or wind carries away?"]
    ];

    const multipleChoice = [
        ['Which example best isolates the effect of heavy grazing on cover?', 'Similar fields have the same trees, but grass cover falls where more cattle repeatedly feed', 'A wooded field is cleared with machinery and never grazed', 'A building foundation is dug beside a road', 'A mining crew removes rock and the top layer of soil'],
        ['Which evidence suggests animal feeding rather than tree felling?', 'Grass is short and patchy where cattle congregate, and the trees are still standing', 'Fresh stumps remain where the trees stood', 'Machinery has dug a pit through the site', 'A building is rising behind scaffolding'],
        ['A cleared woodland looks bare, but the soil has not moved yet. What is directly observed?', 'Vegetation has been removed', 'Runoff has already carried soil away', 'Construction has disturbed the soil structure', 'A mine has changed its landforms'],
        ['Why can heavy grazing and deforestation have a similar effect even if one removes grass and the other removes trees?', 'Both reduce the amount of plant cover protecting soil', 'Both require a pit to be dug', 'Both are forms of building development', 'Both directly measure the amount of soil already lost'],
        ['Where should a learner look for soil moved by water flowing from a newly cleared patch?', 'Along and below the route the surface water followed', 'Only on the construction drawings', 'Only inside an intact tree trunk', 'Where no water could have reached'],
        ['A builder has cleared the site but has not begun raising walls. Which lesson mechanism already applies?', 'Land clearing can increase exposure and runoff during site preparation', 'Mining must have begun before the walls can rise', 'Erosion can only start once the building is occupied', 'No cover can be removed until a roof exists'],
        ['A machine churns soil within an area that was bare even before it arrived. What did it change?', 'The soil’s structure', 'The fact that trees covered it before the machine arrived', 'Whether cattle have recently fed there', 'The name of the local landform only'],
        ['Which finding gives stronger evidence of a runoff change after land clearing?', 'More water flows over the cleared surface during comparable rain', 'A new sign names the site owner', 'Scaffolding is taller than it was before', 'A machine is painted a different colour'],
        ['Two prepared building sites look equally bare. What useful comparison would tell you whether runoff was greater at one?', 'Observe the amount of surface water after comparable rain on both', 'Count the windows planned for the buildings', 'Look only at the number of trees in a distant woodland', 'Compare the sizes of the machines parked there'],
        ["A mine has a pile of loose, fine soil and a pile of large rocks. Which one is easier for wind to move in dry weather?", "The fine soil pile", "The large rock pile", "Both piles will move equally", "Neither pile can be affected by wind"],
        ["A mining crew plans to restore a site. Why save the topsoil before digging deeper?", "It can be spread back to help plants grow and protect the surface", "It makes existing gullies deeper", "It stops all water from falling on the mine", "It allows the pit to fill with sediment during every storm"],
        ['If the outline of an excavation stays the same while the ground around it is stripped, which new change should be recorded?', 'Less soil cover outside the excavation', 'A deeper pit everywhere inside the same outline', 'More trees in the area being stripped', 'A taller building beside the excavation'],
        ["After a storm, runoff from a cleared lot enters a stream. What impact could it have downstream?", "It could carry fine soil that turns the water cloudy", "It could make the stream flow uphill", "It could send the soil back to the cleared lot", "It could stop the next storm"],
        ["A contractor must clear three areas over three months. Which plan leaves the least bare soil at one time?", "Clear each area just before its work starts", "Clear all three on the first day", "Clear two on the first day and leave them idle", "Clear the last area and store loose soil on both others"],
        ['Which conclusion can you draw from observing bare soil only?', 'The ground is exposed, but the cause is unknown', 'Cattle definitely caused it', 'Mining definitely caused it', 'Construction definitely caused it'],
        ["A farmer keeps last season’s cut stalks on the field. How can the stalks reduce erosion in the next storm?", "They shield part of the soil from the impact of raindrops", "They turn the soil into solid rock", "They collect and remove all the soil from the field", "They make the slope steeper"],
        ['A muddy streak begins on churned ground and continues downhill after rain. What is it evidence of?', 'Surface water has moved soil away from where it started', 'The water stayed in exactly the same place', 'Trees were necessarily felled at the top of the slope', 'A mine necessarily removed rock under the streak'],
        ["Which part of a school garden would a low grass strip help most if its purpose is to catch soil leaving the garden?", "Across the path of runoff at the lower edge", "On the roof of the school building", "In a pot above the highest bed", "In a paved area that receives no runoff from the garden"],
        ['Which observation would distinguish bare soil from actual soil loss if you revisit the same marker?', 'The soil surface is lower beside the fixed marker after water has passed', 'The marker’s label says the patch has no grass', 'The site has the same bare surface height', 'Posts have been painted after the visit'],
        ['Which is the strongest test of an explanation that starts with a human action and ends in erosion?', 'Check that the action changed the ground before observing soil movement from that area', 'Observe bare land once and declare the first possible cause correct', 'Look at a nearby intact plot and ignore the affected site', 'Check only the name of the landowner']
    ];

    const trueFalse = [
        ['Overgrazing can reduce the vegetation protecting a patch of soil.', true, 'Heavy grazing leaves less vegetation between the soil and erosion agents.'],
        ['Deforestation can only contribute to erosion if a building is put on the plot afterwards.', false, 'Removing trees already reduces vegetation cover.'],
        ["A school garden can have grass between its beds to help keep soil from washing into paths.", true, "Grass slows water and helps hold soil in place."],
        ["Wind cannot move dry, loose soil from an exposed field.", false, "Wind can pick up fine, dry soil where cover is sparse."],
        ['Soil can be at risk of erosion as soon as it is uncovered.', true, 'Erosion agents can reach exposed soil more directly.'],
        ['More runoff at a cleared construction site means less water is travelling over its surface.', false, 'Runoff is the water flowing over the ground.'],
        ['Construction can alter soil structure without changing the broad outline of the site.', true, 'Work within the same boundaries can disturb how the soil is arranged.'],
        ["Straw spread over a new soil heap makes the heap more exposed to raindrops.", false, "Straw acts as a cover, so fewer raindrops strike the soil directly."],
        ['A mine can both remove soil cover and change the shape of the land.', true, 'The top layer may be stripped away, and digging can leave a hollow where there was solid ground.'],
        ["If a paved car park has no exposed soil, its runoff cannot cause erosion anywhere nearby.", false, "Water can leave the paved area and erode unprotected soil downhill."],
        ["A roadside ditch can concentrate water and cause erosion where its outlet drains onto bare soil.", true, "Water moving together through a narrow outlet can wash soil away."],
        ['Two sites exposed to the same rain are guaranteed to have identical runoff regardless of clearing or development.', false, 'Site changes such as land clearing can affect how much water runs over the ground.'],
        ['Comparing records from before and after clearing can show whether a site lost cover.', true, 'The earlier record shows how much cover there was to begin with.'],
        ["Leaving all the livestock in one paddock for longer will give its grass more time to recover.", false, "Resting the paddock gives its plants time to grow back."],
        ['Muddy water leaving bare ground can carry some of the soil with it.', true, 'Runoff can be an agent that moves exposed soil.'],
        ["Vegetation planted after mining can only improve the appearance of the site.", false, "Roots and leaves also help protect the ground from erosion."],
        ["If loose soil settles behind a barrier below a construction site during a storm, some soil has moved from where it started.", true, "The build-up shows that water transported soil before it settled."],
        ["Rows that run straight down a bare slope slow water more effectively than rows across the slope.", false, "Rows running downhill can guide water along the slope. Rows across it can slow water down."],
        ['Soil can be disturbed and then eroded in separate steps.', true, 'An activity can first disrupt soil, and water can later move it.'],
        ['A measurement of lost plant cover tells you exactly how much soil has eroded.', false, 'It measures exposure. Soil movement or loss needs its own evidence.']
    ];

    const sections = [
        {
            title: "Agriculture and Vegetation",
            memory: [
                ["Rotational grazing", "Moving animals between paddocks to let grass recover"],
                ["Contour rows", "Crop rows that run across a slope at the same height"],
                ["Crop residue", "Stalks and leaves left on a field after harvest"],
                ["Shelterbelt", "A line of trees planted to reduce the force of wind"],
                ["Trampling", "Repeated treading that can damage plants or press soil down"],
                ["Paddock", "A fenced area where farm animals can feed"],
                ["Raindrop impact", "The force of falling drops striking the soil"],
                ["Grass recovery", "New growth after an area has had time to rest"]
            ],
            drag: [
                ["Goats feeding repeatedly on a small patch", "Shorter plants and more gaps appear in that same patch"],
                ["Cutting a hillside forest for new fields", "Many plants and their roots are lost across the hillside"],
                ["Dry wind sweeping an unplanted field", "A cloud of fine soil rises from the surface"],
                ["Rain striking an uncovered vegetable bed", "Droplets splash loose soil onto nearby leaves"]
            ],
            snake: [
                ["One side of a field is protected by a row of trees. Where will dry soil usually be easiest for wind to lift?", "Where the wind reaches bare soil with no shelter", "Where the trees reduce the wind speed", "Where plants cover the soil", "Where soil is covered by a thick layer of stalks"],
                ["A farmer sees the first small gaps in a grazing field. Which action could stop the gaps growing from heavy feeding?", "Rest that field so plants can regrow", "Move extra animals into the same field", "Leave the animals there for longer each day", "Cut the remaining plants close to the soil"],
                ["Why is a long slope with rows leading downhill more likely to develop small water channels?", "The rows give runoff a clear path downhill", "The rows make the soil absorb all the rain", "The rows flatten the slope", "The rows divert water to the top"],
                ["A field has dense planting on one half and only scattered plants on the other. Which half will leave fewer raindrop marks on the soil?", "The densely planted half", "The side with scattered plants", "Both will always have the same number", "The side with the fewest leaves"],
                ["Which result would show that a shelterbelt helped during a dry, windy day?", "Less loose soil blew out of the sheltered field", "More loose soil blew away behind the trees", "Soil loss increased equally on both sides", "Strong wind lifted heavier stones than before"],
                ["A gardener cannot plant a bare bed until next month. What can they do right away with the dried leaves available?", "Spread the leaves over the bed for temporary cover", "Burn the leaves and dig the bed again", "Remove nearby grass so water can enter the bed faster", "Heap the leaves on a paved footpath"],
                ["Why might thin grass around a single feeding trough be a local problem even if the rest of a large field is green?", "Animals repeatedly gather in the same small area", "Worn soil proves the whole field has been cleared", "The healthy grass sends animals underground", "Nearby trees cause the soil to wash uphill"]
            ]
        },
        {
            title: "Construction and Runoff",
            memory: [
                ["Foundation", "The base that supports a building"],
                ["Stockpile", "A mound of material stored for later use"],
                ["Site entrance", "The route vehicles use to enter or leave a building area"],
                ["Drain outlet", "The point where water leaves a pipe or channel"],
                ["Ground levelling", "Changing the height of the surface to make it more even"],
                ["Temporary cover", "Material laid over soil until work or planting starts"],
                ["Gravel surface", "A layer of small stones on the ground"],
                ["Hard surface", "Paving or another surface that lets little water soak through"]
            ],
            drag: [
                ["Roof downpipe ending on bare soil", "A narrow flow of water hits the same patch during rain"],
                ["Loose soil stored below a roadworks site", "The mound may wash into the street during a storm"],
                ["Grass cleared for a new classroom", "The soil is exposed before work on the walls starts"],
                ["Paving where there used to be a garden", "Less water can soak in through the surface"]
            ],
            snake: [
                ["Why might a drain that empties straight down a loose slope cut a deeper channel there?", "It sends a lot of water along one narrow route", "It spreads water evenly over the whole slope", "It makes the soil beneath the outlet dry immediately", "It prevents the water from reaching the ground"],
                ["A contractor has a choice of places to store loose soil. Which location is least likely to send the soil into a stream during rain?", "Level ground away from the stream and the paths of runoff", "The stream bank just above the water", "At the end of a drainage pipe", "On a steep slope beside the stream"],
                ["Trucks keep leaving mud on the road outside a work site. Which change tackles this at the entrance?", "Put down gravel so less mud sticks to tyres", "Dig up the whole stretch of road", "Move the vehicle exit straight into a stream", "Drive through the softest soil before leaving"],
                ["A building crew covers its soil pile with a sheet before a storm. What would show that the cover helped?", "Fewer channels appear in the sides of the pile", "Rain cuts deep, fresh channels into the pile", "The pile loses more soil than an uncovered pile", "The cover sends all the soil down the road"],
                ["After a playground is paved, which part of the site deserves special attention for erosion?", "Bare ground downhill where water leaves the pavement", "The middle of the new pavement where no soil is exposed", "The top of a fence far from the flow", "The inside of a dry classroom"],
                ["Why may erosion increase when builders remove an old lawn and leave a site unused for several months?", "The exposed ground is open to several rainstorms before work resumes", "Grass roots grow faster because the lawn is gone", "The long wait stops water reaching the site", "Any soil moved during the wait returns uphill"],
                ["How can paving change what happens in a storm even when no soil is exposed on the paved area?", "More water can flow onto nearby unprotected ground", "Paving prevents rain from falling on the surrounding soil", "Water leaving the pavement will always soak in immediately", "The new surface removes all slopes nearby"]
            ]
        },
        {
            title: "Mining and Landforms",
            memory: [
                ["Open-pit mining", "Getting material out of the ground by digging a large pit from the surface"],
                ["Pit wall", "A side face of a mine excavation"],
                ["Mine bench", "A nearly level step cut into the side of a mine pit"],
                ["Mineral", "A naturally occurring material that can be taken from rock"],
                ["Haul road", "A route used by trucks to carry mined material"],
                ["Reshaping", "Changing the shape of disturbed ground so it can be more stable"],
                ["Revegetation", "Bringing back plant cover on disturbed ground"],
                ["Former mine site", "The area left after mining there has ended"]
            ],
            drag: [
                ["Rock is taken from below the ground surface", "A hollow grows as material is dug out"],
                ["Heavy mine trucks repeatedly use the same unsealed road", "Its surface becomes pressed down by traffic"],
                ["Rain washes down an unprotected mine wall", "Soil can collect at the bottom of the slope"],
                ["Grasses are planted on reshaped mine land", "Living cover begins to protect the surface again"]
            ],
            snake: [
                ["A mine makes a small pile wider and higher while digging continues. Which material most likely built the pile?", "Rock and soil moved out of the excavation", "Grass that grew at the old surface", "Water that flowed through the pit", "Air blowing through the top of the pile"],
                ["After mining ends, which change could help plants take hold on a steep heap?", "Make the slope gentler and add a suitable layer of topsoil", "Steepen the heap and smooth away the topsoil", "Remove every patch where plants are growing", "Send concentrated runoff across the heap"],
                ["Workers dig steps into the wall of a pit. Which observation shows this changed the shape of the wall?", "A continuous steep wall now has several flatter sections", "The pit has a new sign beside it", "There are now more vehicles at the gate", "The mineral taken from the mine has a new price"],
                ["Rainwater from an abandoned mine carries fine soil towards a farm. Where could the farmer look first to check for new deposits?", "Where the runoff slows on flatter ground", "On a ridge above the mine where the water never went", "Inside a locked shed away from the flow", "On the highest part of a dry field far away"],
                ["A store of topsoil will be needed when mining ends in two years. Which choice helps preserve it until then?", "Protect the pile’s surface so wind and rain carry away less soil", "Place it in a fast-flowing drainage channel", "Leave it on an exposed ridge with no protection", "Spread it on a road used daily by heavy trucks"],
                ["Which note would help someone tell whether soil is still eroding after a mine has closed?", "New channels appear after storms on an exposed slope", "The mine gate is no longer open on Mondays", "A nearby road has been renamed", "A sign lists the year mining began"],
                ["Mine trucks carry rock through a dry area. Which site feature might lose fine material to both vehicles and wind?", "A bare, unsealed haul road", "A flat concrete wall with no soil on it", "The roof of a closed storage shed", "An undisturbed patch of thick grass"]
            ]
        },
        {
            title: "Comparing and Protecting Soil",
            memory: [
                ["Gully", "A deep channel cut by flowing water"],
                ["Rill", "A small, shallow channel cut into soil by runoff"],
                ["Infiltration", "Water soaking into the ground"],
                ["Sediment trap", "A place designed to slow runoff so carried soil can settle"],
                ["Stream bank", "Land directly beside the edge of a stream"],
                ["Bare patch", "A small area of ground with little or no plant cover"],
                ["Before-and-after record", "Observations made at the same place before and after a change"],
                ["Exposed slope", "Sloping ground without enough cover to shield the soil"]
            ],
            drag: [
                ["Two matching trays get equal rain, one with grass and one bare", "Compare the soil collected to test the effect of grass cover"],
                ["Several channels meet at the bottom of a bare field", "Surface flow has been brought together at one place"],
                ["A reused mine area has fewer channels than last year after similar rain", "The ground is showing signs of better protection"],
                ["Stream water is clear above a new building site and muddy below it after rain", "Check if runoff from the site is carrying soil into the stream"]
            ],
            snake: [
                ["A learner puts matching soil trays at the same angle and pours the same amount of water over both. What should differ to test the effect of ground cover?", "The amount of cover over each tray", "The size of both trays and the soil type", "The height of the slopes and the amount of water", "The time they observe and the type of soil"],
                ["Which comparison best tests whether a grass strip reduces the amount of soil leaving a field?", "Measure soil carried from similar plots with and without strips after the same storm", "Measure rainfall in two distant towns with no information about the fields", "Compare the prices of two kinds of grass seed", "Count the trees on hilltops far away"],
                ["In three tests, covered soil lost 2, 3 and 2 grams. Bare soil lost 7, 8 and 6 grams. Which pattern do the results show?", "The covered soil lost less in every test", "The bare soil lost less in every test", "The trays lost equal amounts in the final test", "The covered soil lost exactly half as much each time"],
                ["A small rill on a footpath gets wider after repeated storms. What would best explain the change?", "Repeated runoff has removed more soil from its edges", "The grass has fully covered the rill's base and edges", "Each storm has put the same soil back in place", "Wind has turned the channel into a paved path"],
                ["A garden and a building site both have bare soil. Which observation is more useful than the name of either site for deciding where soil is being lost fastest?", "The measured amount of soil carried away from each", "The age of the owner of each site", "The colour of the closest fence", "The number of letters in each site name"],
                ["A street has two drains. One reaches grass and the other ends over bare soil. What could help the second outlet act more like the first?", "Let the flow spread over a planted strip before reaching the bare ground", "Direct both drains onto the same bare patch", "Remove the grass around the first drain", "Dig a straight, narrow groove down the steepest bare slope"],
                ["A learner wants to report erosion near a crossing. Which description is most useful for a later visit?", "A channel 18 centimetres deep starts one metre downhill from the gate", "There were weeds somewhere around the area", "The ground looked different from an unknown place nearby", "Anyone passing the gate should look at the soil"]
            ]
        }
    ];

    const millionaire = [
        ["When rain splashes soil up onto a wall beside a flower bed, what is the first thing the drops have done?", "They have loosened and moved soil particles", "They have pushed plant roots deeper into the bed", "They have made the bed more compact at every depth", "They have carried soil into the bed from far away", "Look at where the splashed soil came from."],
        ["Which change to a windy field would most directly protect it after harvest?", "Keep some crop stubble standing", "Remove the stubble and leave the surface smooth", "Break dry soil into finer pieces", "Take out the trees along the field boundary", "Think about what breaks the force of the wind close to the soil."],
        ["Why can grass still help hold soil after rain has reached the ground?", "Its roots hold soil together", "Its leaves stop all runoff from leaving the field", "Its stems make the slope less steep", "It changes the direction of every wind", "The part that helps here is mostly below ground."],
        ["Which note best points to overgrazing instead of drought alone?", "Grass stayed healthy in fenced areas but disappeared where animals fed", "Grass dried out equally inside and outside every fence", "The field received less rain than last year", "The oldest trees lost their leaves at the same time", "Look for a difference that follows animal access."],
        ["A farmer wants to open a new field next to a stream. What should be left between the field and the water?", "A strip of dense plants", "A track for heavy vehicles", "A downslope row of freshly dug soil", "An uncovered pile of soil", "Consider what could slow dirty water before it reaches the stream."],
        ["A strong wind begins on a dry afternoon. Which farming action is most likely to add to the amount of soil lifted?", "Ploughing a dry field into loose fragments and leaving it bare", "Keeping old stalks on the ground until planting", "Watering and planting a small bare patch", "Leaving a row of trees at the windward edge", "Look for an action that creates loose soil with little protection."],
        ["A school’s fenced garden has three gates. Soil is worn away only by the gate used most often. Which cause best explains the pattern?", "Repeated feet damaged the cover at that gate", "Soil covers the other gates more thickly because of shade alone", "Water must be flowing up the slope through that gate", "Trees were removed along the whole fence", "Compare the pattern with where people walk."],
        ["A farmer must choose between leaving a field bare for winter and sowing a crop that will cover it. What erosion benefit does the second choice offer?", "Roots and leaves can protect the ground between harvests", "There will be no soil left for runoff to reach", "Winter rain will fall only on the unused fields", "The slope will become level as soon as seeds are sown", "Think about what grows between the two main crops."],
        ["A farmer must graze the same number of cattle for a month. Which plan best avoids wearing down one paddock?", "Move the cattle between paddocks and rest each one after use", "Keep all cattle in the smallest paddock for the whole month", "Return the cattle to each paddock as soon as most grass is eaten", "Remove grass from resting paddocks before the cattle return", "Choose the plan that leaves time for plants to recover."],
        ["After trees are felled, small roots in the top layer begin to decay. What can happen to the soil even though no further clearing occurs?", "It may be held together less firmly", "Its cover grows thicker on its own", "It immediately hardens into rock", "The ground rises where the roots used to be", "Think about what the living roots used to do."],
        ["A builder digs a trench across a bare patch. Why could the soil beside the trench wash away in a later storm?", "Digging leaves loose soil available for water to carry", "The trench prevents rain from reaching the loose soil", "Digging makes all nearby ground absorb water at the same rate", "Water can only erode the bottom of the trench", "Separate what digging does from what water does."],
        ["Two workers use the same hose. One lets its water spread over grass and one runs it into a deep groove in bare soil. Which spot is more likely to erode under those conditions?", "The bare groove that concentrates the water", "The grass where water spreads out", "Both spots because the hoses deliver the same amount", "The hose connection where there is no exposed soil", "Consider how fast water may move when it is forced into one route."],
        ["New paving covers most of a schoolyard. Which change would give more rain a chance to soak into the ground?", "Leave planted spaces between paved areas", "Replace the remaining grass with concrete", "Connect all outlets to a single narrow pipe downhill", "Slope the paving towards an unprotected patch", "Look for a surface that allows infiltration."],
        ["Which is the best way to check if a fabric fence below a work area is catching soil?", "Look for fresh sediment building up on the uphill side after a storm", "Count how many workers passed the fence", "Check whether the fence received direct sunlight", "Look for watermarks on the roof furthest from the fence", "The answer should show the material stayed behind the barrier."],
        ["An erosion channel begins exactly where water spills from a new gutter. Which observation would best support that connection?", "Water from the gutter follows the channel while it is raining", "The gutter and the wall are painted the same colour", "The channel crosses a patch that is usually in shade", "The gutter was used on another building last year", "Pick an observation that connects the water’s route to the channel."],
        ["A crew wants to lay a footpath without sending muddy water into a drain. Which step makes most sense before it rains?", "Cover the exposed edges and keep soil piles away from the drain", "Leave the soil loose and pile it against the drain grate", "Rake the bare soil into the route water takes downhill", "Wash the loose soil into the drain before the storm", "Think about both the loose soil and the route moving water will take."],
        ["Three construction areas lost 1, 4 and 6 kilograms of soil in a storm. How much more did the third lose than the first and second combined?", "1 kilogram", "2 kilograms", "5 kilograms", "11 kilograms", "Add the losses from the first two areas before subtracting."],
        ["When a crew changes one steep bank into several shorter slopes separated by flat steps, what could reduce erosion there?", "The flat steps interrupt the path of runoff down the whole bank", "The bank will receive no rain at all", "All rainfall moves more quickly down one long slope", "The steps remove the need to protect exposed soil", "Follow the path water would now have to take."],
        ["A mine leaves a bare heap directly above a road. Which evidence shows the heap is a likely source of the soil found on the road?", "A muddy trail runs from the heap to the road after rain", "The road is older than the mine", "The heap is above the road but both stay dry", "Cars frequently travel along the road", "Check for the link between the pile and the displaced soil."],
        ["Which repair would let a closed mine slope regain living protection over time?", "Prepare a stable slope and plant grasses that grow well there", "Cover the slope with a loose layer of crushed dust", "Leave the topsoil in the trucks and keep the slope bare", "Remove existing plants each time they start to grow", "The repair should make it possible for roots to take hold."],
        ["A dry spoil heap contains fine grains between larger pieces. What can wind do to the heap over time?", "Remove some fine grains and leave larger pieces behind", "Lift the largest rocks first and leave all the dust", "Stop water from moving any material on the heap", "Turn all pieces into the same size without moving soil", "Size affects how easily material moves."],
        ["A mine operator has limited time before the rain starts. Which pile is the highest priority to cover?", "A steep pile of loose soil with a direct runoff route to a stream", "A covered pile on flat ground away from water", "A pile of large rocks on a level, fenced platform", "A pile already protected by dense grass", "Compare the soil, the slope and where runoff can go."],
        ["A pit is still visible on a restored mine site, but grass now covers its walls. What can be concluded?", "The land’s shape is still changed even though soil protection has improved", "The original landform has returned because the grass is back", "Grass proves that soil has never been moved at the site", "Every effect of mining has now disappeared", "Consider surface shape and vegetation separately."],
        ["Learners collect water at two points along a stream after rain. The first is upstream of a mine and the second is downstream. What should they record to make their test fairer?", "The sampling times and equal amounts of water at both points", "Only the mine’s name and the distance to their school", "Different sample sizes without recording either size", "A sunny-day sample above the mine and a storm sample below it", "Compare samples taken under similar weather and timing."],
        ["Which result best tests if bare ground on a mine slope loses more soil than grass-covered ground?", "A similar bare and grass-covered slope receive similar rain, but more soil washes off the bare one", "More rain falls on the steeper slope, but there is no record of cover", "The two slopes look different, but no soil loss is measured", "The grass-covered slope is on a different property and receives no rain", "Keep the slope and rain similar so the main difference is cover."],
        ["A learner sees fresh soil at the bottom of a hill where several bare paths meet. What detail would help identify the path that supplied most of it?", "The amount of soil carried down each path in the same storm", "The width of a nearby road", "The number of people using the park on a sunny day", "The location of signs above the paths", "Look for a way to compare the routes under the same conditions."],
        ["A school site includes a muddy shortcut and a lawn. Which change best protects the lawn while still letting learners cross?", "Provide a firm path and encourage learners to use it", "Create several new shortcuts across the lawn", "Remove grass so more of the lawn can be used as a path", "Close all paths and direct learners across bare slopes", "Decide how to concentrate feet on a surface that resists wear."],
        ["A paddock used to have 60% plant cover. It fell to 30%, then rose to 45% after resting. How does the current cover compare with the original?", "It is still 15 percentage points lower", "It is now 15 percentage points higher", "It has returned to 60%", "It is still 30 percentage points lower", "Compare 45% with the starting 60%."],
        ["After both a new road and a new field are opened, the stream becomes cloudier on storm days. What is the strongest conclusion so far?", "Either site may contribute, so tracing runoff from each would help identify the sources", "The road is the only possible source because it is paved", "The field is definitely the only source because it has soil", "Cloudiness proves no material moved from either site", "The timing alone does not identify a single cause."],
        ["Which plan links a likely cause of erosion, a protective action and a way to test it?", "Rest a heavily grazed paddock, then compare soil loss under similar rain after regrowth", "Add trucks to a dirt route, then measure the colour of the road signs", "Cut more trees above a stream, then count fish without checking the water", "Dig a deeper mine pit, then compare the ages of the drivers", "Choose a plan that measures soil movement after an action that can reduce it."]
    ];

    const jeopardy = [
        ["A notebook reads “grass missing only along the fence where sheep wait to be fed.” What activity should the learner investigate first?", "Frequent feeding and trampling by sheep along the fence."],
        ["What job do the leaves of a forest do before rain reaches the soil?", "They catch some rain and reduce how much falls directly onto bare ground."],
        ["A grower puts branches over a bank while seeds are germinating. What is the short-term purpose?", "To shield the loose soil until the new plants grow."],
        ["Why can a dry, empty field lose soil even during a week with no rain?", "Wind can carry away loose, dry soil."],
        ["How can moving a feeding trough to different paddocks reduce damage to one patch?", "It spreads animal traffic and lets grass grow back where feeding took place earlier."],
        ["A storm sends soil between two downhill crop rows. What single change to the direction of future rows could slow this flow?", "Run the new rows across the slope along its contours."],
        ["A seedling has started growing in a bare area. Which part will help hold the soil as it grows?", "Its roots."],
        ["Name one farm material that protects soil and already remains in the field after harvest.", "Crop residue, such as cut stalks or leaves."],
        ["A hillside is protected by grass except for a long strip trampled by cattle. Where would you check for a fresh rill after heavy rain?", "Along the bare strip, especially where runoff runs downhill through it."],
        ["Two rows of trees are planted on opposite sides of a farm. How could you find out which one shelters the fields best from the usual strong wind?", "Check the usual wind direction and compare wind or blowing soil on the sheltered sides of the rows."],
        ["A load of soil is delivered for a building project just before rain. What should the driver avoid blocking when choosing where to unload?", "A drain, ditch or other path followed by stormwater."],
        ["There is muddy water in a channel just below a building site. What could you add across the flow to catch some soil while letting water pass?", "A silt fence or another sediment barrier."],
        ["How can construction change the way a site drains before any paving is added?", "Clearing and reshaping ground can change how much water runs off and which route it follows."],
        ["A roadworks team can finish one work area before opening the next. How does this help protect the ground?", "It limits how much soil is exposed at one time."],
        ["Which simple check would show that a fabric cover has stayed in place over a heap after a storm?", "The cover still reaches over the sides and no fresh bare gaps are visible."],
        ["Rain spills from a school roof onto a flower bed in one spot. What change to the water’s route could protect the bed?", "Guide the water to spread out over grass or another protected surface."],
        ["A handprint barely marks soil on a truck route, but it leaves a clear mark in nearby undisturbed soil. What effect of repeated traffic might explain this?", "The traffic compacted the soil."],
        ["You walk uphill from a muddy pavement to look for the source. Which feature would you follow first?", "The connected trails or channels that carried the muddy water."],
        ["A building sits above a steep verge. Patches nearest a new drain keep losing soil, while the rest of the verge remains covered. What is probably making the loss local?", "The drain concentrates water on the patch where it empties."],
        ["A school adds a planted area where runoff from a paved courtyard can spread. What two changes could protect soil farther down the slope?", "The water can slow down and more of it can soak into the ground."],
        ["What two changes might an above-ground photo taken before and after surface mining reveal?", "A new pit or heap and a reduction in plant cover."],
        ["Which soil should a mine save if the land will be replanted later?", "The topsoil."],
        ["A mine pit keeps getting deeper, but the area of the opening stays the same. What has clearly changed about the landform?", "The depth of the excavation."],
        ["Why could the wind carry dust from a mine road on some days but very little on wetter days?", "When soil is dry, its fine particles are easier for wind to lift."],
        ["The top of a heap remains in place, but shallow channels have formed on its sides. What likely cut those channels?", "Runoff down the loose sides of the heap."],
        ["An old mining area has one flat zone, one newly planted bank and one steep slope stripped of cover. Which zone warrants the quickest check after a storm?", "The steep, uncovered slope."],
        ["A pit was dug by a mining machine. Later, a rainstorm carried soil out of a pile beside it. Which event is an example of runoff erosion?", "The stormwater carrying soil out of the pile."],
        ["Which shape could you build into an otherwise long, steep mine wall to shorten each downhill section?", "A series of flatter steps or benches."],
        ["Mine staff want to test a small wind barrier on a dry heap. Where should they put a container to see how much dust travels past the barrier?", "On the side the wind blows towards, beyond the barrier. A matching container near an unprotected heap would help them compare."],
        ["A learner revisits a mine after replanting and notices that new growth is only on the flatter ground. Which parts still need protection from rain?", "The bare slopes where plants have not grown back yet."],
        ["Give one observation that would show soil erosion is happening at a site even though you have never seen it rain there.", "A fresh channel, a new deposit at the end of a flow path, or exposed roots with soil washed away around them."],
        ["Two identical jars contain equal water samples taken below two exposed plots. After settling, one has a thicker layer at the bottom. What did that sample likely carry more of?", "Sediment from the plot."],
        ["Why should a learner revisit the same marked spot to check whether a channel deepened?", "A different spot could already have a different depth, so the comparison would be unreliable."],
        ["What is the next link in the chain “ground cleared, soil left loose, stormwater runs downhill”?", "The water can carry loose soil away."],
        ["Pupils collect 300 mL of runoff from a bare tray and 150 mL from a planted tray. How many times as much runoff did the bare tray produce?", "Twice as much."],
        ["What can a thin layer of silt left on a school field tell you about water that has already drained away?", "It carried fine soil onto the field and left it behind as the flow slowed."],
        ["Why might two fields with equally bare ground lose different amounts of soil during the same storm?", "They could have different slopes, soil types or routes that concentrate water."],
        ["Which area in a valley is more likely to gain sediment during a storm, a steep bare slope or a flat patch where muddy water slows?", "The flat patch where muddy water slows."],
        ["A reporting group wants to show that a barrier helped. What should they measure beyond the barrier before and after installing it?", "How much sediment passes or settles beyond it under comparable rainfall."],
        ["A new path, grazed field and mine road all send muddy runoff to the same stream. Where could the group collect samples to tell the three sources apart?", "At each separate flow route, before the water joins the stream or mixes with the other flows."]
    ];

    function toChoice([q, answer, first, second, third, hint], index) {
        const a = index % 4;
        const options = [first, second, third];
        options.splice(a, 0, answer);
        return hint ? { q, options, a, hint } : { q, options, a };
    }

    const content = {
        spin: {
            definitions: definitions.map(([q, a]) => ({ q, a })),
            terms: terms.map(([a, q]) => ({ q, a })),
            multipleChoice: multipleChoice.map(toChoice).map(({ q, options, a }) => ({ q, options, a: options[a] })),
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
