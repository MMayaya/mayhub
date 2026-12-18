window.MayGrade11Term2HillyLandscapes = (() => {
    const definitions = [
        ['Humid landscape', 'A landscape in a region with relatively abundant moisture.'],
        ['Arid landscape', 'A landscape in a region where little water is available.'],
        ['Horizontal strata', 'Rock layers that lie flat rather than tilting.'],
        ['Uniform resistance', 'The tendency of rock layers to withstand erosion to a similar degree.'],
        ['Chemical weathering', 'Breakdown or alteration of rock through chemical reactions.'],
        ['Mechanical weathering', 'Physical breakdown of rock without a change in its chemical composition.'],
        ['Dissolution', 'The process in which material dissolves in water.'],
        ['Oxidation', 'Weathering involving a reaction with oxygen, such as the rusting of iron in rock.'],
        ['Biological weathering', 'Rock weakening or breakdown caused by living organisms.'],
        ['Ice wedging', 'Rock splitting as water freezes and expands inside a crack.'],
        ['Exfoliation', 'Surface rock peeling away in sheets, linked in this lesson to expansion and contraction during heating and cooling.'],
        ['Sandblasting', 'The wearing away of an exposed rock surface by wind-driven sand.'],
        ['Basaltic plateau', 'An elevated, relatively flat-topped landform made of basalt layers left by lava flows.'],
        ['Fissure', 'A crack or opening through which lava can escape.'],
        ['Crustal uplift', 'Upward movement of part of Earth’s crust.'],
        ['Vertical joint', 'An upright fracture in rock, such as the breaks visible in the plateau’s basalt.'],
        ['Scarp', 'A steep slope or cliff that forms a break between higher and lower ground.'],
        ['Scarp retreat', 'The backward movement of a steep slope while it broadly retains its height and profile in the lesson’s model.'],
        ['Back wasting', 'Gradual wearing away of a slope, shown in this lesson as the slope becoming gentler and the valley widening.'],
        ['Erosion', 'The wearing away and removal of material from the landscape.']
    ];

    const terms = [
        ['Rounded slopes', 'What profile would you expect on the hilltops in the wetter scene rather than the sharp-edged scene?'],
        ['Angular and steep slopes', 'How does the source describe the sides of the hills in arid areas?'],
        ['Deep soil', 'Which soil condition is shown in the humid column of the landscape comparison?'],
        ['Thin, coarse soil', 'Which two-part description fits the soil listed for arid hills?'],
        ['Sedimentary rock', 'Which main class of rock makes up the typical hilly landscapes described on page 3?'],
        ['Moisture and temperature', 'Which two conditions does the wet-area slide link to strong chemical weathering when they are high?'],
        ['Carbon dioxide', 'Which gas is shown combining with rainwater in the wet-weathering example?'],
        ['Carbonic acid', 'Which weak acid is named as a product of rainwater mixing with carbon dioxide?'],
        ['Rust', 'What visible product can form when iron-bearing rock reacts with oxygen?'],
        ['Bacteria', 'Which microscopic organisms are named alongside roots as agents that can weaken rock?'],
        ['Burrowing', 'What animal activity exposes previously covered rock to the weather?'],
        ['Contraction', 'After heated rock expands, what change does the cooling stage of the exfoliation example bring?'],
        ['Lightning', 'Which sudden weather event is listed for splitting rock through intense heat?'],
        ['Basalt', 'Which rock solidifies in horizontal layers in the plateau formation sequence?'],
        ['Drakensberg', 'Which mountain region is the lesson’s present-day example of black basalt cliffs?'],
        ['Gondwana', 'Which ancient landmass was breaking apart in the basaltic plateau example?'],
        ['Zimbabwe', 'Which country does the formation slide say the lava reached?'],
        ['170 million years ago', 'What approximate age does the written formation slide give for the breakup episode it describes?'],
        ['Pediment', 'In the retreat diagram, which label is on the gentler surface directly below the scarp?'],
        ['Pediplain', 'Which label lies farther out on the low surface than “pediment” in the retreat diagram?']
    ];

    const spinChoice = [
        ['Which survey record best matches the humid hills in the lesson?', 'Rounded hill profiles and deep soil', 'Angular hill profiles and deep soil', 'Rounded hill profiles and thin, coarse soil', 'Angular hill profiles and thin, coarse soil'],
        ['Which observation would show that hilly terrain alone is a poor clue to regional moisture?', 'The source shows hills in both wet and dry regions', 'The source shows hills only where soils are deep', 'The source places all hills on basaltic cliffs', 'The source uses one climate for both photographs'],
        ['Which field description fits the rock layers typical of the hills in the PDF?', 'Flat-lying sedimentary layers of broadly similar resistance', 'Steeply tilted layers of alternating resistance', 'Only freshly cooled lava with no sedimentary layers', 'Rock with no regular layering anywhere in the exposure'],
        ['In which part of a field record would orange staining near exposed iron-bearing grains be strongest evidence?', 'Chemical alteration', 'Frost expansion only', 'Surface uplift only', 'Wind moving sand without mineral change'],
        ['How does dissolution differ from wind-driven abrasion?', 'Dissolution removes material into water, while abrasion wears the surface physically', 'Both require rust to form first', 'Dissolution is caused by wind and abrasion by acid in water', 'Both rely on water freezing in a crack'],
        ['Which observation shows how roots could weaken rock?', 'Roots extend into existing gaps and widen them as they grow', 'Roots form basalt layers from molten rock', 'Roots move the full scarp backwards without changing its base', 'Roots dissolve all the sand that moves across a rock face'],
        ['Which stage in the frost diagram applies force to the sides of the crack?', 'Water in the crack expands as it freezes', 'The intact rock first stands in dry air', 'Loose sand passes the rock without entering', 'The water disappears before temperatures fall'],
        ['A heated surface cools repeatedly and begins to lose outer sheets. Which record is most relevant to explaining the change?', 'The sequence of expansion and contraction', 'The distance to Zimbabwe', 'Rust formation in a nearby rock', 'The height of unrelated hills in the valley'],
        ['Which pair of observations would point to sandblasting rather than freezing in cracks?', 'Wind-driven grains and wear on an exposed face', 'Expanding ice and a widening crack', 'Iron-bearing rock and new rust', 'Roots in joints and soil collecting next to the rock'],
        ['Which situation would best fit the PDF’s dry-area examples without making a claim about chemical reactions?', 'A rock splits after a lightning strike', 'Iron in rock forms rust after reacting with oxygen', 'Rock material goes into solution', 'Carbon dioxide combines with rainwater'],
        ['Which sketch best identifies the basaltic plateau in profile?', 'An extensive high, flat top edged by steep slopes', 'A continuous arch with no flat land at its summit', 'A broad, shallow valley surrounded only by rounded hills', 'A low and narrow ledge on the floor of a valley'],
        ['What would you look for to identify joints rather than layers in the plateau cliff?', 'Fractures that run vertically across the horizontal basalt beds', 'The flat boundaries between adjacent basalt beds', 'The smooth top of the entire plateau by itself', 'Loose soil on the floor of the valley'],
        ['Place the plateau-formation steps in the order shown in the lesson.', 'Lava pours through fissures, spreads and cools into basalt layers', 'Basalt layers melt first, form deep soil and then release rainwater', 'A rounded hill retreats first and then turns into fresh lava', 'Lava cools underground before pouring out as a solid layer'],
        ['A report treats lava flows and crustal uplift as identical processes. Which correction fits?', 'Flow supplies the rock layers and uplift can raise the crust', 'Uplift adds lava while flow pushes the crust upward', 'Both terms mean layers dissolve in water', 'Both terms describe the same process of slope erosion'],
        ['Which change would most directly start the backwards movement in the scarp retreat model?', 'Rock weakens and is removed near the base of the steep slope', 'New layers of basalt pile up on top of the scarp', 'A gentler valley slope is raised by uplift at its centre', 'The original top becomes flat with no change at the cliff base'],
        ['On overlaid profiles, the scarp face stays equally steep but shifts 10 m back. What has the measurement described?', 'A change in the position of the steep slope', 'A change of 10 degrees in its slope angle', 'An increase of 10 m in its height', 'An underground lava flow 10 m thick'],
        ['Which sequence best illustrates the source’s back-wasting diagram?', 'An initial steep slope, erosion, then a lower and gentler slope', 'A gentle slope, new basalt supply, then a high flat plateau', 'An intact cliff, no erosion, then the same cliff at the same position', 'A scarp face that is drawn in the same shape at every labelled stage'],
        ['Which measurements would best distinguish a retreating steep face from a valley slope becoming gentler?', 'Position of the face and change in slope angle through time', 'Colour of each rock and the name of the nearest settlement', 'The date of Gondwana’s breakup and number of continents', 'The size of the notes on each figure'],
        ['A valley widens and its sides become less steep. Which of the two slope processes does the lesson use to explain that combination?', 'Back wasting', 'Scarp retreat with an unchanged face', 'Fissure-fed lava flow', 'Crustal uplift alone'],
        ['Why would a cross-section showing unaltered rock inside a split boulder support mechanical weathering?', 'The boulder broke physically while the rock material remained the same', 'The break proves the boulder dissolved in water', 'The parts have turned into a different mineral', 'A long split can only have been formed by a lava flow']
    ];

    const trueFalse = [
        ['Rock layers in the typical hilly landscape are described as broadly alike in their resistance to erosion.', true, 'The characteristics slide describes the sedimentary layers as uniformly resistant.'],
        ['The PDF compares arid hills with deep soil typical of wetter settings.', false, 'Thin, coarse soil is the arid example. Deep soil is linked to humid hills.'],
        ['Warm conditions and abundant moisture can favour chemical weathering.', true, 'The wet-area slide names both as conditions for the dominant processes there.'],
        ['An animal must chemically change a mineral itself for its burrow to affect weathering.', false, 'Digging can expose surfaces to later weathering without the animal altering a mineral itself.'],
        ['Weathering can leave a visible rusty surface on iron-bearing rock.', true, 'Oxidation can produce that iron-rich weathering product.'],
        ['Mechanical weathering is defined by changes to the rock’s mineral chemistry.', false, 'It physically changes the rock while leaving its chemical composition unchanged.'],
        ['The ice-wedging model needs some water in a crack even though the process is listed under the dry-area examples.', true, 'Water has to enter a crack before it can freeze and expand.'],
        ['Wind-driven sand wears a rock by causing water trapped inside a crack to freeze.', false, 'Sand hits and wears away the surface. Freezing applies force inside a water-filled crack.'],
        ['Heating and cooling can repeatedly change the size of the outer rock in the exfoliation example.', true, 'The source describes expansion with heating and contraction with cooling.'],
        ['The lesson places basaltic plateaus on only one continent.', false, 'It describes the landforms as occurring across the continents.'],
        ['Molten rock in the formation example travels through fissures before cooling into layers.', true, 'The formation slide follows lava from the fissures to flat-lying basalt.'],
        ['Basalt joints and basalt bedding are shown with the same orientation in the typical plateau.', false, 'The lesson contrasts vertical joints with horizontal layers.'],
        ['The existence of modern basalt cliffs gives the lesson a visible feature to connect to ancient lava flows.', true, 'The Drakensberg cliffs are its present-day example.'],
        ['The scarp retreat slide puts the first weathering and erosion on the flat top instead of at the base.', false, 'It identifies processes at the base of the steep face.'],
        ['Backward movement of a scarp can leave less width on the high land behind it.', true, 'In the model, the face retains its profile as the high ground narrows.'],
        ['If a scarp retreats as described, its steep face has to lose all its height at once.', false, 'The diagram models the face shifting while maintaining about the same height.'],
        ['The scarp retreat diagram shows several earlier positions plus the present-day profile.', true, 'The different outlines allow the positions of the scarp to be compared over time.'],
        ['The back-wasting model predicts a steeper, narrower valley at its final stage.', false, 'The last profile is gentler, and the source says valleys can broaden.'],
        ['A landscape can show evidence of processes that formed its rock and other processes that later reshaped its slopes.', true, 'Lava built the basalt layers, while weathering and erosion can modify the slopes over time.'],
        ['The source shows hilly and plateau landscapes as if their shapes will stay fixed forever.', false, 'It explains how processes such as retreat and back wasting can reshape them over time.']
    ];
    const sections = [
        {
            title: 'Hilly Landscapes and Climate',
            memory: [
                ['Humid hills', 'Rounded profiles in the wetter example'],
                ['Arid hills', 'Steep and angular profiles in the dry example'],
                ['Deep soil', 'Part of the wet-area profile'],
                ['Coarse, thin soil', 'Part of the dry-area profile'],
                ['Sedimentary rock', 'Typical rock class in the hilly landscape'],
                ['Horizontal bedding', 'Typical position of the layers in the hills'],
                ['Comparable resistance', 'The layers withstand erosion to a similar degree'],
                ['Warm and wet conditions', 'Setting that favours chemical alteration']
            ],
            drag: [
                ['Smooth arcs at the crests of hills', 'Humid slope profile'],
                ['Sharp, steep hillsides', 'Arid slope profile'],
                ['Flat beds visible in a hill cutting', 'Horizontal strata'],
                ['The sedimentary beds wear at similar rates', 'Uniform resistance']
            ],
            snake: [
                ['A photograph hides the skyline. Which feature would still help distinguish the source’s dry hills from its humid ones?', 'Look for a thin layer of coarse soil', 'Check if the scene contains more than one hill', 'Count the number of rock beds without checking their properties', 'Measure the width of the photograph'],
                ['Two crews agree the rock is sedimentary. One reports beds that are level; the other reports layers that tilt sharply. Which result fits the lesson’s typical hilly example?', 'The record of level beds', 'The record of sharply tilted beds', 'Both results match exactly because the rock is sedimentary', 'Neither result fits because all hills are shown as basalt'],
                ['A diagram gives every other bed much greater resistance to erosion. How does that differ from the hilly landscape on page 3?', 'The source describes the resistance as similar across the typical beds', 'The page requires a harder bed between every two soft ones', 'The difference is only the depth of the soil', 'The source says the hills have no rock beds'],
                ['A field notebook contains “high moisture”, “warm conditions” and “rounded crests”. Which entry describes the result visible in the landscape rather than a weathering condition?', 'Rounded crests', 'High moisture', 'Warm conditions', 'A combination of warm air and moisture'],
                ['One profile has sharp crests but also shows unexpectedly deep soil. How should the crew use the source’s humid and arid comparison?', 'Record the mixed clues before making a firm identification', 'Discard the soil measurement automatically', 'Conclude that all sharp hills have deep soils', 'Decide that profile shape gives the breakup date of Gondwana'],
                ['A weathering comparison uses two samples of the same rock, but one is kept moist and the other dry at the same temperature. Which factor is being tested?', 'Availability of water', 'The layers’ resistance to erosion', 'The rock’s original position in the landscape', 'Uplift of the crust'],
                ['Which caption would make a side-by-side scene of rugged and rounded hills most faithful to the lesson?', 'Both climates can have hills, with different dominant kinds of weathering', 'Only the rounded scene contains land that qualifies as hilly', 'The two shapes prove that both were formed only by lava', 'Sharp and rounded slopes are two names for the same outline'],
            ]
        },
        {
            title: 'Weathering Processes',
            memory: [
                ['Dissolution', 'Material passes into water'],
                ['Oxidation', 'Oxygen reacts with material in the rock'],
                ['Carbonic acid', 'The rainwater and carbon dioxide product shown'],
                ['Root growth', 'Can force rock openings wider'],
                ['Animal burrows', 'Can uncover rock surfaces'],
                ['Ice wedging', 'Expanding ice forces open a crack'],
                ['Exfoliation', 'Outer sheets peel from the rock'],
                ['Sandblasting', 'Moving grains strike and abrade exposed rock']
            ],
            drag: [
                ['Iron-bearing surface develops rust', 'Oxidation'],
                ['Loosened minerals enter the water', 'Dissolution'],
                ['Crack widens after its water freezes', 'Ice wedging'],
                ['Repeated heating and cooling loosen outer sheets', 'Exfoliation']
            ],
            snake: [
                ['A rock is scraped by moving sand on only one exposed side. What is the most useful comparison when checking for physical abrasion?', 'Compare the exposed face with the sheltered side of the same rock', 'Compare the exposed face with a sample of rainwater', 'Compare the wind direction with the age of the plateau', 'Compare the rock’s height with a town many kilometres away'],
                ['A frost experiment uses two similar cracked blocks. One crack is dry and the other holds water. Which block can demonstrate expansion during freezing?', 'The block with water in its crack', 'The block whose crack remains dry', 'Both because freezing requires only solid rock', 'Neither unless the boulders begin to rust'],
                ['Under a microscope, one sample has thinner edges but no new material. Another shows rust where iron was exposed. Which sample supplies direct evidence of chemical change?', 'The sample showing rust', 'Only the sample with thinner edges', 'Neither, because thinning and rust are both wind effects', 'Both, because any visible change alters mineral chemistry'],
                ['After animals uncover a rock, rainwater reaches it more often. What does this show about the role of the animals?', 'They expose a surface that can now be affected by another process', 'They must replace the water needed for weathering', 'They make oxygen unnecessary for oxidation', 'They permanently stop changes to the exposed surface'],
                ['Which observation would separate the results of lightning from the PDF’s exfoliation model?', 'One strike is followed by sudden splitting instead of sheets loosening over heating and cooling cycles', 'The rock is exposed to some heat in both cases', 'Both involve a rock sample in an arid landscape', 'The outer material is no longer in its original place'],
                ['The chemical-weathering diagram shows that feldspar can alter to clay. Why does this go beyond breaking the feldspar into smaller pieces?', 'Clay is a different material produced by the alteration', 'The feldspar stays chemically unchanged because clay is simply smaller feldspar', 'The diagram shows only wind moving the pieces', 'The clay is made by lava cooling in horizontal beds'],
                ['A technician wants to separate chemical change from physical movement. Which sign would belong in a separate column from rock fragments dropped below a cliff?', 'Minerals dissolved in a water sample', 'Loose blocks with the same appearance as the parent rock', 'Small pieces pushed apart by expanding ice', 'Sand rubbed off the outside of an exposed face'],
            ]
        },
        {
            title: 'Basaltic Plateaus',
            memory: [
                ['Basaltic plateau', 'Elevated land with a broad flat top and steep sides'],
                ['Fissures', 'Large openings that let lava reach the surface'],
                ['Lava flows', 'Spread material across the land before it hardened'],
                ['Basalt beds', 'Horizontal layers produced as the lava cooled'],
                ['Crustal uplift', 'Can raise the surface in the plateau explanation'],
                ['Vertical joints', 'Steep fractures that cross the layers'],
                ['Gondwana', 'Ancient landmass named in the formation example'],
                ['Drakensberg cliffs', 'Present-day example of dark basalt in the lesson']
            ],
            drag: [
                ['Lava reaches the ground through a long opening', 'Fissure eruption'],
                ['Flows harden into separate beds', 'Horizontal basalt layering'],
                ['Higher land is separated from low ground by steep sides', 'Plateau profile'],
                ['A fracture runs up the cliff face across the beds', 'Vertical joint']
            ],
            snake: [
                ['The breakup diagram shows arrows pointing away from the gap between South America and Africa. What do the arrows represent?', 'The two landmasses moving apart', 'A modern wind carrying sand against the Drakensberg cliffs', 'Rainwater entering a vertical joint', 'The shape of a valley after back wasting'],
                ['A field sketch shows upright cracks in an otherwise flat-lying wall of basalt. If a learner straightens the joints to match the beds, which feature of the drawing is lost?', 'The contrast between the two orientations', 'The fact that the cliff represents a cutaway', 'The timing of the Gondwana breakup', 'The difference between deep and thin soils'],
                ['A profile has a broad, almost level summit but shows no internal structure. What extra evidence would support the label “basaltic” for that plateau?', 'Identify basalt in the layers below the top', 'Measure the width of one distant river', 'Count the hills with deep soil beside it', 'Show that the title of the diagram contains the word plateau'],
                ['A reconstruction places the black Drakensberg cliffs before the lava erupted. Which event in the PDF needs to happen first?', 'The lava cools into the basalt that makes the cliffs', 'The present-day cliffs disappear into the mantle', 'The thin soil becomes the source of the lava', 'Chemical weathering creates the molten material from deep soil'],
                ['Which change would let the source’s model account for an already layered surface standing higher than its surroundings?', 'Raise a portion of the crust', 'Dissolve the horizontal layers in rainwater', 'Add new weathered sediment only at the foot of the cliff', 'Change vertical cracks to horizontal ones without moving the surface'],
                ['A small-scale diagram shows lava in a narrow fissure and a solid layer extending well beyond it. Which process explains the difference in width?', 'The lava spread over the land after leaving the fissure', 'Solid basalt had to squeeze back into the fissure before melting', 'Crustal uplift dissolved the ends of the layer', 'The vertical joints prevented any material from leaving the opening'],
                ['A presentation map shows basaltic plateaus on two continents. How should its caption relate to the stronger distribution claim in the PDF?', 'Treat the two locations as examples of a wider distribution', 'Say the two locations are the only possible ones in the world', 'Say plateaus can occur only on the same continent as the Drakensberg', 'Infer that basaltic plateaus must form only in wet climates'],
            ]
        },
        {
            title: 'Scarp Retreat and Back Wasting',
            memory: [
                ['Scarp', 'Steep face between higher and lower terrain'],
                ['Erosion at the base', 'Removal of material from the foot of the scarp'],
                ['Retreat', 'Face moves back into the higher ground'],
                ['Face height retained', 'A comparison between profiles in the retreat model'],
                ['Pediment', 'Gentler surface close below the face in the diagram'],
                ['Pediplain', 'Label farther out on the low ground in the diagram'],
                ['Gentler slope', 'The later profile in the back-wasting illustration'],
                ['Broader valley', 'Possible result of long-term back wasting']
            ],
            drag: [
                ['The steep profile moves inland with little change to its shape', 'Scarp retreat'],
                ['Erosion gradually gives the valley sides a lower angle', 'Back wasting'],
                ['The foot weathers and loses material', 'Scarp-base erosion'],
                ['The steep face shifts back and the high land is narrower', 'Loss of plateau width']
            ],
            snake: [
                ['Successive scarp profiles are numbered 1, 2 and 3, with a separate profile marked present day. Which label is needed to anchor a comparison to the most recent position?', 'Present day', '1', '2', '3'],
                ['A survey places fixed markers on the lower ground. What use are the markers in a scarp retreat study?', 'They give a reference for measuring how far the face shifts', 'They provide the chemical composition of the scarp', 'They keep the basalt from forming joints', 'They establish the age of the lava without any other evidence'],
                ['A classroom retreat model loses height sharply at every stage but stays in one place. Which change would make it resemble the example?', 'Draw the face farther back while preserving its height and shape', 'Remove all lower ground from the drawing', 'Raise the whole landform without changing the face’s position', 'Make the top grow wider at every stage'],
                ['Two valley profiles have side-slope angles of 40° initially and 25° later. How much gentler is the measured angle in the later profile?', '15°', '25°', '40°', '65°'],
                ['A valley becomes wider over time, but there are no drawings of its sides. What extra evidence would let the learner test for the gentler side slopes shown in the back-wasting example?', 'Compare side-slope angles from the old and new valley profiles', 'Compile a list of the nearby rock colours', 'Take only the present-day width a second time', 'Check whether the river has the same name on both maps'],
                ['One cliff margin retreats while the opposite margin stays fixed. What happens to the distance across the high surface between those margins?', 'It decreases', 'It increases', 'It must stay the same', 'It has no relationship to where the margins are'],
                ['A plateau cross-section still shows the same horizontal basalt beds after the slopes are worn away. What do those beds preserve evidence of?', 'The older build-up of the plateau before its surface was reshaped', 'The exact amount of current wind abrasion', 'The depth of the soil in all nearby humid hills', 'The position of every former valley floor'],
            ]
        }
    ];

    const millionaire = [
        ['A report puts the deeper soil with the steep, angular slopes. Which edit restores the landscape pairing in the PDF?', 'Give the deeper soil to the humid hills and their rounded slopes', 'Give the deeper soil to every hill regardless of climate', 'Place the deep soil and sharp slopes together under the arid example', 'Remove the rounded humid hills because they have soil', 'Use the soil depth and the surface shape together.'],
        ['What would a field sketch show if it were aiming to depict a layer’s orientation as well as a hill’s outer shape?', 'A flat layer inside a hill that can have a rounded or angular outline', 'Only outline the peak and leave the inside blank', 'Name the climate and omit the beds and outline', 'Write the age of the lava instead of drawing the rock', 'The exterior profile and the direction of the beds are different observations.'],
        ['Two slopes experience similar weathering, but one develops a sharp ledge where one layer wears much more slowly. What assumption in the typical hill description needs revisiting at this site?', 'That the beds have roughly uniform resistance', 'That hills can occur in arid areas', 'That lava can cool at the surface', 'That the scarp retreat figure uses stages', 'The ledge is being linked to a difference between adjacent rock layers.'],
        ['An arid outcrop shows worn surfaces even though water is scarce. Which finding gives the clearest explanation from the PDF?', 'Wind carries abrasive sand against the exposed rock', 'The site must have enough moisture for every chemical process to dominate', 'Lava is erupting because the soil is thin', 'The rock surface has to be changing by dissolution alone', 'At least one dry-region process does not need liquid water.'],
        ['A chemical-weathering diagram uses the same symbol for fresh rock and weathered rock. What distinction would a clearer key restore?', 'Which material has been altered and which material remains fresh', 'Which image was put on the left of the slide', 'Which side of the page has a larger font', 'Which landscape has the tallest hill in the photograph', 'The shaded parts of the source diagram identify a different condition of the rock.'],
        ['Why might a change in rock texture alone be insufficient to decide whether the change is chemical?', 'Physical abrasion can change a surface, while chemical reactions can alter the rock material itself', 'Every rough surface is a sign of a lava flow', 'Chemical weathering can only be seen after scarp retreat has ended', 'Texture is always identical in fresh and weathered rock', 'Look for evidence of altered material as well as a changed appearance.'],
        ['A specimen shows one surface stained with rust and another showing mineral loss into water. Which process is being observed on each side?', 'Oxidation on the stained side and dissolution on the side with material lost into water', 'Sandblasting on the stained side and ice wedging on the other', 'Scarp retreat on the stained side and uplift on the other', 'Dissolution on the stained side and oxidation demonstrated by any mineral disappearing into water', 'Use what happened to the minerals to separate the two observations.'],
        ['A student traces water from falling rain into a crack instead of stopping the diagram at the ground. What does this addition help explain in the chemical-weathering illustration?', 'Water can reach rock surfaces along an opening below ground', 'Rainwater can only change the shape of the cloud', 'Air above the land must change every mineral directly', 'The underground material always turns into lava', 'Follow the water to where it can contact the rock.'],
        ['Which evidence could show that a living thing is helping weaken rock even before you measure any chemistry?', 'Growing roots are visibly pressing against the sides of a crack', 'The same bare face loses material after wind-driven sand hits it', 'A cold crack opens farther only when ice expands inside it', 'An undisturbed section has flat sedimentary bedding', 'The PDF includes mechanical effects of organisms as well as other forms of weathering.'],
        ['In a frost sketch, water freezes inside two cracks, but only one picture shows the sides being pushed apart. Which detail must be made visible in the other picture?', 'The ice occupies more space than the liquid and presses on the crack walls', 'Frozen water shrinks away from both walls', 'Minerals vanish into a rainwater solution', 'Rock layers are pushed upwards by movement of the crust', 'The breaking effect comes from expansion inside the crack.'],
        ['An experiment holds one sample at a steady temperature and repeatedly warms and cools another. Which result would support the process shown on the exfoliation slide?', 'Surface sheets loosen more in the sample exposed to changing temperatures', 'Only the continuously heated sample produces underground basalt beds', 'The cooled sample shows deeper soil simply because its thermometer reads lower', 'The two samples increase in resistance only after being buried by lava', 'Look for the effect of cycling between expansion and contraction.'],
        ['A limestone surface loses material to water, yet no similar pile of rock fragments is found nearby. Which part of the chemical-weathering diagram explains why?', 'Some of the limestone material is carried away dissolved in water', 'Sand pushes the missing limestone deeper into the cliff', 'All the material becomes a solid basalt layer inside the rock', 'Any loss of limestone must leave pieces of the same size beside the surface', 'Look for the process labelled dissolution of limestone.'],
        ['A basalt exposure has a pale horizontal seam and a deep upright opening crosses it. Which feature could continue through several beds without being a bed itself?', 'The upright joint', 'The horizontal seam', 'An individual basalt layer', 'The flat plateau surface', 'Follow the feature that cuts across the layers.'],
        ['Earth scientists recognise repeated horizontal basalt beds in a cliff. Which explanation is more consistent with the formation slide than calling them sedimentary layers?', 'Lava spread over the surface and solidified in layers', 'Minerals settled from rainwater without any lava erupting', 'The beds turned into basalt only when animals dug burrows', 'The shape of the scarp forced sediment to become hot lava after cooling', 'The source connects the beds to cooling lava.'],
        ['A labelled timeline states that the breakup episode and formation of the present-day cliff face happened at exactly the same time. Which correction fits the lesson?', 'Use ancient lava flows to explain the rock and treat the present cliff as a later landscape exposure', 'Date all weathering to the instant the first lava escaped', 'Start the ancient episode after the present-day cliffs were photographed', 'Remove the flows because only recent soil changes made the thickness of the basalt', 'Separate the age of the rock from the modern shape of the cliffs.'],
        ['A plateau is uplifted while its basalt layers remain horizontal. What should a pair of before-and-after drawings show?', 'The same layers at a higher elevation without changing their tilt', 'Every basalt layer turning vertical as it rises', 'The higher rock becoming a different material merely because it moved', 'The layers rising only where the rock has dissolved', 'The source includes uplift and horizontal layers, so change the elevation without rotating the beds.'],
        ['Which description best separates a broad high plateau from deep soil resting on a rounded hill?', 'The plateau has an elevated, flatter top and steep margins', 'The plateau is defined by a thick soil layer over a curved summit', 'Every hill with deep soil is a plateau', 'Plateau shape is measured by how deep the soil is alone', 'Compare the whole landform using its height and shape.'],
        ['A class sees a photo of the Drakensberg beside a photo of flowing lava. What is a reasonable claim about their connection?', 'The flow illustrates the process that produced the rock now seen in the cliffs', 'The modern cliff photo proves lava is flowing there at the moment', 'The two photographs show the same surface at the same time', 'The cliff formed without ever involving volcanic material', 'The present example and the photograph depicting a process serve different roles.'],
        ['A team draws new ground appearing at the foot of an eroding scarp, yet its upper surface is gradually reduced. How can both trends fit the retreat model?', 'The steep face moves back, leaving lower ground in front as the upper surface narrows', 'The upper surface must expand whenever any debris is removed', 'The whole scarp moves forward over the valley and keeps the old upper width', 'The model cannot show different changes at the base and at the top', 'The old and current outlines put the steep face at different positions.'],
        ['A geographer compares two surveys. The base of a steep slope has moved 12 m back and the top edge has moved back by the same distance. What does that show about the shift?', 'The top and bottom points shifted together horizontally', 'The cliff is necessarily 12 m shorter than at the first survey', 'The plateau was raised by 24 m', 'The tops and bottoms moved in opposite directions', 'Compare the displacement of the two ends of the slope.'],
        ['Which additional measurement would let a learner verify that the face in a retreat profile kept the same height?', 'Compare the difference in elevation between the top and foot at both dates', 'Measure only the width of the map on which the profiles appear', 'Count the numbers of the earlier stages', 'Compare the dates of the regional lava flows only', 'Height is the vertical distance, separate from backward movement.'],
        ['A sketch labels the low surface farthest out as the scarp. Which correction follows the source diagram?', 'Reserve “scarp” for the steep face and place “pediplain” farther out', 'Keep “scarp” on the outer low surface and label the cliff “soil”', 'Give the same label to every point on the profile', 'Place the pediplain at the summit above the steep drop', 'The face and the gentler terrain have separate labels.'],
        ['A valley survey records that the left side has become gentler, but the right side is unchanged. Which statement stays within the evidence?', 'There is evidence of gentling on the left side only', 'Both sides must have become gentler by the same amount', 'The right side must have undergone scarp retreat', 'The measurements prove that a new basalt layer has formed', 'Keep the conclusion tied to the side that was observed to change.'],
        ['Two valleys have broadened. In one, the slopes are now much gentler. In the other, a nearby cliff face has moved horizontally without losing steepness. Which records should be kept apart?', 'Change of valley-side angle and change of cliff-face position', 'Both as two dates for basalt cooling', 'Both as measurements of soil thickness', 'Both as evidence that no slope changes shape over time', 'Gentling and backward movement describe distinct changes in the source.'],
        ['A scale drawing shows the widened valley after back wasting, but keeps the original ground line as a dashed outline. What does the space between the old and new profiles represent?', 'The part of the slope removed between the two stages', 'A new layer of lava added after the final stage', 'The distance from the side of the diagram to the edge of the paper', 'A vertical joint opening without any loss from the slope', 'Compare which part of the original profile is absent from the later one.'],
        ['Which comparison supplies evidence of a current process instead of simply classifying the plateau by its material?', 'Compare recent measurements of the scarp base for continued loss of rock', 'Identify basalt once, with no information about recent changes', 'Write down the ancient formation date on a new map', 'Count two photos taken at the same moment', 'Choose an observation that can show present-day slope change.'],
        ['A learner says the term for wearing away rock and the term for removal of material describe an identical part of a slope’s history. Which account distinguishes the work they do at a scarp base?', 'Weathering weakens the rock and erosion can remove material', 'Weathering always adds material and erosion always cools lava', 'Weathering means uplift and erosion means that the plateau stops moving', 'Both terms only indicate whether the soil is thin or deep', 'The lesson names both processes at the base.'],
        ['A geographer compares older outlines of a rounded hill with newer profiles of the same hill. Which result gives stronger evidence of change than just seeing that the crest is rounded today?', 'The valley-side slopes have become gentler over successive surveys', 'The hill is given the same name in both surveys', 'The only available photo shows the present crest', 'The report lists two climates but omits measurements of the hill', 'A time series can document change instead of describing a single shape.'],
        ['Which account can use the rock, climate and slope material in the PDF without asking all three lines of evidence to explain the same thing?', 'Use basalt layers to infer formation, soil and hillsides to compare climates, and repeat profiles to track slope change', 'Assign every climate from basalt alone and infer the lava date from soil depth', 'Use only the angle of a slope to identify all weathering reactions', 'Treat the current scarp position as the date ancient lava cooled', 'Each observation answers a different landscape question.'],
        ['Which museum panel would cover both the building and later reshaping of one volcanic landform?', 'Cooled flows build basalt layers, then weathering and erosion act on the margins', 'Rainwater creates the entire basalt plateau before the lava erupts', 'All slope erosion ends wherever the top of the plateau is flat', 'The height of the cliff directly gives the date of uplift with no other evidence', 'Include a process that adds rock and another that removes or reshapes it.']
    ];

    const jeopardy = [
        ['How would you rewrite “wet hills and dry hills are made of different rock types” to match what the lesson actually compares?', 'The lesson gives a typical rock description for hilly landscapes in both regions. Its main wet–dry comparison is between slope profiles, soils and dominant weathering processes.'],
        ['Why could a rounded hill still contain horizontal strata?', 'The curvature describes the outside profile. The orientation of a rock bed can remain flat even where the surrounding land surface curves.'],
        ['How would you test whether a row of beds is more or less uniformly resistant to erosion?', 'Compare how much adjoining beds have worn under similar exposure. Similar wear supports similar resistance.'],
        ['Why might a description of soil as “coarse” fail to capture the full arid example?', 'Coarseness describes texture. The example additionally says the soil layer is thin.'],
        ['Two sites are equally moist but differ in temperature. What second factor in the lesson could explain different rates of chemical weathering?', 'Temperature. The source identifies warmth as well as high moisture as a condition favouring chemical reactions.'],
        ['What measurements or observations would you take in each photograph’s setting to check its soil and slope comparison in the field?', 'Record soil depth and how coarse it is, then compare measured slope angles or sketches of rounded and angular profiles.'],
        ['A rock face has a rust-coloured outside but a freshly broken interior shows much less staining. Where is the visible evidence of oxidation concentrated, and what part of the reaction helps explain that?', 'It is concentrated on the exposed surface, where oxygen can reach the iron-bearing rock.'],
        ['Why does a dissolving rock leave a different record from a boulder breaking into two intact pieces?', 'Some material enters the water during dissolution. A physical split leaves separate pieces of the original rock.'],
        ['Explain why the rainwater and carbon dioxide example does not require the rock itself to release the gas.', 'The PDF depicts carbon dioxide mixing with rainwater before or as the water reaches rock. The water contains carbonic acid as a result.'],
        ['How would you check whether a root was contributing to weathering rather than simply resting on the top of a boulder?', 'Look for roots inside openings or pressing against parts of the rock, with evidence that the material is being loosened or the gap is widening.'],
        ['In what different ways can burrowing animals and bacteria contribute to rock weathering?', 'Burrowing exposes covered rock to the weather. Bacteria are listed as living agents that can help weaken rock.'],
        ['Explain how water can participate in a chemical process and also in a mechanical process in this topic.', 'It can act as a medium for dissolution or form carbonic acid with carbon dioxide. In a crack it can freeze and expand, physically splitting rock.'],
        ['How would you describe the difference between the first and final panels of the frost-wedging diagram?', 'The first shows water in a narrower crack, and the final panel shows the rock split after the water froze and expanded.'],
        ['If the heated surface of a rock expands, what does the cooling stage do, and why does that matter over many repeats?', 'Cooling brings contraction. Repeated expansion and contraction can loosen outer layers so they peel off.'],
        ['Why is a single photograph of a split rock usually a weak basis for deciding between a lightning strike and frost wedging?', 'Either can split rock. Clues about an intense sudden strike or about water freezing and expanding in the crack would help identify the process.'],
        ['A sketch shows grains worn off an exposed face and later found on the ground farther away. Which observations describe wearing and removal?', 'The grains striking the face and wearing it down illustrate sandblasting. The transfer of loosened material to another place illustrates erosion.'],
        ['Why would wording such as “mechanical weathering dominates” leave room for a wet crack in an otherwise dry landscape?', 'It describes the main kind of weathering in the area. The ice-wedging example can still use water in individual cracks.'],
        ['What does the contrast between the exfoliation picture and rust example illustrate about identifying weathering from its products?', 'Exfoliation can leave sheets of the original rock. Rust is a chemically altered product.'],
        ['How can an extensive level surface stand directly above a cliff without being a contradiction in the description of a plateau?', 'A comparatively flat top describes the high surface, while steep sides describe its edges. Both fit a plateau cross-section.'],
        ['Why does the word “basaltic” add useful information to the word “plateau”?', 'Plateau describes the elevated, level-topped landform. Basaltic identifies the rock from which the plateau in this example was built.'],
        ['Name the ancient continental change and the process that supplied molten rock to the surface in the formation example.', 'Gondwana was breaking apart. Lava escaped through large fissures and flowed across the surface.'],
        ['What observation would support several episodes of lava accumulation more clearly than a single photograph of molten lava?', 'A cliff cross-section exposing repeated horizontal layers of cooled basalt.'],
        ['How can the black Drakensberg cliffs and the reference to Zimbabwe contribute two different pieces of geographical information?', 'The cliffs identify a present-day exposure of basalt. Zimbabwe marks part of the former reach of the lava described in the PDF.'],
        ['Why could a vertical opening in the cliff run across more than one distinct basalt layer?', 'A joint is a fracture. Its upright direction can cut across the boundaries of the horizontal beds.'],
        ['A group describes a fissure in the ancient land surface and a joint now seen in a cliff. What role should each receive in its account?', 'The fissure provided an outlet for lava during formation. The vertical joint is a break visible in the solid basalt cliff.'],
        ['What would a field sketch need to show to represent the plateau’s top, sides and internal structure together?', 'Show a high, broad top, steep sides, and horizontal basalt layers crossed by nearly vertical joints.'],
        ['How would you compare the geographical reach of basaltic plateaus in general with the reach of the particular lava episode in the PDF?', 'Basaltic plateaus are described as occurring across the continents. The named lava episode is a regional example extending as far as Zimbabwe.'],
        ['Why does removing material at the foot of a scarp matter in the PDF’s retreat explanation?', 'Weathering weakens the material and erosion at the base removes it, allowing the steep face to shift back.'],
        ['A description says the face retreated but says nothing about height. What information would show whether the movement fits the particular retreat model?', 'Compare the face’s height and profile at both dates. The source depicts a backward shift with the overall shape and height retained.'],
        ['How should a learner arrange the older and present-day outlines to show which scarp position lies farthest back?', 'Place the present-day outline farthest into the higher ground. Draw the earlier faces progressively farther out in their former positions.'],
        ['What does a label on the pediment tell you about its position compared with a label on the scarp itself?', 'The pediment is on the gentler surface below the scarp. The scarp label belongs on the steep face.'],
        ['Why is a drawing with only the high plateau surface an incomplete sketch of the retreat diagram?', 'It omits the steep face, the gentler foot area and the farther low surface, so there is no full profile to compare between stages.'],
        ['If the high surface becomes narrower at one end during retreat, what happens to the area below the old scarp position in the illustrated model?', 'The new face lies farther back, leaving lower terrain in front of it where the old margin used to be.'],
        ['What should happen to the first and last profiles in a back-wasting sketch so the change is visible even without the captions?', 'The first should show a higher, steeper slope. The last should show a lower, gentler version and a broader valley.'],
        ['How does a fall in slope angle supply evidence that a larger valley is associated with wearing away, rather than simply being drawn on a bigger page?', 'The reduction in the angle reflects a gentler landform in the later profile. Enlarging a drawing alone would keep the angles the same.'],
        ['Two scarp diagrams show the same profile at different positions. Why would comparing only their face angles miss the change the slide illustrates?', 'The angle can remain the same as the scarp moves back. To detect retreat, compare the face’s position relative to a fixed point on the lower ground.'],
        ['Why can descriptions of both scarp retreat and back wasting mention erosion without describing identical profile changes?', 'Erosion contributes to both. In the retreat model the steep face moves back and keeps its profile, while in the back-wasting model the slope becomes gentler.'],
        ['A valley floor and its sides are surveyed from the same cross-section line each year. Why does that fixed line make the comparisons more useful?', 'The same section lets surveyors compare changes in slope and width at the same location instead of measuring different parts of the valley.'],
        ['In a lesson display, which observation belongs before erosion acted, and which belongs after, when the subject is a basalt plateau with a moving edge?', 'Lava flows cooling into basalt explain how the rock formed. Repeat profiles showing the edge shifting explain how the plateau was reshaped later.'],
        ['A field report has room for one item about rock, one about climate and one about landscape change. Give a distinct observation from each part of the PDF.', 'Examples include horizontal basalt layers for rock, rounded hills and deep soils in the humid example for climate, and a scarp moving back or a gentler valley profile over time for landscape change.']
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
