window.MayGrade10Term2FoldingFaulting = (() => {
    const definitions = [
        ['Folding', 'Bending of rock layers under pressure.'],
        ['Rock elasticity', 'The ability of rock to bend in the lesson’s explanation of folding.'],
        ['Anticline', 'A fold in which the rock layers curve upwards into an arch.'],
        ['Syncline', 'A fold in which the rock layers curve downwards into a trough.'],
        ['Symmetrical fold', 'A fold with two sides that have the same steepness.'],
        ['Asymmetrical fold', 'A fold with one side steeper than the other.'],
        ['Open fold', 'A gentle fold with a wide angle between its limbs.'],
        ['Overfold', 'A fold in which one limb is pushed over the other and both limbs dip in the same direction.'],
        ['Overthrust fold', 'A fold that has fractured and been pushed forward along a thrust fault.'],
        ['Chevron fold', 'A sharp, angular fold with straight limbs.'],
        ['Faulting', 'Breaking of rock layers under tectonic stress, with movement along the break.'],
        ['Fault line', 'A line of weakness in Earth’s crust associated with a break.'],
        ['Fault plane', 'The surface along which movement takes place during faulting.'],
        ['Hanging wall', 'The rock block above an inclined fault plane.'],
        ['Footwall', 'The rock block below an inclined fault plane.'],
        ['Normal fault', 'A fault formed under tension in which the hanging wall moves down relative to the footwall.'],
        ['Reverse fault', 'A fault formed under compression in which the hanging wall moves up relative to the footwall.'],
        ['Strike-slip fault', 'A fault in which the main movement is sideways along the break.'],
        ['Horst', 'A block of crust standing higher than its surroundings between two faults.'],
        ['Graben', 'A block of crust that has sunk relative to its surroundings between two faults.']
    ];

    const terms = [
        ['Plate movement', 'What starts the chain of events on the slide linking this topic to plate tectonics?'],
        ['Stress', 'What builds up in the crust between plate movement and the bending or breaking of rock?'],
        ['Sedimentary rock', 'Which class is given as the example of softer rocks that can fold?'],
        ['Limbs', 'Which plural label identifies the two sloping sides of a fold?'],
        ['Crest', 'Which label on the fold diagram marks the top of the upfold?'],
        ['Trough', 'Which label on the fold diagram marks the bottom of the downfold?'],
        ['Axial plane', 'Which labelled surface passes through the hinge of a fold and separates its two sides in the diagrams?'],
        ['Unequal pressure', 'What does the PDF give as the cause of the different steepnesses in an asymmetrical fold?'],
        ['Isoclinal fold', 'Which example is named alongside chevron folds on the classification slide?'],
        ['Low to moderate compression', 'Which force range in the lesson is associated with strata that have been gently squeezed into an open fold?'],
        ['Thrust fault', 'What kind of break is named for the movement of a fractured overthrust fold?'],
        ['Older rocks', 'Which rocks may end up sitting over younger rocks when the fold is pushed forward along a thrust?'],
        ['Brittle', 'Which word in the faulting slide describes rocks that tend to break when stressed?'],
        ['Fault trace', 'What label on the block diagram identifies where the fault plane meets the ground surface?'],
        ['Tension', 'What name is given to the force shown by arrows pulling rock blocks apart?'],
        ['Compression', 'What name is given to the force shown by arrows pushing rock blocks together?'],
        ['Tear fault', 'What alternative name does the PDF give to a strike-slip fault?'],
        ['Compound fault', 'What name does the movement slide give to a fault with both a sideways and an up-or-down component?'],
        ['Ruwenzori Mountains', 'Which East African example illustrates a block mountain rather than a fold mountain?'],
        ['Great Rift Valley', 'Which named African landform is given as the example of a graben?']
    ];

    const spinChoice = [
        ['Two outcrops experienced similar tectonic stress. One retains continuous curved layers, while the other has layers offset at a break. Which interpretation fits both?', 'The first folded and the second faulted', 'The first faulted and the second folded', 'Both faulted without any folding', 'Both formed without any deformation'],
        ['Which set contains all three factors the PDF uses to explain why rocks fold differently?', 'Elasticity, rock type and amount of pressure', 'Elasticity, rock colour and location in Africa', 'Rock type, cliff height and direction of sunlight', 'Amount of pressure, surface colour and thickness of soil'],
        ['Two otherwise similar layers receive the same pressure. The softer sample bends, while the harder one breaks. Which factor explains their different response?', 'The rock type', 'The amount of pressure applied', 'The direction of the force', 'The shape of the terrain above the samples'],
        ['One unbroken rock layer rises into an arch and then dips into a hollow. How should the two features be labelled in that order?', 'Anticline then syncline', 'Syncline then anticline', 'Horst then graben', 'Normal fault then reverse fault'],
        ['The limbs of an upward bend both dip at 35°. What two properties are established by that description?', 'It is a symmetrical anticline', 'It is an asymmetrical anticline', 'It is a symmetrical syncline', 'It is an asymmetrical syncline'],
        ['On a fold cross-section, one limb dips at 20° and the other at 55°. By how much do their steepnesses differ?', '35°', '75°', '20°', '55°'],
        ['Which feature would make a fold diagram look like a repeated zigzag instead of a series of rounded waves?', 'Sharp hinges and straight limbs', 'A wide opening and smooth, gently curving rock', 'Only a vertical offset along a break', 'A flat block between two breaks'],
        ['A rounded fold has a wide opening between its limbs. What evidence would rule out an overfold in the same cross-section?', 'Neither limb has been pushed over the other', 'The area contains layered rock', 'The rock layers experienced some compression', 'Both limbs belong to the same fold'],
        ['What must be added to a model of a strongly compressed fold to show an overthrust?', 'A break along which the folded rock has moved forward', 'A broader opening between the limbs', 'An extra layer with the same shape and no break', 'Two faults that drop a central crustal block'],
        ['A student labels the whole sloping fracture as a fault trace. Which feature should the trace label point to instead?', 'The intersection of the fracture with the ground surface', 'The entire sloping fracture below the surface', 'All the material below the fracture', 'The block lying above the fracture'],
        ['A fault diagram is flipped from left to right. What still identifies the hanging wall?', 'It is the block above the inclined fault plane', 'It is still on the right-hand side', 'It is the block that moved down in every fault', 'It must always be the tallest block in the drawing'],
        ['A side view shows the hanging wall below its original level relative to the footwall. Which pair of arrows would show the cause described for this fault?', 'Arrows pulling away from each other', 'Arrows pushing towards each other', 'Arrows sliding along the ground in opposite directions', 'Two arrows pointing down through the entire diagram'],
        ['A break has a footwall below the plane and a hanging wall above it. Which movement would make the fault reverse?', 'The hanging wall moves up relative to the footwall', 'The hanging wall moves down relative to the footwall', 'The blocks shift sideways with no up-or-down component', 'Both blocks move up by the same amount with no relative change'],
        ['A path visible from above used to be straight. It is now offset sideways where it crosses a fault, and both sides stay at the same height. Which sketch fits?', 'Strike-slip motion', 'A normal fault with only up-or-down motion', 'A reverse fault with only up-or-down motion', 'An open fold with continuous layers'],
        ['Which reading describes mixed movement along one fault?', 'A layer is offset sideways and sits higher across the break', 'The layer curves smoothly without a break', 'The layer is only lower across the break', 'The layer shifts sideways with no change in height'],
        ['Two bounding faults leave the central block standing higher than both sides. Which feature should a label placed on the central block name?', 'Block mountain', 'Rift valley', 'Syncline', 'Fault plane'],
        ['A sketch shows two exterior blocks and a low centre. What evidence would support a graben rather than a syncline?', 'Separate fractures bound the lower central block', 'Rock layers curve continuously through the centre', 'Both limbs dip equally towards the centre', 'The centre is merely lower than the sides'],
        ['Which caption preserves the names and landforms used for both African examples?', 'Ruwenzori: block mountain. Great Rift Valley: rift valley.', 'Ruwenzori: rift valley. Great Rift Valley: block mountain.', 'Ruwenzori: syncline. Great Rift Valley: chevron fold.', 'Ruwenzori: overfold. Great Rift Valley: fault plane.'],
        ['In a model of a horst, the central block is lowered until it is level with both neighbours. The breaks are still shown. Which defining feature has been lost?', 'The centre’s raised position relative to the surrounding blocks', 'The presence of a block in the middle of the cross-section', 'The fact that the rocks contain several layers', 'The existence of faults on either side'],
        ['Which pair could produce a low area at the surface through two different processes?', 'A syncline and a graben', 'A horst and a graben', 'A fault line and a fault plane', 'A symmetrical anticline and a block mountain'],
    ];

    const trueFalse = [
        ['One process linked to tectonic stress can bend rock layers without the layers breaking.', true, 'The lesson describes folding as bending under pressure.'],
        ['Two rock types must respond in the same way whenever the amount of pressure is the same.', false, 'Rock type and how readily it bends can influence the result.'],
        ['The amount of pressure belongs in an investigation of how strongly a layer folds.', true, 'The PDF includes amount of pressure among the factors that affect folding.'],
        ['The limbs of an asymmetrical fold are always equally steep.', false, 'The sides of an asymmetrical fold differ in steepness.'],
        ['An anticline can be symmetrical or asymmetrical.', true, 'The diagrams show that the upward shape and the steepness of the sides are separate ways to describe a fold.'],
        ['The PDF associates gently open folds with the strongest squeeze in its set of advanced examples.', false, 'It links open folds to low to moderate compression and overfolds to stronger compression.'],
        ['Both limbs of the overfold in the lesson dip in the same direction.', true, 'Strong compression can push one limb over the other.'],
        ['A chevron fold requires rounded bends and curved limbs.', false, 'Chevron folds have sharp bends with straight limbs.'],
        ['A folded sequence can also contain a fault.', true, 'The overthrust example shows a fold that fractures and then moves along a thrust fault.'],
        ['Older layers cannot move over younger layers in the overthrust example.', false, 'The lesson lists that arrangement as a possible outcome.'],
        ['Hard, brittle rock is associated with faulting in the PDF.', true, 'These rocks can break under stress.'],
        ['The footwall label belongs to the block above the fault plane.', false, 'The footwall is below the plane. The hanging wall is above it.'],
        ['Normal and reverse faults both have an up-or-down component in the lesson.', true, 'The two differ in which wall ends up higher relative to the other.'],
        ['A normal fault is used as the example of rock being pushed together.', false, 'The lesson links normal faults to tension and reverse faults to compression.'],
        ['One fault can record movement in both the horizontal and vertical directions.', true, 'The lesson calls the combined type a compound fault.'],
        ['A fault can only be recognised when one block stands higher than the other.', false, 'A strike-slip fault can offset features sideways without a height difference.'],
        ['The raised block in a horst needs faults on both sides in the lesson’s model.', true, 'The lesson describes the block mountain as a raised block between faults.'],
        ['A rift valley is identified in the lesson by a central block raised above its neighbours.', false, 'The centre of a graben lies below the adjoining blocks.'],
        ['The Great Rift Valley and Ruwenzori examples both illustrate faulting.', true, 'One illustrates a sunken block and the other a raised block.'],
        ['A mountain shape alone tells you whether it is a fold mountain or a block mountain.', false, 'You need to inspect the rock structure for continuous bends or a raised block between faults.']
    ];
    const sections = [
        {
            title: 'Rock Stress and Basic Folds',
            memory: [
                ['Plate movement', 'Builds up stress in the crust'],
                ['Rock elasticity', 'How readily the rock can bend'],
                ['Softer rock', 'More likely to bend under the pressure described'],
                ['Anticline', 'Upward arch in continuous strata'],
                ['Syncline', 'Downward bend in continuous strata'],
                ['Fold limb', 'One sloping side of a fold'],
                ['Symmetrical profile', 'Two limbs of the same steepness'],
                ['Asymmetrical profile', 'One limb steeper than its opposite limb']
            ],
            drag: [
                ['Strata curve upwards into an unbroken arch', 'Anticline'],
                ['Strata curve downwards into an unbroken hollow', 'Syncline'],
                ['Left and right sides have identical slopes', 'Symmetrical fold'],
                ['One side is markedly steeper', 'Asymmetrical fold']
            ],
            snake: [
                ['A slab has three layers. All three turn upwards together at the same point, with no break. Which observation confirms the arch is in the rocks themselves?', 'Each visible layer bends through the arch', 'Only the ground surface is higher there', 'One bed changes its colour in the middle', 'The photograph is wider at that point'],
                ['A fold is initially an even arch. The left limb later steepens while the right limb does not. What changes in its classification?', 'It becomes asymmetrical while remaining an anticline', 'It becomes a symmetrical syncline', 'It changes into a fault plane while staying symmetrical', 'It becomes a graben simply because one side steepens'],
                ['A cross-section shows a downfold. Both limbs dip at 30° towards the centre. Which description fits both observations?', 'Symmetrical syncline', 'Asymmetrical syncline', 'Symmetrical anticline', 'Asymmetrical anticline'],
                ['The source shows an axial plane through a fold. In a sketch of a symmetrical arch, which part should that plane pass through?', 'The hinge at the centre of the arch', 'Only the base of the left limb', 'The crest of a separate fold that is not part of the arch', 'The surface of an unrelated fault'],
                ['To test the effect of increasing pressure on folding, what should a pair of classroom rock-layer models have in common?', 'The kind of material used to make their layers', 'The amount of pressure applied to both', 'The final angle of both folds', 'The final shape of both models'],
                ['A learner must place a label where a red layer turns from sloping upwards to sloping downwards at the top of a fold. Where does it go?', 'At the crest of the red layer', 'At the bottom of a neighbouring trough', 'Across the entire slope below the fold', 'On the footwall beside an unrelated fault'],
                ['Which sketch makes it easiest to compare the anticline to an adjacent syncline in the same bed?', 'Follow the same unbroken layer through both an arch and a hollow', 'Show only a surface outline with no beds', 'Use separate layers that cannot be traced from one bend to the next', 'Draw a straight line across a fault that has no bends'],
            ]
        },
        {
            title: 'Advanced Fold Shapes',
            memory: [
                ['Open fold', 'Gently curved layers with a wide angle between the limbs'],
                ['Overfold', 'One limb is forced over its partner'],
                ['Overthrust fold', 'Folded strata break and are pushed along a fault'],
                ['Chevron fold', 'Repeated sharp angles between straight sides'],
                ['Lower compressional forces', 'Pressure associated with folds that remain wide open'],
                ['Strong compressional forces', 'Can force one fold limb over the other'],
                ['Thrust surface', 'The break along which a fractured fold can be pushed'],
                ['Older over younger', 'An arrangement possible after thrust movement']
            ],
            drag: [
                ['Wide gap between gently bent limbs', 'Open fold'],
                ['Both limbs dip the same way and one has been pushed over', 'Overfold'],
                ['A fractured fold is pushed forward along a break', 'Overthrust fold'],
                ['Repeated V-shaped bends with straight sides', 'Chevron fold']
            ],
            snake: [
                ['Two gentle folds of the same rock type have limb openings of 110° and 65°. Which sketch better illustrates the wide opening of the PDF’s open fold?', 'The 110° sketch', 'The 65° sketch', 'Both sketches have the same opening', 'Neither could show a wide opening because the layers are bent'],
                ['A model adds more compression to a fold. Which result turns the model into an overfold while leaving its layers unbroken?', 'One limb is pushed over the other', 'Both limbs move apart into a wider gap', 'They become a single flat bed again', 'The centre drops between two faults'],
                ['A drawing labelled overthrust shows bent layers but no displacement. Which missing evidence would best support the label?', 'The two sides of a thrust break are shifted relative to each other', 'Two limbs sit at the same angle', 'The sides of an open fold are widely spaced', 'Every bed has been coloured the same way'],
                ['An outcrop includes a fold with straight limbs and sharp hinges, but the top tips are worn down. Which intact part would preserve the clue that matters most?', 'Angular bends still visible in layers below the surface', 'A view of the cliff that hides all the layers', 'A flat area outside the outcrop', 'The colour of soil above the folded rock'],
                ['Which comparison correctly uses the lesson’s pressure clue without judging the folds by size alone?', 'An overfold records stronger squeezing than the open-fold example', 'An open fold records more squeezing than an overfold by definition', 'A larger drawing always represents stronger compression', 'Equal pictures always show faults rather than folds'],
                ['Two groups model folded layers in different ways. One creates an overfold and the other creates an overthrust. Which event earns the second group’s different label?', 'The layers fracture and shift along a thrust surface', 'The layers have the same colour before and after bending', 'One limb of an unbroken fold becomes steeper', 'A wide angle remains after gentle compression'],
                ['Why would a classification based only on whether the fold points up or down miss a chevron structure?', 'It would ignore the sharp shape of the hinges and the straight limbs', 'It would prove there cannot be any layered rock', 'It would describe the sideways movement of a tear fault instead', 'It would require the fold to have just one limb']
            ]
        },
        {
            title: 'Fault Anatomy and Movement',
            memory: [
                ['Fault line', 'Line of weakness in the crust'],
                ['Fault plane', 'Fracture surface along which blocks move'],
                ['Fault trace', 'Line where the fracture surface intersects the ground'],
                ['Hanging wall', 'The block positioned above the inclined fracture surface'],
                ['Footwall', 'The block positioned below the inclined fracture surface'],
                ['Tension', 'Force acting to pull blocks apart'],
                ['Compression', 'Force acting to push blocks together'],
                ['Compound displacement', 'Both a sideways shift and a change in level']
            ],
            drag: [
                ['Whole inclined fracture surface below ground', 'Fault plane'],
                ['Intersection of that surface with the ground', 'Fault trace'],
                ['Rock block sitting above the inclined break', 'Hanging wall'],
                ['Rock block sitting below the inclined break', 'Footwall']
            ],
            snake: [
                ['A sketch marks a plane sloping under the right block. Which position describes the rock immediately below that plane?', 'The footwall', 'The fault trace', 'The hanging wall', 'The trough of a syncline'],
                ['A horizontal coloured bed is now 2 m lower in one block than its matching section in the other. What does that measurement establish?', 'There was a vertical component of movement', 'There must have been only sideways movement', 'The plane dips at exactly 2°', 'The fault is certainly a tear fault'],
                ['A mapping team measures a 3 m offset in plan view and a 1 m difference in elevation across the same break. Which label fits both readings?', 'Compound fault', 'Purely vertical normal fault', 'Strike-slip fault with only sideways motion', 'Open fold'],
                ['Two blocks move upwards at the same time. What evidence would still be needed to show they moved along a fault relative to each other?', 'A matching bed is displaced across a break between them', 'A single unbroken bed is level across both blocks', 'Each block is coloured differently in the model', 'Their common height is shown with the same upward arrow'],
                ['A reverse-fault cross-section is missing its force arrows. Which direction should the arrows indicate?', 'The blocks are being pushed towards one another', 'The blocks are being pulled away from one another', 'The blocks slide parallel to the fault trace with no push together', 'Both arrows point away from the fold hinge'],
                ['Which pair of sketches would let you compare sideways and upward offsets most directly?', 'A view from above and a side cross-section of the same fault', 'Two unrelated views taken from above', 'Two sketches of the unfaulted surface only', 'A soil map and a symmetrical fold sketch'],
                ['A geographer finds a geological line separating two colours. The coloured layers match and are unbroken across the line. What is the most cautious conclusion?', 'The line alone does not show that the beds fractured and shifted there', 'The line proves that a normal fault dropped the right-hand block', 'The line shows that both horizontal and vertical movements occurred there', 'The line must be where an overfold was pushed forward along a thrust']
            ]
        },
        {
            title: 'Fault Types and Landforms',
            memory: [
                ['Normal fault', 'The hanging wall drops relative to its neighbour under tension'],
                ['Reverse fault', 'The hanging wall rises relative to its neighbour under compression'],
                ['Strike-slip fault', 'The blocks move sideways past one another'],
                ['Relative elevation', 'The height of a block compared with the neighbouring blocks'],
                ['Horst', 'A high block between two faults'],
                ['Graben', 'A low block between two faults'],
                ['Ruwenzori', 'East African example of a fault-block mountain'],
                ['Great Rift Valley', 'The African example associated with a sunken block']
            ],
            drag: [
                ['Sideways offset with no measured change in height', 'Strike-slip fault'],
                ['Pulling apart and a relative step down on the hanging-wall side', 'Normal fault'],
                ['A crustal block stands above both neighbours', 'Horst'],
                ['Faults border a central block that has dropped', 'Graben']
            ],
            snake: [
                ['A ridge model has three blocks. What check would establish that the central block really lies above both of the blocks around it?', 'Compare the centre’s height separately with each neighbouring block', 'Compare the centre only with the tallest point on the page', 'Check that two rock types have the same colour', 'Measure only the length of the lower valley'],
                ['A diagram of a graben omits one of its two side faults. What should the completed drawing show?', 'A second fracture at the opposite edge of the depressed block', 'A third limb dipping down inside the central block', 'A curved unbroken arch rising through the entire model', 'A second horizontal line along the same fault plane'],
                ['The west side of a high block is faulted, but the east side consists only of continuously bent layers. Which part of the interpretation “fault-block mountain between faults” is unconfirmed?', 'Faulting on both sides of the raised block', 'That the west side has a mapped fault', 'That the land is higher at the centre', 'That the rock includes layers'],
                ['A report refers to the central landform as a graben but places its block above both sides. What label fits the stated block position?', 'Horst', 'Trough', 'Open fold', 'Hanging wall'],
                ['A model of the landform near Ruwenzori has been assembled as a smooth, continuous arch. What structural change would bring it in line with the source’s example?', 'Show a higher crustal block bounded by breaks on both sides', 'Make both limbs wider without adding any fractures', 'Replace the arch with a smooth continuous downfold', 'Add sideways movement without changing the height of any block'],
                ['A diagram follows the same bed through a low faulted centre and into higher beds on either side. What result should the survey note?', 'Relative lowering of the middle block compared with both sides', 'A smooth bend without any offsets', 'Relative uplift of the middle block compared with both sides', 'Sideways movement confirmed without any difference in level'],
                ['A learner mixes up a fault type with a landform by saying a strike-slip fault is the same thing as a graben. Which correction gives the two different categories?', 'Strike-slip describes movement along a fault, while graben describes the position of a fault-bounded block', 'Strike-slip and graben are both names for rock elasticity', 'Strike-slip is a fold shape, while graben names the surface of a fracture', 'Strike-slip describes a high block and graben describes a low block']
            ]
        }
    ];

    const millionaire = [
        ['Which chain best explains the connection between this topic and plate tectonics?', 'Moving plates build up stress that can bend or break crustal rock', 'Bending rock makes the crust stop building up any stress', 'Fault lines change into entirely separate plates before any stress exists', 'Mountain and valley labels create the pressure that deforms rock', 'Start with the cause and follow what changes in the crust.'],
        ['A learner puts rock colour and rock elasticity in a table of possible causes of folding. Which entry should be kept based on the lesson?', 'Rock elasticity, because it affects the rock’s ability to bend', 'Rock colour, because every bright layer responds with the same motion', 'Both, because the slide uses them to explain folding', 'Neither, because only the name of the landform matters', 'Think about the property that affects how willing a layer is to bend.'],
        ['A cross-section has an anticline at its centre. Which addition would place a syncline beside it in the same layer?', 'Continue one limb down into a trough and back up', 'Add a break that lifts an isolated block', 'Continue the top as a flat bed with no more bends', 'Slide the next block sideways and leave the first fold untouched', 'Trace what the same layer would do next.'],
        ['When both limbs belong to the same fold, what measurement would help test the claim that their slopes are equal?', 'Measure each limb’s angle from the same horizontal reference', 'Measure the width of the whole image only', 'Count the number of rock layers on the right side only', 'Measure each angle from a different tilted reference', 'Make the comparison using the same reference line.'],
        ['Pressure becomes stronger on one side of an originally symmetrical fold. Which outcome matches the lesson’s explanation?', 'One limb can become steeper than the other', 'Both limbs must keep the same angle', 'The pressure can only shift the fold sideways without changing its shape', 'The original arch must immediately become a graben', 'The lesson links uneven force to a difference between the two limbs.'],
        ['Two pictures show folds with a wide opening. One is taller simply because the artist used a larger scale. What makes the open-fold diagnosis valid in both?', 'The large angle between the limbs', 'The height of the taller figure on the screen', 'The number of labels written above each fold', 'The scales being different from one another', 'Use the relationship of the limbs rather than the size of the picture.'],
        ['In a highly compressed cross-section, the two limbs of a fold now dip in the same direction. When traced along the rock, the layer remains continuous. What can be concluded?', 'The geometry fits an overfold, with no evidence there of a thrust fracture', 'The geometry proves both an open fold and a fault plane', 'The layer has definitely moved across an overthrust fault', 'The fold must be a symmetrical trough with equal opposing slopes', 'Check both the direction of the limbs and whether the rock is broken.'],
        ['A class sorts an overthrust separately from an unbroken overfold. Which kind of evidence is decisive for the overthrust?', 'Older rock carried over younger rock along a fractured fold', 'Layering only, with no sign that it was bent or shifted', 'A wider and wider angle between gently bent limbs', 'The two rocks having the same name', 'Look for the effect of movement along a break.'],
        ['A model is made from several layers with straight segments that meet at sharp tips after strong pressure is applied. Which two details should a caption highlight?', 'The layers formed angular bends and kept straight limbs', 'The rock stayed flat and separated into a sunken crustal block', 'The limbs rounded off and formed a gently open arch', 'A single fault shifted everything sideways without any bends', 'The sides and bends together identify the advanced shape.'],
        ['A teacher files open fold, chevron and isoclinal under “Examples of folds”. Which term belongs in a different section of the lesson?', 'Strike-slip', 'Chevron', 'Open fold', 'Isoclinal', 'Find the label for movement on a break.'],
        ['A cross-section shows offset beds in a hard rock that broke. Which additional drawing would show the orientation of the movement more clearly?', 'Draw matching beds against a common reference on both sides of the break', 'Hide the broken bed on one side and label only the colour on the other', 'Draw an unbroken layer through the same offset without explaining the change', 'Draw a valley at a separate location instead of the broken beds', 'Use a rock layer you can recognise on both sides.'],
        ['From above the ground, a surveyor follows a visible line of faulting. How does the mapped line relate to the fault plane below?', 'The line is where the plane reaches the surface', 'The line by itself represents every point on the plane under the ground', 'The line is the whole rock block below the plane', 'The line is the position of the hanging wall before it moved', 'A line on the surface has less extent than the full inclined fracture.'],
        ['A fault plane is drawn under a rock block on the left. What has to be true for that left block to be called the hanging wall?', 'It must lie above the dipping surface', 'It must be lower than every other visible block', 'It must have moved up under compression', 'It must sit below the entire dipping surface', 'Name the block from its position relative to the plane before deciding fault type.'],
        ['On a normal fault, the hanging wall starts at the same marker height as the footwall. It drops 4 m relative to that marker. Where would you find its displaced marker?', '4 m lower than the matching footwall marker', '4 m higher than the matching footwall marker', 'The same height but 4 m sideways', 'The same height without any offset', 'Apply the direction of relative motion to the given height.'],
        ['A reverse-fault drawing labels the hanging wall correctly but shows it dropping relative to the footwall. Which correction keeps the intended fault type?', 'Show the hanging wall displaced upwards relative to the footwall', 'Keep the displacement but label the force tension', 'Keep the movement and add a sideways arrow only', 'Remove the break so both sides form an open fold', 'The given fault type specifies which side rises.'],
        ['Two adjoining blocks squeeze together without shifting along their intact contact. Which missing observation would support calling their boundary a reverse fault?', 'The rock has fractured and the hanging wall has moved up relative to the footwall', 'The two sides were both given a height on a drawing', 'One bed crosses the contact without interruption', 'The blocks were labelled A and B before the force was applied', 'Compression alone describes the force. Look for evidence of a break and relative movement.'],
        ['A street crossing a fault now turns at the break. What evidence in a top view would indicate a sideways component of the fault rather than a change only in elevation?', 'The centre line of the street has a horizontal offset at the fault trace', 'The houses on both blocks have different roof colours', 'The cross-section shows one block higher with no position change in plan', 'The street runs parallel to the same fault from beginning to end with no offset', 'Trace where the street would naturally meet on the two sides.'],
        ['A fault repeats a 5 m sideways shift and adds a 2 m vertical shift. How many different directions of displacement need to be recorded?', 'Two', 'One, because only the larger value matters', 'Three, because both sides of the fault add a third direction', 'None, because the movement is recorded at one fault', 'Both sideways and up-or-down changes belong in the record.'],
        ['Which record would allow a geographer to separate a pure strike-slip movement from a compound movement with the same sideways offset?', 'Whether matching parts of the rock are also offset in height', 'Which way the page is facing', 'Whether both blocks contain at least one coloured layer', 'Which side of the fault was drawn first', 'Look for a vertical component accompanying the horizontal one.'],
        ['An illustrator labels a broad low area as a rift valley. Where should the two faults go for that interpretation to fit the PDF?', 'Along the edges of the sunken central block', 'In the centre of each neighbouring block without bounding the low area', 'Both along the same edge of the central block', 'On the top of a separate fold mountain', 'The faults need to enclose the feature being named.'],
        ['A block is 100 m high relative to the west neighbour and 60 m high relative to the east neighbour. Faults bound it on both sides. What can you infer?', 'It is higher than both neighbours even though the differences are unequal', 'It must be a rift valley because neither difference is zero', 'It can be a horst only if both neighbours are at the same height', 'It must be a symmetrical anticline because it has two sides', 'Compare the sign of both differences.'],
        ['After a diagram’s central block moves down, its flanking blocks remain at their starting levels. Which feature would appear and why?', 'A graben because the central block is lower relative to both sides', 'A horst because the middle block now stands higher', 'An anticline because the rock layers are continuous and arch upwards', 'A fold limb because the middle block has no faults at its edges', 'Use the height of the middle block compared with both neighbours.'],
        ['Two low areas look equally wide in photographs. Which extra cross-section would favour a folded origin for one of them?', 'Continuous rock layers curve down and back up under the low area', 'A dropped block is cut off on both sides by faults', 'A raised block is flanked by two vertical offsets', 'A tear fault moves both sides sideways at the same height', 'Trace the geometry of the beds below the surface.'],
        ['A photo of the Great Rift Valley and one of a fold valley both show low ground. Which caption is specific to the Great Rift Valley example in the PDF?', 'A region illustrating a downthrown block between crustal breaks', 'An example of the axial plane of a symmetrical anticline', 'A valley that shows only a bend without a fault', 'A low surface formed by the crest of an unbroken fold', 'Think of the part of the lesson that pairs this example with a graben.'],
        ['A high surface is photographed at Ruwenzori. Which field clue would connect the mountain to the mechanism in the lesson?', 'Faults separate the high crustal block from adjacent blocks', 'Only parallel stripes of rock extend unbroken through the mountain', 'The neighbouring low area is a gently bent limestone layer', 'The height of the mountain is sufficient without any geological evidence', 'The example concerns the structure on either side of the elevated block.'],
        ['The two wall names are known in a drawing, and the nearby arrows indicate pulling apart. Which observation would make the result inconsistent with a normal fault?', 'The hanging wall stands higher relative to the footwall after displacement', 'The hanging wall stands lower relative to the footwall after displacement', 'A break offsets a formerly continuous bed', 'The fault plane dips beneath the hanging wall', 'Look for a displacement opposite to the expected one.'],
        ['A diagram contains both a curving fold and a sloping fracture. Which check would show a transition from bending into thrusting in the same rocks?', 'Trace the bent layers until they are cut and shifted along the sloping fracture', 'Trace an unbroken fold in a separate area and ignore the fracture', 'Measure the brightness of the two exposures only', 'Count the names of the fold’s limbs without tracing the rock', 'Look for bent beds that also show a break and displacement.'],
        ['Which statement gives the right reason for keeping fault line and fault plane as separate entries?', 'One describes the linear feature, while the other describes the surface along which motion occurs', 'Both names apply only to how much a block has been raised', 'One describes a normal-fault block and the other a reverse-fault block', 'The terms are interchangeable because a line and a plane have the same extent', 'Compare a line with the full surface in a block diagram.'],
        ['A question asks for a force and then for the evidence of deformation. Which pair answers both for a folded outcrop?', 'Compression and layers turning through continuous bends', 'A rift valley and one particular angle of light', 'A fault trace and the label on a photograph', 'Strike-slip and straight unbroken horizontal beds', 'Select the pressure process and the shape that remains in the rock.'],
        ['A class sees mountains and valleys but cannot tell how they formed from their contours alone. Which observations would best separate the two processes from the lesson?', 'Trace whether the beds curve continuously or are broken and shifted across faults', 'Check only how many mountains look high and leave the rocks unexamined', 'Measure only the width of each valley with the same ruler', 'Use the colour of the diagram to assign a process to each feature', 'The deciding evidence is the structure of the rock layers.']
    ];

    const jeopardy = [
        ['What does the lesson’s opening comparison show about the relationship between plate motion and changes to the crust?', 'Moving plates place the crust under stress. The rock can respond by bending or by breaking and shifting.'],
        ['Why is stress a more useful explanation of the two photographs at the beginning than simply saying both show visible layers?', 'Stress can explain why the rocks changed shape or broke. Layering is a feature of the material before or after either change.'],
        ['A class can change the pressure and the rock type in a model. How should it set up two trials to investigate the effect of rock type alone?', 'Apply the same amount of pressure in the two trials and change the type of material. Compare how much it bends or whether it breaks.'],
        ['Why can a layered exposure alone be insufficient evidence that it has been folded?', 'Layers can be visible without being bent. Folding is demonstrated by a change in the shape of the layers, such as a continuous arch or trough.'],
        ['In one fold the left limb is steeper, and in a second the right limb is steeper. What aspect of the classification would the two folds share?', 'Both are asymmetrical because the two limbs differ in steepness, regardless of which side is steeper.'],
        ['Why would calling two folds anticlines tell you little about which one has more unequal sides?', 'Anticline identifies an upward bend. Symmetry is a separate comparison of the steepness of the two limbs.'],
        ['A bed dips down towards a fold trough on both sides. How would its slopes be oriented around a neighbouring crest?', 'They would drop away from the crest on both sides of the upward arch.'],
        ['What information is lost if a diagram labels the axial plane but leaves out the shapes of the limbs?', 'The diagram locates the plane through the hinge but no longer shows how the limbs dip or whether they are equal, open, steep or overturned.'],
        ['Two sketches use the same unbroken layer. One encloses a wide angle at a bend, and the other has one limb pushed over its partner. What would the lesson infer about the forces?', 'The first fits an open fold made under lower to moderate compression. The second fits an overfold formed under stronger compression.'],
        ['How can a fold have one side steeper without necessarily being pushed right over onto the other limb?', 'Unequal pressure can make an asymmetrical fold. An overfold is a further change in which one limb is forced over and both limbs dip in the same direction.'],
        ['Which change would you mark between an overfold stage and an overthrust stage in a series of diagrams?', 'Mark the formation of a thrust break and show the folded material displaced along it.'],
        ['If an older bed lies above a younger one, what additional evidence would tie that arrangement to an overthrust in the lesson?', 'Look for folded layers cut by a thrust fault and displaced forward along that surface.'],
        ['Which feature of a chevron fold would you highlight if the caption could contain no information about its age, location or colour?', 'The hinge is sharp and angular, and the limbs leading to it are straight.'],
        ['Why might a student sketch keep the bends pointed even though the strata run continuously through the folds?', 'A sharp hinge can be part of a continuous chevron fold. An angular shape by itself does not show that the rock has fractured.'],
        ['How could a student use both the pressure notes and the visible angle to identify the least tightly folded example?', 'Choose the fold with a wide angle between the limbs and match it to the explanation of low to moderate compression.'],
        ['What would a side view reveal about the open and overfold profiles that a photograph of their surface decorations might conceal?', 'It would show the wide angle of the open fold and the two limbs dipping in the same direction in the overfold.'],
        ['Give a clue that a hard, brittle bed fractured instead of merely flexing under stress.', 'The bed ends at a break and its continuation is displaced across that break instead of following a continuous bend.'],
        ['How can someone draw the fault trace on a flat map even though the fault plane is a three-dimensional feature?', 'Plot the line where that plane intersects the ground surface.'],
        ['When viewing a cross-section, how do you tell the hanging wall from the footwall without knowing which type of fault occurred?', 'Locate the inclined plane. The hanging wall is above it and the footwall is below it.'],
        ['A learner describes which side is higher before identifying either fault block. Why is that insufficient to decide whether it is a normal or reverse fault?', 'The types depend on the direction of the hanging wall relative to the footwall, so the side names and relative changes must be identified.'],
        ['Why can the footwall be described as relatively raised on a normal fault even if the drawing shows only the hanging wall moving?', 'The hanging wall has moved down relative to the footwall, leaving the footwall higher in the comparison even if the drawing keeps it fixed.'],
        ['What evidence about force would distinguish how normal and reverse faults started, apart from their final offsets?', 'Normal faulting begins with tension pulling the blocks apart. Reverse faulting is associated with compression pushing them together.'],
        ['Two drawings show the same pair of marked layers with equal height offsets but opposite directions of movement. What extra information would separate normal from reverse?', 'Identify the hanging wall by locating the plane and determine whether that block moved down or up relative to the footwall.'],
        ['If a side view does not show a difference in level at a mapped break, how could a learner still check for a tear fault?', 'Look from above and see whether corresponding features are offset sideways across the fault trace.'],
        ['In a compound fault, why would reporting only a vertical height difference be incomplete even if the number is accurate?', 'It would omit the sideways component. Both directions describe how far and in what way the blocks moved relative to one another.'],
        ['What observations should a mapper compare to avoid mistaking two separate faults for one fault with compound movement?', 'Check that both the sideways and up-or-down offsets belong to the same fracture surface or trace.'],
        ['Explain why both the amount and the direction of displacement can matter when comparing two faults with similar-looking fracture surfaces.', 'Similar planes can have different movements. Direction distinguishes vertical, horizontal or mixed movement, while amount describes the size of the offset.'],
        ['A valley cross-section shows two faults, one on each side of a central block. Which comparison establishes that this structure is a graben?', 'The central block lies lower than the surrounding blocks on both sides.'],
        ['Why is one fault at the edge of an elevated rock block insufficient on its own to demonstrate the horst model?', 'A horst must be fault-bounded on both sides and higher than its neighbours. One fault confirms only one boundary.'],
        ['How could an illustrator make the contrast between horst and graben clear while using the same pattern of three differently coloured blocks?', 'Keep the central block and both fault contacts. In one drawing place the centre higher than both sides and in the other place it lower.'],
        ['Explain why the lower surface of a syncline and the floor of a rift valley can look similar on a contour map but differ below ground.', 'Both make low ground. In a syncline the strata curve into a trough, while in a rift valley a lowered block is separated by faults.'],
        ['What kind of rock structure would help separate a mountain linked to an anticline from an elevated fault block near Ruwenzori?', 'The anticline has continuously arched beds. The Ruwenzori-style block mountain has faults bounding an elevated middle block.'],
        ['Give one raised and one lowered African example from the PDF and connect each to its landform term.', 'Ruwenzori illustrates a raised block mountain or horst. The Great Rift Valley illustrates a lowered rift valley or graben.'],
        ['A survey notes a valley between two faults and a nearby set of sharp angular folds. How would you keep these observations separate in a report?', 'Describe the valley as a fault-bounded block if its centre is downthrown. Describe the nearby folds by their angular bends and straight limbs.'],
        ['What would be hidden if both the high and low models used only the words hanging wall and footwall and left out horst and graben?', 'The wall names locate blocks at an individual fault. Horst and graben identify the whole central block between two faults and its position relative to the sides.'],
        ['Why should a photograph taken straight down be paired with a side view when distinguishing an upthrown block from a downthrown one?', 'A side view shows relative elevations and the displacement of beds. A view from above alone mainly shows the layout and traces.'],
        ['Two drawings label their landforms “mountain”. What geological evidence rather than surface height explains why one is a fold mountain and the other a block mountain?', 'The fold mountain has bent layers. The block mountain is a raised block separated from neighbouring blocks by faults.'],
        ['A weakly squeezed layer bends without a break. A much more strongly squeezed feature bends, fractures and shifts. What does that comparison show about separating the two processes?', 'They can be stages in the same history. Bending makes a fold, and further deformation can also produce movement along a fault.'],
        ['Why would treating all pressure acting on rocks as compression fail to explain the two vertical fault examples in the lesson?', 'Reverse faulting is linked to pushing together, whereas normal faulting is linked to tension pulling apart. Both can have vertical motion.'],
        ['Describe a field record that would let another learner identify the structure without seeing the outcrop.', 'Record whether beds bend continuously or break, the directions and angles of any fold limbs, and the positions and offsets of matching layers across faults. Include whether any central block is higher or lower than its neighbours.']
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
