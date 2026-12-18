window.MayGrade11Term2MassMovementImpacts = (() => {
    const definitions = [
        ['Injuries', 'Physical harm suffered by people who survive the event.'],
        ['Possessions', 'Belongings that people can lose when their homes are damaged or destroyed.'],
        ['Livestock', 'Animals kept on farms that can be harmed in a mass movement.'],
        ['Transport network', 'Connected routes that people and vehicles use to travel between places.'],
        ['Infrastructure', 'Built facilities and networks, such as roads, that can be damaged.'],
        ['Repair costs', 'Money needed to fix property or infrastructure damaged by an event.'],
        ['Topsoil', 'The upper layer of soil that can be stripped from the ground.'],
        ['Bedrock', 'Solid rock exposed when material above it is removed.'],
        ['Sediment', 'Loose material that can enter a river and pollute it.'],
        ['Habitat', 'The place in which an animal lives.'],
        ['Landscape reshaping', 'A change in landform caused by material leaving one area or collecting in another.'],
        ['Slope recession', 'Backward movement of the slope face as material is lost.'],
        ['Landslide dam', 'A barrier formed when displaced material blocks a river.'],
        ['Slope stabilisation', 'Measures that help keep slope material in place.'],
        ['Mine dump', 'A pile of material from mining whose sides should be kept from getting too steep.'],
        ['Drainage channel', 'A route built to carry excess water away.'],
        ['Rock structure check', 'An inspection of how the rock is arranged before developing a slope.'],
        ['Retaining wall', 'A wall used as an engineering structure to hold material in place.'],
        ['Rock net', 'An engineering net recommended especially for steep slopes or road cuttings.'],
        ['Risk reduction', 'Actions taken to prevent an event or limit its effects.']
    ];

    const terms = [
        ['Loss of life', 'What outcome should be listed separately from non-fatal injuries in a report on people affected?'],
        ['Homes', 'What type of property loss leaves people without the place where they lived?'],
        ['Buildings collapse', 'What happens when the whole built structure falls down, beyond the loss of items inside?'],
        ['Farms', 'What type of working land appears next to livestock in the impacts list?'],
        ['Road surface', 'What part of a route develops a break when the paving itself cracks and shifts?'],
        ['Vehicle', 'Which general term covers the car or truck that can become stuck when mud covers a route?'],
        ['Entire forests', 'What large areas of tree cover does the environment slide say can be lost?'],
        ['New plant growth', 'What becomes harder once the topsoil has been removed and solid rock is exposed?'],
        ['Fish', 'Which animals are specifically named as being harmed by sediment pollution in rivers?'],
        ['River blockage', 'What change to the channel must happen before slide material acts as a dam?'],
        ['Valleys fill', 'Which change in the reshaping list describes displaced material building up in low ground?'],
        ['Mountains shrink', 'Which listed change describes higher land losing some of its material?'],
        ['Rills', 'What are the smallest, shallow cuts in the sequence of increasingly large drainage features?'],
        ['Gullies', 'What are channels cut deeper into the ground than rills and larger than the small grooves around them?'],
        ['Valley', 'What is the broad low area between higher slopes where material can accumulate?'],
        ['Roots', 'What part of the plants provides the support that the vegetation strategy aims to keep?'],
        ['Large structures', 'What does the source advise against placing on steep slopes?'],
        ['Gentler dump sides', 'What change would make the grading of a very steep mining waste pile follow the source’s advice?'],
        ['Gabions', 'Which option in the engineering list is given alongside retaining walls and rock nets?'],
        ['Road cuttings', 'Which road locations, alongside steep slopes generally, are singled out for considering rock nets?']
    ];

    const spinChoice = [
        ['A survey records three damaged homes and two injuries. Which entries keep the two effects clear?', 'Record housing damage separately from the number of people injured', 'Enter the damaged homes under the injury total', 'Count only the homes and infer the same number of injuries', 'Record both numbers as kilometres of damaged road'],
        ['A family’s home remains standing, but the things stored inside are destroyed. What would a count of collapsed buildings miss?', 'Loss of personal belongings', 'The amount of sediment in the river', 'The change in the slope of a mine dump', 'The width of the road cutting'],
        ['The slide has covered a field and damaged the farm’s fencing. Which check would document the separate effect on livestock?', 'Record the number of animals harmed', 'Measure only the width of the field', 'Count the cracks along a nearby highway', 'Measure the length of a retaining wall'],
        ['A road network map shows one link has broken but another route still joins the same places. What should the report say?', 'The network has been damaged, and the map still shows another connection', 'Every link in the network has been destroyed', 'A second route proves the original road was never damaged', 'The damage must belong under river pollution'],
        ['Fixing a road costs R60,000 and fixing a damaged farm building costs R25,000. What is the combined cost in this example?', 'R85,000', 'R35,000', 'R60,025', 'R150,000'],
        ['A repair budget covers the main road but leaves out a collapsed farm storage building. What does that budget represent?', 'Only part of the repair cost from the event', 'The cost of restoring both the farm and the road', 'The value of all possessions lost across the area', 'The full cost even if more damage is added later'],
        ['A map shows that one tree-covered strip was removed while neighbouring forest remains. Which statement describes the evidence accurately?', 'Part of the vegetation was lost at the mapped site', 'The whole region has lost all vegetation', 'The remaining forest proves no plants were lost', 'The map proves the forest has already regrown on the exposed strip'],
        ['What would help explain why the bare part of a hillside supports fewer new plants than the area beside it?', 'The slide removed its upper soil and left exposed rock', 'The hillside regained all its former cover immediately', 'Both areas still have the same depth of soil and the same plant cover', 'The river at another site has been measured twice'],
        ['A river remains open after a slide, but its water is carrying many loose particles. Which effect can occur without any dam forming?', 'Sediment pollution can harm fish', 'Every slope becomes a mine dump', 'The channel is necessarily blocked along its entire length', 'The valley cannot contain any displaced material'],
        ['A sketch shows a barrier of debris but no river. What would need to be added to show the process that forms a landslide dam?', 'A river channel blocked across its flow path', 'A second line running below a road only', 'Trees drawn entirely away from the barrier', 'A net attached to a steep rock face'],
        ['A cleared strip was used by animals before the slide. Which observation best records habitat loss?', 'Shelter used by the animals was destroyed within that strip', 'The strip has a new place name', 'An undamaged field elsewhere has more plants', 'A team counts rocks without checking what occupied the area'],
        ['A slope loses material and a neighbouring valley gains a deposit. Which statement connects the two changes?', 'Material can be removed from higher ground and collect lower down', 'Losing material higher up automatically deepens the receiving valley', 'The two changes require extra material to appear from nowhere', 'Deposition in the valley proves the hillside grew higher too'],
        ['A survey overlays an old slope face and a new face farther back. Which observation records the change directly?', 'A backward shift measured from the same fixed point', 'The number of damaged windows in a house', 'The length of a nearby river above the site', 'The names of the construction firms on a road'],
        ['Site A is wet and has dense cover. Site B is dry but has a very steep mine dump. Which measure targets Site B’s stated problem?', 'Reduce the angle of the dump’s sides', 'Assume the dry surface removes the need to assess the gradient', 'Build a larger structure on the steep side', 'Reclassify runoff as transport damage'],
        ['A plot is due to be cleared for development. Which change would preserve the stabilising effect described in the source?', 'Keep the existing plant cover on the slope', 'Remove all the roots before inspecting the soil', 'Increase the height of the steepest part of the site', 'Keep only a map of the former vegetation'],
        ['A planner can put a large structure on a steep hillside or on a less steep location. Which decision matches the advice?', 'Choose the less steep location for the large structure', 'Choose the steepest site because its steepness is protective', 'Build on the steep site first and compare locations later', 'Use whichever site has the longest road with no regard to the slope'],
        ['A site inspection finds persistent excess water, and land-use plans are already settled. What measure directly addresses the water problem?', 'Build channels that drain the excess water', 'Only measure the width of the road', 'Increase the steepness of a mine dump', 'Put a large building over the wet patch'],
        ['Which detail in a report would show that rock structure was considered before the planned work?', 'The inspection results were recorded and used in choosing the development site', 'The site was selected before any rock was observed', 'Only the bill for road repairs was filed', 'The inspection was done only after the completed building collapsed'],
        ['Which situation best matches the source’s specific example for rock nets?', 'A steep cut beside an existing road', 'A remote flat site used to measure repair costs', 'A sheltered, undamaged field far from slopes', 'An administrative report counting house contents'],
        ['A worksheet has separate columns for damage and action. Where should “retaining walls” and “damaged transport routes” be placed?', 'Retaining walls under action and damaged routes under damage', 'Both under damage', 'Retaining walls under damage and damaged routes under action', 'Both under environmental changes to rivers']
    ];

    const trueFalse = [
        ['A building can be damaged even when no injuries are recorded at its site.', true, 'Physical damage and injury are separate impacts.'],
        ['Damage to working farms counts as an impact only where a residential building also collapses.', false, 'Damage to working land is an impact in its own right.'],
        ['Two events can damage the same number of buildings and still incur different repair costs.', true, 'Repair costs also depend on the work required at each site.'],
        ['A report on transport damage has to count the harm as a loss of animal habitat.', false, 'The source lists transport among impacts on people and habitats under the environment.'],
        ['Loss of upper soil can affect what grows after the event as well as what was destroyed at the time.', true, 'Large areas of vegetation can be lost, and new plants can struggle on exposed bedrock.'],
        ['Depositing a new layer of soil on exposed bedrock makes more of the rock visible.', false, 'A layer of soil covers the rock. The rock became visible because overlying material was removed.'],
        ['Sediment can affect animals within a river even where the banks still have vegetation.', true, 'Sediment pollution is identified as a separate way fish can be harmed.'],
        ['A landslide dam is classified as a built engineering structure in the prevention list.', false, 'It is an environmental effect of slide debris blocking a river.'],
        ['An animal can lose shelter when habitat is destroyed even if the survey records no direct injury to that animal.', true, 'Habitat loss describes the destruction of where animals live.'],
        ['The reshaping list describes material filling valleys as an increase in the amount of material removed from the valley floor.', false, 'Filling describes material accumulating on the low ground.'],
        ['A narrow rill and a broad valley show landscape changes on different scales.', true, 'A rill is a small cut, while a valley is a much larger landform.'],
        ['The source presents roots as useful only after all vegetation on the slope has been removed.', false, 'The strategy is to keep vegetation so the roots continue to stabilise soil.'],
        ['Checking the rock before deciding to build is a different action from installing a protective structure.', true, 'The PDF lists a site check and engineering works as separate strategies.'],
        ['The more steeply the sides of a mine dump are graded, the better they match the source’s recommendation.', false, 'It advises keeping the sides from being too steep.'],
        ['A drainage channel directly addresses the problem of excess water.', true, 'It gives extra water a route away from the affected slope.'],
        ['Putting a large building on the steepest available site is the development strategy recommended in the PDF.', false, 'The source advises avoiding large structures on steep slopes.'],
        ['Gabions and retaining walls both appear under engineering structures.', true, 'The group also includes rock nets.'],
        ['A river has to be blocked before a rock net can be considered for a steep slope.', false, 'A steep slope or road cutting can be considered for rock nets without a river blockage.'],
        ['A management plan could include both plant cover and an engineering structure.', true, 'Both kinds of action are included among the source’s ways to reduce risk.'],
        ['A list of proposed works is evidence that the damage from a past event has already been repaired.', false, 'A proposed action and a completed repair are different.']
    ];
    const sections = [
        {
            title: 'Impacts on People and Services',
            memory: [
                ['Fatalities', 'People who lost their lives'],
                ['Injuries', 'People physically harmed'],
                ['Household belongings', 'Personal items that may be destroyed alongside housing'],
                ['Farm damage', 'Working land can be affected'],
                ['Livestock loss', 'Animals kept on a farm can be harmed'],
                ['Building collapse', 'A structure falls down'],
                ['Broken road connection', 'Part of the transport network is damaged'],
                ['Repair expense', 'Money needed to fix the damage']
            ],
            drag: [
                ['Damage to the things a household owned', 'Personal property impact'],
                ['A field is buried and animals on the farm are affected', 'Agricultural impact'],
                ['A road link is broken between two locations', 'Transport disruption'],
                ['Restoring the damaged routes is expensive', 'Financial impact']
            ],
            snake: [
                ['Which observation can be counted as harm to people without first inspecting the structure where it occurred?', 'A record of residents treated for injuries', 'A measurement of a crack across the road', 'A list of damaged fences at a farm', 'An estimate of the cost of rebuilding a wall'],
                ['A building survey lists six houses as damaged, but another record lists two of those houses as destroyed. What must be checked before adding the figures?', 'Whether the two destroyed houses are already included in the six', 'Whether the slide has entered a distant river', 'Whether each house previously had a retaining wall', 'Whether neighbouring forests were part of the housing survey'],
                ['A muddy field can no longer be used in the same way. Which additional record best captures the farm impact separately from loss of cover on surrounding hills?', 'The portion of working land on the farm affected by the slide', 'The number of trees across an untouched ridge', 'The depth of the river above the blockage', 'The number of nets on another road'],
                ['A team sees cracks in the pavement and closes a road. What comparison would show the wider effect of the closure?', 'Compare which places could be reached by that network before and after the closure', 'Compare the colour of the barrier with the colour of the pavement', 'Compare the size of the damaged section with the height of a nearby tree', 'Compare two photos that show only the barrier'],
                ['A record lists an affected vehicle at one point and a disrupted transport network across the area. What distinguishes the second entry?', 'It covers damaged connections used by multiple road users', 'It gives the number of vehicle wheels under mud', 'It describes only whose vehicle appears in the photo', 'It proves every driver was harmed'],
                ['Two repair estimates are available for the same collapsed structure. Which detail would a report need before using either to calculate actual losses?', 'Whether the cost was an estimate or the amount actually spent', 'The network map’s age alone', 'Whether the nearby ground contains sediment', 'The common names of the local slope features'],
                ['A list labels all the impacts on people as “costs” but gives no record of injuries. What has the list failed to capture?', 'Physical harm that needs to be counted separately from repair spending', 'The slope gradient measured at a mine dump', 'How far the sediment moved down a river', 'The direction of vegetation growth']
            ]
        },
        {
            title: 'Soil, Vegetation and Habitat',
            memory: [
                ['Stripped soil', 'Upper surface layer has been removed'],
                ['Forest loss', 'Tree cover can be destroyed over a wide area'],
                ['Bedrock exposure', 'Underlying solid rock becomes visible'],
                ['Difficult regrowth', 'New plants struggle on exposed rock'],
                ['Destroyed habitat', 'The area an animal uses is lost or damaged'],
                ['Remaining vegetation', 'Cover outside the affected strip can still be present'],
                ['Rills', 'The smallest cuts in the photo sequence'],
                ['Gullies', 'Larger cuts shown before the valley image']
            ],
            drag: [
                ['The uppermost soil is stripped from its former position', 'Topsoil loss'],
                ['Solid rock is revealed beneath the missing cover', 'Bedrock exposure'],
                ['New plants struggle to establish themselves on the bare rock', 'Reduced regrowth'],
                ['Animals no longer have the places they used for shelter', 'Habitat destruction']
            ],
            snake: [
                ['A survey finds bare ground but cannot tell whether it is soil or solid rock. Which observation would connect the site to the regrowth problem in the PDF?', 'Confirm that the soil has been stripped and the underlying rock is exposed', 'Count the shadows below the road barrier', 'Infer that the plants were missing before the event without checking', 'Measure only the depth of a distant river'],
                ['A map shows a forest patch of 12 hectares with 4 hectares destroyed. How much of the mapped patch remains?', '8 hectares', '4 hectares', '12 hectares', '16 hectares'],
                ['A report says a strip of forest has disappeared but leaves animal shelter out of the assessment. What field record would address the missing impact?', 'Check what former places of shelter or feeding were destroyed', 'Count the total amount spent repairing pavement', 'Record only whether a damaged building collapsed', 'Decide what material the local net is made from'],
                ['A learner measures the width of a newly exposed strip and the proportion of it covered by new plants later. What second stage does the later reading help assess?', 'Whether plant cover is returning', 'The exact time a road was originally built', 'The amount of money spent on each damaged house', 'Whether trapped sediment is still blocking a different river'],
                ['A rill and a gully are photographed at different zoom levels. How could the photographer make their sizes easier to compare?', 'Include a scale alongside each feature', 'Crop both pictures until the channels fill the frame', 'Change only which picture comes first', 'Draw a line down the centre of each photograph'],
                ['For two bare patches of equal size, only one had trees before the slide. Why should the original cover be recorded?', 'It lets the report establish which patch actually lost tree cover', 'Both patches necessarily lost the same number of trees', 'The original cover determines the repair bill of each road', 'The change can be measured without any knowledge of the starting conditions'],
                ['A local assessment counts the part of a hillside where vegetation was destroyed. What extra measurement would check whether the upper soil layer was also lost?', 'Inspect the remaining soil depth or look for newly exposed bedrock', 'Measure the width of an unrelated gully only', 'Use the same vegetation figure as the automatic soil-depth reading', 'Count the number of road links in the area']
            ]
        },
        {
            title: 'Rivers and Changing Landforms',
            memory: [
                ['Landslide debris', 'Displaced material that can obstruct a channel'],
                ['Blocked river', 'A new obstruction lies across the river path'],
                ['Landslide dam', 'An obstruction caused by moved material rather than a built wall'],
                ['River sediment', 'Loose material carried into the water'],
                ['Fish harm', 'An effect that can result from sediment pollution'],
                ['Valley filling', 'Displaced material collects on lower ground'],
                ['Loss from high land', 'Can alter the shape of mountains'],
                ['Slope recession', 'The face is set farther back from its earlier position']
            ],
            drag: [
                ['Slide debris crosses and blocks the river', 'River obstruction'],
                ['Loose particles reach the water and degrade its condition', 'Sediment pollution'],
                ['Material occupies part of the low ground', 'Valley filling'],
                ['The mapped slope face moves back from its earlier edge', 'Slope recession']
            ],
            snake: [
                ['A river sketch shows a clear stretch of water and a deposit lining only one bank. Why would a caption saying “landslide dam” need checking?', 'The sketch still shows water with an open flow path', 'The sketch shows that all water is trapped above a barrier', 'The shape of the bank provides a repair bill', 'The drawing shows a barrier reaching across both banks'],
                ['River workers use a line symbol for the full route of a river. What extra mark would draw attention to the exact place a slide interrupted it?', 'A symbol where the deposit crosses the channel', 'A symbol at every house along both banks', 'A second line covering the full river again', 'A mark halfway up a nearby unaffected slope'],
                ['Two check sites have fish. One lies upstream of where sediment enters and one downstream. What makes that pair helpful?', 'It helps compare the part of the river affected by the incoming material with a reference site', 'It proves fish upstream and downstream must experience identical conditions', 'It allows all observations of the water to be omitted', 'It tests the gradient of a mine dump without visiting it'],
                ['An old profile puts a valley floor at 300 m and a new deposit raises the surface there to 306 m. What does the change show at that point?', 'The new surface is 6 m higher where the valley has filled', 'The valley floor is 6 m lower than before', 'The hill beside the deposit must have risen 606 m', 'The original floor was never measured'],
                ['The ridge outline in an earlier image extends farther than in the later image. Which additional view would help show where some of the lost material went?', 'A dated view of the receiving valley below', 'A photo of the roof of an unaffected home', 'A count of engineering options on the worksheet', 'A view of the same skyline cropped the same way'],
                ['Why should a report that says “the slope receded” include a reference point outside the area that moved?', 'It makes the old and new face positions comparable', 'It makes the new slope have the same angle by definition', 'It shows all sediment must have entered a river', 'It substitutes for recording the former position'],
                ['A river assessment only reports fish harm, but a separate map shows a new obstruction. What detail would make the two effects distinguishable at a glance?', 'Mark the location of the blockage and the stretches with sediment separately', 'Use one mark for both across the entire map', 'Move the obstruction into the field that lacked vegetation', 'Remove the river and report only repair costs']
            ]
        },
        {
            title: 'Prevention and Risk Reduction',
            memory: [
                ['Plant cover', 'Keep it to preserve the stabilising action of roots'],
                ['Development siting', 'Avoid large structures on steep slopes'],
                ['Mine dump grading', 'Keep the sides from being too steep'],
                ['Excess water removal', 'A purpose of drainage channels'],
                ['Rock inspection', 'A check to make before slope development'],
                ['Gabions', 'Slope protection listed alongside retaining walls and rock nets'],
                ['Retaining walls', 'Built walls used to hold material in place'],
                ['Rock nets', 'Highlighted for steep slopes and road cuttings']
            ],
            drag: [
                ['Decide where to put a proposed large structure', 'Choose a less steep site'],
                ['Check how the rock is arranged before work goes ahead', 'Inspect rock structure'],
                ['Change the steep sides of a mining waste pile', 'Reduce dump steepness'],
                ['Provide a way for extra water to leave a wet slope', 'Install drainage channels']
            ],
            snake: [
                ['A planner examines a slope only after choosing and approving a building site. How should the schedule change?', 'Move the rock structure check before the development decision', 'Omit the check after confirming the slope is steep', 'Put the slope inspection after the first repair bill', 'Use building dimensions as the rock assessment'],
                ['A waste pile has steep sides on only one flank. What is a targeted change consistent with the PDF?', 'Regrade that flank while checking the gradient around the rest of the pile', 'Steepen the other sides so all match', 'Add waste to the steepest face without measuring it', 'Switch the report to transport damage and leave the dump untouched'],
                ['A dry-day photo shows an empty drainage channel. When would a second observation best show what the channel does?', 'When excess water is present and can be seen moving away', 'Only after all signs of water have disappeared again', 'On a dry day before the channel is built', 'Immediately after the camera is moved to an unrelated site'],
                ['A steep road cut has no construction planned above it. Which recommendation is aimed at the existing cutting rather than a future building location?', 'Assess the use of rock nets along the exposed cut', 'Relocate a building that has not been proposed', 'Regrade an unrelated mine dump', 'Count how many farm animals were affected elsewhere'],
                ['A project keeps trees along the crest but strips them from the planned work area. What further check describes how much of the source’s vegetation strategy remains?', 'Record where roots still anchor soil and where clearing has removed them', 'Assume that trees at the crest bind all other soil equally', 'Use the total number of trees in a different area', 'Treat the wall repair bill as a measure of root cover'],
                ['A safety board lists “gabions” as if they were a type of damage. Where should the entry go?', 'Under engineered ways to reduce risk', 'Under losses to personal belongings', 'Under river pollution by sediment', 'Under the natural removal of topsoil'],
                ['A hillside has a wet patch and a road cut above passing traffic. Why could two prevention measures be considered instead of relying on only one?', 'Excess water and the exposed cutting present different problems', 'The same measure must always act identically on every part of the slope', 'A road cutting means no other condition can contribute to risk', 'Recording two measures proves a past slide has been repaired']
            ]
        }
    ];

    const millionaire = [
        ['A headline says twelve people were affected but gives no breakdown. Which detail would make the impact on people clearer?', 'Separate deaths from non-fatal injuries', 'Count only the number of the fields damaged', 'Use the road length as the number of deaths', 'Record the location of earthworks instead', 'The PDF lists two forms of physical harm.'],
        ['Two reports describe the same home. One lists damage to its walls and the other lists destroyed furniture. What can that comparison tell a surveyor?', 'The structure and the belongings inside were both affected', 'The reports must describe two different houses', 'The furniture loss measures how far the walls shifted', 'Only one of those outcomes can occur in the same home', 'Keep building condition and possessions separate.'],
        ['Over a stretch of road 250 m long, 40 m is destroyed. How much of that stretch is outside the destroyed section?', '210 m', '40 m', '250 m', '290 m', 'Subtract the destroyed length from the stretch surveyed.'],
        ['One settlement has no injuries reported, but its only access route is unusable. What important effect remains?', 'Loss of a transport connection', 'A confirmed total of hospital admissions', 'A reduction in how steep the mine dump is', 'A verified improvement to river water quality', 'Effects on people include the networks they use.'],
        ['Which assessment would help explain why repair costs are high even though the damaged road is short?', 'Check how severe the damage is and what work is needed to restore the link', 'Decide cost solely from the length with no regard to the damage', 'Count the rills on an unrelated exposed field', 'Record only how many road nets were proposed elsewhere', 'A short damaged section can require substantial repair.'],
        ['Which photograph would be strongest evidence of damage to a farming activity alongside the damage to roads?', 'A field in which part of the crop row has been disrupted', 'A weathered rock surface beside an intact highway', 'An undisturbed forest far from the affected area', 'An aerial view of an unaffected deep valley', 'Look for a visible change to working land.'],
        ['A tree-covered hillside appears in a dated image, and a later image shows a bare scar. Which conclusion stays closest to the evidence?', 'The area inside the scar lost cover between the two images', 'All forests in the whole region disappeared', 'The bare ground is proof that every species moved away', 'Both shots prove the same trees remained in place', 'Limit the claim to the area and dates shown.'],
        ['A team returns and finds a few plants growing along the edges of a large bare scar. What claim can they make from that visit?', 'Some regrowth is visible at the edges, and the rest of the scar still needs checking', 'All exposed rock now has a dense layer of plants', 'Trees have returned across the entire original forest', 'The first event removed plants only along those edges', 'Describe the part of the site where the plants were actually seen.'],
        ['A field team wants to record damage to animals without counting all missing habitat as direct harm to individual animals. Which approach works?', 'Keep a habitat survey and an animal-loss record separate', 'Count every square metre of lost vegetation as one injured animal', 'Use destroyed farm buildings as the total number of wild animals affected', 'Stop recording shelter once one animal is found alive', 'The PDF distinguishes where animals live from direct harm.'],
        ['A dotted line marks a former hillside. Material is now visible in the valley, but the dashed image has no age. What should be added to test a change over time?', 'Dates for the previous and current profiles', 'A list of proposed drainage channels only', 'The colour of the school logo', 'A second label calling every outline “current”', 'You need to know which surface came first.'],
        ['Four trucks of debris are found in the valley section, but the rest of the displaced material has not been traced. Which statement is justified?', 'The valley contains some of the moved material', 'All debris from the original slope has been accounted for', 'The whole valley gained exactly four trucks’ worth at every point', 'No debris can have reached the river', 'The observation covers only the part examined.'],
        ['A model shows small surface grooves branching into deeper channels. Which labelling best describes their positions?', 'Label the branches as rills and the deeper channels they feed as gullies', 'Label the branches as valleys and the deeper channels as rills', 'Label both as valleys because they are joined', 'Label both as gullies because every line is drawn with the same pen', 'Compare the scale of the branches with the deeper cuts.'],
        ['Which report distinguishes a river dammed by a slide from a river carrying loose sediment?', 'One shows a barrier across the channel, the other shows particles moving in the water', 'Both show the same engineered dam', 'One names open roads and the other gives a building repair bill', 'Both require every fish to be physically trapped behind a wall', 'Look for an obstruction in one case and material in the flow in the other.'],
        ['Two new barriers lie along the same river. Which site sketch would let you tell which pool belongs to which barrier?', 'A sketch showing both barriers and each pool sitting directly above its own obstruction', 'A sketch showing only the names of the pools with no positions', 'A sketch showing the route before either barrier formed', 'A sketch using one unlabeled mark for all four features', 'Locate the pools relative to the two places where flow was blocked.'],
        ['A report of harmed fish also notes cloudy, sediment-rich water. Which further observation connects the sediment to the mass movement?', 'The material can be traced from the slope into the river', 'The cloudiness was already identical before the slide and did not change', 'The sediment is measured only within a dry retaining wall far from the channel', 'The source of the river has no contact with the mapped area', 'Trace the path between the land and the water.'],
        ['A hill loses part of its upper outline but the valley survey shows no added material at one sampled point. Which conclusion follows?', 'Material was lost upslope, but the sampled spot does not establish where it went', 'The hill must have gained material because the sampled spot is unchanged', 'All of the moved material is proved to be at the one sampled point', 'The only possible outcome is that the entire river was blocked', 'Treat the upslope and lowland observations separately.'],
        ['A second plan puts a building on less steep ground and leaves the slope’s cover intact. Which two recommendations does this combine?', 'Choose the development site carefully and keep vegetation on the slope', 'Build drainage and install a rock net at the same point', 'Report injuries and estimate repair spending', 'Survey fish and regrade a mine dump', 'The changes concern where to build and what to keep.'],
        ['Which record would let inspectors judge whether waste-pile grading improved after work?', 'Measurements of the dump’s side angles before and after grading', 'A count of personal belongings destroyed at another site', 'Images of the dump with its side profile cut out of frame', 'The height of the nearest line of trees without measuring the heap', 'The advice concerns the steepness of the dump.'],
        ['A work plan must deal with a wet hillside, but installing channels is listed only after completion. Which concern should be addressed before relying on that plan?', 'Check how excess water will be removed while work is under way', 'Assume construction takes away the need to consider water', 'Treat water as a building repair cost only', 'Use a soil-loss figure to prove the channels are already working', 'Consider the condition the measure is meant to address.'],
        ['A rock check finds a section of slope the project has not inspected. What revision would complete the assessment?', 'Inspect the rock structure in that section before deciding to develop it', 'Move in the largest structure to test the ground after the decision', 'Treat an inspection of a different flat field as a substitute', 'Assume that no rock lies under the slope because it is covered', 'The source recommends checking rock before development.'],
        ['A supervisor checks a path along the base of a protected road cut. Which entry best confirms the rock-net measure was completed?', 'The net is now visible across the section marked for protection', 'The net was listed on a plan whose work has not started', 'The topsoil was described but no protection was recorded', 'A photograph shows the face before protection was added', 'Look for evidence of installed protection at the intended location.'],
        ['Someone lists a retaining wall and a rock net as two different names for the same device. How should the plan be corrected?', 'Keep them as distinct engineering options', 'Put both under types of sediment pollution', 'Remove the wall because the source names only nets', 'Use both as names for a natural landslide dam', 'The prevention slide lists separate structures.'],
        ['A table lists vegetation loss on one side and keeping vegetation on the other. What is the difference between those entries?', 'One is an effect and the other is a step to reduce risk', 'Both are proposals to increase slope steepness', 'One describes the geometry of a rock net and the other names a road cutting', 'Both measure a completed repair bill', 'One describes what happened and the other what can be done.'],
        ['A worker proposes clearing a planted slope to make it easier to place drainage. What needs to be considered from the same source?', 'How to retain the stabilising root cover while removing excess water', 'Whether muddy water will always hold the soil more firmly', 'How to replace an existing rock check with the estimate of repair costs', 'Whether the slope can be made steeper to replace all plant cover', 'The slide includes two measures that address different conditions.'],
        ['A project adds a protective structure to a slope, but a proposed building is still above it on very steep ground. What separate recommendation should the plan address?', 'Review the location of the large building', 'Assume an engineering measure makes any building location suitable', 'Replace the development decision with a fish survey', 'Record only the cost of that structure', 'Siting advice still applies alongside engineering choices.'],
        ['A report about a blocked river recommends repairing the road at once. What does the road repair leave outside its scope?', 'The obstruction and its effect on river flow', 'The fact that the road network has an affected link', 'The cost of fixing the broken pavement', 'The access needs of people using the route', 'One repair does not address a separate environmental change.'],
        ['A council has a cost figure and a set of before-and-after photos. Which additional material would support a section on preventing future effects?', 'A plan to retain stabilising cover and check rock structure before new work', 'The same repair price copied onto both photos', 'A second count of the same collapsed houses', 'A new title with no proposed measures', 'Include decisions aimed at future risk.'],
        ['A comparison of two landslides uses the same footage to discuss effects on people and changes to the environment. Which pair would fit those two headings?', 'Damage to houses and loss of animal habitat', 'Bedrock exposure and pollution of water', 'Building collapse and transport disruption', 'The type of net and the cost of installing it', 'Choose one result from each impact section.'],
        ['One slope has excess water, one is a very steep mine dump and one is a steep road cutting. Which order matches a response to each?', 'Drainage channels, gentler dump grading, rock nets', 'Rock nets, drainage channels, gentler dump grading', 'Gentler dump grading, rock nets, drainage channels', 'Rock nets at all three for the same reason', 'Match each measure to the condition it addresses in the lesson.'],
        ['A final report needs to separate who was affected, what changed in the landscape and what could be done next. Which outline covers all three?', 'List injuries and property losses, map the damaged cover and river changes, then propose slope protection', 'List only types of protective structures', 'Calculate costs and use the amount as the measure of every environmental change', 'Use a single road photo as proof of all impacts and action', 'Consider a human effect, an environmental effect and an action.']
    ];

    const jeopardy = [
        ['A worksheet combines ruined homes and collapsed public buildings in one column. What would two separate columns show more clearly?', 'They would distinguish housing lost by households from damage to other buildings.'],
        ['A red vehicle is visible in the mud. Give one observation the photo supports and one fact it cannot establish by itself.', 'The vehicle was surrounded by mud. The photo alone cannot establish whether anybody inside was injured.'],
        ['A photo shows a road with a wide crack beside a red-and-white barrier. What landmark could you give workers to help them find the stretch to inspect?', 'Use the barrier to direct them to the break in the road surface.'],
        ['A farm lies beside damaged homes. Which two groups of losses would you record to show how this one event affected both places?', 'Record losses to farmland or livestock for the farm and losses to homes or belongings for the households.'],
        ['Why should a list of people reported missing be kept separate from a confirmed record of people who died?', 'Missing people may still be found. Deaths should be recorded as confirmed rather than inferred from who is unaccounted for.'],
        ['Two cracked road segments look similar in photos. Why might repairing one matter more urgently for people?', 'One may be a more important link in the transport network, such as the route that gives an area access.'],
        ['A photo shows a slope failure near homes above a road, with nobody visible. What would you ask the households to learn about the human impact?', 'Ask whether anyone was hurt and whether they lost their homes or any belongings.'],
        ['Why gather repair estimates separately from the list of structures that need work?', 'The list shows what was damaged. The estimates show the financial cost of fixing it.'],
        ['Part of a farm still has crops standing after a slide. What else would you check before declaring the farm unaffected?', 'Check other parts of the land for damage and see whether livestock have been affected.'],
        ['An account records a loss of farm animals and damage to a nearby habitat. Why do both belong in the report?', 'One shows an impact on livestock and the farm. The other shows an environmental impact on places wild animals rely on.'],
        ['What could you compare at the boundary of a scar to show that vegetation cover was stripped from one side?', 'Compare the surviving plants or forest beside the scar with the bare area within it.'],
        ['A diagram labels the exposed bedrock as the upper soil layer. What correction does it need?', 'Bedrock is the solid rock left exposed when the soil above it is removed.'],
        ['How could repeated pictures from the same spot help check whether bare ground is recovering?', 'They could show where cover gradually returns and which patches, including exposed rock, remain bare.'],
        ['A hillside loses an entire patch of forest. What might a survey of animal living spaces add to a count of trees lost?', 'It could show where the event also removed or damaged animal habitat.'],
        ['A team draws the same green cover over two areas. One still has topsoil, but the other is exposed bedrock. What uncertainty did the sketch leave out?', 'Plants may struggle to return on the exposed rock, so the two areas may not recover their cover in the same way.'],
        ['A farmer sees a muddy farm and nearby bare rock in the same picture. What would show that the rock was exposed during the event?', 'A before-and-after view showing that soil or plants previously covered that specific area.'],
        ['An aerial photo shows that a patch of trees survived inside a damaged area. How should this affect a report claiming the entire forest was lost?', 'Report which parts lost their cover and mark the surviving patch instead of claiming all trees were removed.'],
        ['At two points along a river, observers see water held back at one and muddy water flowing past the other. What should be recorded at each point?', 'Record a possible obstruction where water is held back and record sediment in the water that continues to flow.'],
        ['How could upstream and downstream notes help test whether deposited material is interrupting a river’s flow?', 'Check for water backing up above the deposit and compare it with the flow below the same point.'],
        ['What separates the source’s warning about harm to fish from a claim that a known number of fish died?', 'Sediment can pollute water and harm fish. A death count needs separate observation or records.'],
        ['A photograph shows only the new pool upstream. What else would establish that the pool formed because material moved into the channel?', 'Evidence of a new deposit blocking the river and a record showing that the pool was absent before the movement.'],
        ['How could you label a map so learners can distinguish where material came from and where it ended up?', 'Mark the damaged or retreating slope as the source and the valley or river where material accumulated as the destination.'],
        ['The top of a mountain looks lower after an event. What would you need to check before saying that its valley floor is now higher?', 'Look for deposited material or compare earlier and later levels on the valley floor itself.'],
        ['On a pair of profiles, how would you mark recession of the slope face separately from lower height at the summit?', 'Mark the face farther back on the later profile and compare the old and new height of the highest point separately.'],
        ['A learner puts the rills, gullies and valley pictures in order and says all three must be photos of the same site. What can their order actually show?', 'It shows examples of different sizes or stages of landscape features. Their arrangement alone does not identify their locations.'],
        ['Researchers want to show that a valley has filled further since the first visit. What should stay consistent in their photographs?', 'Use the same viewpoint and identifiable landmarks so the positions of the deposits can be compared.'],
        ['On a prevention sketch, the drain is drawn as an unlabelled line beside a wet patch. What arrows would show how that line is intended to help?', 'Show excess water moving from the wet ground into the channel and away from the slope.'],
        ['A plan removes rooted cover on the slope and leaves an equally large patch of vegetation on flat ground nearby. What benefit does this miss?', 'It loses the stabilising effect of roots where soil on the slope itself needs support.'],
        ['Two proposed developments differ in both building size and slope angle. What would help you judge the importance of angle alone?', 'Compare similarly sized buildings on slopes of different steepness, with the other site conditions as similar as possible.'],
        ['Give one piece of information from a site plan and one from a rock check that would inform a decision to develop a slope.', 'A site plan can show how steep the proposed building site is. A rock check shows the structure of the underlying rock.'],
        ['A mine dump covers the same area on two drawings. What change to its cross-section could still follow the lesson advice?', 'Give its sides a gentler angle so that the dump is less steep.'],
        ['What should a work crew record before and after fitting protection to a road cutting if they want useful evidence for a follow-up report?', 'Record the condition of the steep face and road before the work, then show the protection installed and the condition afterwards.'],
        ['Why can a photo of a new rock net leave the question of road repairs unresolved?', 'It shows a protection measure on the cutting, but it does not show whether the damaged part of the road has been fixed.'],
        ['What detail should a sketch add so a reader knows which part of the slope will be supported by a proposed retaining wall?', 'Mark the wall’s position against the part of the slope it will support.'],
        ['A diagram labels a drain and a gabion as doing the same job. How could you correct it using the lesson?', 'Label the channel as carrying away excess water and the gabion as an engineering measure to stabilise or protect the slope.'],
        ['After a road is damaged, a similar cutting nearby is still intact. Give a separate task for each site.', 'Inspect and repair the damaged road, and assess suitable protection such as a rock net for the nearby steep cutting.'],
        ['A report recommends a rock net, yet says nothing about where it will go. Which site detail from the source would make that recommendation more specific?', 'Identify the steep slope or road cutting where the net is proposed.'],
        ['A slope plan shows a large building, a drain and some vegetation. What would you examine in the drawing to see if these features are placed appropriately?', 'Check whether the building avoids steep ground, the drain can remove excess water and rooted vegetation is retained on the slope.'],
        ['A learner writes “repair the collapsed building” as the only strategy for a future development. How could they extend the answer with action before construction?', 'Avoid putting large structures on steep slopes and check the rock structure before developing the site.'],
        ['A school group has notes about people affected, a steep exposed slope and a river. What observations could connect all three parts of its report to one event?', 'Locate damage to homes or transport, identify where soil or vegetation was stripped and trace where material entered or blocked the river.']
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
