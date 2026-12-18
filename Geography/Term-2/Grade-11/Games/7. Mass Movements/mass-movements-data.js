window.MayGrade11Term2MassMovements = (() => {
    const definitions = [
        ['Mass movement', 'Downslope movement of weathered material under gravity, also called mass wasting.'],
        ['Slope failure', 'Collapse or movement that begins when the pull of gravity exceeds the resistance keeping the material in place.'],
        ['Internal friction', 'Resistance to movement where particles or pieces of slope material rub against one another.'],
        ['Slope gradient', 'The steepness of the slope.'],
        ['Bedding plane', 'A boundary between rock layers that can provide a surface for sliding.'],
        ['Saturated soil', 'Soil whose pore spaces are filled with water.'],
        ['Soil creep', 'Very slow downhill movement of soil, linked in the PDF to repeated expansion and contraction of grains.'],
        ['Terracettes', 'Tiny step-like features shown on a slope affected by soil creep.'],
        ['Solifluction', 'Slow flow of water-saturated soil down a slope.'],
        ['Earthflow', 'Downhill flow of wet clay that can form a tongue-shaped lobe.'],
        ['Mudflow', 'Rapid movement of fine, saturated material that can form a stream of mud in a channel.'],
        ['Slumping', 'Sliding and rotation of a block along a curved surface.'],
        ['Back tilting', 'Rotation that tips the upper surface of a moving block back towards the slope.'],
        ['Planar rupture surface', 'The roughly flat surface left where material has slid away along a plane.'],
        ['Rockfall', 'Detachment of rock from a cliff or steep face followed by a drop towards its base.'],
        ['Talus slope', 'The sloping area below a steep face where fallen material can collect.'],
        ['Crest', 'The upper part of the slope, one area where the lesson shows signs of creep.'],
        ['Pediment', 'The lower slope area labelled below the talus in the flow sections.'],
        ['Source area', 'The upper part of a flow diagram from which material starts moving.'],
        ['Accumulation area', 'The lower part of a movement diagram where displaced material collects.']
    ];

    const terms = [
        ['Gravity', 'What pulls the weathered material downslope across the different types in the introduction?'],
        ['Mass wasting', 'What alternative name appears on the opening slide for the topic as a whole?'],
        ['Joints', 'Which breaks in rock are named with bedding planes as weaknesses that can assist sliding?'],
        ['Earthquake vibration', 'What natural disturbance can dislodge rock layers without adding water to the slope?'],
        ['Rainfall', 'Which natural factor in the table adds weight by supplying water directly to the slope?'],
        ['Clay', 'Which soil material is specifically named in the example of an earthflow after wetting?'],
        ['Vegetation removal', 'What change common to deforestation and overgrazing takes away the soil’s natural anchors?'],
        ['Blasting', 'Which action is grouped with road construction as a way of weakening a slope?'],
        ['Quarrying at the base', 'Which extraction activity in the source puts slope support at risk by removing material from the foot?'],
        ['Ploughing down the slope', 'Which direction of cultivation does the source give as an example of poor farming that loosens soil?'],
        ['Dumping debris', 'Which human activity adds a layer of unstable discarded material to a slope?'],
        ['About 1 cm per year', 'What example rate is given for the slowest type of movement?'],
        ['Bent fences', 'Which fence condition is listed as a sign that soil has crept downhill?'],
        ['Cracked walls', 'What sign on a wall does the creep slide list alongside tilted trees and bent fences?'],
        ['Frozen subsoil', 'Which underlying condition can remain after the surface soil thaws in the cold-area solifluction example?'],
        ['Tongue-shaped lobes', 'Which deposit outline is shared by the solifluction and earthflow examples?'],
        ['Hours to years', 'What duration range is given for an earthflow?'],
        ['Channels', 'Which pathways guide the streams of mud in the mudflow example?'],
        ['Curved scar', 'What outline can remain at the head of the slope after a rotational block has moved?'],
        ['Toe', 'Which label marks the downhill end of the tongue in the earthflow diagram?']
    ];

    const spinChoice = [
        ['A dry slope remains in place until resistance falls below the pull on the material. What does the lesson predict at that tipping point?', 'Slope failure can begin', 'Gravity switches to pulling uphill', 'The slope becomes stable because resistance has fallen', 'All movement must take place by falling through the air'],
        ['Two slopes have comparable soil, cover and wetness. One is steeper. What does the factor table predict if both begin to move?', 'Movement can be faster on the steeper slope', 'Movement has to be faster on the gentler slope', 'Gradient makes all movements rotational', 'Movement must be equally fast on both slopes'],
        ['Which profile makes bedding more likely to guide a slide?', 'A plane runs downhill parallel to the slope face', 'All the beds lie level while the surface drops away at a different angle', 'A curved fault-free valley is filled with loose soil', 'The caption lists rock types but no bedding can be seen'],
        ['A plant-covered slope is compared with a bare one after the same rain. Which two protective roles belong to the plants?', 'They anchor the soil and remove some water', 'They add shaking and remove internal friction', 'They increase the gradient and break the beds', 'They add loose debris and take away the base'],
        ['One project puts buildings on a steep upper slope and another extracts rock at its base. Which changes distinguish the two?', 'Additional load above and lost support below', 'Lost support above and extra cover below', 'Only a change in how fast surface soil thaws', 'Only a change in the thickness of the upper soil'],
        ['If the example rate for soil creep stays constant for 12 years, how far would a marker move at about 1 cm per year?', 'About 12 cm', 'About 1.2 cm', 'About 1 cm', 'About 120 cm'],
        ['Which observation supports creep more strongly than a single suddenly displaced block does?', 'Repeated surveys show small changes in the lean of a fence', 'A block has moved suddenly along a curved surface', 'Fine mud was observed moving rapidly along a channel', 'A rock was seen dropping from the upper cliff'],
        ['Why can a cold slope become suitable for solifluction at the start of a thaw?', 'The top layer thaws and becomes wet while the layer beneath can stay frozen', 'The layer below thaws first and the dry surface becomes permanently hard', 'Both layers are completely dry and remain frozen throughout', 'Thawing turns the entire slope into a single sliding block'],
        ['Which clue helps separate two tongue-shaped deposits when one might be solifluction and the other earthflow?', 'Whether the material is flowing slowly in saturated surface soil or is moving wet clay as an earthflow', 'Whether both deposits have a curved edge', 'Whether the words for the activities begin with different letters', 'Whether both diagrams show sloping terrain'],
        ['An arid hillside has both a slow saturated lobe and, after another storm, a fast muddy stream. Which detail best identifies the second event?', 'Fine wet material travelled quickly in a defined channel', 'The climate is arid and there is some water on the ground', 'The hillside contains more than one gradient', 'Both deposits were photographed from the same place'],
        ['A drawing labels the upper end of an elongated earthflow as source. Where should the toe be marked?', 'At the lower end of the moving tongue', 'On the same upper spot as the source', 'Along the middle of the original ridge crest', 'On a separate cliff above the moving material'],
        ['Which before-and-after observation would help confirm that a block rotated as it moved?', 'The block’s originally level top is tipped back in the later view', 'A new shadow makes the upper ground look darker', 'Only the bottom position changed in the caption', 'A separate mud channel is visible far away'],
        ['Which two movement surfaces distinguish the contrasting diagrams of slumping and the slide along bedding?', 'A curved surface for the slump and a planar surface for the bedding slide', 'A planar surface for the slump and a curved surface for the bedding slide', 'A vertical drop for both events', 'A rounded lobe as the travel surface in both events'],
        ['Which observation gives the clearest evidence of a rockfall in progress?', 'Pieces detach from a steep face and drop towards the talus', 'Wet soil creeps downhill in a broad tongue', 'An intact block turns backwards on a curved surface', 'Material stays supported by one bedding surface as it slides down'],
        ['Rock fragments are visible at the bottom of a cliff. What extra evidence would help connect them to the original failure site?', 'Detachments or fresh breaks above the pile on the rock face', 'The longest tree at the base is on level ground', 'The name of the nearest settlement appears on a sign', 'The photo includes only an unrelated flat platform'],
        ['A team classifies its evidence as a trigger or a pre-existing weakness. Which pair fits those headings in that order?', 'Earthquake shaking and jointed rock', 'Parallel bedding and sudden earthquake shaking', 'A bed boundary and an older crack', 'The measured gradient and the original soil type'],
        ['Which human action would leave extra loose debris present even after the machinery has gone?', 'Discarding material down the slope', 'Sensing an earthquake at a station', 'Watching the slow tilt of a tree', 'Observing the same slope before and after a thaw'],
        ['A field plan must distinguish a talus deposit below a cliff from a mudflow that reached the pediment. What should the team compare?', 'The movement path and the material left at the destination', 'The number of labels printed on each slide', 'Whether both destinations are somewhere below a slope', 'Which photograph has the larger file size'],
        ['Two teams agree a movement occurred on the talus. Why is that location insufficient to give the movement one name?', 'The recap lists more than one process there', 'Talus can occur only below a slide that follows a bedding plane', 'The term gives the exact speed of every process on it', 'Location tells whether all soil particles were frozen'],
        ['Why would the recap’s speed description alone fail to distinguish a slump, a planar slide and a rockfall?', 'All three appear as fast movements, so travel path and slope evidence are needed as well', 'Only one of the three involves gravity', 'All three require fine mud to move in a channel', 'Their speed determines exactly the same rupture shape every time']
    ];

    const trueFalse = [
        ['The introduction includes falling, flowing, sliding and creeping within mass movement.', true, 'The topic covers several ways material can move downhill.'],
        ['A slope collapses in the failure diagram because internal friction becomes greater than the gravitational pull.', false, 'The source describes failure when the pull of gravity exceeds resistance.'],
        ['A slope can be destabilised by either water loading or earthquake shaking.', true, 'The table presents distinct effects for rainfall and earthquakes.'],
        ['Knowing the slope gradient is enough to tell whether material will fall, flow or slide.', false, 'The factor table links steepness to speed. The type also depends on evidence such as the path and the material involved.'],
        ['Road blasting can affect a slope before any traffic begins using the road.', true, 'Construction and blasting can weaken it during the work.'],
        ['The human-activities slide describes tree clearance as creating more natural anchors for soil.', false, 'Removing the cover takes away anchors.'],
        ['The creep slide links movement to expansion and contraction of soil grains.', true, 'Small changes repeated over time can produce gradual downhill displacement.'],
        ['Terracettes are shown as the long muddy channels made by fast-moving wet material.', false, 'They are tiny steps associated with creep.'],
        ['The solifluction slide includes an example from an arid area after rain.', true, 'It presents that situation as well as the cold-area thaw example.'],
        ['The PDF confines every wet movement to the crest of a hill.', false, 'The recap places wet flows on the talus or pediment in different examples.'],
        ['A later survey can use the position of the front of a lobe to check whether an earthflow has progressed.', true, 'The toe marks the front of the moving material, so a change in its position can show that the flow advanced.'],
        ['A clay lobe becomes a rockfall merely because it reaches the same slope element where fallen rocks collect.', false, 'Clay moving in a lobe and detached blocks dropping from a cliff follow different paths, even if their deposits both reach the talus.'],
        ['The mudflow example combines fine material, saturation and rapid movement.', true, 'These details are on the mudflow slide.'],
        ['A rotational slide has to remain on a straight rupture plane throughout its motion.', false, 'The block slides along a curved surface.'],
        ['A sudden slide can leave a plane visible in layered or jointed rock.', true, 'The PDF uses a planar rupture as a clue for its landslide example.'],
        ['Loose material in a rockfall begins moving by flowing through a mud channel.', false, 'Fragments detach from a steep face and drop.'],
        ['Both mountains and sea cliffs are mentioned as settings for rockfalls.', true, 'Both provide steep faces in the source’s comparison.'],
        ['The rockfall slide says only chemical weathering can loosen a block.', false, 'It names physical and chemical weathering.'],
        ['The movement type and the part of the slope where material ends up are separate entries in the recap.', true, 'One column names the process and another gives its slope area.'],
        ['All fast movements leave the same kind of evidence at their starting points.', false, 'The lesson shows curved and planar scars as well as blocks detaching from a cliff.']
    ];
    const sections = [
        {
            title: 'Gravity, Slope Resistance and Triggers',
            memory: [
                ['Gravity', 'Pulls weathered material downhill'],
                ['Internal friction', 'Resists relative movement of slope material'],
                ['Steeper gradient', 'Linked to greater speed once material moves'],
                ['Rock joints', 'Weaknesses that can assist sliding'],
                ['Living roots', 'Help anchor the ground'],
                ['Rain loading', 'Adds water weight to the slope'],
                ['Seismic shaking', 'Can loosen or dislodge rock layers'],
                ['Saturated clay', 'Soil condition linked to easier movement']
            ],
            drag: [
                ['A more inclined slope face', 'Greater potential speed'],
                ['A break or layer boundary in the rock', 'Structural weakness'],
                ['The slope receives a sudden tremor', 'Earthquake trigger'],
                ['Plants bind soil and take up water', 'Vegetation stabilisation']
            ],
            snake: [
                ['A model shows a downslope force of 42 units and resistance of 49 units. If resistance drops by 10 units and force stays the same, what changes?', 'The force now exceeds resistance by 3 units', 'Resistance stays 7 units greater than the force', 'Both measurements become 42 units', 'The force must also drop by 10 units'],
                ['A farmer stops ploughing partway down a hill. Where should a survey look to test whether work disturbed the soil?', 'Compare the ploughed strip with adjacent ground that was left unworked', 'Measure only the cliff at a different site', 'Use a photograph that hides the actual strips', 'Check only how many days the farmer worked'],
                ['A slope shakes briefly and a layer comes loose immediately afterwards. Which time record would strengthen the proposed connection?', 'The first displacement follows the recorded tremor', 'Displacement stopped well before the shaking', 'The record only identifies a drought ten years earlier', 'No time is recorded for either event'],
                ['A record shows that soil remained drier where plant cover grew. Which mechanism from the source might help explain that result?', 'Vegetation removes water from the soil', 'Plants turn the slope into a slab of jointed rock', 'Roots add earthquake vibration', 'Leaves make the hillside steeper'],
                ['Rock beside a newly built road is fractured after construction. What should be checked before assigning the change to blasting?', 'Compare the fracture pattern before and after the work at that site', 'Use the road’s name to identify the cause', 'Assume all fractures anywhere appeared during construction', 'Measure only the speed of water in a distant channel'],
                ['A lower retaining section in a diagram disappears during quarrying while the upper rock stays the same. What has changed in the model?', 'The support below the upper mass has weakened', 'The angle of every bedding plane automatically becomes horizontal', 'The mass above has lost all weight', 'Water must have frozen in every crack'],
                ['Two records mention saturation. Which entry gives the best reason to investigate whether soil type also matters?', 'The sites contain different soil materials under similar water conditions', 'The sites have the same material and one did not become wet', 'Only the names of the towns differ', 'One photograph includes a larger caption']
            ]
        },
        {
            title: 'Soil Creep and Solifluction',
            memory: [
                ['Soil creep', 'Slowest movement in the source'],
                ['Repeated grain movement', 'Expansion and contraction can cause gradual creep'],
                ['Terracettes', 'Tiny steps developed on the slope'],
                ['Tilting trees', 'Visible long-term sign of creep'],
                ['Crest and talus', 'The two areas linked to creep in the recap'],
                ['Solifluction', 'Slow flow involving waterlogged soil'],
                ['Thawed topsoil', 'Wet upper layer above frozen ground in the cold example'],
                ['Soil lobe', 'Tongue-like outline in the solifluction sketch']
            ],
            drag: [
                ['Tiny steps appear across a slowly moving surface', 'Terracettes'],
                ['Poles tilt gradually where their bases are rooted in the soil', 'Creep evidence'],
                ['Near-surface soil thaws above a still-frozen layer', 'Cold-area solifluction setting'],
                ['A slow wet tongue develops on the debris slope', 'Solifluction on talus']
            ],
            snake: [
                ['A student inspects a sketch for evidence of creep at the crest. What kind of clue would the observer look for away from the little steps?', 'Supports or trees that tilt where their bases are in the moving soil', 'A new deep channel carrying fast mud', 'A falling piece just below the cliff edge', 'An intact bed sliding along a straight plane'],
                ['Three markers are 20 cm, 40 cm and 60 cm from a fixed point before a survey year. Each later lies 1 cm farther downhill. What does the change show?', 'The markers moved in the same direction by equal small amounts', 'Only the marker nearest the fixed point moved', 'The spacing proves a block rotated backwards', 'Every marker doubled its distance from the fixed point'],
                ['A sketch reverses the two layers in the PDF’s cold-area example. Which correction is needed?', 'Put thawed wet topsoil above the frozen subsoil', 'Keep the top frozen and replace the lower layer with dry loose sand', 'Put the frozen layer only above an open mud channel', 'Place both layers above the crest without contact'],
                ['If the winter soil model has the right temperatures but the upper layer stays dry, which feature of the solifluction example is missing?', 'Water saturation in the material that flows', 'The possibility that a slope can have a talus section', 'An accurate name for the lowest point of a mud channel', 'A steep open cliff from which boulders drop'],
                ['A slow lobe moves downslope after rain in a dry region. What does this show about the settings described for solifluction?', 'The cold-area profile is one setting and the lesson gives a wet arid-area example too', 'Every example must have visibly frozen subsoil', 'The movement must be fast because it followed rain', 'A slow lobe can only occur when the gradient is zero'],
                ['A retaining wall begins to crack but no change of slope position has been measured. What should a field team avoid concluding from the crack alone?', 'That creep has been proved without checking other signs or small movements', 'That cracked walls can be investigated as a clue', 'That an earlier survey could help compare the site', 'That the surrounding soil can be inspected'],
                ['Which comparison would help tell a newly forming terracette from an ordinary one-time cut made across the slope?', 'Check whether several tiny steps develop alongside gradual soil displacement', 'Check only which feature is closer to a town', 'Count the contour labels without looking at the slope', 'Treat any line across a hill as a step produced by creep']
            ]
        },
        {
            title: 'Earthflows and Mudflows',
            memory: [
                ['Earthflow material', 'Wet clay moving downslope'],
                ['Earthflow lobe', 'A tongue-like body of moved clay'],
                ['Flow source', 'Starting zone above the moving tongue'],
                ['Flow toe', 'Downhill front of the earthflow'],
                ['Mudflow material', 'Fine particles saturated with water'],
                ['Heavy rain in an arid area', 'Setting in the mudflow example'],
                ['Mud stream', 'Flow concentrated in a channel'],
                ['Talus and pediment', 'Parts of the slope used in both flow examples']
            ],
            drag: [
                ['Wet clay spreads into a broad tongue', 'Earthflow'],
                ['Saturated fine sediment rushes through a defined channel', 'Mudflow'],
                ['Upper area where the moving soil begins', 'Source'],
                ['Lowest part of the extending tongue', 'Toe']
            ],
            snake: [
                ['A wet-clay lobe widens beyond either side of a very narrow groove. What should a learner trace to describe the earthflow itself?', 'The whole outline of the displaced clay, including the spreading lobe', 'Only the thin groove even where material extends beyond it', 'The outline of the nearest cliff that did not move', 'The frost line inside ground far above the source'],
                ['An earthflow front changes position within several hours and surveys find that it continues moving later. Why record both observations?', 'The initial advance and the duration of the episode describe different things', 'The flow can have only one recorded observation by definition', 'Changing position establishes the soil stayed dry', 'A long event cannot show movement in the first hours'],
                ['A schematic mudflow is labelled only by a dot on the pediment. What does the dot omit?', 'The channels used by the stream of mud before it reached that part of the slope', 'The title of the other hillside in the presentation', 'The measured age of groundwater in a frozen layer', 'Evidence that the whole slope is level'],
                ['A team observes coarse blocks and logs carried within moving fine mud. Which property of the moving mass permits using the source’s mudflow description?', 'The fine water-saturated material forms the rapid channel flow', 'Only the logs decide what process is taking place', 'The fact that a block is coarse rules out moving mud', 'The channel must contain dry particles exclusively'],
                ['A diagram makes the earthflow look as though material travels from its toe up to its source. Which action fixes the direction?', 'Reverse the motion arrow so it leads downslope from source to toe', 'Move the complete valley to a different page', 'Keep the uphill arrow and remove any evidence of wet clay', 'Place the source outside the slope and leave the arrow unchanged'],
                ['Two channels initially look the same, but after heavy rain one carries much more fine sediment. Which observation would support an actual mudflow there?', 'A saturated mud stream moves rapidly down that channel', 'Standing water remains clear all day', 'Dry grains slowly creep across an adjacent crest', 'A single clear drop of rain hits an otherwise unchanged slope'],
                ['A comparison uses one photo of an old flow deposit and a video of an active flow. What can the video check better than the still image?', 'How quickly the moving material advances', 'The date on the old photograph’s printed caption', 'Whether the old deposit once appeared on the slide', 'Whether the two files have equal resolution']
            ]
        },
        {
            title: 'Slumps, Landslides and Rockfalls',
            memory: [
                ['Slumping', 'Rotation along a curved slip surface'],
                ['Backward tilt', 'Upper surface of the displaced block tips back'],
                ['Curved scar', 'Possible trace left at the head of a slump'],
                ['Planar slide', 'Movement along a flatter rupture surface'],
                ['Bedding parallel to the slope', 'Can guide the planar movement shown'],
                ['Rockfall source', 'A cliff or other steep face'],
                ['Vertical fall', 'Path of detached pieces in the rockfall sketch'],
                ['Talus base', 'Where rockfall debris can collect']
            ],
            drag: [
                ['A block tips back as it follows a curved slip surface', 'Rotational slump'],
                ['Displacement follows a plane on the slope face', 'Planar landslide'],
                ['Detached pieces drop through the air from a cliff', 'Rockfall'],
                ['An irregular pile collects below the steep face', 'Rockfall debris']
            ],
            snake: [
                ['A profile shows a curved slip line but the displaced block is drawn with an arrow pointing straight off the cliff. What should replace the arrow?', 'An arrow along the curved surface showing the block rotating downslope', 'An arrow following a straight horizontal bed into the hill', 'An arrow pointing vertically upward from the talus', 'A wind arrow marking only the direction of an air current'],
                ['Two hills show fresh scars. One is straight across layered rock and the other is concave behind a tipped block. Which observation supports a slump at one hill?', 'The combination of the curved scar and the back-tilted block', 'The fact that both scars appeared recently', 'The fact that both hills are inclined', 'The rock colour of only the slope with a straight scar'],
                ['In a drawing of a planar slide, a learner erases the line along which the block moved. What important comparison has been lost?', 'Whether the sliding line follows a direction similar to the bedding', 'Whether the crest is higher than the coast', 'The number of rock fragments in a distant tor', 'The names of the agents of chemical weathering'],
                ['A cliff photograph was taken before any rocks fell. Which feature would show that the face is already susceptible to detachment in the lesson’s model?', 'Weathered fractures partly separate blocks from the face', 'A road sign gives the name of the cliff', 'The sea is blue below the cliff', 'Every block has a continuous unbroken connection with no visible weakness'],
                ['A rock is now on the talus, but a time-lapse shows it sliding along a straight surface from its original position before arriving. Which detail argues against identifying that part of its travel as a rockfall?', 'The block stayed in contact with a sliding surface', 'The block ended downhill from the source', 'The block was moved by gravity', 'The block was already at a slope site'],
                ['A slide leaves an exposed area behind and a raised accumulation below. To trace the path, which direction should an arrow connect them?', 'From the higher exposed source towards the lower accumulation', 'From the accumulation up towards the starting scar', 'From room to room without any terrain direction', 'Across the summit until it runs parallel to the nearest contour'],
                ['Why should a field record that groups “curved”, “planar” and “vertical” say what each word describes?', 'Curved and planar can identify sliding surfaces, while vertical can describe the path taken by falling rock', 'All three are identical ways of measuring rock colour', 'They must all describe the width of the final deposit', 'They are three names for the speed of creep']
            ]
        }
    ];

    const millionaire = [
        ['Which entry tells the reader why material moves downhill across all the examples in this topic?', 'Gravity pulls the material down the slope', 'Every slope receives rain immediately before movement', 'All the rocks are pushed by the same earthquake', 'All slopes contain a frozen subsoil layer', 'Look for the force common to all four movement styles.'],
        ['A cross-section shows a precarious mass above a jointed surface, but it has never moved. Which detail explains why it can still remain in place?', 'Enough resistance is still acting against the pull downslope', 'All jointed rocks must slide as soon as they form', 'Gravity stops acting when cracks are visible', 'A slope has to be horizontal to resist gravity', 'A weakness can be present before the failure threshold is crossed.'],
        ['A slope’s water content rises while its gradient and vegetation stay the same. Which added effect from the table should be considered?', 'The weight of the material can increase', 'The underlying rock must change its bedding orientation', 'The angle of the hillside must instantly decrease', 'Quarrying must have taken place at the base', 'Isolate the change associated with rainfall.'],
        ['Two slope models have the same vegetation and soil type, but one bed dips downslope and one dips into the hill. What difference is most relevant to the bedding-slide example?', 'The first bed offers a surface more nearly parallel to the moving face', 'The second bed is necessarily filled with more water', 'The models no longer contain any jointed rock', 'Either bed becomes a curved slump surface as soon as it is labelled', 'Consider how the bed lies relative to the slope.'],
        ['After a forest is cleared, an observer measures both less root cover and wetter soil. Which protective roles could have been reduced together?', 'Holding soil in place and removing water from it', 'Increasing slope steepness and adding rock to the valley', 'Loosening the layers and creating new bedding planes', 'Creating a vertical drop and raising the slope crest', 'The vegetation row assigns two roles to plants.'],
        ['A building is removed from a steep hillside but dumped debris remains nearby. Which entry still describes a human influence at that location?', 'Unstable loose material remains as an added load', 'All human influences disappeared when the building was removed', 'The added load is now only the slope’s bedrock', 'The debris strengthens the natural soil anchors by definition', 'Look for the source’s separate entry for dumped material.'],
        ['The example creep rate is about 1 cm per year. What change in survey schedule makes this movement easier to see against the size of a single annual shift?', 'Use a longer series of measurements tied to a fixed point', 'Compare two marks made minutes apart and infer the entire annual rate', 'Move the reference point downhill between visits', 'Sample once after a landslide and assume the stages are recorded', 'Small changes accumulate over long periods.'],
        ['Why could fenced land show a bent fence while the soil near it appears to have no large new scar?', 'Slow displacement can deform objects in place without leaving the abrupt scar of a slide', 'Any bent fence means a fully detached rock fell vertically beside it', 'The only sign of soil movement is a visible new scar', 'Creep must take place within a single narrow mud channel', 'Compare the timescale of creep with a sudden failure.'],
        ['A photo sequence shows a tree’s base rotating gradually downhill while newer trunk growth curves upwards. Which observation is most relevant to the PDF’s warning signs?', 'An originally anchored object has changed its orientation over time', 'The colour of the bark was brighter in the last image', 'The same camera was pointed downhill at both dates', 'The distance to the nearest talus is present in the caption', 'Use movement of something rooted in the soil as a clue.'],
        ['A cold-area survey takes moisture and temperature readings just at the surface of a moving lobe. Which missing check would test the layered explanation in the lesson?', 'Measure the condition of the soil underneath the wet surface', 'Compare the colour of the lobe with a distant fence', 'Confirm that the slide caption is correctly placed', 'Count the rocks that fell from a nearby cliff', 'The explanation describes both an upper and a lower layer.'],
        ['An outline lower down resembles a lobe on a talus slope. Why would a label of solifluction be provisional from the outline alone?', 'An earthflow can also leave a tongue-shaped deposit', 'A lobe proves the movement had to be a vertical fall', 'Only a landslide on a flat plane ever forms a lobe', 'The talus area rules out every type of slow flow', 'Compare the conditions and material as well as shape.'],
        ['Which field pair is designed to distinguish a slow wet-soil flow from creep without needing to wait for a rapid event?', 'Record moisture in the moving soil and look for lobes or for repeated tiny steps and subtle tilting', 'Use only the fact that the surface slopes downhill in both cases', 'Count the number of fast rockfalls at a different site', 'Record only the bedrock type and rule out both processes', 'The two slow examples have different clues beyond their pace.'],
        ['An earthflow source is dry on the survey date, but the report says wet clay moved earlier. Which extra record would test that account?', 'Evidence of the clay’s wet condition at the time it moved', 'The soil’s colour alone many years before the flow', 'A reading of the present slope direction elsewhere', 'Whether the site name is printed above the photo', 'A more recent condition does not necessarily tell you what fed an earlier flow.'],
        ['A tongue-shaped wet-clay body stops partly on the talus and partly on the pediment. What does this placement fit in the source?', 'An earthflow can be observed across those two slope elements', 'Every earthflow must stop above the crest', 'A deposit on the pediment has to be solifluction over frozen subsoil', 'The talus and pediment have to be underground', 'Both elements are named for this flow example.'],
        ['A record of a mudflow describes a channel filled with muddy material after heavy rain. Which extra detail would distinguish transport from ponding?', 'The muddy mixture rushed downslope along the channel', 'The wet mixture stayed in the same pool', 'The channel coordinate was recorded twice', 'There is a top and a bottom to the printed figure', 'A flow involves movement, not simply the presence of wet soil.'],
        ['An arid site has both a slow soil lobe after rain and a rapid flow of fine sediment in a channel. What makes the storm setting a weak clue for separating the two?', 'Rain in arid areas appears in both descriptions, so use speed and deposit shape', 'Rain in arid areas is a clue only for rockfall', 'Both deposits must have moved at the same speed during rain', 'Climate alone proves that both are curved block slides', 'Some environmental conditions overlap across the types.'],
        ['An illustrator changes all of a mudflow’s fine material to isolated blocks falling straight off a cliff. Which process would the figure resemble instead?', 'Rockfall', 'Solifluction', 'Earthflow', 'Soil creep', 'The revision changes both the material arrangement and its path.'],
        ['A geographer wants to separate the speed of a flow from its duration using dated markers. Which record is needed?', 'How far the front moves in a known interval and when the whole episode starts and stops', 'The height of a tree at the upper end of the slope only', 'The size of the photograph’s printed frame', 'The word used for the colour of the rock', 'A movement rate and the total event length are different observations.'],
        ['Which change would make a slump illustration look like a planar slide even if the upper scar outline were hidden?', 'Replace the curved slip surface with a straight plane and remove backward rotation', 'Keep the curved line and add a stronger backward tilt', 'Show fragments breaking apart and falling from the entire face', 'Widen one wet lobe at the bottom without changing the sliding surface', 'Use the shape of the path and how the block moves.'],
        ['A curved scar exists on a steep slope. The photograph shows no intact block. What further field finding would make a rotational slump interpretation stronger?', 'A displaced block whose top is tilted back towards the scar', 'Only a patch of fine mud in an unrelated valley', 'The scarp’s rock is labelled without checking any material below', 'No slope material has moved anywhere near the scar', 'The source pairs the curve with evidence of rotation.'],
        ['A moving mass remains upright as it slides downslope along a tilted layer. Which source slide gives the closer model?', 'The landslide along a planar rupture surface', 'Slumping with a rotating block', 'A rockfall with a free drop', 'Soil creep with subtle surface steps', 'Follow both the surface and the absence of back tilting.'],
        ['In the landslide diagram, how can the exposed sliding surface and the accumulation below be recorded without mixing up cause and result?', 'Mark the path along which material moved and the place where it collected as separate features', 'Place both labels only on the starting ground', 'Assume the lower pile is the surface that guided the slide', 'Rename the pile a joint and omit the travel surface', 'The diagram shows more than a final deposit.'],
        ['A cliff has lost fragments after years of weathering. Which evidence would support the role of weathering before the pieces fell?', 'Weakening fractures cut around the detached blocks in the face', 'Fine mud in a channel is the only material at the summit', 'The force of a river reshapes soil on an unrelated slope', 'Only the tips of bent fence poles appear in the photograph', 'Distinguish weakening at the source from movement after detachment.'],
        ['A rockfall trajectory ends at the talus, but its starting point in the drawing is unclear. How should the source be located?', 'Trace the direction of the drop back up to the detachment point on the cliff', 'Choose the middle of the lowest pile and call it the upper cliff', 'Mark the first bend of a mud channel as the point where the rock fell', 'Place the starting point on the opposite hillside regardless of the trajectory', 'Work back from where the fallen pieces came to rest.'],
        ['A photograph shows a pile of rock fragments directly below a weathered sea cliff. What observation could rule out confusing the event with soil creep?', 'Fragments detached suddenly and dropped from above', 'A fence has been bending gradually on the adjacent land', 'The rocks lie lower than the crest', 'The slope affected by the rock contains soil elsewhere', 'Compare distinct falls with small repeated changes.'],
        ['After a fast movement only a small part of the deposit has been surveyed. Which next visit would be most useful for deciding how the material travelled?', 'Trace it uphill and investigate the starting area and travel path', 'Measure the same small deposit twice without looking beyond it', 'Visit a different hillside because it has a similar colour', 'Use the road’s speed limit as the movement rate', 'Find where the material came from and what route it followed.'],
        ['Several processes can cross the pediment. Why might the field team still prioritise looking for a channel there?', 'A defined channel carrying mud would be evidence for a mudflow rather than a general location label', 'The name pediment proves there can never be any moving clay', 'A channel is the sign of a block rotating along a curved planar surface', 'Channels are only shown at the top of a cliff', 'Use a movement feature in addition to its position.'],
        ['Two neighbouring slopes fail after the same storm. One was quarried at the foot and one had loose debris added above. Which two site conditions should the investigator record?', 'The difference in base support and the difference in unstable material on the slope', 'Only whether rain was recorded on the same date', 'A single shared cause with no need for site observations', 'The colour of debris without where it came from or accumulated', 'Compare different human influences under similar weather.'],
        ['A pupil gives the same speed label for every movement pictured on talus. What would make the chart more accurate?', 'Separate rockfall deposits from slow solifluction and very slow creep evidence on the same slope element', 'Use one speed because everything is drawn below the crest', 'Sort by whether each diagram is coloured or black and white', 'Classify every talus example as a slide along parallel bedding', 'Location can be shared without movement rate being the same.'],
        ['A later survey needs to distinguish an earlier weakness, a trigger and the way the material moved. Which record does all three?', 'Jointed beds were present before shaking, and the released material then slid along a plane', 'The slope was steep and a picture showed it from the road', 'Rain occurred and four different landform names were written on the map', 'A muddy colour and curved lines were visible without a timeline', 'Look for a condition, an immediate event and the observed path.']
    ];

    const jeopardy = [
        ['A hillside looks unchanged although the weathered material is being pulled towards the valley. Which two observations would help judge whether failure is becoming more likely?', 'Check the forces acting downslope and signs of weakening or reduced resistance, such as dislodged or newly exposed joints. A slope can remain still while its resistance is changing.'],
        ['Why is the word “friction” important in the failure diagram even though gravity acts on both stable and unstable slopes?', 'Friction helps resist movement. If the pull of gravity exceeds the resistance, the material can fail and move.'],
        ['Two diagrams use different slope gradients but keep the same material and rainfall. What is the value of holding those other conditions fixed?', 'It makes the comparison more useful for testing how slope gradient affects speed, without changing the soil or water conditions at the same time.'],
        ['How could one period of rain change both the loading and the state of clay on a hillside?', 'Rain adds water weight and can saturate the clay. The lesson identifies saturated clay as easier to move.'],
        ['What evidence locates a weakness before a slide and an exposed rupture surface after it?', 'An early section can show a joint or bedding plane within the rock. A later survey can show the surface exposed where material moved away.'],
        ['A mapping team sees more movement below buildings but has no idea when they were put in place. What record would help evaluate the added-weight explanation?', 'Compare construction dates and changes in slope loading with dated signs of movement. Proximity alone does not establish which change came first.'],
        ['Why could material dumped above an older slope change its risk without altering the bedding planes below?', 'Dumping adds unstable material at the surface. The underlying rock structure can stay the same while the added material makes movement more likely.'],
        ['A grazing area and a forest clearing both lose soil anchors. What site history would distinguish the two human explanations?', 'Look for removed trees in the forest area and heavy grazing with lost cover in the other. The effect on anchors can be similar even when the activity differs.'],
        ['How could a damaged road embankment be linked to blasting rather than to the road simply being nearby?', 'Compare the timing and place of the blasting with changes such as loosened rock or new damage on the cut. Evidence that weakening appeared during the work strengthens the connection.'],
        ['Why can cutting the foot of a slope be important even when the disturbance is far below the material that eventually moves?', 'Removal at the base can reduce support for the material above, so failure can affect a larger part of the slope.'],
        ['A survey placed markers to monitor a slope that creeps at the PDF’s example rate. Why might a single photograph after one year be less useful than measurements?', 'A movement of about 1 cm can be difficult to see in a whole-slope image. Measurements tied to a stable reference can reveal small displacement.'],
        ['Why would a fence crossing gradually moving soil be a useful clue at several points across a slope?', 'Anchored posts can bend or tilt as different parts of the soil shift. A series of observations along the fence may show where the gradual movement is strongest.'],
        ['What would you draw to distinguish a narrow cultivation line from terracettes in this lesson’s creep example?', 'Show a sequence of small steps on the slowly moving surface and add evidence such as gradual tilt of posts or trees. A single worked line does not make that pattern.'],
        ['How do repeated small shifts of soil grains differ from the movement of a block in the slumping diagram?', 'Creep involves very slow changes in the soil, linked to expansion and contraction. Slumping moves a larger block along a curved surface and can rotate it backwards.'],
        ['A thawed surface is shown over still-frozen subsoil. Which layer would the downhill flow arrow follow and why?', 'The arrow follows the wet, saturated top layer. The lower layer stays frozen in the cold-area solifluction example.'],
        ['Why should the absence of frozen ground count less strongly against solifluction in a wet arid-area example than in the thaw diagram?', 'Frozen subsoil is part of the cold-area model. The PDF also describes slow flow of saturated soil after rain in arid areas.'],
        ['If one case has a row of tiny steps and another has a broad soil tongue, what do those outlines add when both movements are slow?', 'Tiny steps fit creep, while a tongue fits solifluction if the moving soil is saturated. The shared slow pace does not give the same deposit shape.'],
        ['How might a geographer tell that a wet tongue has really travelled down the talus since an earlier survey?', 'Compare the position of its front or separate markers within the lobe against fixed points in the earlier and later records.'],
        ['What would a cross-section have to show to represent a moving earthflow with a distinct starting area and a downhill end?', 'Show wet clay leaving the source and extending downslope as a tongue, with the toe marked at its lower end.'],
        ['Why is there no contradiction between an earthflow changing the slope within hours and some earthflows lasting far longer?', 'The lesson gives a range of durations. Early motion can be visible within an episode that continues over a longer period.'],
        ['A report calls a waterlogged lobe an earthflow but never identifies the soil. What detail should be checked before it matches the example closely?', 'Check for wet clay in the moved material. The shape can be a clue, but the source also uses a tongue shape for solifluction.'],
        ['How would the mudflow drawing show that fine material did more than spread across an entire hillside as an even sheet?', 'Draw the wet material concentrated in definite channels and show the flow moving down them towards lower ground.'],
        ['Two observers record rain at the same arid site, but only one sees a mudflow. What direct evidence would make their observations compatible?', 'One may have recorded only rainfall, while the other saw saturated fine sediment moving rapidly in a channel. Rain alone does not show that the material moved.'],
        ['What extra information would enable you to distinguish a long wet-clay lobe from a channelled deposit that also reaches the pediment?', 'Check the nature of the material and whether it spread as an earthflow lobe or travelled rapidly as fine mud through a defined channel.'],
        ['A field account records the toe and source of a lobe but gives neither date nor interval. Which judgement can it not yet support?', 'It cannot establish the speed or duration of the movement. Those require positions measured over known intervals or a record of how long the event lasted.'],
        ['A section through a slope shows a displaced block touching a curved base. How would its former top and present top be drawn to represent back tilting?', 'Show the upper surface tilted back towards the slope in the later position, and compare it with the original orientation before rotation.'],
        ['How does the shape of the exposed head scar give a different clue from the angle of the tilted block?', 'The curved scar indicates the curved failure geometry, while the block’s new angle shows that it rotated along the surface.'],
        ['Why would looking only at rock layers in a fresh landslide photo omit a key clue from the lesson?', 'In addition to the bedding, the observer should record how the rupture surface lies in relation to the slope and beds to test whether the slide followed a plane.'],
        ['If a landslide diagram leaves the bedding at a slant but draws the moving mass across those beds, how would you restore the book’s planar-slide example?', 'Align the path of the mass and its rupture surface with a bedding plane running approximately parallel to the slope face.'],
        ['How could the exposed ground behind a planar slide be described separately from the material at its foot?', 'Describe the exposed planar rupture or source on the slope face, then record where the displaced material has accumulated below.'],
        ['Why is the statement “the rocks weathered” incomplete as an explanation of the rockfall sketch?', 'Weathering weakens and separates blocks at the face. Gravity then causes detached material to fall to the talus.'],
        ['What would distinguish a post-event photograph of a rockfall from proof that a specific block came from a particular point on the cliff?', 'The pile shows where fragments collected. Matching a fragment to a fresh detachment scar or tracing its fall would better establish its exact source.'],
        ['A route goes along the base of a sea cliff and later crosses a talus slope in mountain terrain. What common feature makes rockfall relevant in both settings?', 'A weathered steep face above the route can release fragments that fall and collect at its foot.'],
        ['A model puts a detached rock and a sliding block on the same hill. What contact information would let learners tell how each travelled?', 'The fallen rock leaves the face and drops through the air. The sliding mass travels in contact with its slip surface.'],
        ['Which observations could be shared between a slump and a planar slide without deciding between them?', 'Both can start suddenly on slopes and move a mass downhill. Look for curvature and back tilting or for motion guided by a plane to distinguish them.'],
        ['Why might a sequence survey identify a rockfall at the same location that an earlier team recorded very slow movement?', 'A slope element such as the talus can receive rockfall debris and can also show creep. The times, paths and rates can describe separate processes at one site.'],
        ['How could a team compare slope-face evidence across three fast movements without relying on which one looked larger in a photo?', 'Record a curved scar and rotated block for slumping, a planar rupture for a slide along bedding, and a detachment point above fallen pieces for rockfall.'],
        ['A learner writes “wet soil” for the condition of three different flows. What would add one distinct clue for each without changing the common condition?', 'For solifluction, note a slow saturated lobe or thawed topsoil over frozen ground. For earthflow, note wet clay and a tongue. For mudflow, note fine saturated material moving rapidly in a channel.'],
        ['Separate a long-standing weakness, a trigger and a final deposit using possible observations from one hillside example.', 'For example, jointed rock provides a weakness, an earthquake dislodges material, and displaced rock collects at a lower spot. Each describes a different part of the sequence.'],
        ['What field checklist would let another learner go beyond the broad statement that a mass moved downslope?', 'Record how fast and for how long it moved if known, the wetness or rock material, its path or rupture surface, and the position and shape of what was left behind.']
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
