window.MayGrade11Term2IgneousIntrusions = (() => {
    const definitions = [
        ['Igneous intrusion', 'A body of rock formed when magma enters existing crust and solidifies underground.'],
        ['Magma', 'Molten rock while it is still below Earth’s surface.'],
        ['Plutonic features', 'The collective name used for features formed by underground igneous intrusions.'],
        ['Massive rock', 'Rock occurring as a largely continuous body without the bedding seen in the surrounding sedimentary strata.'],
        ['Batholith', 'The largest and deepest type of igneous intrusion in the lesson, typically made of granite.'],
        ['Laccolith', 'A mushroom-shaped intrusion between layers that arches the beds above it upward.'],
        ['Lopolith', 'A saucer-shaped intrusion associated with the downward sagging of surrounding layers.'],
        ['Sill', 'A sheet of igneous rock formed when magma cools between existing beds.'],
        ['Dyke', 'A steep or vertical igneous sheet that cuts across existing layers.'],
        ['Volcanic pipe', 'A roughly cylindrical passage through which magma can rise towards a volcano.'],
        ['Cap rock', 'A resistant layer that survives as the top of a landform after weaker surrounding material is removed.'],
        ['Impermeable rock', 'Rock through which water cannot readily pass.'],
        ['Granite dome', 'A rounded, smooth landform created as erosion exposes a large mass of granite.'],
        ['Ruware', 'The thin sheet of granite exposed when erosion first uncovers the top of a buried intrusion.'],
        ['Orthogonal joints', 'Fractures arranged at roughly right angles to each other.'],
        ['Curved joints', 'Fractures that follow an arched surface rather than a straight plane.'],
        ['Exfoliation', 'The peeling away of outer sheets of rock along fractures.'],
        ['Tor', 'A pile of rounded boulders exposed after weathering along joints and removal of the surrounding material.'],
        ['Core stone', 'An individual rounded block left after the surrounding parts of the rock have weathered.'],
        ['Bedrock', 'The solid underlying rock to which the lowest blocks of a tor may still be attached.']
    ];

    const terms = [
        ['Cracks in the crust', 'What openings does the introductory slide describe magma entering?'],
        ['Slow cooling', 'What cooling condition allows large crystals to form in an intrusion?'],
        ['Large crystals', 'What texture would the lesson predict if buried granite cooled over a long period?'],
        ['Weathering and erosion', 'Which two processes eventually expose buried intrusive rock according to the overview?'],
        ['Granite', 'Which rock is named for the deep batholith example and for the smooth domes it can produce?'],
        ['Dolerite', 'Which rock is common in the sill examples and is also listed for volcanic pipes?'],
        ['5–30 km', 'What formation depth range does the batholith slide give?'],
        ['Paarl Mountain', 'Which named example connects the batholith slide with the granite dome slide?'],
        ['Mushroom-shaped', 'Which outline does the source use for a laccolith with an arch above it?'],
        ['Saucer-shaped', 'Which outline does the overview give to the intrusion in the sagging model?'],
        ['Cuesta domes', 'Which ridged landforms can erosion produce after a laccolith arches beds upward?'],
        ['Cuesta basins', 'Which landforms are linked to the model in which beds sag downwards above an intrusion?'],
        ['Bushveld Igneous Complex', 'Which named example appears on the lopolith slide?'],
        ['Void', 'What space does the lopolith slide say can be left as the magma cools and contracts?'],
        ['Karoo', 'In which landscape are dolerite sills shown as flat caps?'],
        ['Groundwater storage', 'Which resource-related benefit does the lesson link to a dyke that impedes water movement?'],
        ['Cylindrical', 'Which shape in the table distinguishes a volcanic pipe from a sheet or wall?'],
        ['Chemical weathering', 'Which kind of breakdown takes place along the underground joints in the tor sequence?'],
        ['Water and wind', 'Which two agents remove the already weathered material in the tor sequence?'],
        ['Water seepage', 'Which early step lets moisture reach the joints of buried rock before a tor becomes visible?']
    ];

    const spinChoice = [
        ['A body of rock cools below a stack of sedimentary beds. Which observation would help distinguish its texture from the surrounding strata?', 'The intrusion lacks the series of bedding planes visible in the surrounding rock', 'The intrusion and the surrounding rock are equally layered by definition', 'The buried body can only be identified if it is still molten', 'The presence of visible grains proves the body is sedimentary'],
        ['Two bodies are outlined below a common ground level. The smaller arched body sits much closer to the surface. Which pair fits the deeper body and the shallower body, respectively?', 'Batholith and laccolith', 'Laccolith and batholith', 'Lopolith and batholith', 'Volcanic pipe and batholith'],
        ['At one site, the granite intrusion is completely buried below the ground line. Which event could bring it into view without moving it upward?', 'Erosion lowers the surrounding land surface', 'New sediment covers the land more deeply', 'Cooling creates a second intrusion below it', 'The horizontal scale of the diagram is doubled'],
        ['Which diagram sequence fits the lopolith explanation given in the PDF?', 'Magma cools and contracts, a space forms, and overlying beds sag', 'Beds rise, magma shrinks, and the profile becomes a mound', 'An upright sheet cuts beds, and the sagging site turns into a pipe', 'A surface layer peels away, and water builds a saucer of loose sediment'],
        ['A sheet of magma enters between sedimentary layers and spreads laterally, leaving them broadly flat. Which observation would distinguish it from a laccolith?', 'The beds above the intrusion have not been pushed into an arch', 'The intrusion is below Earth’s surface', 'The original material was magma', 'The diagram shows sedimentary beds around it'],
        ['An upright intrusion and a horizontal intrusion meet in a section. Which detail makes the upright one a dyke in the diagram?', 'It crosses the bedding planes', 'It follows the contact between the same two beds', 'It stretches entirely along the top of one bed', 'It is the final exposed surface of a granite dome'],
        ['Which comparison isolates the difference between the shapes of a dyke and a volcanic pipe?', 'A wall-like sheet compared with a cylindrical channel', 'A rounded boulder compared with a weathered joint', 'A granite mound compared with a rounded boulder pile', 'A sedimentary layer compared with the ground surface'],
        ['A cylindrical body crosses several beds. What clue would support identifying it as a volcanic pipe in the lesson’s model?', 'Its route leads toward the centre of a volcano', 'It widens into a flat cap between two beds for its entire length', 'Its only visible part is a set of weathered rounded blocks', 'It follows the curved top of an exposed granite dome'],
        ['Which evidence would explain why a sill can form a flat hilltop while the adjoining country rock lies lower?', 'The sill resisted erosion better than the surrounding rock', 'The sill eroded faster and left the more resistant surrounding beds lower', 'Every bed in the area was removed at the same rate without exception', 'The hilltop had to be deposited on top of the sill after erosion stopped'],
        ['Water encounters a relatively impermeable dyke in the lesson’s model. What can that property contribute to?', 'Groundwater accumulating on the side from which it flows', 'Water passing through the dyke without any resistance', 'The entire dyke changing into an open volcanic pipe', 'Dolerite crystals dissolving before they can form'],
        ['A report gives depths of 4 km, 12 km, 30 km and 34 km. Which two are within the batholith range printed in the PDF?', '12 km and 30 km', '4 km and 12 km', '30 km and 34 km', '4 km and 34 km'],
        ['In the dome-development diagram, which stage lies between a fully buried mass and a large granite mound protruding above the surface?', 'A thin exposed sheet at the top of the buried mass', 'A pile of loose core stones every time', 'A new pipe extending up from the top of the dome', 'A downward collapse of the whole granite mass'],
        ['As further erosion acts in the dome diagram, what changes about the exposed portion of granite?', 'A larger part of the original body becomes visible', 'The exposed material turns into dolerite', 'The granite mass gains new sedimentary layers inside it', 'The exposed part becomes smaller because the cover becomes thicker'],
        ['Which observation would most directly connect the smooth outline of a dome with the process named in the PDF?', 'Curved outer sheets have peeled away', 'A uniformly vertical sheet crosses the entire hill', 'The surface was buried more deeply by loose sediment', 'The magma is still rising into the original chamber'],
        ['In the lesson, chemical weathering for a tor starts before the overlying surface is removed. What lets it begin below ground?', 'Water reaches the rock through joints', 'Wind hits the exposed mound directly', 'A dolerite cap rises through all the beds', 'Perspective makes a buried joint appear on a photograph'],
        ['A class models the tor sequence but leaves weathered material around the rounded blocks. Which effect of the missing removal stage would be hardest to show?', 'The blocks left standing visibly as a pile', 'The original existence of cracks in the rock', 'The possibility that the rock once cooled from magma', 'The label used for the underlying bedrock'],
        ['Which field note would support a tor identification more directly than just saying the granite looks smooth?', 'Distinct rounded blocks sit in a stack', 'One continuous mass emerges above the surface', 'An upright wall cuts the beds', 'A level sill protects a flat hilltop'],
        ['Two tors have different rock types. One is granite and the other is dolerite. How do these fit the source’s description?', 'Both fit the rock types named for tors', 'Only granite fits every tor described', 'Only dolerite fits all tors in the source', 'Neither fits because tors consist of sedimentary beds'],
        ['A table pairs intrusion shape with the landscape feature it can lead to. Which pair correctly separates a sheet between beds from a deep and massive body?', 'A sill can cap a Karoo hill, and a batholith can be exposed as a granite dome', 'A sill causes a cuesta basin, and a batholith forms the Karoo cap between two beds', 'A sill is the central pipe of a volcano, and a batholith is a steep thin wall', 'A sill produces a stack of core stones by definition, and a batholith is the eroded floor under it'],
        ['Which explanation keeps the making of intrusive rock separate from the later shaping of its exposed landform?', 'Cooling forms the body underground, and weathering and erosion help shape or expose it later', 'Exfoliation creates the magma first, and the rock cools only after the landform is exposed', 'A body has to reach the surface before it can become intrusive', 'The rock type determines whether the top of the worksheet counts as the ground']
    ];

    const trueFalse = [
        ['A body can form underground and be seen at the surface much later.', true, 'The overview describes exposure by weathering and erosion after the intrusion has cooled.'],
        ['The lesson uses “plutonic features” only for material that cools after flowing over the ground.', false, 'It uses the term for igneous intrusions that cool underground.'],
        ['The batholith slide links the deep granite body with steep, irregular landforms.', true, 'The underground body can influence the relief once exposed.'],
        ['A laccolith is shown caving in the beds above it to make a downward bowl.', false, 'The laccolith arches the beds upwards. The downward sag belongs to the lopolith model.'],
        ['The lesson lists both granite and dolerite as typical possibilities for a laccolith.', true, 'Both rocks are in the laccolith row of the overview.'],
        ['The lopolith model shows magma expanding on cooling and filling every space above it.', false, 'The slide describes contraction on cooling, a void, and sagging or collapse above it.'],
        ['A sill can remain as a visible cap after less resistant rock around it is worn away.', true, 'The PDF uses this to explain the flat caps in Karoo landscapes.'],
        ['A body must be a sill whenever it consists of dolerite.', false, 'The PDF also lists dolerite for several other intrusion types.'],
        ['A narrow dyke and a wider dyke can both appear in a diagram that uses the same scale.', true, 'The lesson describes the width as something that can vary, including dykes several metres wide.'],
        ['The PDF presents a dyke as a layer that readily lets groundwater pass through it.', false, 'Its impermeability is what gives it the potential to help store groundwater.'],
        ['A buried volcanic pipe may only become visible after surrounding rock has eroded.', true, 'The pipe slide explains that these channels are not always exposed.'],
        ['A ruware appears only after a full granite dome has already been exposed.', false, 'The ruware is the earlier and thinner exposure.'],
        ['A granite dome can develop from a granite laccolith as well as from a granite batholith.', true, 'The development slide lists both possible parent intrusions.'],
        ['Orthogonal and curved joints first form only after the whole dome is visible.', false, 'The lesson links these joints to cooling of the granite.'],
        ['Chemical weathering along buried joints can help shape the eventual boulders of a tor.', true, 'The blocks start to develop below the surface before they are exposed.'],
        ['The tor process starts with wind blowing directly against fully exposed core stones.', false, 'The PDF begins the sequence with water seeping into underground joints and chemical weathering there.'],
        ['The lowest boulders of a tor can still be connected to bedrock.', true, 'The PDF leaves room for attached lower boulders even when upper blocks are separate.'],
        ['Exfoliation occurs only in the granite dome section of the presentation.', false, 'Sheet peeling is also described in the final stages of tor formation.'],
        ['The visible form of an exposed intrusion helps describe the resulting landform.', true, 'A wall, mound or pile gives evidence beyond the name of the rock type.'],
        ['The tor sequence requires all blocks to be carried away with the weathered material.', false, 'Rounded core stones remain as a pile after the weathered material is removed.']
    ];
    const sections = [
        {
            title: 'Intrusive Rock and Batholiths',
            memory: [
                ['Crustal cracks', 'Openings into which magma can intrude'],
                ['Buried solidification', 'Magma hardens without flowing over the surface'],
                ['Slow cooling', 'Allows larger crystals to form'],
                ['Massive texture', 'Distinct from the sedimentary beds around the intrusion'],
                ['Plutonic features', 'Collective label for the underground bodies'],
                ['Batholith', 'Largest and deepest type in the lesson'],
                ['Granite', 'Rock associated with the batholith'],
                ['Paarl Mountain', 'Named example of an exposed granite dome']
            ],
            drag: [
                ['Magma enters openings in the crust', 'Intrusion'],
                ['Large crystals develop in the buried body', 'Slow cooling'],
                ['A deep, massive body of granite forms', 'Batholith'],
                ['The cover wears away and the body becomes visible', 'Exposure by erosion']
            ],
            snake: [
                ['A cross-section shows two sites where the ground is flat today. How could one still contain a massive intrusion?', 'The intrusive body can remain entirely below the visible surface', 'Every intrusion must stand above the surface as soon as it forms', 'Flat ground means all rocks below it are still molten', 'The outline of the surface guarantees it has no cracks below'],
                ['An illustrator uses the same symbol for magma entering a crack and for solid rock after cooling. What can be added to keep the two stages clear?', 'Separate labels for molten material and solid intrusive rock', 'A second label for the width of the picture', 'A river direction unrelated to the rock body', 'The name of a tor before any granite forms'],
                ['A granite body is marked at 18 km below the original surface. Which fact would strengthen its identification as a batholith beyond the depth alone?', 'It is much larger than the other intrusive bodies in the section', 'It follows one sedimentary layer as a thin sheet', 'It is a narrow cylinder under the crater', 'It forms a stack of separate boulders while still molten'],
                ['Which comparison would help explain why the name batholith describes a body rather than the shape of every surface it eventually makes?', 'The body forms at depth, but the exposed relief depends on how much of the cover is removed', 'The shape of a mineral crystal is the same as the whole exposed hillside', 'The surface has to be covered by exactly the same sediment at every date', 'Any exposed body must become a different rock once it is visible'],
                ['A miner’s sample displays large crystals, but its position in the rock is unknown. What does the PDF let you infer most directly from the visible crystals?', 'They are consistent with slow cooling', 'They establish that the body lies between 5 and 30 km below ground today', 'They prove that the site is currently a tor', 'They show the body has to contain sedimentary beds'],
                ['The top of an intrusion is visible in a hillside. Which distinction is useful when recording the time at which it formed?', 'The rock can be older than the event that uncovered it', 'The rock must have cooled at the moment the slope was first surveyed', 'Formation and exposure are always simultaneous', 'The time of erosion is decided by the present height of a boulder'],
                ['A field team wants to identify a batholith in the large diagram rather than the narrow branch leading away from it. Which part should the marker cover?', 'The broad, deep mass at the base of the section', 'Only the slim sheet cutting a few upper strata', 'The cover of level sediment above all the intrusions', 'The separate cylindrical channel nearest the volcano']
            ]
        },
        {
            title: 'Laccoliths, Lopoliths and Sills',
            memory: [
                ['Laccolith geometry', 'An intrusion lifts the roof into an arch'],
                ['Lopolith geometry', 'A saucer associated with beds sagging down'],
                ['Magma contraction', 'Leaves a space in the basin-forming model'],
                ['Cuesta dome', 'Can follow uplift and later erosion'],
                ['Cuesta basin', 'Can follow downward sagging'],
                ['Bushveld', 'Example linked with the lopolith model'],
                ['Horizontal sill', 'A sheet along the bedding rather than across it'],
                ['Karoo cap', 'A resistant top left after surrounding rock wears away']
            ],
            drag: [
                ['Roof bends upwards over a mushroom-shaped intrusion', 'Laccolith'],
                ['Beds sag into a saucer-shaped intrusion setting', 'Lopolith'],
                ['A horizontal sheet of magma solidifies between beds', 'Sill'],
                ['A flat, resistant layer survives above a hill', 'Dolerite cap']
            ],
            snake: [
                ['A reconstruction shows the roof tilting upward but leaves the sheet below flat. What extra shape in the underground body would make it fit the laccolith drawing?', 'A thicker, rounded middle that pushes up the roof', 'A deep depression below the middle of the sheet', 'A wall crossing all the beds at the same width', 'A cylinder that remains narrow all the way to the surface'],
                ['Two intrusions are exposed in comparable sedimentary settings. Their central beds bend in opposite vertical directions. Which comparison best tests the model?', 'Check whether one roof arches up and the other sags down', 'Compare the colour of the two scale bars', 'Treat the profiles as identical because both once contained magma', 'Use the height of a cliff elsewhere to classify both'],
                ['The lopolith model omits the space left by contraction. What link in its explanation would this make unclear?', 'Where the overlying layers could move when they sag', 'Why a dyke can cut several beds', 'How granite crystals cooled in a batholith at depth', 'Where surface wind transports weathered rock from a tor'],
                ['A section shows a thin intrusion between the third and fourth beds on both sides of a cutting. Which evidence would show that the body follows bedding throughout?', 'Trace it along the same contact from one side of the section to the other', 'Check whether one end reaches the centre of a volcano', 'Find a rock of the same colour in an unrelated landscape', 'Measure the height of only one hill above the cutting'],
                ['A field sketch shows sandstone where a cap is missing and dolerite on a nearby flat-topped hill. Which result would make the resistance explanation more convincing?', 'Nearby softer rock has worn back more than the remaining dolerite', 'Both materials disappear at identical rates under comparable conditions', 'The dolerite alone has worn more quickly than every surrounding bed', 'The rock types are no longer identifiable in the photographed section'],
                ['Which caption makes a useful distinction between the intrusion and the landscape produced above it later?', 'Laccolith names the intrusive body while cuesta dome names the eroded landscape it can influence', 'Both names mean a lake occupying a depression', 'Cuesta dome names a buried sheet regardless of the surface', 'Laccolith names the stack of loose boulders at the end of tor development'],
                ['A student calls the Bushveld example a saucer because the top of the image is curved. Which observation would make the choice more grounded?', 'The rock beds themselves sag downwards in a section through the structure', 'The frame of the photograph is wider than it is high', 'The rock at the top of the photograph is bright', 'The label starts with the same letter as batholith']
            ]
        },
        {
            title: 'Dykes and Volcanic Pipes',
            memory: [
                ['Dyke', 'Wall-like intrusion cutting across beds'],
                ['Sharp ridge', 'Possible exposed expression of a resistant dyke'],
                ['Impermeability', 'Water does not pass readily through the body'],
                ['Groundwater storage', 'A possible effect of the barrier created by a dyke'],
                ['Volcanic pipe', 'Cylindrical route carrying magma upward'],
                ['Volcano centre', 'A position the upward channel can lead to'],
                ['Dolerite', 'Rock listed for both of these intrusions'],
                ['Removal of surrounding rock', 'Can expose a pipe that was hidden']
            ],
            drag: [
                ['A narrow wall cuts through successive bedding planes', 'Dyke geometry'],
                ['A round conduit can feed a volcano', 'Volcanic pipe'],
                ['Water movement is impeded by the wall-like rock', 'Impermeability'],
                ['Erosion leaves the wall standing above adjoining rock', 'Exposed dyke ridge']
            ],
            snake: [
                ['A section shows a sheet connecting three bedding levels. What would a line drawn across the first bedding contact establish?', 'The intrusive sheet crosses a contact between older beds', 'The contact is itself a single unbroken sill', 'The sheet has to remain along one layer throughout', 'Both layers must have been produced by the same sheet'],
                ['A dyke is shown several metres wide. Which direction should be measured as width on a map?', 'Across the sheet from one edge to the other', 'Along its full length from one end to the other', 'Vertically from its base to the highest hill', 'Along a nearby pipe up toward its opening'],
                ['Two ridges are photographed from the side. Which extra view would help test whether one is a wall of intrusive rock cutting strata?', 'A view showing how the wall meets the bedding in cross-section', 'A view showing only the sky above the ridge', 'A close-up of the longest blade of grass', 'A photograph of the other ridge with its strata hidden'],
                ['A buried dyke remains in place while erosion lowers the country rock. Why can it begin to stand like a wall?', 'More of the body is left exposed as neighbouring rock is removed', 'The intrusion changes from dolerite into a stream channel', 'Water replaces the entire solid sheet before it can emerge', 'The beds turn upright everywhere after erosion finishes'],
                ['A model makes the dyke porous enough for water to pass through it as easily as through the surrounding material. Which use from the PDF is then poorly represented?', 'Helping groundwater collect by blocking its movement', 'Crossing the drawn beds as a vertical sheet', 'Providing a rock body for a field diagram', 'Forming earlier than its later exposure'],
                ['A modeller draws a cylinder tapering up towards a volcano, then adds an arrow pointing down. What should be changed to show the movement described for a pipe?', 'Reverse the arrow to point up the channel', 'Keep it pointing down and move it to a labelled cap', 'Replace the cylinder with horizontal sediment layers', 'Rotate the beds so the arrow follows a sill'],
                ['A diagram shows a narrow vertical path connected to a volcano and a sheet crossing beds nearby. What evidence could separate them when both look steep in one view?', 'Check for a cylindrical conduit versus a laterally extended sheet', 'Measure the elevation of an unrelated tor', 'Assume their shared rock type gives both the same name', 'Check which image uses the thicker font']
            ]
        },
        {
            title: 'Granite Domes and Tors',
            memory: [
                ['Ruware', 'First thin exposure at the top of a granite body'],
                ['Granite dome', 'Larger rounded mass uncovered after further erosion'],
                ['Curved joints', 'Arched breaks that can guide sheet peeling'],
                ['Orthogonal joints', 'Breaks arranged approximately at right angles'],
                ['Exfoliation', 'Outer sheets come away along the rock’s cracks'],
                ['Chemical weathering', 'Acts along buried joints after water enters'],
                ['Core stones', 'Rounded blocks left by tor development'],
                ['Bedrock attachment', 'May remain under the bottom boulders of a tor']
            ],
            drag: [
                ['A small sheet is uncovered before the main granite mass', 'Ruware stage'],
                ['A large, continuous rounded granite body emerges', 'Dome stage'],
                ['Rounded blocks stand one above another', 'Tor stage'],
                ['Curving surface layers peel away', 'Exfoliation']
            ],
            snake: [
                ['In the first panel of dome development the surface line passes above the entire granite body. What does that tell a field observer?', 'No granite is yet exposed at that point in the sequence', 'A ruware has already expanded into a full tor', 'The buried granite must be a sheet of surface lava', 'Erosion has already removed the entire intrusive mass'],
                ['A student moves the outline of the granite upward between the dome panels rather than lowering the surface. What change would restore the process the PDF illustrates?', 'Keep the granite in place and remove overlying material in successive panels', 'Make the whole rock body rise without any removal', 'Lower both the body and the ground surface together by the same amount', 'Draw a new sill replacing the granite after each panel'],
                ['One joint cuts another nearly at right angles and another curves around the outside. What can both observations add to a granite dome description?', 'Different joint patterns occur in the rock and can influence the exposed form', 'They both prove a bed of sediment covers the dome', 'They show two volcanoes are already erupting', 'They require the dome’s exposed rock to be dolerite'],
                ['A tor sketch shows altered material along buried joints but its blocks still have the original cover above them. Which process has yet to reveal the blocks?', 'Erosion of the covering material', 'Entry of water into the joints for the very first time', 'Formation of all the cracks before cooling', 'Magma entering the pipe after the tor is exposed'],
                ['A granite hillside and a nearby pile of blocks are both smooth in places. Which observation would distinguish a dome from a tor?', 'The hillside is one larger exposed mass while the pile has separately visible boulders', 'The two landforms are both visible in daylight', 'Both could have undergone weathering', 'Both can contain granite'],
                ['A field team sees seams between rounded stones but also sees curved flakes peeling from one stone. What should it record about the flakes?', 'Exfoliation is affecting the surface of the individual stone', 'The flakes are new sediments that built the whole pile overnight', 'The seams are becoming a cylindrical magma pathway', 'The peeling forces the entire base to detach at once'],
                ['Which photograph sequence would best show how a rounded block is left behind rather than how a new block is added on top?', 'The surrounding weathered material is present first and absent later', 'The top of a hill receives a new lava flow in every image', 'The same sedimentary layers are deposited on top of the boulders', 'A volcanic conduit widens between two images']
            ]
        }
    ];

    const millionaire = [
        ['A quarry exposes flat bands surrounding a single coarse, unbedded mass. Which observation concerns the internal structure of the intrusion?', 'The body has crystals without the repeated bedding of the surrounding bands', 'The quarry entrance is level', 'The surface is at the top of the sketch', 'The rock bands give the quarry its name', 'Look inside the igneous body rather than at the terrain over it.'],
        ['A model compares granite whose crystals had time to grow with a sample of the same material that cooled sooner. Which sample would match the lesson’s large-crystal example?', 'The one that cooled more slowly', 'The one buried later by a new sedimentary bed', 'The one that was drawn at the larger scale', 'The one that cooled sooner', 'Compare cooling history rather than sample size.'],
        ['The base of a wide granite body was never uncovered, but its rounded top is visible. Which caveat should the caption include?', 'The visible dome shows only an exposed part of the intrusion', 'The whole granite body must now be visible', 'The bottom of the photograph is the base of the batholith', 'The erosion had to begin before the magma entered the crust', 'The lesson separates the underground body from its visible landform.'],
        ['Two diagrams of a batholith give 30 km and 5 km as formation depths. What is the difference between those example values?', '25 km', '5 km', '30 km', '35 km', 'Subtract the shallower depth from the deeper depth.'],
        ['In the intrusion overview a broad mass lies beneath several thin pathways. How would you label it without mistaking a branch for the main body?', 'Place the batholith label inside the large deep mass', 'Place the batholith label at the narrowest point of a branch', 'Place the batholith label along an exposed bed far above the mass', 'Place the batholith label on the separate volcanic cone', 'Identify the outline with the greatest extent at depth.'],
        ['A photograph of an exposed granite dome is captioned “Paarl Mountain”. The slide separately says Paarl Mountain is its example and is not in that picture. Which edit follows the PDF?', 'Caption the photo as a granite dome and list Paarl Mountain separately as a named example', 'Remove the dome label because the slide gives no example', 'Keep Paarl Mountain as the exact location of the unnamed photograph', 'Relabel both the photo and the example as the Bushveld basin', 'Separate a photograph of the landform type from the named example in the text.'],
        ['A laccolith shares a contact with the original bedding on its lower edge, but its upper side arches away from that level. What part of the structure describes the effect of the intrusion?', 'The upper beds have been lifted into an arch', 'The lower contact forces the upper beds to remain flat', 'The upper beds have sagged into the middle of a saucer', 'The intrusion has risen from the ground as an exposed stack of boulders', 'Look at the roof above the magma, not just its lower boundary.'],
        ['A student adds a small body immediately under the sedimentary roof and a second body far below it. Which proposed label does not match the relative depths in the PDF?', 'The shallow body is the batholith and the deeper one is the laccolith', 'The broad deep body is the batholith', 'The shallower arched intrusion is the laccolith', 'Both bodies originated as underground magma', 'Check which of the two forms closer to the surface.'],
        ['A simplified basin model contains four frames. What belongs immediately after the appearance of space above the cooling intrusion?', 'The beds above settle or collapse towards that space', 'The magma expands upwards and keeps all the beds level', 'A vertical dyke becomes a horizontal sheet without any new evidence', 'An exposed granite dome gains its first cover of sediments', 'The source explains the sag as a response to the space below.'],
        ['A catalogue permits more than one material in its “typical rock” box. Which body needs both granite and dolerite listed to match the overview?', 'Laccolith', 'Batholith', 'Lopolith', 'Volcanic pipe', 'Check the row containing two rocks rather than one.'],
        ['If a horizontal sheet crosses a vertical road cutting, which path would its edge make in the drawing?', 'A horizontal line along the contacts of the beds around it', 'A vertical line cutting the contacts of every bed', 'A circular line surrounding a stacked pile of core stones', 'A channel pointing directly up through a volcanic cone', 'Follow the sedimentary contacts in the sill illustration.'],
        ['A site report marks a resistant sill under a cap and weak beds around it. Which change would be consistent after another period of erosion?', 'The softer terrain can be lowered further while much of the cap persists', 'The cap must lose more height than every softer bed', 'The horizontal sill turns into a dyke as soon as the hillside changes', 'The surrounding landscape gains an entirely new batholith through erosion', 'Predict the relative change using the contrast in resistance.'],
        ['Which classification would be misleading if it were based on the town’s narrow skyline alone?', 'Calling a ridge a dyke without finding an intrusion that cuts the beds', 'Describing the skyline as narrow', 'Choosing a cross-section to check the body’s geometry', 'Recording the skyline and the geology separately', 'The PDF links the name to the underground geometry as well as the possible exposed shape.'],
        ['A trench is dug across a dyke. Where would the strongest evidence of cross-cutting be drawn?', 'Where the wall meets two or more bedding contacts at different levels', 'At the centre of a flat bed with no interruption', 'At the furthest point the trench reaches along a single horizontal layer', 'Above ground where no rock is exposed', 'Look for the wall continuing through contacts between different beds.'],
        ['Two observations show that water reaches one side of a rock wall and passes it much less readily. What follow-up would be relevant to the proposed benefit in the lesson?', 'Check whether water collects against the wall over time', 'Check whether larger granite crystals develop at the busy end of the wall', 'Record whether the wall changes into a volcanic pipe during a rainstorm', 'Compare the height of the wall with the age of a distant granite dome', 'Connect limited flow through the dyke with possible storage.'],
        ['A pipe and a dyke are both described as dolerite in a survey. Why is a second piece of information needed to name their shapes?', 'Their rock can be the same, so geometry or connection to the volcano must be observed', 'Dolerite can occur only in a sill', 'A cylindrical strip of dolerite must always be a dyke', 'The formation of dolerite proves both features reach the surface today', 'Composition and structure are separate observations.'],
        ['A later section contains the volcano but does not show a previously identified buried pipe. What can explain its absence from one surface view?', 'The surrounding rock can still conceal most of the channel', 'The pipe stops counting as an intrusion whenever it cannot be seen', 'Every pipe must form as a surface lava flow after erosion', 'Cylindrical passages can occur only when exposed as tors', 'The PDF explains that a pipe may stay hidden until more rock erodes.'],
        ['How could you include a pipe’s original role and its later visible condition in the same caption?', 'Describe it as a magma pathway first and an exposed solid body later if the surrounding rock wears away', 'Say the channel carries the surrounding sediment upward after the volcanic activity ends', 'Describe a solid pipe when it forms and a flowing sill after exposure', 'State that a visible pipe must always be delivering magma today', 'Separate what moved in the passage from what may remain after cooling and erosion.'],
        ['A series starts and ends with the same outline for a buried granite body, but the second ground line cuts its top. What change explains the thin sheet in the later scene?', 'The surface has been lowered until it intercepts the upper part of the granite', 'The entire body has moved upwards while the original surface stayed level', 'The granite has already become a pile of loose core stones', 'New sediment completely buries the top of the granite', 'Compare the old and new line marking the land surface.'],
        ['Two cross-sections expose different amounts of the same-shaped granite body. What would establish which one corresponds to a more developed dome in the PDF?', 'The larger area of granite that protrudes above the lowered ground line', 'The width of the photograph around the diagram', 'The number of labels attached to the shape', 'The use of two colours rather than one for the intrusion', 'Measure the amount of rock exposed rather than how the page is laid out.'],
        ['A sign says “granite dome formed exclusively from a batholith.” Which addition would make it faithful to the development slide?', 'A granite laccolith can also supply the body exposed by erosion', 'A dolerite dyke is the only other process mentioned', 'Every granite dome begins as a tor of isolated boulders', 'Only a volcanic pipe can be exposed after weathering', 'The slide names another underground parent body.'],
        ['A dome photograph shows curved strips peeling away. Which type of joint would help explain why the outward sheets share the curvature?', 'Joint surfaces following the arched outline', 'A bedding plane through the middle of an unrelated shale layer', 'Only a horizontal gap filled completely by dolerite', 'A cylindrical passage rising into a vent', 'Imagine peeling a sheet along a curved fracture.'],
        ['The lowest stones at a tor appear joined to the rock below. Which note would be more accurate than calling the photograph contradictory?', 'Rounded blocks can remain connected at the base of an otherwise distinct pile', 'A connection at the bottom means no boulders exist anywhere above it', 'The photo must show a lava-filled vent rather than a tor', 'All tor formation starts when the lowest blocks are lifted off the bedrock', 'The lesson explicitly permits a continuing connection below the pile.'],
        ['A tor model adds chemical weathering after the wind has already removed the weathered material. Where should that weathering stage go?', 'After water enters the buried joints and before the altered material is removed', 'After a diagram already shows the final exposed boulder stack', 'Before the intrusive rock forms in the crust', 'While the molten material is still moving up a pipe', 'Position the breakdown before removal.'],
        ['Which prediction follows if one sample of the same granite has many accessible joints while another has few paths for water?', 'Water can enter the more jointed sample along more routes, helping weathering reach more surfaces', 'Weathering will only occur when both blocks become molten', 'The more jointed sample will have no contact with the water at all', 'The less jointed sample must already be a complete tor', 'Trace the route the lesson shows water taking underground.'],
        ['A plot shows a buried block with weathered edges but no evidence that the weakened material has left. What should happen before a visibly separate rounded stone remains?', 'The surrounding cover and altered rock must be removed', 'A new intrusion must form directly on top of the block', 'The original granite must turn into a sill', 'The block must grow a layer of fresh sediment around itself', 'Weakening the rock and exposing the stone are different stages.'],
        ['A wind model blows away particles from a block that already had a rounded core. What does that test?', 'Removal of weathered material rather than the original formation of granite', 'Whether an arch is produced by a laccolith forcing beds upwards', 'How cooling of magma created a void in a lopolith', 'Whether the body is several kilometres below the original surface', 'Start with what the wind can actually move in this demonstration.'],
        ['A landscape photo shows a rounded skyline with several visible gaps separating its upper pieces. Which extra evidence would support naming it a tor?', 'Distinct core stones can be traced individually in the pile', 'The top surface slopes smoothly with no divisions at any point', 'Everything visible forms one unbroken far-reaching sheet', 'The rock is simply labelled granite', 'Rounded shape is shared, but the arrangement of the rock matters.'],
        ['A diagram comparisons sheet has one row for geometry and another for the later landform. Which entry belongs in the latter row?', 'A smooth granite dome exposed above ground', 'An upright sheet cutting across sedimentary strata', 'A mushroom-shaped body beneath the roof beds', 'A cylindrical channel extending upward through the crust', 'Select the visible result, not a shape of the intrusion while buried.'],
        ['A field team must distinguish a Karoo cap, an exposed dyke wall and a tor in three similar grey photographs. Which plan uses evidence for all three?', 'Track whether the rock follows beds, crosses beds or occurs as separate rounded blocks', 'Classify each one based on grey colouring alone', 'Assume every grey feature comes from a pipe', 'Use only the heights above the ground and ignore structure', 'Look for contacts and the arrangement of the rocks.']
    ];

    const jeopardy = [
        ['A cutaway gives the magma a flat sedimentary layer before it enters any crack. What order of events would correct the legend?', 'Show magma entering openings in already existing crust, then cooling underground to become intrusive rock. Keep the sedimentary layers as the surrounding material.'],
        ['A field notebook says “massive” and claims this proves a sample was taken from the biggest intrusion. What does the word describe in the introduction?', 'It describes a body that lacks the layering of sedimentary strata. Size and depth supply separate evidence for a batholith.'],
        ['What should a field description record separately when a sample has visible crystals and was collected from a flat exposure?', 'Record the crystal size as a property of the rock and the flat surface as a property of the exposure. They do not describe the same feature.'],
        ['Why would the deepest narrow feature in a diagram still be a weak candidate for a batholith?', 'The lesson calls the batholith the deepest and largest intrusion. Depth can fit one clue, but a narrow feature lacks the massive shape.'],
        ['How would you draw the difference between how deep a batholith formed and how much of it a learner can see today?', 'Mark its depth below the original ground level and add a later, lower surface line that cuts the top. Only the portion above the later surface is exposed.'],
        ['How could a rock guide use Paarl Mountain and the word batholith without treating the landform and the original body as interchangeable?', 'Paarl Mountain is the named granite dome example. A batholith is the large underground body from which exposed granite landforms can develop.'],
        ['Which sign would establish that the beds above an intrusion had been pushed upwards instead of only following a change in page orientation?', 'Compare the beds above the middle of the intrusion with their position at the edges. An arch raised over the centre supports the laccolith model.'],
        ['Suppose a diagram shows curved beds above molten material but gives no evidence about whether they sag or arch. What geometric observation is needed before assigning the intrusive form?', 'Check whether the middle of the bedding is higher or lower than the sides. Upward arching fits the laccolith model and downward sagging fits the lopolith model.'],
        ['A model records cooling of an intrusion and later collapse of the overlying beds. How does the PDF connect those two events in its lopolith example?', 'It shows the magma contracting as it cools and creating a space. Material above can settle or collapse into the space, producing the sag.'],
        ['Why might it help an illustrator to use a horizontal line across the sides of a lopolith diagram as a reference?', 'It makes the downward bend at the centre of the saucer visible relative to surrounding beds rather than relying on shading.'],
        ['What is gained by accompanying the name Bushveld Igneous Complex with a separate explanation of the shape in a lesson answer?', 'The name supplies the example. A description of saucer-shaped intrusion and sagged beds explains why the example is grouped with lopoliths.'],
        ['How can the position of a sill in its original bedding help explain why the surviving Karoo cap is flat?', 'The sill forms as a horizontal sheet between beds. Where softer rock is removed, the remaining sheet can preserve that flat geometry at the hilltop.'],
        ['One cutaway has two beds coloured alike with a thin sheet between them. How can labels make the roles of these three bands clear?', 'Label the upper and lower bands as existing sedimentary layers and the thin intrusive body between them as the sill.'],
        ['If erosion exposed the side edge of a sill but left its upper face buried, what would a photograph fail to show about its possible effect on the landscape?', 'The photograph might show the sheet in section, but it would not show its full role as an exposed flat cap after more cover is removed.'],
        ['Why would measuring only the steepness of a hillside fail to distinguish a dolerite cap from a steep dolerite wall?', 'Both features can sit beside steep slopes. Trace whether the dolerite lies along bedding as a sill or cuts the bedding as a dyke.'],
        ['A geological model shows a dark wall intersecting a dark sheet between beds. Why can two different names be appropriate even if the colours match?', 'The wall cuts across strata as a dyke. The sheet follows strata as a sill. Their position relative to bedding is what separates them.'],
        ['Where would you look for evidence of the lesson’s groundwater effect in a cross-section drawn through an impermeable dyke?', 'Look for water accumulating in the ground on the side where movement is blocked, rather than treating the dyke itself as an open channel.'],
        ['How would you place a width bracket and a cross-cutting marker on a dyke drawing so the two annotations convey different things?', 'Draw the bracket across the body between its two edges. Mark the places where the dyke meets bedding contacts at different levels to show cross-cutting.'],
        ['How would differently placed arrows distinguish magma moving along a sill from magma moving through a volcanic pipe?', 'Draw the sill arrow along the bedding between layers. Point the pipe arrow upward towards the volcano.'],
        ['A pipe is identified at depth but only a small part of its length can be traced above the surrounding ground. What later change would let a geographer see more of the outer body?', 'Further erosion of surrounding rock can remove more of the cover and reveal additional parts of the pipe.'],
        ['Why does a diagram with an arrow going up the middle of a cone still need a separate outline of the pipe?', 'The arrow shows movement. The outline shows the cylindrical channel through which the magma travels.'],
        ['Which contrast would let you tell apart the solid rock left in a volcanic pipe and a later mound made of exposed granite?', 'The pipe follows a roughly cylindrical path towards a vent, while the dome is a larger rounded granite mass exposed above a lowered surface.'],
        ['A museum labels the first exposure on a granite cross-section a ruware. How would a later panel justify changing the label to granite dome?', 'Show more of the overlying ground removed so that a larger mass of granite protrudes as a rounded landform.'],
        ['What is the value of keeping the old ground line visible when drawing the second and third stages of granite dome development?', 'It acts as a reference so the viewer can see how lowering the land exposed a greater part of the same body.'],
        ['Why should a field team record both the surface shape of a granite dome and the direction of fractures in it?', 'Its smooth rounded outline describes the landform, while orthogonal or curved joints are details of the rock that help explain how sheets can peel away.'],
        ['A report identifies a curved fracture behind a partly detached sheet. What step can explain the exposed dome surface becoming smoother?', 'Exfoliation can remove the outer sheet along the curved joint and leave a smoother surface behind.'],
        ['What picture would demonstrate that cooling and weathering are different stages even when both help form the final shape of a dome?', 'One panel can show joints developing as granite cools below ground. A later one can show the outside sheets peeling from the exposed mass.'],
        ['Why is identifying granite alone not enough to tell a tor from a granite dome?', 'A tor can contain granite too. Check whether the rock is a stack of rounded core stones or one rounded mass.'],
        ['What is the difference between the route water takes at the beginning of the tor sequence and the material water can transport later?', 'It first seeps along cracks and joints below the surface. Later it can carry away some of the material already loosened by weathering.'],
        ['How does a crack help localise the earliest chemical weathering in the tor example?', 'It gives water a path into the buried rock. Alteration can begin where water reaches the rock along the joint.'],
        ['Separate the roles of chemical weathering, erosion and exfoliation in the development of a pile of core stones.', 'Chemical weathering weakens rock along buried joints. Erosion exposes the rock and removes altered material. Exfoliation peels away outer sheets and contributes to the rounded shapes that remain.'],
        ['A sequence already shows wind and water removing small particles. What different kind of removal does the word “exfoliation” identify in the same sequence?', 'Rock layers peel away as sheets along cracks. That is a change to the remaining blocks as well as removal of material.'],
        ['Why was a weathered joint below the surface evidence of preparation for a tor even if no boulders were yet visible?', 'The source says underground weathering starts defining the blocks. Erosion still has to uncover them before the pile can be seen.'],
        ['If two teams draw the same tor and one shows a continuous base, what would you look for above that base to decide whether both drawings still fit the PDF?', 'Check for distinct rounded core stones forming a pile. A bedrock connection at the base does not rule out separate boulders higher up.'],
        ['A field report uses only “a pile of rock” to describe a tor. What two visual details would improve the description?', 'Describe the rounded form of the individual core stones and their stacked arrangement. Note any visible connection of the lowest blocks to bedrock if present.'],
        ['Explain why an erosion arrow can belong in both a dome diagram and a tor diagram while producing different visible arrangements of rock.', 'Erosion can uncover a large continuous granite body in a dome. In a tor it reveals blocks already shaped by weathering along joints and helps remove altered material between them.'],
        ['What landform information could be inferred from a buried model showing both an arched laccolith and a layer-following sill, and what remains uncertain until erosion acts?', 'The laccolith can influence a domed structure and the sill can later leave a flat cap. Whether either is visible depends on exposure of the body or beds after erosion.'],
        ['Give one example of an intrusion classified by the shape of its cross-section and one identified especially by what it does relative to beds.', 'A lopolith has a saucer-shaped section. A dyke cuts across the beds, or a sill follows them.'],
        ['How should a geographer structure a record that contains body shape, rock material and later weathering evidence?', 'Describe geometry and relation to the existing beds first, name the rock separately, then record erosion, joints or exfoliation that helps explain the exposed landform.'],
        ['A learner must illustrate a surface change that leaves a hill cap and a surface change that leaves rounded blocks. What distinct evidence would each drawing show?', 'Show a resistant sill remaining level above softer eroded rock for the cap. Show weathered material removed from around core stones for the block pile.']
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
