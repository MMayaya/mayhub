'use strict';

// Based on Features of Erosion & Deposition.pdf, including its river landform diagrams.
window.MayGrade9Term3ErosionDeposition = (() => {
    const definitions = [
        ['Meander', 'A river bend of the kind found in the middle and lower course.'],
        ['Lateral erosion', 'Sideways wearing away of a riverbank.'],
        ['Outer bend', 'The outside of a river curve, where erosion takes place.'],
        ['Inner bend', 'The inside of a river curve, where sediment builds up.'],
        ['Point bar', 'A sediment deposit on the inside of a meander.'],
        ['Undercut bank', 'A bank whose base has been worn away by the river.'],
        ['Meander neck', 'The narrow strip of land between two nearby reaches of a river loop.'],
        ['Cut-off', 'The formation of a shorter route through the neck of a meander.'],
        ['Abandoned meander', 'A former bend the river bypasses after taking a new route.'],
        ['Oxbow lake', 'A separate, often crescent-shaped lake left by a cut-off meander.'],
        ['Flooding', 'The overflow of river water onto land beside its normal channel.'],
        ['Natural levee', 'A raised riverbank built as floods deposit silt near the channel.'],
        ['Floodplain', 'Low, relatively flat land beside a river that can be covered by floodwater.'],
        ['River terrace', 'A raised, step-like surface beside the river valley, above the present floodplain.'],
        ['Sediment', 'Loose material that a river can carry and leave behind.'],
        ['Silt', 'Fine material that can build up in natural levees and at river mouths.'],
        ['River mouth', 'The place where a river enters a larger body of water.'],
        ['Delta', 'New land formed by the buildup of sediment at a river mouth.'],
        ['Distributary', 'A channel that branches away from the main river across a delta.'],
        ['Deposition', 'The dropping and buildup of material that water was carrying.']
    ];

    const terms = [
        ['Middle and lower course', 'Which two parts of a river are associated with meanders in the lesson?'],
        ['Sideways', 'In what direction does lateral erosion change the position of a bank?'],
        ['Base of the bank', 'Which part of an undercut bank has been worn away from underneath?'],
        ['Alternating bends', 'What pattern results when a channel turns left, then right, then left again?'],
        ['Heavy rainfall', 'What weather condition can increase flow enough for the river to take a shortcut across a loop?'],
        ['Both ends of the loop', 'Which connections must be closed off for a bypassed bend to become a separate lake?'],
        ['A straighter route', 'How does the new route through the neck compare with the winding path around the loop?'],
        ['Crescent', 'What shape does a detached lake inherit from the curve of its former bend?'],
        ['An old river course', 'What earlier feature can be traced by following the arc of an oxbow lake?'],
        ['Main channel', 'What do we call the continuous route that carries the river past a separated loop?'],
        ['Repeated flooding', 'What recurring event gradually adds fresh layers to the raised banks beside a river?'],
        ['Over the banks', 'Where does floodwater pass before leaving material outside the usual channel?'],
        ['Higher', 'Is the top of a natural levee higher or lower than the adjoining floodplain?'],
        ['Flood protection', 'What service can a raised riverbank provide to the land behind it during a later overflow?'],
        ['Slowing down', 'What happens to the river’s speed where it enters a body of water and begins dropping its load?'],
        ['Sediment removal by the sea', 'What process subtracts material from a delta’s sediment supply?'],
        ['More deposited than removed', 'What must be true of the two sediment rates for new land to build up at the mouth?'],
        ['Net loss', 'What is the overall result when 9 units of sediment are removed from a mouth and only 4 are deposited?'],
        ['Net gain of 6 units', 'A river deposits 15 units of silt at its mouth and the sea takes away 9. What is the net change?'],
        ['Downstream', 'Do the branches that leave the main river at a delta carry water upstream or downstream towards the larger body of water?']
    ];

    const spinChoice = [
        ['Which pairing shows how two banks change at one bend?', 'The outside loses material and the inside gains it', 'The outside gains material and the inside loses it', 'Both sides only lose material', 'Both sides only gain material'],
        ['A channel curves one way, then the other. Where is the eroding side on the second bend?', 'On the outside of the second curve', 'On whichever bank eroded first, regardless of the next curve', 'On the inside of the second curve', 'At the river mouth only'],
        ['Which observation suggests a bend is approaching a cut-off?', 'Two parts of the loop almost meet across a narrow strip of land', 'A sediment ridge runs parallel to the bank', 'Water spreads into many branches at the river mouth', 'The old loop is already dry and far from the main river'],
        ['Which sequence could produce a separate lake?', 'A river cuts across a bend’s neck, then leaves the old loop behind', 'A bank rises, then all river flow stops at the bank', 'A river enters the sea, then silt becomes a terrace', 'A deposit grows, then a tributary merges with it'],
        ['A curved body of water still carries the main river flow. How should it be labelled at this stage?', 'A meander', 'A separate oxbow lake', 'A natural levee', 'A delta'],
        ['What does a dry strip separating the main river from a curved lake tell you?', 'The river now follows a different path', 'The lake is still the main route', 'The river necessarily enters the sea here', 'Floodwater has never crossed the bank'],
        ['Where would successive floods need to leave silt to form a natural levee?', 'Close to the edge of the river', 'Only on a terrace far from the river', 'On the bed of the sea', 'Inside a lake completely separate from the river'],
        ['Why can a raised bank protect nearby land?', 'It stands between river water and the lower floodplain', 'It draws the sea farther from the mouth', 'It stops erosion at every outer bend', 'It opens the ends of former loops'],
        ['A locality experiences one overflow and a thin silt layer remains. What further change best fits levee formation?', 'More floods add layers near the same bank', 'The river cuts a shortcut through the nearest bend', 'The tide removes coastal sediment', 'A branching channel flows towards the river source'],
        ['Which cross-section would show the position of a river terrace?', 'A step above the low floodplain at the valley side', 'A sediment tongue on the inside of a curve', 'A separate lake in a former channel', 'A split into several channels at the sea'],
        ['Which pair of features gives evidence of sediment settling in different settings?', 'An inner-bend point bar and a delta at the mouth', 'An eroding outer bank and a shrinking neck', 'A cut-off channel and an undercut bank', 'Two outer banks losing material'],
        ['A river meets a larger body of water, slows and drops silt. Where is this taking place?', 'At the mouth', 'At the upstream source', 'On a terrace on the valley side', 'On the outside of every bend'],
        ['Which pair of rates would leave the least sediment at the coast?', 'Six deposited and ten removed', 'Ten deposited and six removed', 'Ten deposited and zero removed', 'Six deposited and two removed'],
        ['If there is no change in the deposit despite ongoing deposition, what could explain it?', 'The sea removes as much sediment as the river deposits', 'No sea removal is possible where deposition occurs', 'The river deposits twice as much as the sea takes away', 'The whole mouth has turned into a floodplain'],
        ['What separates distributaries from a series of bends in one channel?', 'Distributaries split into separate outgoing channels', 'Distributaries are only curves in the same water route', 'Distributaries are dry ridges of flood silt', 'Distributaries are always closed lakes'],
        ['Which feature is an elevated land barrier rather than a water body?', 'A natural levee', 'An oxbow lake', 'The main channel', 'A distributary'],
        ['Which change best shows erosion actively cutting a new route?', 'A river wears through the land between two stretches of the same loop', 'Fine sediment adds height to a flood bank', 'The sea gains silt from a river mouth', 'A bar grows within an inner curve'],
        ['A traveller follows the river downstream from a winding reach to a delta. Which transition fits?', 'Active bends give way to branches spreading across deposits at the mouth', 'A raised flood bank becomes a detached crescent lake at every turn', 'Fresh silt at the mouth makes the river flow toward its source', 'All bends become dry terraces as the mouth approaches'],
        ['If a flood deposits silt on the bank and a fast flow cuts a loop’s neck, what is illustrated?', 'Deposition and erosion can shape different parts of a river at the same time', 'A flood can only wear material away', 'The river has stopped working as a transporting medium', 'Raised banks and cut-off lakes form only at the sea'],
        ['Why is a crescent shape alone insufficient to identify an oxbow lake?', 'A bend still joined to the flowing river can also be curved', 'Meanders are always straight', 'A natural levee is always filled with water', 'All detached bodies of water form at a river mouth']
    ];

    const trueFalse = [
        ['The outer part of a bend is defined by the curve, so it can be on different sides at different bends.', true, 'The growing and eroding sides follow the geometry of each bend.'],
        ['Lateral erosion means wearing the riverbed vertically downwards.', false, 'It describes sideways erosion into a bank.'],
        ['A point bar can be present while the river still flows around the bend.', true, 'Sediment can build up on the inside of an active bend.'],
        ['If a river has changed course through a neck, its old curve must still carry the main flow.', false, 'The new route can bypass the former loop.'],
        ['A former loop can remain water-filled after the river’s main route changes.', true, 'A separated water-filled loop can form an oxbow lake.'],
        ['The lesson places the formation of an oxbow lake at the point where the river first meets the sea.', false, 'The lake is left when a bend is cut off from the river.'],
        ['Deposits from more than one flood can contribute to the same natural levee.', true, 'Repeated overflows allow silt to accumulate.'],
        ['A natural levee forms when successive floods remove sediment from a bank without adding any.', false, 'Its height increases because floodwater deposits material near the bank.'],
        ['A terrace and a floodplain in the same valley can sit at different heights.', true, 'A terrace is a higher step beside the lower floodplain.'],
        ['A levee guarantees that the lower floodplain can never flood.', false, 'A raised bank provides natural protection. That protection is not absolute.'],
        ['The floodplain is part of the land beside the river rather than a branch of the river.', true, 'A branch is a channel. A floodplain is comparatively low land.'],
        ['Natural levees and deltas must always form at the same part of the river.', false, 'Levees develop beside banks. Deltas develop at the mouth.'],
        ['A river can continue flowing through branches even where its sediment has created new land.', true, 'Distributaries spread across the delta.'],
        ['Distributaries carry water into the main river from separate valleys upstream.', false, 'They branch out from the main river towards the larger body of water.'],
        ['A river can slow and deposit material as it enters a more open body of water.', true, 'This allows silt to accumulate if enough of it remains at the mouth.'],
        ['If the sea removes nine units and the river deposits seven, the deposit gains two units.', false, 'The deposit loses two units overall.'],
        ['Matching rates of deposition and removal can leave the total amount of sediment unchanged.', true, 'Additions and losses balance each other.'],
        ['More sediment arriving at a mouth guarantees growth even if the sea removes a greater amount.', false, 'The amount deposited must exceed the amount removed for net buildup.'],
        ['If the same river transports material cut from one bank and later drops some at its mouth, it has both eroded and deposited sediment.', true, 'Erosion supplies material and deposition leaves it in a different place.'],
        ['Sediment at the mouth can only accumulate if the river first forms an oxbow lake.', false, 'Delta buildup depends on the balance between deposition and removal at the mouth.']
    ];

    const sections = [
        {
            title: 'Meanders and Riverbanks',
            memory: [
                ['Meander', 'A bend that forms part of the river’s route'],
                ['Lateral erosion', 'Sideways wearing away of a riverbank'],
                ['Undercut bank', 'A bank worn away underneath'],
                ['Point bar', 'Sediment collected inside a river curve'],
                ['Outer bank', 'The bank around the outside of the turn'],
                ['Inner bank', 'The bank the river curves around on the inside'],
                ['Middle course', 'One of the two river sections associated with meanders, before the lower course'],
                ['Lower course', 'The downstream river section, which can also have meanders']
            ],
            drag: [
                ['Outer bend retreat', 'The curve’s outside edge moves as material is removed.'],
                ['Inner bend buildup', 'A growing bar takes up part of the inside of the curve.'],
                ['Lateral change', 'The banks shift sideways while flow continues downstream.'],
                ['Active meander', 'River water is still passing around the loop.']
            ],
            snake: [
                ['Which feature develops within a curve while the main river still uses that bend?', 'A point bar', 'A detached oxbow lake', 'A delta at the mouth', 'A terrace above the floodplain'],
                ['A bank is cut back but the riverbed at that point has not grown deeper. Which word describes the direction of cutting?', 'Lateral', 'Vertical', 'Upstream', 'Downward'],
                ['A meander’s outer edge loses more material over time. What happens to that bank’s position?', 'It retreats away from the channel', 'It grows into the channel', 'It stays fixed because the river is winding', 'It turns into a lake at the mouth'],
                ['What can happen on the opposite bank while a river undercuts one edge of a bend?', 'Sediment can collect on the inside of the bend', 'The opposite bank must undercut at the same rate', 'The opposite bank must rise above every terrace', 'A delta must form on the opposite bank'],
                ['Where is an exposed, undercut face most likely to be found in a meander?', 'On the outer side of the curve', 'At the top of an inner sediment bar', 'Across the quiet centre of an oxbow lake', 'At the far end of a distributary'],
                ['Why is an active river bend still one channel even though its two banks change differently?', 'The river continues to flow between the two banks around the curve', 'Each bank carries a separate outgoing branch', 'The river stops flowing at the inner bank', 'The banks divide it into an isolated lake'],
                ['How would a series of river bends appear from directly overhead?', 'The channel would wind across the valley floor', 'The channel would become a single raised ridge', 'The valley side would be one continuous lake', 'The river would consist only of straight channels entering the sea']
            ]
        },
        {
            title: 'Oxbow Lake Formation',
            memory: [
                ['Meander neck', 'Narrow strip separating two parts of the same loop'],
                ['Heavy rainfall', 'A possible trigger for a shortcut through the neck'],
                ['Cut-off', 'The change when a river breaks through that strip'],
                ['New channel', 'The more direct route that carries the river after the break'],
                ['Abandoned loop', 'The earlier route once the river bypasses it'],
                ['Oxbow lake', 'The water body separated from the active river'],
                ['Crescent shape', 'The curved outline preserved from the old loop'],
                ['Former river course', 'What the outline helps locate after the channel has shifted']
            ],
            drag: [
                ['Before the breach', 'Water still follows the long bend around the narrow neck.'],
                ['During the breach', 'The flow cuts a passage through the land between nearby stretches.'],
                ['After the shortcut', 'The main river uses the new passage instead of going around the loop.'],
                ['Separated stage', 'Water remains in the old curved channel as an independent lake.']
            ],
            snake: [
                ['What obstruction must be worn through before a river takes the shorter path across a loop?', 'The narrow land at its neck', 'The ridge marking a terrace', 'The full floodplain width', 'The already separated lake'],
                ['A river moves straight past a curved lake. What happened to the longer route?', 'It became a former channel', 'It became the only route to the sea', 'It became a raised natural levee', 'It gained all the main river flow'],
                ['Which two features could lie side by side after the cut-off?', 'A straightened active channel and a detached curved lake', 'A dry river mouth and two natural levees forming a circle', 'Two active rivers that have never shared a course', 'A terrace and a delta both made by the same neck closing'],
                ['What if a period of heavy rain passes but the narrow neck is still intact?', 'An oxbow lake has not formed by a neck cut-off there', 'Rainfall alone is enough to separate the bend', 'The bend must now be a delta', 'Any nearby silt ridge becomes a lake'],
                ['Which line would you follow to map the earlier route after the lake is separate?', 'Around the former loop', 'Straight across the new shortcut only', 'Along the top of the nearest levee', 'Out through the longest distributary'],
                ['Which part of the oxbow formation sequence involves erosion rather than water simply remaining in the loop?', 'Cutting a passage through the neck', 'Water remaining in the bypassed channel', 'The old lake retaining its curved shape', 'Labelling the new and old channels'],
                ['Is an oxbow lake made from a newly deposited mound or a former part of the channel?', 'It occupies a former part of the channel', 'It occupies the top of a new mound', 'It has to lie on a raised terrace', 'It forms by branching at the sea']
            ]
        },
        {
            title: 'Natural Levees and Floodplains',
            memory: [
                ['River overflow', 'Water crosses the normal edge of the channel'],
                ['Silt', 'Fine material left by floodwater'],
                ['Natural levee', 'A ridge that grows beside the river as silt builds up'],
                ['Repeated flooding', 'Several events that can add layers to the same bank'],
                ['Floodplain', 'The low flat land next to the river'],
                ['Terrace', 'A raised step on the valley side'],
                ['Height above the floodplain', 'How the raised bank forms a natural barrier'],
                ['Some flood protection', 'A benefit associated with the raised river edge']
            ],
            drag: [
                ['Normal channel edge', 'The place floodwater crosses when the river overflows.'],
                ['Flood deposit', 'Material left by the overflowing water near the channel.'],
                ['Growth in bank height', 'The result of fresh layers collecting over successive floods.'],
                ['Open floodplain', 'The lower land behind the raised bank.']
            ],
            snake: [
                ['Which feature’s material is supplied by floods reaching beyond the main channel?', 'A natural levee', 'An undercut bank', 'An oxbow lake’s water', 'The narrow strip at a meander neck'],
                ['Which lies between flowing water and the lower land behind the bank?', 'The raised levee beside the river', 'The far end of a distributary', 'The centre of an isolated oxbow lake', 'The sea into which the river flows'],
                ['After successive floods, which site would most clearly show the near-bank silt buildup described?', 'A ridge lining the river edge', 'The bottom of a hole under the outer bank', 'The end of an offshore channel', 'The upper step farthest from the river'],
                ['Why is a raised bank built by natural flooding different from a bank cut into by flow?', 'One records sediment being added and the other records material being removed', 'Both can only form when material is removed', 'Both have to lie at the mouth', 'Neither is affected by river water'],
                ['Can an existing levee grow even if a river keeps its current course?', 'Yes, fresh sediment can be left by overflows', 'No, the main river must form a detour through a neck', 'No, the sea first has to remove the entire bank', 'Yes, but only if both ends of a lake open'],
                ['How would you tell a terrace from the low floodplain beside it?', 'The terrace is a raised step', 'The terrace is the lowest flat land by the channel', 'The terrace is a new branch splitting off at the mouth', 'The terrace is a separate curved lake'],
                ['What would prevent floods from adding to a levee even if they continue occurring?', 'The floodwater leaves no additional material near the bank', 'The floodwater leaves a fresh silt layer each time', 'The sediment is deposited beside the same riverbank', 'The raised edge receives an extra deposit']
            ]
        },
        {
            title: 'Deltas and Distributaries',
            memory: [
                ['River mouth', 'Where the river enters a larger body of water'],
                ['Slower flow', 'A change that helps the river drop sediment at its mouth'],
                ['Delta', 'New land built from river sediment at the mouth'],
                ['Distributaries', 'Branches leading away from the main river through the delta'],
                ['Net accumulation', 'More material is deposited than removed'],
                ['Balanced rates', 'Deposition and removal are equal overall'],
                ['Net loss', 'More material is removed than deposited'],
                ['Sediment supply', 'Material carried by the river that may be left at its mouth']
            ],
            drag: [
                ['River reaches open water', 'The change in setting where the flow can slow and drop its load.'],
                ['River deposits more than the sea removes', 'Some sediment remains and contributes to new land.'],
                ['Sea removes more than the river deposits', 'There is less material overall.'],
                ['Water divides across the deposit', 'Outgoing channels branch away from the main river.']
            ],
            snake: [
                ['At what point in the river’s route does the flow slow and leave the material that builds a delta?', 'Where it enters a larger body of water', 'Where an outer bank is undercut', 'Where a terrace rises above a valley', 'Where a neck first starts narrowing'],
                ['A river leaves 5 units at its mouth and the sea removes none. How many accumulate?', '5 units', '0 units', '2 units', '10 units'],
                ['Which two settings can both receive river deposits without sharing the same landform?', 'Beside the channel during floods and at the mouth as flow slows', 'Only at the two ends of an abandoned lake', 'Only on eroding banks along active curves', 'Only where a neck is being cut through'],
                ['When a delta has several channels, what does that tell you about the path of the water?', 'It has more than one route through the deposits', 'It all stops at the first patch of silt', 'It runs back to the river’s source in each branch', 'It has changed into standing water in every branch'],
                ['The same amount is left at the mouth in two years, but more is removed in the second. How much material is retained in the second year?', 'Less than in the first year', 'Exactly the same', 'More than in the first year', 'Twice as much as in the first year'],
                ['What distinguishes silt in a delta from silt still being carried towards the coast?', 'The delta material has settled at the mouth', 'It has never been carried by the river', 'It must still be moving at full speed', 'It is water inside a cut-off bend'],
                ['At a delta, several branches flow towards the sea. Which place do they split away from?', 'The main river channel', 'An isolated oxbow lake', 'The upper step of a terrace', 'The top of a natural levee']
            ]
        }
    ];

    const millionaire = [
        ['Why can a river bend change shape without the whole river changing direction?', 'Erosion and deposition alter its opposite banks locally', 'The sea removes the bend at the mouth', 'Its banks can change only if a lake fills', 'A terrace must first block it', 'Focus on the two banks of one curve.'],
        ['How can a meander’s inside and outside both move in the same direction across the valley floor?', 'The outside retreats and deposits extend the inside towards the old channel', 'Both banks are worn back equally', 'Both banks double in height without shifting', 'The sea draws both banks upstream', 'Combine retreat on one bank with growth on the opposite bank.'],
        ['If a gardener marks an outside bank before the river cuts into it, where could that old bank line be after erosion?', 'Inside the widened part of the channel', 'At the top of a more distant terrace', 'On the inside of a new delta branch', 'In the sea regardless of how far upstream the bend lies', 'Picture water occupying ground that previously belonged to the bank.'],
        ['A channel runs north before turning east. What should you identify before deciding which side will erode?', 'Which bank lies on the outside of that particular turn', 'Whether north is at the top of the map', 'Which bank is consistently on the left throughout the river', 'Which side is nearest the sea on a world map', 'The label depends on the shape of the turn.'],
        ['Which comparison distinguishes a bank deposit from bank erosion during a field visit?', 'A bar adds material to an inner bend, while an undercut face shows material lost outside', 'Both reveal that sediment has built up equally', 'A bar is always on a terrace, while an undercut face is offshore', 'Both show that the main river has stopped', 'Find a sign of buildup and a sign of loss.'],
        ['What makes a shortcut possible as a loop bends back on itself?', 'Two parts of the channel come close together with only a narrow neck between them', 'The water has farther to go across the neck than around the loop', 'Both banks rise to the height of the terraces', 'All sediment stops arriving at the mouth', 'Compare the distance across the neck with the distance around the loop.'],
        ['What single observation would rule out an isolated oxbow lake at the site of a loop?', 'The full main flow still follows the loop', 'The outline curves like a crescent', 'There is silt near the bend', 'The loop sits next to a flat floodplain', 'Ask whether the loop remains the river’s route.'],
        ['Why would a tracing of an oxbow lake’s outline fail to show the river’s current main route?', 'The lake preserves the older curve, while the river now follows a shorter passage', 'The lake forms where the river has always followed a straight line', 'The lake shows only the valley terrace', 'The lake carries all the new flow to the sea', 'The lake and the shortcut represent two different routes.'],
        ['A shortcut has opened, but water can still flow through the old loop and back into the river. Which step is still missing?', 'The loop becoming separated from the main channel', 'The river first curving back on itself', 'The neck first being breached', 'The nearby valley gaining an outside bank', 'A bypassed route is not yet a separate lake.'],
        ['What is the difference between the trigger and the physical change that creates a cut-off?', 'Heavy rain can trigger it, and erosion through the neck opens the new channel', 'A new lake causes heavy rain, which piles up silt at the mouth', 'Deposits on a levee cause rain to fall across the whole river', 'Sea removal triggers it, and terraces form across the lake', 'Separate the weather event from the action the river performs.'],
        ['Where would a surveyor look for the old curve after the main river straightens across a neck?', 'Beside the new main route, rather than along the shortcut itself', 'Only to the seaward side of the delta', 'Entirely within the new shortcut', 'Along the highest terrace in the valley', 'The earlier path still lies around the bypassed loop.'],
        ['Why can an oxbow be evidence of both a new and an old river route?', 'Its separation shows the main flow moved away, while its shape records the earlier bend', 'It proves the main channel never moved', 'It marks two outgoing branches at a delta', 'It forms only when the current levee is raised above all terraces', 'The lake records what the river used to do.'],
        ['Floodwater leaves material beside a bank but the channel does not switch course. What process is demonstrated?', 'Deposition outside the active channel', 'Formation of a cut-off by lateral erosion', 'The sea removing a delta', 'A branch becoming an abandoned loop', 'Look at what the water leaves behind.'],
        ['What separates a natural levee from land that merely happens to be higher beside a river?', 'Repeated flood deposits formed the bank along the channel', 'Being above water on any one day proves it', 'All higher ground is built by flood silt', 'Both require the sea to move farther away', 'Use its origin and position.'],
        ['A silt ridge forms along a channel and a step stands farther back on the valley side. Which is the natural levee?', 'The silt ridge beside the channel', 'The higher step farther from the channel', 'Both features automatically count as natural levees', 'Neither because all flood deposits must lie at the mouth', 'The position of flood deposits is the clue.'],
        ['Why can a riverbank built by earlier floods affect a later flood differently than the original low bank?', 'The river must rise higher to pass over the raised edge', 'The bank permanently stops the river from rising', 'Floodwater now travels to the source through distributaries', 'The sea cannot remove any silt anywhere downstream', 'Compare the heights the water would have to cross.'],
        ['If a flood leaves the same small layer beside a river three times, what does this show about levee growth?', 'Repeated small deposits can build a noticeably higher edge', 'It takes one flood with no sediment to build the entire levee', 'Every new flood must remove the previous layer', 'The ridge can only grow if the nearby bend is cut off', 'Think of what three thin layers do together.'],
        ['Which prediction is supported if water rises above the top of a natural levee?', 'It can reach the lower land beyond the bank', 'The lower land must remain dry', 'The ridge necessarily becomes an oxbow lake', 'The river first needs to enter the sea', 'A barrier only stands as high as its top.'],
        ['What clue distinguishes flood deposits from a point bar when both are near the river?', 'The flood deposits build a ridge above the floodplain, while the bar occupies an inner bend', 'Both must sit in the centre of a separate lake', 'Both only form at the mouths of outgoing branches', 'The flood deposits can only occur on the outer side that is losing material', 'Compare their positions relative to the channel.'],
        ['Where does the deposited silt become a delta rather than a levee?', 'At the mouth, where the river enters a larger body of water', 'At a riverbank after every overflow', 'On the outside of a bend that is being undercut', 'At the point where the river cuts through a neck', 'Choose the setting where a landform grows at the end of the river.'],
        ['If a river still carries silt at its mouth but does not slow enough to drop it there, what is missing?', 'Deposition at the mouth', 'The supply of water upstream', 'The ability of the river to bend', 'A detached old loop at the neck', 'Sediment needs to settle before it can build land.'],
        ['If the river supplies sediment but the sea carries off all that settles, why does the mouth fail to gain new land?', 'There is no sediment left to accumulate overall', 'The river has formed too many bends upstream', 'Silt can never settle anywhere near open water', 'Floodwater has raised the nearby terraces', 'Distinguish some deposition from a net buildup.'],
        ['A mouth receives 14 units of deposit and loses 9 in one month. Next month it receives 12 and loses 5. In which month does more stay behind?', 'The second month, with a gain of seven', 'The first month, with a gain of fourteen', 'Both months, with a gain of five each', 'Neither month gains any material', 'Subtract the amount removed in each month.'],
        ['The amount removed stays at 8 units. Deposition increases from 6 to 11 units. What changes?', 'The mouth goes from losing material to gaining it', 'The amount of land must stay unchanged in both periods', 'The mouth goes from gaining material to losing it', 'The sea changes its removal rate automatically to match the river', 'Compare both deposit amounts with eight.'],
        ['How many units must the sea remove for a river depositing 13 units to leave exactly 4 units behind?', '9 units', '4 units', '13 units', '17 units', 'What is thirteen minus four?'],
        ['Why can flow reach the sea even after sediment has built new land across a river mouth?', 'Distributaries can carry water through the deposit', 'The deposited silt always turns back into flowing water', 'The oxbow lake replaces the sea', 'The flow is diverted back through the terraces upstream', 'The river can split into outgoing channels.'],
        ['Which description separates a delta distributary from an ordinary incoming tributary?', 'At the delta the smaller channel leaves the main river', 'At the delta the smaller channel always joins the main river from a separate valley', 'Both terms mean a raised bank', 'Both refer to a cut-off loop that holds still water', 'Use the direction of branching relative to the main channel.'],
        ['A river begins to retain more silt at its mouth. Which feature would show that the deposits have become land?', 'A delta built around the outgoing channels', 'An outer bank worn away upstream', 'A neck newly cut through in the middle course', 'A crescent-shaped body of water beside a shortcut', 'Identify the landform made at a river mouth.'],
        ['What would you tell a learner who confuses a detached oxbow lake with the channels across a delta?', 'The lake is cut off from the flow, while the delta channels branch from it and still carry water', 'The lake and branches all stay equally connected to the main flow', 'The lake is a ridge and the branches are valley steps', 'Both can only form after the sea removes all the sediment', 'Compare their connection to the main river.'],
        ['Which set shows three different ways river processes reshape the landscape?', 'Outer-bank erosion changes a bend, flood deposits raise a bank, and mouth deposits build new land', 'Every river landform is a lake left at the end of a curve', 'Erosion alone builds both levees and deltas out of deposited silt', 'Sediment only builds river terraces and never changes banks or mouths', 'Include one result of material being removed and two results of it being added.']
    ];

    const jeopardy = [
        ['Name the two processes that usually work on opposite sides of a meander.', 'Lateral erosion wears away the outside bank and deposition adds material to the inside bank.'],
        ['A map shows sediment bars changing sides at successive bends. Explain why the same bank of the river need not have a bar along its entire length.', 'The inside of the bend moves from one side to the other as the direction of the curve changes. Point bars develop on the inside.'],
        ['What does the word lateral tell you about the way a meander grows across the valley floor?', 'Material is removed sideways from a bank rather than only downwards through the riverbed.'],
        ['After measurements of the same bend one year apart, one bank projects farther into the channel and the other is farther back. Identify each bank.', 'The projecting bank is the inner bank with deposition. The retreating bank is the outer bank affected by erosion.'],
        ['What is the difference between an undercut bank and a narrow meander neck?', 'An undercut bank has been eroded underneath. A neck is the strip of land separating two nearby reaches of the same loop.'],
        ['A river flows around a broad curve in its middle course. Which feature would show deposition within that curve rather than where floodwater leaves the channel?', 'A point bar at the inside of the bend.'],
        ['Where could a learner describe the river as meandering without claiming that the pattern is limited to a single course?', 'In the middle course and in the lower course.'],
        ['How does the narrowing of a neck make a complete change of route possible?', 'It reduces the width of land the river must cut through to join two close reaches directly.'],
        ['What would a map maker leave out by recording only the new channel after a cut-off?', 'The original curved route, which may still appear as a disconnected lake.'],
        ['What change must happen before a shortcut and a bypassed loop count as two separate water features?', 'The bypassed loop has to become disconnected from the active channel to form a separate lake.'],
        ['Give two physical clues you would look for to distinguish an oxbow lake from other isolated water bodies.', 'A curved or crescent outline like a former bend and a position beside a river that now takes a separate course.'],
        ['What can happen to the main flow and to the water in the loop when the river stops going around the bend?', 'The main flow uses a more direct channel, while water in the separated loop remains as a lake.'],
        ['Explain the difference between saying heavy rain can contribute to a cut-off and saying that heavy rain creates every oxbow lake automatically.', 'Heavy rain can trigger a change of route, but a neck still needs to be cut through and a former bend left separate.'],
        ['Suppose a river has two meander loops and it cuts through the neck of only one. Does this give evidence that both have become lakes?', 'No. Only the loop that was bypassed and became separated can form an oxbow lake.'],
        ['Arrange these observations in time: a detached lake, water flowing around a loop and water cutting across the neck.', 'Flow around the loop comes first, then the river cuts through the neck, and the separated lake is left afterwards.'],
        ['Name one way the land bordering a natural levee differs from the top of the levee itself.', 'The floodplain is relatively flat and lower, whereas the levee is a raised bank close to the river.'],
        ['Why is a fresh strip of silt after flooding useful evidence even if no high levee is present yet?', 'It shows where a later levee could start to grow if subsequent floods leave more material there.'],
        ['Describe how a natural levee records repeated events instead of necessarily recording one flood.', 'Each overflow can leave another layer near the bank. Layers accumulating over time give the bank extra height.'],
        ['If you walked from the channel across a natural levee and onto the floodplain, how would your height change?', 'You would climb the raised riverbank and then descend onto the lower floodplain.'],
        ['What evidence would show that a bank offers some protection without proving the entire floodplain can never be flooded?', 'The raised edge stands above the low land, but a flood that reaches higher than that edge can still spill over.'],
        ['A natural levee and a terrace are both elevated relative to the floodplain. Which is the ridge by the river, and which is the step at the valley side?', 'The natural levee lies beside the channel. The terrace is the higher, step-like surface along the side of the valley.'],
        ['Why would a natural levee lose height if repeated floods took away more material than they added?', 'A levee is built by accumulation. Net removal would take away part of the bank instead.'],
        ['Sediment from a flood is found close to the river, and other deposits are found where it meets the sea. How can you tell which location supports delta growth?', 'Delta growth takes place where river deposits at the mouth are retained. Flood deposits close to the riverbank can build a levee.'],
        ['Explain how reaching a larger body of water changes the fate of some of the material a river carries.', 'The river can slow down, allowing sediment it carried to settle at the mouth.'],
        ['Which two opposing processes determine whether sediment remains available to build land at a coastal river mouth?', 'Deposition by the river and removal by the sea.'],
        ['If a mouth has a gain of 4 units in the first period and a loss of 1 in the second, what is the overall change?', 'A gain of 3 units across the two periods.'],
        ['A river deposits 6 units per week. What condition on the sea’s removal rate allows sediment to build up?', 'The sea must remove less than 6 units per week.'],
        ['Two mouths each retain 4 units overall, but one has more sediment deposited. What must be different about removal there?', 'More must also be removed there. Both mouths have the same difference between deposition and removal.'],
        ['Can the rate at which the sea removes material change the amount retained even if the river leaves the same amount each year?', 'Yes. Greater removal leaves less behind and lower removal allows more to accumulate.'],
        ['Which shows evidence of stronger net deposition: 7 units added and 1 taken away, or 15 added and 12 taken away? Explain.', 'The first has the higher net gain. It retains 6 units, compared with 3 units in the second case.'],
        ['What can branching near the coast reveal about the flow even though land has grown across part of the mouth?', 'The river still reaches the larger body of water by dividing into distributaries through the deposits.'],
        ['How would you distinguish a winding line from a branching pattern when describing the paths of water in this lesson?', 'A winding line traces one channel with bends. A branching pattern shows the main channel dividing into several outward routes at a delta.'],
        ['Two rivers reach the coast. One leaves a net deposit, while the other carries its load straight out to sea. Which has the conditions for a delta to build at its mouth?', 'The first river has those conditions because its sediment remains at the mouth.'],
        ['Which sides or sites would you visit to find evidence of each of these: lateral erosion, point bar deposition, and delta deposition?', 'An outer river bend, an inner river bend and the river mouth, respectively.'],
        ['How does an undercut bank show a different process from a land surface extending into open water at a river mouth?', 'Material has been worn away from the outer bank, while sediment has accumulated at the mouth.'],
        ['Give an example of a river feature formed by an old route being left behind and one formed by adding new material during floods.', 'An oxbow lake comes from a cut-off route. A natural levee is built by flood deposits.'],
        ['Which development would change the course of the river more directly: building a levee beside the channel or cutting through a loop’s neck? Explain.', 'Cutting through the neck directly gives the river a new route. Levee growth raises the banks of the existing route.'],
        ['What is the construction role of sediment in a levee and a delta, and how do the settings differ?', 'It raises a riverbank during repeated floods and builds land at the river mouth as the river slows and leaves more material than is removed.'],
        ['An aerial survey records a curve connected on both ends, a separate crescent and a set of smaller channels leading out to sea. Identify the three features.', 'A meander, an oxbow lake and distributaries across a delta.'],
        ['How can one river valley show an earlier river route, new land at the coast and past high-water events?', 'A cut-off lake can preserve the former route, a delta records net deposition at the coast, and levees record repeated flood deposits.']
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
