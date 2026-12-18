window.MayGrade11Term2InclinedStrata = (() => {
    const definitions = [
        ['Inclined rock strata', 'Rock beds that have been tilted from their original horizontal position.'],
        ['Dip angle', 'The angle at which a rock bed slopes down from the horizontal.'],
        ['Dip direction', 'The direction in which a tilted bed slopes down.'],
        ['Asymmetrical ridge', 'A ridge with two sides that differ in steepness or profile.'],
        ['Dip slope', 'The ridge slope that follows the downward inclination of a resistant rock bed.'],
        ['Scarp slope', 'The steeper face on the opposite side of the ridge in the lesson’s model.'],
        ['Cuesta', 'An asymmetrical ridge with a gentle dip slope, given as 10°–25° in the lesson.'],
        ['Homoclinal ridge', 'A general name for these asymmetrical ridges and the specific class with a 25°–45° dip slope.'],
        ['Hogsback', 'An asymmetrical ridge with a dip slope steeper than 45°.'],
        ['Volcanic intrusion', 'The entry of magma into existing rock underground, where it can push the surrounding beds upward.'],
        ['Folding', 'Bending of rock layers under tectonic forces.'],
        ['Faulting', 'Breaking of rock accompanied by displacement along the break.'],
        ['Scarp retreat', 'Backward erosion of the steep scarp face.'],
        ['Homoclinal shifting', 'The change in a ridge’s position in the direction of dip as its scarp retreats.'],
        ['Lopolith', 'The intrusion linked to downward sagging of beds in the basin model.'],
        ['Laccolith', 'An intrusion that can lift and arch the overlying beds in the dome model.'],
        ['Batholith', 'A large intrusive body listed as another possible cause of uplift in the dome model.'],
        ['Cuesta basin', 'Circular ridges formed by erosion of sagged beds, with dip slopes facing the centre.'],
        ['Cuesta dome', 'Circular ridges formed by erosion of uplifted beds, with dip slopes facing away from the centre.'],
        ['Differential weathering', 'The breakdown of softer rock faster than adjacent harder rock under comparable conditions.']
    ];

    const terms = [
        ['Horizontal', 'What was the original position of the beds before the tilting described on the causes slide?'],
        ['Weight of deposited sediments', 'Which listed cause of tilting adds a load on top of the existing beds?'],
        ['Magma', 'What material forces rock upward in the volcanic intrusion explanation?'],
        ['Tectonic movement', 'What broad cause connects folding and faulting in the source’s list?'],
        ['Alternating hard and soft layers', 'Which arrangement of contrasting beds does the source use to explain asymmetrical ridges?'],
        ['Quartzite', 'Which resistant rock is labelled in the diagram comparing the three ridge profiles?'],
        ['Shale', 'Which softer rock is labelled underneath the resistant quartzite in the comparison diagram?'],
        ['Erosion', 'Which process reshapes tilted beds into a ridge and later wears the scarp backward?'],
        ['10°', 'What is the lower limit printed for the cuesta’s dip range?'],
        ['Variable dip angles', 'What description does the recap give for dip angles in both circular landforms?'],
        ['45°', 'Which value is the upper limit in the precise homoclinal ridge range and the threshold that a hogsback has to exceed?'],
        ['Umbrella term', 'What phrase from the recap describes the broader use of the name homoclinal ridge?'],
        ['Steep and narrow', 'What two-word description is given to a hogsback in the recap notes?'],
        ['Water', 'What agent in the homoclinal shifting drawing wears away softer material beneath the resistant layer?'],
        ['Collapse of resistant rock', 'What happens to the hard edge shown just above the softer material that water wears away in the shifting diagram?'],
        ['Ridge width', 'Which dimension measured across the ridge decreases as it narrows during shifting?'],
        ['Ridge height', 'Which dimension measured vertically decreases as the ridge becomes lower over time?'],
        ['Bushveld Igneous Complex', 'Which named example does the lesson give for a cuesta basin?'],
        ['Sagging', 'What downward change in the beds produces the bowl-like shape in the basin explanation?'],
        ['Uplift', 'What upward change in the beds precedes their outward tilt in the dome explanation?']
    ];

    const spinChoice = [
        ['Which change in a section would show that an originally horizontal bed has become inclined?', 'Its two ends now lie at different elevations', 'All of it rose equally and stayed level', 'Its surface changed colour but stayed level', 'A scale bar was drawn beside a level bed'],
        ['Which sequence follows the lesson from flat beds to an asymmetrical ridge?', 'Bed tilting followed by erosion of hard and soft layers', 'Ridge erosion followed by deposition of the original beds', 'Erosion of one uniform layer followed by a return to flat ground', 'Ridge growth through a change to the photograph’s scale only'],
        ['What distinguishes the intrusion explanation for tilting from the added-sediment explanation?', 'Magma pushes from below, while deposited sediment adds weight from above', 'Both forces always come from above the strata', 'Only deposited sediment can act on an existing bed', 'Only an intrusion involves a change in the shape of any bed'],
        ['The left side of a ridge follows a resistant bed and the right face drops away sharply across weaker rocks. How should the two sides be labelled?', 'Dip slope on the left and scarp slope on the right', 'Scarp slope on the left and dip slope on the right', 'Dip slope on both sides', 'Scarp slope on both sides'],
        ['On a side profile, which line should be used with the horizontal reference line to classify a straight ridge by the PDF’s angle rule?', 'The line following the dip slope', 'The outline of the steeper scarp alone', 'The height from the crest to the valley', 'The longest path along the base of the entire ridge'],
        ['Which classification fits a dip slope of 18°?', 'Cuesta', 'Homoclinal ridge in the narrower sense', 'Hogsback', 'An exactly horizontal bed'],
        ['Which measured value puts a ridge clearly in the specific homoclinal range?', '36°', '15°', '55°', '5°'],
        ['One ridge dips at 44° and another at 51°. Which is a hogsback under the lesson’s rule?', 'Only the 51° ridge', 'Only the 44° ridge', 'Both ridges', 'Neither ridge'],
        ['Why should a question use more information or a stated convention before awarding one unique class at exactly 25°?', 'The printed cuesta and homoclinal ranges share 25°', 'The hogsback rule begins below 25°', 'The recap gives every ridge a fixed slope of 25°', 'The angle is outside both printed ranges'],
        ['A narrow ridge’s steep face is becoming worn back while softer rock below the hard edge is being removed. Which further observation would support homoclinal shifting?', 'The ridge crest is progressively displaced in the dip direction', 'The crest moves opposite the dip direction', 'The tilt vanishes because the beds turn into lava', 'The ridge is growing wider and higher'],
        ['Three profiles of one shifting ridge need a measurement of narrowing. Which measurement should be repeated?', 'Measure the width across the ridge at each stage', 'Measure the age of a different rock at each stage', 'Measure the horizontal axis of the camera display', 'Measure the compass direction of the river only'],
        ['Which sequence matches the lesson’s cuesta basin model?', 'Intrusion linked to sagging, erosion of the tilted beds, then circular ridges', 'Intrusion linked to uplift, tilting outward, then a basin', 'Erosion followed by intrusion and a return to entirely flat beds', 'Sediment deposition followed immediately by circular ridges with no tilting'],
        ['A circular profile has a raised centre before erosion and beds sloping away from it on both sides. Which origin does the source support?', 'Upward push from a dome-forming intrusion', 'Downward sag associated with a lopolith', 'Wear at the base of one straight, already tilted ridge only', 'The beds remained level before erosion'],
        ['Which detail would help distinguish the basin from the dome if both are drawn with circular crests?', 'Whether the dip slopes point towards or away from the centre', 'Whether the crests are circular in plan view', 'Whether there is more than one layer of rock', 'Whether the caption uses the word cuesta'],
        ['A pair of arrows shows the dip slopes facing outward around a circular ridge. Which direction should its scarp arrows show in the dome model?', 'Inward', 'Outward too', 'Straight up from the crest', 'Exactly east at every point'],
        ['If a field crew looking from outside a cuesta basin walks to the ring, which side of the ridge should it approach first?', 'The outward-facing scarp side', 'The inward-facing dip side', 'Both sides at the same place', 'The flat top of a mesa'],
        ['Which pair is named as possible dome-forming intrusions?', 'Laccolith and batholith', 'Lopolith and laccolith', 'Lopolith and shale', 'Batholith and quartzite'],
        ['A map shows the same circular landform before and after its north arrow is reoriented on the page. Which description remains valid without compass bearings?', 'Whether its dip slopes face towards or away from the centre', 'Whether the top of the page represents north', 'Whether every dip arrow points to the left of the page', 'Whether the centre lies due east of the ring'],
        ['Which observation directly supports the asymmetry of a ridge?', 'The two sides have visibly different gradients', 'The same resistant rock occurs more than once', 'The ridge has a single name on the map', 'The soil is darker at one photographed point'],
        ['Which of these distinguishes forming the tilt from forming the final landform?', 'Crustal deformation can incline beds, then erosion shapes exposed beds into ridges', 'Erosion first finishes the ridges and later deposits their original beds', 'The dip angle is measured before there is any surface or layer', 'The final ridge turns back into a horizontal bed before any erosion starts']
    ];

    const trueFalse = [
        ['All three straight ridge profiles compared by dip angle result from erosion of tilted layers.', true, 'The source identifies the same broad erosional origin for the cuesta, homoclinal ridge and hogsback.'],
        ['Only tectonic movement appears on the list of possible reasons for tilting.', false, 'The source also lists the weight of deposited sediments and volcanic intrusions.'],
        ['Folding and faulting are both listed under tectonic movement.', true, 'They are the two tectonic examples in the causes slide.'],
        ['In the model the dip slope is associated with rock that weathers faster than the softer rock at the scarp.', false, 'The hard rock of the dip slope weathers more slowly.'],
        ['The profile of a ridge can be asymmetrical even when the beds can be traced across it.', true, 'The sides develop differently as tilted hard and soft beds are exposed to weathering and erosion.'],
        ['The source’s hogsback classification requires a gentle dip slope.', false, 'The dip slope is described as steep and greater than 45°.'],
        ['The broad meaning of homoclinal ridge is wider than its specific angle category.', true, 'The lesson says the name can cover asymmetrical ridges generally, or the specific 25°–45° class.'],
        ['A 45° dip exceeds the threshold printed for a hogsback.', false, 'It is equal to the threshold. The slide requires an angle greater than 45°.'],
        ['The lesson describes homoclinal shifting as a process common to the inclined landforms.', true, 'The shifting slide does not restrict it to one angle class.'],
        ['Scarp retreat makes the ridge move opposite to the dip direction in the source’s model.', false, 'The shift is in the direction of the dip slope.'],
        ['The shifting diagram shows softer rock being eroded beneath the resistant layer.', true, 'The softer rock is removed and the hard edge can collapse as the scarp retreats.'],
        ['The lesson shows a shifting ridge getting wider as it gets lower.', false, 'The profile is described as getting both narrower and lower.'],
        ['A dome and a basin can both have ring-shaped ridges.', true, 'Circular ridges occur in both models after erosion.'],
        ['The rock layers in the basin model tilt outward away from the central depression.', false, 'The beds sag and the dip slopes are directed inward.'],
        ['The steep faces on the ring of a dome are on its inward side.', true, 'The upward push tilts beds outwards, leaving the scarp slopes facing inwards.'],
        ['The Bushveld Igneous Complex is used as the example of a cuesta dome.', false, 'The lesson names it on the cuesta basin slide.'],
        ['An uplifted structure can form before erosion exposes a cuesta dome’s ridges.', true, 'The dome explanation first raises and tilts beds, then erosion shapes the ridges.'],
        ['The recap fixes one dip angle for every cuesta basin and dome.', false, 'It gives variable dip slope angles for both.'],
        ['A photograph showing a steep ridge face alone leaves the dip angle unconfirmed.', true, 'To apply the classification, the gradient of the dip slope itself must be measured.'],
        ['The horizontal reference used to measure dip must be drawn parallel to the inclined bed.', false, 'The angle is measured between the slope of the bed and a true horizontal reference.']
    ];
    const sections = [
        {
            title: 'Tilted Beds and Ridge Slopes',
            memory: [
                ['Sediment loading', 'Extra weight placed on existing beds from above'],
                ['Intrusion pressure', 'Magma can push the surrounding beds upwards'],
                ['Fold or fault', 'Tectonic changes that can tilt originally flat layers'],
                ['Alternating resistance', 'Hard and soft layers occur next to one another'],
                ['Resistant quartzite', 'Hard band in the comparative ridge diagrams'],
                ['Soft shale', 'More easily weathered material labelled beneath the hard band'],
                ['Dip slope', 'Surface running along the inclined hard bed'],
                ['Scarp slope', 'Steeper face on the opposite side']
            ],
            drag: [
                ['A bend develops in an originally level bed', 'Folding'],
                ['A break and displacement tilt the layered section', 'Faulting'],
                ['Additional sediment presses down from above', 'Sediment loading'],
                ['Material entering the crust pushes layers from below', 'Intrusion']
            ],
            snake: [
                ['Two photos show inclined beds. One photo is rotated. Which feature must you establish before comparing their real dip angles?', 'A true horizontal reference for each photo', 'The age of the camera that took each photo', 'Which photograph contains a wider sky', 'The number of people in each frame'],
                ['In the first sketch, a level bed has moved upwards as a whole. In the second, only one end of the bed has risen. Which sketch records a change in dip?', 'The second sketch', 'The first sketch only', 'Both merely because some rock rose', 'Neither because any uplift leaves beds horizontal'],
                ['A cutaway shows intact layers bent upward over newly inserted rock. Which clue makes intrusion a better explanation than sediment loading in this sketch?', 'The force is shown beneath the beds', 'Alternating colours are used throughout the figure', 'The original sediments were laid down on top of one another', 'Soil remains present on the land surface'],
                ['The resistant band in a model slants down to the left. The two outside slopes are added later. How can the dip side be identified?', 'Find the surface on the left that lies along the sloping band', 'Choose the tallest end of the page', 'Pick the right slope purely because roofs in the picture are higher there', 'Ignore the band and choose whichever slope has more vegetation'],
                ['Two exposed layers receive similar weather. The sample on one side wears slowly despite sitting on a slope. What conclusion does the source’s model support?', 'The slower-wearing layer is relatively resistant', 'The side must be a scarp because the layer has not moved', 'The slowly wearing layer must be the soft shale in the sketch', 'Both layers must have the same resistance because they are tilted'],
                ['A surveyor labels quartzite and shale as two separate landforms. Which revision keeps the diagram’s materials and features separate?', 'Use the rock names for the bands and slope names for the ridge faces', 'Use each rock name as an angle between 25° and 45°', 'Use shale as the label for both circular centres', 'Relabel both bands as weathering agents'],
                ['If hard and soft layers were replaced by rock of similar resistance in a classroom model, which part of the lesson’s ridge explanation would the model no longer reproduce?', 'The contrast in how quickly neighbouring layers wear away', 'The ability to draw a horizontal reference line', 'The possibility of comparing west with east', 'The fact that an image can show a bed at an angle']
            ]
        },
        {
            title: 'Dip Angles and Ridge Types',
            memory: [
                ['Cuesta range', '10°–25° dip slope in the lesson'],
                ['Precise homoclinal range', '25°–45° dip slope'],
                ['Hogsback range', 'A dip slope exceeding 45°'],
                ['Broad meaning of homoclinal', 'Collective label for asymmetrical ridges'],
                ['Cuesta profile', 'Gentlest dip of the three ridge classes'],
                ['Hogsback profile', 'Steep and narrow form in the recap'],
                ['Dip measurement', 'Angle compared with a horizontal baseline'],
                ['Asymmetry', 'The sides of the ridge differ in slope']
            ],
            drag: [
                ['A dip angle of 21°', 'Cuesta'],
                ['A dip angle of 33°', 'Homoclinal ridge'],
                ['A dip angle of 57°', 'Hogsback'],
                ['Two sides differ in steepness', 'Asymmetrical profile']
            ],
            snake: [
                ['Three ridge cards display dip angles of 12°, 31° and 63°. Which arrangement places them from steepest dip to gentlest?', '63°, 31°, 12°', '12°, 31°, 63°', '31°, 63°, 12°', '63°, 12°, 31°'],
                ['A straight ridge already known to be in the precise homoclinal range has a 27° dip. Which measurement would still keep it in that same range?', '42°', '14°', '49°', '66°'],
                ['A tag reads “hogsback” but the dip slope in the survey is 41°. What correction fits the angle?', 'Use homoclinal ridge in the precise sense', 'Keep hogsback because the scarp is steep', 'Use cuesta because 41° is below 25°', 'Use basin because all slopes below 45° face inwards'],
                ['Which information would let a learner decide if the word “homoclinal” in a caption is being used in its narrower way?', 'A statement or measurement that puts the dip between 25° and 45°', 'A statement that the diagram is in colour', 'The presence of one steep scarp without a measured dip', 'The length of the caption'],
                ['Suppose a sketch exaggerates its vertical scale. What should be done before using the apparent angle to assign a ridge class?', 'Check the real dip or measure it on an undistorted profile', 'Use the exaggerated angle as the real dip automatically', 'Call the profile a basin because the sketch has two scales', 'Choose the rock type before reading the angle'],
                ['A marker points to the steep drop away from the resistant band. What should you do before using the figure to choose between cuesta and hogsback?', 'Measure the separate side that follows the tilted bed', 'Use only the steep drop because scarp steepness decides the class', 'Measure the thickness of the page', 'Count the labelled rock types and treat that as the dip'],
                ['An 8° inclined bed is observed without an identifiable ridge. What can the source’s classification safely tell you?', 'That observation alone does not meet the lesson’s printed cuesta range', 'Anything below 10° is a hogsback', 'All inclined beds automatically make complete cuesta domes', 'The bed must be horizontal because no ridge name fits yet']
            ]
        },
        {
            title: 'Scarp Retreat and Ridge Shifting',
            memory: [
                ['Softer layer', 'Water erodes it beneath the resistant edge'],
                ['Loss of support', 'Can let a resistant overhang fall'],
                ['Backward erosion', 'Scarp face is worn back from its earlier position'],
                ['Crest position', 'Moves in the direction of dip in the model'],
                ['Reduced cross-ridge width', 'One result of homoclinal shifting'],
                ['Lower ridge', 'Another change as shifting continues'],
                ['Earlier profile', 'Reference outline used to compare later movement'],
                ['Homoclinal shifting', 'Process described for inclined landforms generally']
            ],
            drag: [
                ['Water wears away material under the ridge edge', 'Erosion of softer rock'],
                ['The unsupported edge falls away', 'Collapse of resistant rock'],
                ['The crest moves the way the layers dip', 'Ridge shifting'],
                ['The later ridge is lower and narrower', 'Change in ridge dimensions']
            ],
            snake: [
                ['An east-facing dip slope is mapped on successive profiles. Which way should a movement arrow point for the expected crest shift?', 'East', 'West', 'North regardless of the bed', 'Vertically upwards'],
                ['A crest moves from the 90 m map mark to the 105 m mark, with both marks on the same reference line. How much has it shifted?', '15 m', '90 m', '105 m', '195 m'],
                ['The ridge loses height in a survey, but two profiles keep the crest at the same horizontal mark. What remains unconfirmed?', 'Movement of the crest in the direction of dip', 'Whether a lower crest was recorded', 'Whether the surveyed lines used any reference positions', 'Whether the values can describe a height difference'],
                ['A resistant edge is drawn hanging above an eroded recess. What feature should be shown next to complete the process in the PDF?', 'The unsupported part breaking off', 'A new sediment load growing above the cliff', 'Magma pushing the recess upwards', 'Water eroding only the top without changing the recess'],
                ['A diagram overlays two ridge outlines but uses a different scale on each survey. What could be measured incorrectly from the overlay?', 'The actual changes in width and height', 'Whether the old outline is drawn as a line', 'Whether the two surveys have labels', 'The spelling of a rock name'],
                ['After a scarp wears back, what record would help decide whether the rock layers themselves changed their angle?', 'Compare measured bed dips from before and after the change', 'Use only how far the crest has moved', 'Compare the heights of plants in the two photographs', 'Measure a basin in another region'],
                ['A worksheet says all erosion takes place on the upper hard surface. Which part of the PDF’s shifting sketch would correct that?', 'Water wearing away the softer material underneath the hard edge', 'An outline of a circular basin in plan view', 'A set of arrows marking the printed angle bands', 'The compass direction assigned to east']
            ]
        },
        {
            title: 'Cuesta Basins and Domes',
            memory: [
                ['Lopolith', 'Intrusion associated with the basin’s downward sag'],
                ['Laccolith', 'One intrusion named for uplift in the dome explanation'],
                ['Batholith', 'Other possible intrusion named on the dome slide'],
                ['Basin dip faces', 'Slope inwards towards the centre'],
                ['Basin scarp faces', 'Face away from the centre'],
                ['Dome dip faces', 'Follow beds tilting out towards the perimeter'],
                ['Dome scarp faces', 'Face inwards towards the centre'],
                ['Bushveld Igneous Complex', 'Named example of a cuesta basin']
            ],
            drag: [
                ['A downward sag in the layers', 'Basin structure'],
                ['Layers arch upward before being worn down', 'Dome structure'],
                ['Erosion acts on beds already tilted around the centre', 'Circular ridge development'],
                ['No single fixed angle for either circular landform', 'Variable dip']
            ],
            snake: [
                ['On the eastern side of a cuesta basin, which way would a line drawn down the dip point on the map?', 'West towards the basin centre', 'East away from the centre', 'North along the full circular crest', 'South along the entire circular crest'],
                ['If you start in the centre of a cuesta dome and walk towards its perimeter, which of the two ridge faces should you approach first?', 'The inward-facing scarp face', 'The outward-facing dip face', 'Both faces before leaving the centre', 'Neither because the diagram has no ridge slopes'],
                ['A section across the middle of a ring shows beds sloping down towards the centre on both sides. What would set the matching structure apart from a dome?', 'The beds form a depression rather than an upward arch', 'It has a circular outline in plan view', 'Its rock can be affected by erosion', 'It can include more than one bed'],
                ['A dome model starts with horizontal beds and ends with rings, but leaves out the action that gives the beds their tilt. What is missing?', 'An intrusion pushing the middle of the rock layers up', 'A river cutting a straight canyon before any uplift', 'Burrowing animals exposing a flat sandstone cap', 'Ice freezing repeatedly inside a vertical joint'],
                ['A team measures different dip angles at two sites around a single circular structure. Which claim would go beyond the source?', 'The two readings must match because the whole ring has one fixed angle', 'Angles may vary in the circular examples', 'Slope direction can be considered separately from angle', 'The centre remains a useful reference for describing direction'],
                ['On a plan view of a dome, two people stand on opposite sides of the ring. Which direction can both report for the dip slopes nearest them?', 'Outward from the centre even though their compass bearings differ', 'Due west at both points regardless of location', 'Inward towards the centre from both sides', 'Parallel to a single line cutting through one side only'],
                ['A caption mentions Bushveld but gives no evidence that the pictured beds slope into the centre. What field observation would best support using it as a basin example?', 'Dip measurements from opposite sides point towards the same centre', 'Both slopes happen to have identical vegetation', 'The region is shown with a broad flat top but no ridge arrows', 'The name of a nearby road starts with the same letter']
            ]
        }
    ];

    const millionaire = [
        ['A field sheet records what happened before and after tilting. Which entry belongs in the “before” column?', 'Beds lay horizontally', 'The scarp shifted after erosion', 'One side of a circular ridge faced inwards', 'The dip slope was measured at 53°', 'Start with the original orientation described in the PDF.'],
        ['A cutaway shows angular displacement along a break in the beds. Which listed mechanism fits that evidence better than folding?', 'Faulting', 'Folding without a break', 'A change only to the page scale', 'Weathering only at the ridge crest', 'Choose the tectonic process signalled by the break and movement.'],
        ['Two beds form a ridge with a gradual descent on one side and a steeper face on the other. Which record would let a learner identify the dip slope even if the image is mirrored?', 'Check which descending surface follows the resistant bed', 'Use the right side of every photograph', 'Select whichever side appears first in the file', 'Pick the side with the longest caption', 'Use the relation between the land surface and the rock band.'],
        ['A geologist labels one ridge face “steeper” and the layer under it “less resistant.” Which explanation follows the source’s model?', 'Faster weathering of the softer material contributes to the scarp', 'The two terms prove the dip slope is made of harder shale', 'The face cannot be steep if the rock near it weathers faster', 'The rock can only be exposed by a magma chamber lifting it in that exact place', 'Use both the rock property and the face named in the profile.'],
        ['A photograph shows a steep scarp but gives no view of the other side. Why would “hogsback” go beyond what the photo shows?', 'The hogsback criterion applies to the dip slope’s angle', 'All steep scarps belong only to cuestas', 'The legend must first prove that the ridge is circular', 'Hogsbacks cannot appear in photos with a steep face', 'The steep scarp is visible, but a different measurement decides the class.'],
        ['A measured dip increases from 22° to 29° between two simplified profiles. Which class change does that illustrate away from the shared boundary?', 'From cuesta to homoclinal ridge in the precise sense', 'From hogsback to cuesta', 'From homoclinal ridge to hogsback', 'From homoclinal ridge to cuesta', 'Compare each angle with the corresponding printed range.'],
        ['A quiz must give one unambiguous example of the lowest of the three dip classes. Which measurement should be used?', '16°', '25°', '39°', '52°', 'Choose a value clearly inside the gentle range.'],
        ['A class sorts four ridge profiles with dips of 28°, 34°, 40° and 48°. How many fit the specific homoclinal range?', 'Three', 'One', 'Two', 'Four', 'Count the readings from 25° to 45°.'],
        ['The dip of one ridge is 37°. Another dips 12° more steeply. Which class includes the second ridge?', 'Hogsback', 'Cuesta', 'Homoclinal ridge in the precise sense', 'The example angle is too shallow for the three classes', 'Add the difference and check the greater-than-45° rule.'],
        ['An author uses “homoclinal ridges” for a page showing a cuesta, a middle-angle ridge and a hogsback. Which reading makes the heading consistent?', 'The author is using the broad meaning rather than one angle band', 'The author is claiming that every sketch has the same measured angle', 'The word can be used only for circular basins', 'The angle table applies only to the scarp and not the dip', 'The lesson explicitly gives the term more than one scope.'],
        ['An angle is shown as 45° after being rounded. What is the best way to decide whether the real dip meets the hogsback condition?', 'Check the unrounded reading to see whether it exceeds 45°', 'Assume every reading rounded to 45° must exceed it', 'Classify the scarp by length and ignore the dip', 'Use the name of the resistant rock instead of measuring', 'The rule distinguishes equality from greater than.'],
        ['A ridge points down to the right along the dip. Its scarp is on the left. Which sketch shows the later scarp in the direction expected?', 'A later face displaced to the right of its earlier position', 'A later face moved farther left in the direction of the scarp face', 'A face with the same position but a new caption', 'A face moved straight up with no horizontal change', 'Follow the dip side to establish the direction of retreat.'],
        ['A model still shows its original scarp after removing the softer material below it. What mechanism must be added to turn the erosion into actual scarp retreat?', 'Allow the unsupported resistant edge to collapse', 'Place new harder material underneath to keep the face fixed', 'Increase only the depth of a distant basin', 'Raise the entire model while keeping the face unchanged', 'Track what happens to the resistant edge after support is lost.'],
        ['A survey records a crest moving in the dip direction and a ridge width dropping from 110 m to 80 m. What change in width accompanies the shift?', 'A reduction of 30 m', 'An increase of 30 m', 'A reduction of 80 m', 'An increase of 190 m', 'Subtract the later width from the earlier one.'],
        ['Three diagrams show the same ridge at 80 m, 74 m and 65 m high. Which change represents the overall lowering in this illustration?', '15 m', '6 m', '9 m', '65 m', 'Compare the first and last heights.'],
        ['A profile shows narrowing during scarp retreat but leaves both the position and the height untouched. What change would better fit the complete lesson model?', 'Show the narrower ridge lower and displaced in the dip direction', 'Raise the ridge and move it opposite the dip direction', 'Sharpen the labels while leaving the profile in place', 'Replace all tilted layers with an intact horizontal surface', 'The model describes more than a change in width.'],
        ['A map of ridge movement gives the correct direction but provides no cross-section. Which claim could it leave unverified?', 'That the ridge also lost height', 'That there was a direction of shift', 'That the arrow moved across the map', 'That the ridge occupied different horizontal positions', 'A plan view primarily records changes across the land.'],
        ['A circular ridge was produced by erosion after the middle of its beds tilted down. Which caption gives the full link to the intrusion named in the PDF?', 'A lopolith is associated with sagging and a cuesta basin', 'A batholith forces downward sag that makes a dome', 'A laccolith makes a basin by tilting all beds away from the middle', 'Shale produces a dome by lifting the crust from below', 'Identify the intrusion paired with the bowl-like depression.'],
        ['A learner reads “basin” and draws both ridge slopes facing the centre. Which adjustment is needed?', 'Keep the dip slope inward and turn the scarp away from the centre', 'Turn both slopes outward together', 'Keep the scarp inward and turn the dip outward', 'Set both slopes to a fixed 45° and leave their directions the same', 'The two slopes of each ring face opposite ways.'],
        ['The western segment of an outward-dipping dome ring has a counterpart on the east. Which compass pair fits the two dip slopes, west side first?', 'West, then east', 'East, then west', 'West, then west', 'North, then south', 'Each slope heads away from the same centre.'],
        ['A survey of a circular landform has only a single 30° reading. Why is that insufficient to choose between basin and dome?', 'The recap gives variable angles, so the direction relative to the centre is needed', 'A 30° reading proves both sites are outward-dipping domes', 'All ring-shaped ridges require 10° to 25° at every site', 'The class must be hogsback whenever the dip is 30°', 'Compare where the slope faces as well as its steepness.'],
        ['A museum draws two intrusions below an uplifted cross-section. One is already labelled laccolith. Which other name can be included as a possible cause on the dome slide?', 'Batholith', 'Lopolith', 'Hogsback', 'Shale', 'Look for the second uplift-associated intrusion listed in the source.'],
        ['A model omits erosion from its ring-shaped dome formation. What stage should be added after the uplift and outward tilt?', 'Wear away the layered structure to reveal the circular ridges', 'Push the beds down into a basin instead', 'Flatten all of the tilted bedding before any ridges form', 'Turn the outward dips into a single east-facing slope everywhere', 'The opening arch is structural. The ringed relief is then shaped by erosion.'],
        ['An inset names Bushveld Igneous Complex but links it with the dome’s slope pattern. Which correction matches the named example?', 'Link it to a basin with inward dip slopes and outward scarps', 'Keep it as a dome with the dip and scarp both directed outward', 'Label it a hogsback whose scarp and dip face north everywhere', 'Remove the circular structure and draw historically horizontal beds only', 'Use the source’s example and the matching slope directions together.'],
        ['A team wants to map scarp faces on a dome using only points along the ring. What should be marked beside each point?', 'The direction towards the common centre', 'The same easterly direction around the entire ring', 'The widest joint in a distant plateau', 'A direction along the crest without referring to the centre', 'The direction is defined relative to the ring’s interior.'],
        ['A straight ridge has a clearly measured 28° dip. A circular ridge next to it also has a dip of 28° at one sample site. Why need the same reading not give the same landform name?', 'The first is classified by angle and the circular form also requires structure and direction around its centre', 'Every place with a 28° dip must be a basin regardless of shape', 'The straight ridge becomes a dome because a ring lies next to it', 'The two measured angles cancel each other and make both rocks level', 'The recap uses different criteria for the two kinds of comparison.'],
        ['A map shows an arrow labelled “dip” but no bed is exposed where it was drawn. What direct field comparison could check the arrow?', 'Trace a sloping bed in an exposure and compare its downhill direction with the arrow', 'Find the steepest unrelated hill and put the arrow there', 'Count contour labels without looking at the bedding', 'Check the spelling of the landform name', 'Dip describes the orientation of the rock, not just the lettering on the map.'],
        ['A class draws one set of arrows for movement during tilting and another for movement during scarp retreat. Why should they not merge the sets?', 'The first shows deformation of the beds and the second shows how erosion moves the exposed ridge profile', 'The rock always returns to the same horizontal position as the scarp moves', 'Both arrows must represent the same lava moving out of the crust', 'The two stages occur only in an already smooth plain', 'Separation helps track the bed geometry and the later change in landform.'],
        ['Two field teams have different goals. One wants to name a ridge class, and the other wants to establish a basin rather than a dome. Which measurements should they prioritise?', 'Dip angle for the first and dip direction relative to the centre for the second', 'Rock colour for the first and calendar date for the second', 'Ridge width for the first and the name of the camera for the second', 'Weather conditions only for both investigations', 'Identify the angle-based rule and the direction-based contrast.'],
        ['A profile has credible evidence of tilted beds, but a report claims visible slopes existed unchanged before the beds tilted. Which sequence would fix the report?', 'Start with level beds, explain the tilt, and then show differential wear shaping the slopes', 'Start with established slopes and add the original sedimentary layers last', 'Place all weathering before tilting and all ridge erosion before deposition', 'Start at the modern crest and treat all earlier rock as a separate circular intrusion', 'Work from the original horizontal beds to the present landform.']
    ];

    const jeopardy = [
        ['Why does showing a line of added sediment help explain tilting only if the original and later positions of the beds are also marked?', 'The added load is a proposed cause. Comparing the old level beds with the later inclined ones shows the change that the cause is meant to explain.'],
        ['How could you illustrate the difference between tilting by folding and tilting by faulting using the same set of coloured bands?', 'Curve continuous bands for folding. Show a break and relative displacement of the bands for faulting.'],
        ['A photograph shows an inclined exposure. Why is the photo better evidence for tilt than it is evidence for one particular cause of tilt?', 'The bands show their present orientation. Several processes listed in the PDF could cause that orientation, so the photo alone does not select one.'],
        ['In the topography model, why should the hard bed stay visible along one side while a steeper slope develops on the other side?', 'The hard bed weathers slowly and the dip side follows it. The softer rock weathers more quickly on the side associated with the steep scarp.'],
        ['A walk across a ridge starts on the side where the rock bed and hillside follow the same direction. How would you recognise the change after crossing the crest?', 'You move from the dip slope to the steeper scarp slope on the opposite side. The steep face does not run down in the same direction as the bed.'],
        ['How would you use two angles to describe asymmetry without relying on the names of any rock types?', 'Measure the gradients of both sides from the same reference. Unequal gradients show that the profile is asymmetrical.'],
        ['What would the names quartzite and shale tell you about the comparative ridge drawings that the dip angles alone cannot tell you?', 'They identify the materials in the section and their relative resistance. The angles describe the orientation of the slopes.'],
        ['What error is made by calling the uphill direction on the exposed band its dip direction?', 'The dip direction follows the bed downhill. The opposite direction follows the bed upward.'],
        ['A section has a horizontal reference and a line following the resistant bed. Describe where to mark an arc representing dip angle.', 'Mark the smaller angle between the horizontal reference and the sloping bed, using lines meeting at the point of measurement.'],
        ['How can the precise and collective meanings of homoclinal ridge both apply in a discussion that includes a ridge with dip well above 45°?', 'The steep example can belong to the broader family of homoclinal ridges. In the angle classification, it is a hogsback and is outside the narrower homoclinal band.'],
        ['One field sheet lists dip angles to whole degrees and another records tenths of a degree. Why might the more precise sheet help near the cuesta–homoclinal boundary?', 'A whole-number reading of 25° could have been rounded from either side of the shared boundary. The more precise reading may show which side it lies on.'],
        ['Which readings would tell you more about the difference between the gentlest and steepest classes: measurements of their scarps or measurements of their dip slopes?', 'Measure the dip slopes. A cuesta is 10°–25° in the lesson and a hogsback exceeds 45°.'],
        ['Why does a measurement 1° below the lower limit shown for a cuesta not make the underlying bed horizontal?', 'The bed still has a measurable slope. The lower limit concerns the lesson’s ridge classification, not the definition of horizontal bedding.'],
        ['Why would a very narrow outline make a hogsback a reasonable possibility, yet leave its identification incomplete?', 'The recap describes a hogsback as steep and narrow. The measured dip slope still has to exceed 45° for the strict classification.'],
        ['What would an author need to add to an unlabelled sketch after showing that its ridge sides have different gradients?', 'Mark the dip side along the resistant bed and add its measured angle if the sketch is to identify the precise ridge class.'],
        ['Explain what could go wrong if two field teams compare one angle measured from a horizontal line with another taken from a vertical line.', 'The values have different references. They should measure both dips from the horizontal before comparing or classifying the ridges.'],
        ['Why could fallen pieces of the resistant bed be found below a ridge, even though the first material shown being eroded is softer rock?', 'Erosion below can remove support from the hard bed. Pieces of that overhanging bed can then collapse and accumulate at the foot.'],
        ['How does the arrow for scarp movement differ from an arrow just labelling the direction that the scarp face looks towards?', 'The movement arrow tracks the face moving back towards the dip side. The label on the face refers to the direction the steep slope faces.'],
        ['How would you record whether a ridge has both narrowed and lowered if you had access to just two dated cross-sections?', 'Compare the width across the ridge and the vertical height above a common base on both surveys, using the same scales.'],
        ['If the ridge crest is lower but moves towards the scarp side in a sketch, which part matches the model and which part should be corrected?', 'The loss in height matches. The shift should point in the dip direction, away from the side toward which the scarp faces.'],
        ['What evidence could show the effect of erosion at the scarp base before a second full ridge profile has been surveyed?', 'Look for removal of the softer rock below a resistant edge and for unsupported or fallen resistant material near that spot.'],
        ['A first survey records where the scarp lies, and a later survey records only the height of the crest. What can you add to make the backward movement directly testable?', 'Record the scarp position in the later survey against the same fixed points used in the first survey.'],
        ['Why can the same scarp-retreat mechanism be discussed for ridges in different dip angle classes?', 'The mechanism involves erosion of the softer rock and retreat of the scarp. The classes are separated by dip angle, and the PDF describes shifting across inclined landforms.'],
        ['What is the first observable difference between the two structural cross-sections before erosion shapes the circular ridges?', 'The basin beds sag into a central low. The dome beds arch up around a raised centre.'],
        ['Name the two broad steps that separate a lopolith-associated depression from the finished cuesta basin in the lesson.', 'The rock layers first sag and develop an inward tilt. Erosion then shapes the tilted layers into circular cuesta ridges.'],
        ['Why can a ring of scarps still sit around a cuesta basin even though each scarp faces away from the centre?', 'A ring describes the position of the ridge crests. Each outward-facing scarp lies on the exterior side of its own ring segment.'],
        ['A basin section is followed from west to east. What happens to dip direction as you cross the middle?', 'On the west side the bed dips east towards the centre. On the east side it dips west, also towards the centre.'],
        ['Without knowing the north arrow, how could you tell whether a ring’s steep faces belong to the dome model?', 'Check if they face the mapped centre. That centre-relative relationship identifies the dome scarps regardless of compass orientation.'],
        ['What change results if the beds in a dome diagram are drawn correctly around the western rim but are given the same compass dip on the eastern rim?', 'One side would no longer dip outwards from the shared centre. The same compass direction cannot point away from the centre on opposite sides.'],
        ['How can tilt in two widely separated pieces of an incomplete ring help identify which circular landform the pieces belonged to?', 'Trace the dip direction of each piece. Compare whether they run toward a common centre, as in a basin, or away from it, as in a dome.'],
        ['A domed section is shown with its beds raised, but the surface is completely smooth. What observation would show that the lesson’s erosion stage has happened?', 'The surface has been worn to reveal circular ridges and opposing dip and scarp slopes on the tilted beds.'],
        ['What different roles do an intrusion and erosion play in the dome sequence?', 'A laccolith or batholith can push the rock up and tilt it outwards. Erosion then produces the ridged landscape from those already tilted beds.'],
        ['How does citing the Bushveld Igneous Complex help a report in a different way from explaining a lopolith?', 'Bushveld provides the named basin example. The lopolith explanation describes the intrusion associated with sagging in the basin model.'],
        ['Surveyors want to test for variable dip angle around a ring. What should they record at more than one point if their notes already say “outward”?', 'Measure and record the dip angle from the horizontal at each point. Outward describes the direction and does not quantify steepness.'],
        ['Why do labels such as inward and outward require a marked centre in a plan-view sketch?', 'They describe directions relative to that point. Without it the labels do not show which way on the sketch each segment faces.'],
        ['A worksheet compares weathering of soft rock beneath a resistant bed and the formation of a circular ridge. How can both involve erosion while working at different scales?', 'The first describes material being removed at a particular slope. In the circular landform the process acts on a larger pattern of inclined beds around the centre.'],
        ['Why would a map of circular crests be useful next to a section through the beds even though it cannot show whether those beds sag or arch?', 'The map shows how the ridges surround the centre. The cross-section supplies the missing vertical structure and tilt direction.'],
        ['In the recap the cuesta, middle-angle homoclinal ridge and hogsback have separate angle entries, while the dome and basin say variable. What does that tell you about using the table?', 'Apply the angle ranges to the first three profiles. For basins and domes use the circular structure and compare which way the slopes face.'],
        ['A field team only recorded arrows pointing from each old scarp to its new one. What companion information would let it link the arrows to the model and compare the amount of change?', 'Record the direction in which the beds dip and measure the distance the scarp has moved using consistent reference marks.'],
        ['What three independent observations would you put in a field report to distinguish slope form, orientation of rock and evidence of later change?', 'Describe the scarp and dip side, record the measured bed angle and direction, and compare dated positions or dimensions to show retreat or shifting.']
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
