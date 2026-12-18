window.MayGrade12Term2RiverRejuvenation = (() => {
    const definitions = [
        ['River rejuvenation', 'An increase in a river’s energy and eroding power.'],
        ['River gradient', 'The steepness of the river’s course from a higher point to a lower point.'],
        ['Base level', 'The lower limit towards which a river can cut down. A drop can steepen the river’s profile.'],
        ['Surface runoff', 'Water flowing over the land surface that can add to a river’s volume.'],
        ['Land uplift', 'A rise of land that can increase a river’s fall relative to its base level.'],
        ['Knickpoint', 'A sharp break in the slope of a river’s long profile following a change in base level.'],
        ['River terrace', 'A step left above the present floodplain when the river cuts a lower valley within the old one.'],
        ['Incised meander', 'A deep, steep-sided bend cut vertically into the path of an existing meander.'],
        ['Vertical erosion', 'Downward cutting that deepens a river channel or valley floor.'],
        ['River capture', 'Diversion of water from a less energetic river into a more energetic river.'],
        ['Abstraction', 'Lowering of a watershed by erosion so that a river can eventually break through the divide and divert water.'],
        ['Watershed', 'The divide that separates neighbouring drainage areas.'],
        ['Captor stream', 'The more energetic river that diverts and receives water from another river.'],
        ['Captive stream', 'The captured portion whose flow is diverted into the captor.'],
        ['Beheaded stream', 'The remaining river that lost its headwaters when the upstream flow was diverted.'],
        ['Wind gap', 'A dry section of the old river valley where sand and gravel may remain.'],
        ['Elbow of capture', 'The sharp change in direction where the diverted flow turns towards the captor.'],
        ['Deposition', 'The laying down of transported sediment, which can dominate when the former river loses energy.'],
        ['Superimposed drainage', 'A river course set on younger cover that stays in place as erosion exposes and cuts into older features below.'],
        ['Antecedent drainage', 'A river course that predates uplift and is kept by cutting down through the rising land.']
    ];

    const terms = [
        ['Increased rainfall', 'Which weather change can raise a river’s volume before any change to the watershed or base level?'],
        ['Sea-level fall', 'What change at the coast can lower a river’s base level even if the land stays at the same height?'],
        ['Floodplain', 'Which relatively level surface beside a river is left as a higher step when a new valley is cut inside the old one?'],
        ['Knickpoint waterfall', 'What named feature can form where diverted water descends steeply into the captor?'],
        ['Victoria Falls', 'Which waterfall illustrates tourism and employment linked to rejuvenation in the Zambezi case study?'],
        ['Tectonic activity', 'What additional process does the case study link with rejuvenation in the formation of the Zambezi waterfall?'],
        ['Hydroelectric power', 'What can a dam on a suitably steep river reach generate?'],
        ['Domestic water supply', 'What benefit does a river provide when a town collects water for use in homes?'],
        ['Habitat diversity', 'Which ecological benefit is illustrated by having wetlands, cliffs and river environments in one landscape?'],
        ['Sediment transport', 'What process links loose material moved in the channel with effects farther downstream?'],
        ['Headward erosion', 'What name is given to erosion that extends a river channel back towards the drainage divide?'],
        ['Headwaters', 'What part of its former drainage area does a beheaded stream lose?'],
        ['Discharge', 'What measure increases in the receiving river when more water passes a cross-section each second?'],
        ['Velocity', 'What measure tells how fast the water moves through the channel?'],
        ['Sediment load', 'What term describes the material carried by the river that gains more transport power?'],
        ['Irrigation', 'What use of extra river water supplies fields when rainfall is insufficient?'],
        ['Rafting', 'Which river activity uses inflatable boats and can benefit from rapids in the receiving river?'],
        ['Landslides', 'Which valley hazard involves material moving downslope towards nearby communities?'],
        ['Gorge', 'What narrow, steep-sided valley can be cut where a river keeps going through rising land?'],
        ['Sediment cover', 'Which material hides an older rock feature when a superimposed river first establishes its course?']
    ];

    const spinChoice = [
        ['A base-level drop occurs while rainfall and runoff stay unchanged. What can still give the river renewed eroding power?', 'The greater gradient', 'Loss of stream velocity', 'An increase in deposition', 'Loss of the headwaters'],
        ['Which observation most directly supports the claim that rejuvenation followed an increase in water volume?', 'More surface runoff enters the river while the long profile stays the same', 'The sea level fell while river inflow remained steady', 'A bend is visible without a record of water entering it', 'The surface rises while inflow falls'],
        ['A river profile has a sharp break that is suspected to be a knickpoint. Which earlier event best supports that interpretation?', 'A change in base level', 'A period of stable base level and unchanged flow', 'The migration of houses to a terrace', 'A drop in tourism income'],
        ['Which cross-section best represents a valley cut inside an older valley?', 'A low channel with former floodplain steps above it', 'A single level floodplain and no higher benches', 'A dry saddle between two unrelated drainage areas', 'A channel that fills the entire original floodplain'],
        ['Two rivers both have bends. Which evidence identifies incision in one of them?', 'The bend follows a deep channel between steep rock sides', 'The bend lies on a broad flat surface at floodplain level', 'The river crosses a watershed without following a bend', 'The channel is dry where an old course once flowed'],
        ['A steep-sided bend follows the same curved route on maps made before and after deepening. What changed faster?', 'The depth of the channel', 'The position of the bends', 'The age of the river’s course', 'The location of the watershed'],
        ['A village proposes a road connecting two sides of a newly deepened valley. What geographical constraint matters most?', 'The steep valley sides make construction difficult', 'Terrace soil prevents any valley from forming', 'A lower sea level gives the road its gradient directly', 'Mining access makes the steep walls disappear'],
        ['A Victoria Falls report puts visitor spending under social benefits. Which heading better matches how that impact is classified?', 'Economic benefits', 'River formation', 'Transport hazards', 'Environmental costs'],
        ['A study records sediment carried beyond the rejuvenated reach. Which area should be included to assess its wider effects?', 'The downstream environment receiving the sediment', 'Only the source of the river upstream', 'Only the terraces above the current floodplain', 'An unrelated watershed with no connection to that reach'],
        ['Two rivers flow away from the same divide. Which has the better chance of eroding back to the divide first, all else being equal?', 'The river on the steeper side', 'The river on the gentler side', 'The river with weaker erosion regardless of slope', 'Both must reach it together'],
        ['A sketch marks eroding channels on either side of a watershed. Which change would actually transfer water between them?', 'One channel breaches the divide and intercepts the other’s flow', 'Both channels deepen while the divide remains intact', 'The weaker river deposits sediment within its own valley', 'The divide rises without either channel crossing it'],
        ['Flow near a newly formed elbow turns sharply into a deeper receiving valley. What should go on a map to show the change clearly?', 'An arrow from the diverted reach into the captor', 'An arrow from the wind gap into the old downstream channel', 'Arrows showing flow away from the elbow in both directions', 'An arrow sending the captor’s extra water back across the divide'],
        ['A stream is narrow compared with the large valley around it. Which before-and-after fact would support an explanation involving capture?', 'Its upstream flow was diverted into another valley', 'Its upper course has gained a new source of water', 'The valley widened only after the discharge increased', 'Its headwaters and discharge stayed unchanged'],
        ['A dry piece of former valley holds sand and gravel. What distinguishes it from the misfit reach farther along the old course?', 'The misfit still carries a smaller stream', 'The sandy section now carries the strongest flow', 'Both reaches have to be dry', 'The misfit is the stream that received the diverted water'],
        ['How should a report compare the agricultural risks on the two sides of a capture?', 'List flood and soil erosion risk on the receiving side and increased crop failure risk on the losing side', 'List crop failure as a direct result of extra irrigation water on the receiving side', 'Treat greater reliance on rainfall as an advantage for both sides', 'Assign stronger irrigation to the side that lost most of its water'],
        ['An engineer is assessing a bridge after capture. Which new condition from the lesson could require a closer inspection?', 'Stronger flow through the crossing in the receiving valley', 'A dry section of an abandoned valley far from the bridge', 'Loss of headwaters in a separate river', 'The presence of a terrace with no change in river flow'],
        ['Tourists comment that the river has lost much of its scenic flow. Which recreation forecast fits that observation?', 'Some visits may decline as the lower flow makes the site less attractive', 'Rapids and rafting opportunities must increase immediately', 'The river has gained water and is now a captor', 'The loss of flow establishes that the route is antecedent'],
        ['A count shows fewer aquatic species in a reach that lost water. What other observation would support the explanation in the lesson?', 'A reduction in aquatic habitat in that reach', 'A newly enlarged channel carrying more water', 'A stronger current creating new habitats nearby', 'A record of more tourist visits with no river measurements'],
        ['A river crosses a ridge that was already present beneath its first sediment surface. Which sequence fits?', 'The river formed on the cover before erosion uncovered the ridge', 'The river formed on an exposed ridge that grew later', 'Uplift came first and the river abandoned the inherited path', 'The ridge appeared when a second river captured this one'],
        ['An established river runs through a fold that rose after the channel formed. What condition lets the channel keep its route?', 'Downcutting keeps pace with or exceeds the uplift', 'The uplift outpaces all erosion and the river is forced around the fold', 'Deposition raises the riverbed faster than the fold rises', 'Flow is cut off upstream before the uplift'],
    ];

    const trueFalse = [
        ['A river can receive more runoff after extra rain even though its drainage boundary stays in the same place.', true, 'Rainfall can increase runoff and river volume without a river capture.'],
        ['A drop in sea level removes the possibility of rejuvenation because it flattens the river profile.', false, 'Lowering the base level can steepen the profile and increase erosion.'],
        ['Viewed from above, a deep incised meander can still resemble the bend that existed before rejuvenation.', true, 'The river cuts down through its former winding course.'],
        ['Terrace formation requires a river to build its new floodplain above the old one.', false, 'A terrace is left higher while the rejuvenated river cuts a new valley below it.'],
        ['The Zambezi case study recognises both economic gains and ecosystem vulnerability.', true, 'Victoria Falls draws tourists and has unique ecosystems that are vulnerable to change.'],
        ['Because terraces can be safer from floods, people in a rejuvenated valley face no hazards.', false, 'Reduced flood exposure on terraces does not remove community hazards such as floods and landslides.'],
        ['Exposed rock layers may improve access to geological resources.', true, 'The mining benefit comes from making layers easier to access.'],
        ['A waterfall’s tourism value and its influence on aquatic habitats belong to the same impact category.', false, 'Tourism is economic. Effects on aquatic habitats are environmental.'],
        ['A steeper stream can erode towards and through the divide before it starts receiving water from the weaker river.', true, 'Erosion at the divide makes the diversion possible.'],
        ['Abstraction describes sand and gravel being deposited in an old dry valley.', false, 'Here abstraction is lowering the watershed. Sand and gravel can remain in the wind gap.'],
        ['The captor may carry a greater sediment load following the transfer of water.', true, 'Added water and greater energy can increase the amount of material transported.'],
        ['The river that lost its headwaters generally becomes more erosive as its discharge drops.', false, 'Its erosion weakens, and deposition may dominate.'],
        ['A larger channel can develop on the captor side after the diversion.', true, 'Increased water, velocity and energy can strengthen erosion there.'],
        ['A settlement beside the losing river should expect its domestic water supply to improve because of the capture.', false, 'Less flow can cause shortages and force changes to settlement plans.'],
        ['New aquatic habitats and disruption of existing habitats can both occur on the receiving side.', true, 'Added flow can create habitat while stronger currents can disturb existing conditions.'],
        ['A reported increase in hydropower potential proves electricity is already being generated.', false, 'Potential describes what the stronger river may support. Generation requires a working scheme.'],
        ['In superimposed drainage, the rock feature below the younger surface existed before the river’s present course.', true, 'The river inherited its route from the cover above the older feature.'],
        ['Superimposed drainage requires the uncovered river to find an easier way around the older ridge.', false, 'The river retains the original route and can cut into the newly exposed structure.'],
        ['The presence of a gorge through high ground is consistent with more than one drainage history.', true, 'Superimposed and antecedent drainage can both produce gaps through rock barriers.'],
        ['Uplift alone explains how an antecedent river keeps flowing across a growing barrier.', false, 'Downcutting has to keep pace with uplift for the river to retain its route.'],
    ];

    const sections = [
        {
            title: 'Rejuvenation and River Landforms',
            memory: [
                ['Renewed erosive power', 'The main change in a rejuvenated river'],
                ['More surface runoff', 'Feeds the river from the surrounding ground'],
                ['Base level falls', 'Allows the river to steepen and cut down farther'],
                ['Knickpoint', 'Sudden change of slope along the river'],
                ['Former floodplain', 'May survive above the new valley as a terrace'],
                ['Incised meander', 'A steep-sided bend preserved as the channel deepens'],
                ['Vertical erosion', 'River cutting in a downward direction'],
                ['Victoria Falls', 'Rejuvenation case study on the Zambezi'],
            ],
            drag: [
                ['More rain contributes more water to the same channel', 'Volume increases'],
                ['A marked step appears along the river’s long profile', 'Knickpoint'],
                ['A former valley floor remains above the active river', 'River terrace'],
                ['A river carves down through the rock while keeping its curved route', 'Incised meander'],
            ],
            snake: [
                ['After wet weather a river’s flow is higher, but two surveys show no extra cutting. Why is a rejuvenation claim still uncertain?', 'A rise in flow was recorded, but renewed erosion has yet to be shown', 'Only the amount of cutting was recorded', 'Rainfall can affect deposition only', 'A larger volume excludes any later change in erosion'],
                ['A profile drops 12 m over a certain reach before a change and 20 m over the same distance afterwards. What does that tell you?', 'The reach has gained 8 m of vertical fall and become steeper', 'The reach has lost 8 m of vertical fall and flattened', 'It has the same gradient because the distances are equal', 'Its gradient can only be calculated from rainfall records'],
                ['Field markers show a flat shelf 15 m above the river and a second one 32 m above it. What is their height difference?', '17 m', '15 m', '32 m', '47 m'],
                ['A team labels a bench on a valley cross-section as a knickpoint. Which second view would help correct the label?', 'A long profile showing whether the gradient changes abruptly along the channel', 'A plan of the nearest houses on the bench', 'A section only through the soil on the bench', 'A map that shows only the river’s name'],
                ['A model of an old meander is to represent incision. Which change to the model fits?', 'Cut deeper along the curve and steepen its sides', 'Straighten the curve while leaving its depth unchanged', 'Fill the bend with sediment until the bed rises', 'Widen the floodplain with no change to channel depth'],
                ['A project counts how many visitors stop at a waterfall but wants to measure tourism income. What other record does it need?', 'How much the visitors spend', 'The age of the rocks below the waterfall', 'The downstream change in aquatic habitats', 'The relative height of ancient and modern floodplains'],
                ['Terrace soils are fertile, but the route to a field crosses a deep valley. Which account recognises both effects?', 'Farming can benefit from the terrace while access remains difficult', 'Fertility means every road crossing becomes easier', 'Steep valley sides prevent any agricultural benefit', 'The transport challenge proves the terrace is below the river'],
            ],
        },
        {
            title: 'River Capture and Its Features',
            memory: [
                ['Watershed', 'Boundary between two drainage areas'],
                ['Abstraction', 'Lowering of the boundary through erosion'],
                ['Headward erosion', 'Channel extension back towards its source'],
                ['Captor', 'Stream into which the diverted water goes'],
                ['Captive stream', 'Diverted portion of the old river'],
                ['Misfit stream', 'Small remaining stream in its former larger valley'],
                ['Elbow of capture', 'Sharp turn taken by the intercepted course'],
                ['Wind gap', 'Dry part of an abandoned valley with sand or gravel'],
            ],
            drag: [
                ['Upper waters cross into a different drainage area', 'River capture'],
                ['The old upper channel flows into the new connection', 'Captive reach'],
                ['The lower remnant loses its former upstream supply', 'Beheaded reach'],
                ['Water plunges down a steep step towards the captor', 'Knickpoint waterfall'],
            ],
            snake: [
                ['At an early stage, which evidence would show abstraction even before any transfer of water?', 'The divide is lower where headward erosion is approaching it', 'Both river mouths now have the same discharge', 'The former valley already contains an abandoned gravel gap', 'The river with less energy has lost its entire upper course'],
                ['On a before-and-after map, where should you look to see if headward erosion connected two formerly separate channels?', 'At the old drainage divide between the channels', 'Only near each river mouth', 'On the highest terrace in a third valley', 'Only at downstream bridges'],
                ['A map labels the entire former river as captive. Why is it worth labelling its downstream remnant separately?', 'The diverted upper flow and the smaller stream left behind now follow different routes', 'The label means both parts go to the same place', 'The downstream remnant received the captor’s headwaters', 'The lower remnant has necessarily vanished along its full length'],
                ['An abandoned gap is dry. Which find would suggest that a river formerly occupied it?', 'Sand and gravel within the old valley floor', 'More water in a different valley with no traces in the gap', 'A terrace settlement on the far side of a different watershed', 'A newer dam across the captor downstream'],
                ['The river’s new elbow is visible in plan view. Which extra view would help decide if a waterfall also formed there?', 'A profile showing the steep drop along the new route', 'A tourist map showing only town names', 'A basin map showing the outer boundary only', 'A plan view without elevations'],
                ['Why should a drainage map show where the captor gains water and where the misfit still flows?', 'It shows the diverted route and the remnant separately', 'It proves every section in both valleys dries up', 'It demonstrates that the two lower channels still share the old headwaters', 'It makes the route arrows unnecessary'],
                ['A stream loses inflow but sand bars enlarge along its old channel. Which shift is consistent with the lower energy?', 'Deposition becomes more important in shaping the channel', 'Erosion necessarily increases faster than deposition', 'A second capture must already have restored the flow', 'The stream has experienced greater velocity everywhere'],
            ],
        },
        {
            title: 'Impacts on Communities and Ecosystems',
            memory: [
                ['Hydropower potential', 'Stronger flow can improve prospects for electricity generation'],
                ['Infrastructure risk', 'Stronger flow may damage bridges or roads'],
                ['Captor irrigation', 'Extra river water may help supply farms'],
                ['Captured-side farming', 'Less river water can increase reliance on rain'],
                ['Settlement adaptation', 'May be needed when water shortages threaten a community'],
                ['Captor recreation', 'Rapids may favour rafting and tourism'],
                ['Aquatic habitat loss', 'Can follow reduced water on the captured side'],
                ['Habitat disruption', 'Stronger currents can disturb existing ecosystems'],
            ],
            drag: [
                ['A household draws on the extra water available after capture', 'Domestic water benefit'],
                ['Low water makes a once-popular reach less scenic', 'Recreation decline'],
                ['Extra flow in a receiving valley threatens homes beside its banks', 'Flood risk'],
                ['A losing stream has less space in which aquatic species can live', 'Environmental cost'],
            ],
            snake: [
                ['Which comparison would help planners decide whether weaker flow threatens a settlement’s long-term water supply?', 'Compare remaining river supply with the water needed by households', 'Count only boats on the receiving river', 'Compare the height of two unrelated terraces', 'Use the number of buildings as a measurement of discharge'],
                ['A flood harms crops near the captor during a period with more water available for irrigation. What should the farm report say?', 'The irrigation benefit and flood losses can occur in the same valley', 'Flood losses prove that river water can no longer support irrigation', 'Final crop losses establish that capture decreased the captor’s flow', 'Extra irrigation water removes the need to assess flooding'],
                ['A terrace is safer from flooding than the low floodplain nearby. Which remaining concern belongs in the decision about where to settle?', 'Whether nearby steep slopes expose the site to landslides', 'Whether the lower floodplain gains more headwaters', 'Whether rainfall can convert the terrace into a wind gap', 'Whether the river carries tourists to an unrelated valley'],
                ['Which pair should an ecosystem team record when testing how stronger flow affects aquatic life on the receiving side?', 'Areas of new habitat and existing habitat disturbed by faster currents', 'Only newly created land for roads', 'Only the date on which visitors first arrived', 'Only the remaining rainfall on the losing side'],
                ['One district gains water for farms while another plans to move due to shortages. Which conclusion captures the settlement contrast?', 'Capture can redistribute the ability of regions to support people', 'Both districts gained the same amount of access to river water', 'The area with shortages must be the one that gained flow', 'Any rise in irrigation guarantees settlements elsewhere can stay unchanged'],
                ['A recreation survey finds fewer scenic flows and fewer rafting trips at a site. Which possible explanation fits both findings?', 'River levels are too low to support the earlier attraction', 'The water gained after capture has formed more rapids there', 'More sediment is being carried because the current is stronger', 'An enlarged channel now supplies more water to the recreation site'],
                ['A study compares wetter cliffs, a valley wetland and the main river channel. Which impact does that variety illustrate?', 'The landscape can support several different habitats', 'More habitats prove the flow is unchanged in every reach', 'A wetland and a cliff are both forms of tourism income', 'Changes to one habitat establish identical changes to every other habitat'],
            ],
        },
        {
            title: 'Superimposed and Antecedent Drainage',
            memory: [
                ['Younger sediment cover', 'Surface on which the superimposed river sets its route'],
                ['Older buried structure', 'Feature exposed as the overlying cover wears away'],
                ['Superimposed route', 'The river is younger than the structure it now crosses'],
                ['Antecedent route', 'The course already exists before tectonic uplift'],
                ['Active uplift', 'Raises a barrier that an existing river must cut through to maintain its course'],
                ['Downcutting keeps pace', 'Allows the river to hold course despite uplift'],
                ['Gorge', 'Deep valley cut through a barrier along the river’s route'],
                ['Inherited course', 'Channel keeps the line it took on an earlier surface'],
            ],
            drag: [
                ['A ridge existed beneath cover before the first channel took shape', 'Older buried landscape'],
                ['Younger material is stripped and the existing route meets rock below', 'Cover removal'],
                ['The original channel is already flowing as a fold starts rising', 'River predates uplift'],
                ['The channel deepens at least as quickly as the ground rises', 'Course maintained through uplift'],
            ],
            snake: [
                ['Two gorge photos look alike. Which extra piece of evidence could distinguish their drainage origins?', 'Whether the barrier existed under cover before the river or rose after its course was established', 'Whether the photos show the river on the same side of the image', 'Whether both valley names have the same number of letters', 'Whether the rivers run through valleys that are both steep'],
                ['The first frame of a superimposed drainage diagram has an exposed ridge with a channel curving around it. What should the corrected first frame show?', 'Sediment covering the ridge and an initial channel across that cover', 'An uplifted ridge emerging after the original river forms', 'A wind gap and a dry stream bed beside the ridge', 'A new river confined to the old rock surface from the start'],
                ['Which pair of measurements would test the mechanism behind an antecedent channel staying in place?', 'Rate of downward erosion and rate of land uplift', 'Tourism income and angle of stream banks', 'Rainfall by the coast and age of a river bridge', 'Velocity at a bend and depth of cover on a buried ridge'],
                ['Evidence shows the uplifted barrier is younger than the route. Where would you place the uplift label on a timeline?', 'After the original channel was established', 'Before all sediment covered the original landscape', 'Before the earliest channel existed', 'At an unrelated change in sea level'],
                ['A river seems to cross high ground even though lower land lies alongside it. Which observation would be consistent with an inherited course?', 'The present gorge lies in line with an earlier channel on top of sediment that once covered the barrier', 'The former channel curved around the barrier and never crossed it', 'Downstream discharge increased without any change across the barrier', 'A map shows only that people built a road along the high ground'],
                ['A model shows an established river but no movement or removal of material. What does such a model leave unexplained?', 'How a barrier came to stand across the course while the river kept cutting through it', 'Whether water flows faster when it turns towards the captor', 'Whether a wind gap has sand or gravel', 'How much tourism income reaches a nearby settlement'],
                ['An animation draws a gorge first and then shows an uplifted fold creating the barrier for an antecedent example. How should the sequence end instead?', 'Show incision through the rising fold after the original river course is in place', 'Show the river forming on the exposed fold after uplift ends', 'Show the river diverting around the first bend as soon as the fold rises', 'Show younger sediment covering the fold after the gorge already forms'],
            ],
        },
    ];

    const millionaire = [
        ['Why can land uplift have a similar effect on river energy to a drop in sea level?', 'Both can increase the fall of the river relative to its base level', 'Both reduce the gradient while moving water faster', 'Both add new headwaters without changing the profile', 'Both remove the need for the river to erode', 'Compare the elevation of the land with the level the river flows towards.'],
        ['Two maps show the same river before and after capture. A later survey shows more erosion along the receiving reach. Which cause of rejuvenation is supported?', 'A rise in river volume following diversion', 'A fall in sea level proved by the new map alone', 'A loss of inflow from the original catchment', 'A reduction in erosion following higher discharge', 'Look for which quantity the added tributary changes directly.'],
        ['A profile has two knickpoints, but a later survey confirms only one follows a change in base level. Which step is justified when reporting rejuvenation?', 'Link the confirmed feature to the change and leave the cause of the other open', 'Attribute both features to that event without further evidence', 'Ignore the confirmed step because more than one step can occur', 'Count both steps as terraces above the floodplain', 'A similar shape does not provide the same history.'],
        ['Why can a valley terrace remain after the main river has shifted to a much lower level?', 'The river concentrated new erosion below the old floodplain surface', 'The old level rose as sediment filled the new channel to its rim', 'The earlier floodplain moved with the river into the new valley', 'The whole valley remained at the same elevation', 'Think about what can survive outside the newly incised channel.'],
        ['A survey gives the bench height relative to the river at two sites. What must be checked before concluding that the first bench sits at a higher absolute elevation?', 'The elevation of the river used as the reference at each site', 'Whether there are the same number of benches', 'Whether the river has more than one meander', 'The number of farms located on each bench', 'Height above water is a relative measurement.'],
        ['Why might a waterfall support both tourism and energy proposals, although the proposals need different evidence?', 'Visitors may value the scenery, while hydropower depends on whether the fall can support generation', 'Tourism records prove that a dam can generate electricity', 'Evidence of steep drop rules out visitor interest', 'Both proposals depend only on the amount of fertile soil', 'The two uses draw on different aspects of the same landscape.'],
        ['At an incised bend, geologists can now see layers that were hidden before downcutting. Which economic activity might benefit directly from this exposure?', 'Mineral exploration or mining access', 'Irrigation of the valley terraces', 'Domestic water collection from the channel', 'Rafting in the rapids', 'Identify the activity for which accessible rock matters.'],
        ['A town puts a new water intake on the river while its residents continue to live on a higher terrace. What two social benefits are being pursued?', 'Domestic water supply and lower exposure to floods', 'Mining access and stronger downstream erosion', 'Habitat diversity and increased transport of sediment', 'Rafting access and higher tourist spending', 'Distinguish how people use the water from where they live.'],
        ['Which record would distinguish more sediment movement from the separate observation that the river is cutting downward?', 'Measure the material carried past a downstream point and compare channel bed levels separately', 'Measure local bed depth once and apply it to every downstream reach', 'Use the number of bends as the measure of downstream sediment', 'Record only the terrace height and infer the load from it', 'An erosion measurement and a transport measurement answer different questions.'],
        ['What extra record is needed to add an employment finding to a report describing Victoria Falls as an important tourism site?', 'Evidence of work opportunities connected to visitors or tourism services', 'Another map showing the waterfall on the Zambezi', 'The count of river bends used to sketch the falls', 'A sketch showing the waterfall as a flat terrace', 'Support the stated social impact with its own evidence.'],
        ['A valley has both habitat variety and signs of disturbance. Which interpretation best fits the environmental section?', 'Diversity across wetlands, cliffs and rivers can coexist with disruption caused by changed flow', 'Habitat variety proves every aquatic species thrives', 'Disturbance means the landscape has only one ecosystem', 'Erosion can affect people only', 'Evaluate the range of habitats and the condition of an individual habitat separately.'],
        ['An observer sees headward erosion on both sides of a watershed, but the gentler river has already stopped extending. Which future change best fits the capture model?', 'The continued erosion on the steeper side may break through the dividing ridge', 'The weaker river must drain both valleys first because its slope is gentler', 'The water transfer is complete before the divide is crossed', 'The two channels will merge at the sea without any change at the divide', 'The steeper stream can erode back to the boundary faster.'],
        ['A sketch shows water entering the head of the energetic stream, but does not show where it came from. What would establish capture rather than a general rise in rainfall?', 'A diverted reach across the former divide supplying the new inflow', 'A record of more rain over the receiving stream only', 'A wet season in both catchments with their routes unchanged', 'A downstream bar being exposed as water levels fall', 'Identify a new connection between formerly separate drainage areas.'],
        ['A diagram leaves the elbow attached to two alternative downstream routes of equal flow. Which revision would best represent the capture described in the PDF?', 'Show the intercepted water turning into the captor and the old route losing that upper supply', 'Show the captor’s headwaters flowing along the old route instead', 'Show both rivers keeping their full original upper supply', 'Show the old low-flow remnant gaining the entire volume of both rivers', 'Follow the main flow after it reaches the interception point.'],
        ['Before diversion a river carried 45 units of discharge, and its downstream remnant now carries 18 of the same units. How much remains as a fraction of its former discharge?', 'Two fifths', 'Three fifths', 'One fifth', 'Five halves', 'Compare the remaining amount with the original amount.'],
        ['A survey finds a smaller underfit stream and evidence of deposition in its former channel. Which condition explains both observations?', 'The river lost much of its former water supply and energy', 'The river now receives the larger share and erodes more strongly', 'The main valley narrowed while the stream widened', 'Flow velocity rose without any change to transport capacity', 'Relate the remnant’s scale and weaker erosion to the same cause.'],
        ['Besides the wider new channel, which bank or channel feature does the lesson say may become more pronounced where the captor gains energy?', 'Meanders', 'Wind gaps', 'The abandoned headwaters', 'A watershed that never erodes', 'Consider the shape of the active channel in plan view.'],
        ['A pilot survey shows faster currents at one point on the captor. Why would a team also record flow at a cross-section before claiming the discharge increased?', 'Water speed alone does not record how much water passes through the whole section', 'Discharge means the same thing as the steepness of a river', 'Faster currents imply an equal amount of water at every spot', 'Discharge records can only be taken on the captured side', 'Velocity describes speed. Discharge measures the amount passing a section over time.'],
        ['A district lists extra domestic water as a benefit of capture but does not assess the built environment. What practical concern should it add?', 'Greater flow can threaten bridges, roads or buildings near the river', 'Every upstream pathway will become a wind gap', 'Extra water removes the need to inspect crossings', 'Higher flow can only change aquatic life', 'One effect relates to supply and another to infrastructure and flooding.'],
        ['A planner is choosing between expanding irrigation capacity in the captor district and keeping the scheme unchanged in the losing district. What should the comparison start with?', 'How available river water has changed in each district', 'Whether rafting and farming attract the same users', 'Whether the two district names are the same', 'How far each district lies from the coast only', 'Start from the resource that the proposed schemes depend on.'],
        ['A losing valley depends on river water for crops. Which change would make a dry season more damaging after capture?', 'Harvests now depend more on rainfall because river water for irrigation has declined', 'The losing valley gains enough extra river water to offset dry weather', 'Crops become unaffected by the amount of water they receive', 'Soil erosion automatically brings water back into the losing river', 'Connect the loss of a dependable supply to farming risk.'],
        ['A report puts better fishing and a decline in aquatic species in one row as though they describe the same reach. How could the row be corrected?', 'Put improved fishing opportunity on the receiving side and species decline from water loss on the losing side', 'Attribute both to lower flow in the receiving valley', 'Use both as proof that water levels rose everywhere', 'Replace the environmental entry with the same fishing result twice', 'The effects belong to different sides of the diversion.'],
        ['A recreation business advertises rafting on the captor, while local officials warn of damage near the same rapids. What connects the two outcomes?', 'Stronger flow can support recreation and put riverside infrastructure under pressure', 'A drop in discharge always makes rapids and damage increase together', 'Attracting tourists lowers the need for bridges and roads', 'Whenever the water is suitable for recreation, infrastructure is safe', 'The same increase in flow can help one use and create a risk elsewhere.'],
        ['Why should a study of downstream environmental change after capture include both banks and the river channel?', 'Flow and sediment can change channel habitats, while flooding and erosion also affect adjacent land', 'Bank observations determine exactly how much energy the river gains on their own', 'The channel alone records how dependent the farms are on rain', 'Only the catchment boundary changes, so neither location gives useful evidence', 'Look beyond one part of the valley when recording impacts.'],
        ['What geometry must be preserved when removing the sediment layer in a superimposed drainage model?', 'The alignment of the original river route with the new cut through the old structure', 'The distance between the river and a separate wind gap', 'The original surface elevation throughout the valley', 'The exact shape of the fold in an unrelated antecedent example', 'The existing channel carries its route onto the newly exposed landscape.'],
        ['A dated rock sample from the structure is older than the river’s original course. What additional finding would specifically support superimposed drainage?', 'The original channel ran over cover that hid the structure', 'The structure rose after the river started flowing', 'The river followed the easiest route around exposed rock from the beginning', 'The current stream lost water to a neighbouring river', 'The age relation is only one part of the explanation.'],
        ['A model valley is rising faster than the river cuts into it. Which conclusion about the model is defensible?', 'The model does not show the erosion keeping pace that would preserve an antecedent route', 'Faster uplift guarantees that the river cuts through and keeps its route', 'The greater rate of uplift proves that the river was established on buried sediment', 'The final channel must form a knickpoint waterfall into a captor', 'Compare the rate at which the barrier rises with the rate of incision.'],
        ['Which description gives a process shared by both drainage explanations without confusing their different origins?', 'The river keeps an earlier course and erodes through a barrier along that route', 'The river always forms before the barrier’s rock exists', 'The barrier is always buried beneath sediment when the river forms', 'The river always abandons its earlier course at the barrier', 'Focus on what the river does when high ground stands across its path.'],
        ['A learner writes, “Capture affects people.” Which revision best uses the lesson’s point, explanation and example structure?', 'Water supply can decline because the losing river receives less flow, as when farms have less water for irrigation', 'Capture affects flow, people, valleys and other things', 'Farming is affected because capture occurs, so rivers change', 'Irrigation is an example because irrigation is listed', 'Make a claim, explain the change in water and give a concrete example.'],
        ['A municipality is preparing one joint assessment for both sides of a capture. Which pair covers one human outcome and one environmental outcome on different sides?', 'Better domestic water availability in the captor region and reduced aquatic habitat on the losing side', 'More rafting and more tourist visits, both in the captor region', 'A decline in species and a decline in wetted habitat, both on the losing side', 'A rise and a fall in channel levels with no record of impacts', 'Use both the location and the type of each impact.'],
    ];

    const jeopardy = [
        ['Two rivers begin cutting deeper. One has had more rainfall and the other lies at a coast where sea level fell. For each, name the quantity that changed and explain why erosive power could rise.', 'More rain can increase the first river’s volume. A lower sea level can drop the second river’s base level and steepen its gradient.'],
        ['A town suggests that stronger erosion must mean runoff increased. What pair of records would let you investigate a change in base level separately?', 'Compare water volume before and after the event, and compare the long profile and its lower reference level for signs of steepening.'],
        ['A profile diagram shows old and new slope breaks. How would you mark the direction in which the break has retreated?', 'Draw an arrow from the older position towards the newer, upstream position.'],
        ['Explain why a reach upstream of a migrating slope break and a reach it has already passed may show different levels of incision.', 'The part below the retreating break may already have been deepened while the reach farther upstream still preserves the older profile.'],
        ['A wide valley floor now survives as two flat strips on opposite sides of a narrow lower channel. What clue would suggest that the two strips used to be connected?', 'If the strips match in height and position across the valley, they may be remnants of the same older floodplain on either side of the newer cut.'],
        ['A cross-section puts an active floodplain 4 m above the channel and an older bench 19 m above the same channel. What should a comparison of the two surfaces record?', 'The older bench is 15 m above the active floodplain, consistent with an older valley floor being left above the newer one.'],
        ['A learner draws a deep straight gorge to illustrate an incised meander. Which detail would need to change in the plan view, and why?', 'Show a winding course with the bends retained. Depth alone does not make the channel a meander.'],
        ['What would a plan view and a cross-section contribute separately to identifying one deeply cut bend?', 'The plan view shows the winding path of the river. The cross-section shows how deeply the river has cut and how steep the sides are.'],
        ['A photographer claims the waterfall picture proves the site attracts visitors year-round. What distinction should the report make?', 'A photo can show attraction to the site on that visit. Visitor records from different times would be needed to support year-round tourism.'],
        ['An economic map marks two accessible rock exposures and two fertile river terraces. Which land use would you investigate at each kind of site?', 'Investigate access for mining at the rock exposures and farming potential on the terraces.'],
        ['A committee has money to investigate either a dam location or a new river-level road. How does a steep valley present different considerations for those proposals?', 'The steep fall may support hydropower, while steep slopes can make a road or other infrastructure difficult to build.'],
        ['A table labels Victoria Falls as the river and Zambezi as the waterfall. What should the case study heading say, and what formation factors should it name?', 'Victoria Falls is the waterfall on the Zambezi River. The lesson links its formation to rejuvenation and tectonic activity.'],
        ['A land-use map marks terrace houses, while a hazard map marks one low riverbank. How would you refine a claim that the whole settlement has the same flood exposure?', 'Compare the addresses and elevations on the maps. Terrace houses may sit above the more flood-prone land beside the channel.'],
        ['A team proposes monitoring only the river after erosion removes soil beside it. What additional location and effect should it record?', 'It should record the loss of soil at the eroded site on land as well as any effects of transported sediment downstream.'],
        ['A survey records unchanged habitat area but a new flow pattern. Give a reason to revisit the aquatic species count.', 'Changes in how the water flows can affect aquatic life even where the mapped area has stayed the same.'],
        ['Give an ordered three-step account of capture starting with an unequal gradient on the two sides of a divide.', 'The steeper river erodes back faster. It lowers and breaches the watershed. It then intercepts water from the gentler side.'],
        ['Which stage of capture can occur while the divide is still intact, and which stage definitely requires a connection?', 'Abstraction can lower the divide while it still separates the channels. Diverting the other river’s flow requires a breach or connection.'],
        ['How would you show that an elbow on a post-capture map is more than an ordinary meander bend?', 'Compare an earlier map of the separated areas with the later one and show water turning across the old drainage boundary into the captor.'],
        ['Two present-day streams are separated by a dry gravel floor. What would make a map of their former paths useful?', 'It could show whether one river previously crossed the dry section and help trace which former reach now has a different outlet.'],
        ['Someone points to the misfit and says this reach is carrying the intercepted upstream flow. Where should that flow actually be traced?', 'Trace the captive upper reach as it turns at the elbow into the captor. The misfit is the smaller river left along the old lower route.'],
        ['A diversion sketch shows a sharp turn but the bed stays level at that point. Why would a waterfall label there require more evidence?', 'The elbow marks a change in direction. A knickpoint waterfall would also require a steep drop along the new route.'],
        ['One survey records stronger channel erosion in the captor but omits the losing river. What would make the survey a comparison of both streams?', 'Record conditions in the remnant too, including its lower discharge and whether deposition has become more important as erosion weakens.'],
        ['Before capture both stations read 24 units of discharge. The captor later reads 38 and the old remnant reads 10. How large are the two changes, and what makes them consistent with the diagram?', 'The captor gains 14 units and the remnant loses 14. Opposite changes fit a transfer from the former river to the captor.'],
        ['A team takes velocity readings once in flood and once in low flow. What should it consider before using the difference as evidence of a capture effect?', 'Check whether the readings were taken under comparable conditions. A difference between a flood and a low-flow period by itself does not isolate capture.'],
        ['A new map shows a broader bend in the captor. Which other measurement would let you evaluate the separate claim that the river carries more sediment?', 'Compare sediment transported past a representative section before and after the diversion. A wider bend does not measure transported material.'],
        ['A school draws a boundary map to explain why districts sharing the old river now have different water prospects. What change should it mark?', 'Show where flow formerly feeding the losing valley is now diverted to the captor, and mark the communities on each side of that divide.'],
        ['A captured-side village is considering relocation. Which evidence would help decide whether adaptation could still support staying?', 'Compare the remaining domestic water supply with residents’ needs and check what supply the village could maintain if it adapted.'],
        ['A farmer sees more water available at a river intake but some soil has washed off the field. How should the two observations appear in an impact report?', 'Record a potential irrigation benefit at the intake and a separate soil erosion cost on the farm.'],
        ['Describe a seasonal comparison that could test whether farms near the lower captured stream have become more dependent on rain.', 'Compare how farms fare in wet and dry periods and record how much river water remains available for irrigation during each period.'],
        ['An outdoor guide wants to understand why trips declined in the losing valley. Which on-site checks could support or weaken a low-flow explanation?', 'Check water levels and the condition of the features visitors used to come for. Compare those records with earlier levels and trips if available.'],
        ['A report counts extra tourist activity as proof that the aquatic ecosystem has improved. What additional evidence should be gathered?', 'Record aquatic species and the condition of their habitats. Stronger flow can support activities while still disturbing some habitats.'],
        ['How could a two-column table compare the environmental costs in the two valleys without claiming that both were caused by weaker currents?', 'On the receiving side record possible disturbance from stronger currents. On the losing side record habitat loss or species decline associated with reduced water.'],
        ['A community report describes a change in discharge and one effect on bridges. What would it need to add to cover the environmental part of the lesson’s answer structure?', 'Add a specific habitat or aquatic-life effect and explain how the change in flow could produce it.'],
        ['A block diagram shows two rock ridges beneath a sediment surface. Explain why the river can meet a ridge as the cover wears away even if the ridge has never risen.', 'The river’s original course crosses the cover above the buried ridge. Removing that cover exposes older rock directly below the inherited route.'],
        ['A superimposed drainage sketch shows the modern gorge crossing older rock. Where should you draw the former sediment surface and the first channel?', 'Put the former surface above the buried rock and draw the first channel across it in line with the later gorge.'],
        ['An antecedent example has a marked river line in the first block diagram. Which two changes should the second block show?', 'Show land rising into a barrier along the old route and the river cutting down through the barrier while retaining that route.'],
        ['In a simple model, land rises by 5 units during the same interval that its channel cuts down by 7. What does the 2-unit difference tell you about the pace of erosion?', 'Incision outpaces uplift by 2 units in that interval, consistent with the river keeping its route through the rising rock.'],
        ['A chronology lists older rock, younger cover, a river route, then erosion of the cover. Which event would have to be added after the river route for an antecedent explanation instead?', 'Add uplift that forms a barrier after the river is established, with the river cutting through as the land rises.'],
        ['How could two models show the same present-day gorge but opposite age relationships between the river course and the structure it crosses?', 'In a superimposed model the buried structure is older than the route on the cover. In an antecedent model the route is older than the barrier formed by later uplift.'],
        ['A valley report says its river crosses a mountain, then jumps straight to an explanation. Write one sentence describing the feature and a second that identifies what still needs to be learned about its history.', 'For example, the river follows a gorge through the mountain instead of flowing around it. The history of the route and barrier must be established before choosing a drainage explanation.'],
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
            multipleChoice: spinChoice.map(toChoice).map(({q, options, a}) => ({q, options, a: options[a]})),
            trueFalse: trueFalse.map(([q, isTrue, exp]) => ({q, options: ['True', 'False'], a: isTrue ? 'True' : 'False', exp})),
        },
        memory: {},
        memoryTitles: {},
        drag: {},
        dragTitles: {},
        snake: {},
        snakeTitles: {},
        millionaire: millionaire.map(toChoice),
        jeopardy: jeopardy.map(([q, a]) => ({q, a})),
    };

    sections.forEach(({title, memory, drag, snake}, index) => {
        const number = index + 1;
        content.memoryTitles['topic' + number] = title;
        content.memory['topic' + number] = memory.flatMap(([term, meaning], pair) => [
            {id: pair + 1, text: term}, {id: pair + 1, text: meaning},
        ]);
        content.dragTitles['unit' + number] = title;
        content.drag['unit' + number] = drag.map(([item, match]) => ({item, match}));
        content.snakeTitles['game' + number] = title;
        content.snake['game' + number] = snake.map(toChoice);
    });

    return content;
})();
