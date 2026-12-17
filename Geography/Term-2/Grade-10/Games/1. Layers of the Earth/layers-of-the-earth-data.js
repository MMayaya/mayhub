window.MayGrade10Term2Layers = (() => {
    const definitions = [
        ['Geomorphology', 'The study of how Earth’s surface changes and how landforms develop.'],
        ['Internal forces', 'Forces acting from within Earth, such as those behind tectonic movements.'],
        ['External forces', 'Forces acting at Earth’s surface, including processes such as weathering and erosion.'],
        ['Crust', 'The thin, outermost solid layer of Earth.'],
        ['Continental crust', 'The lighter, mainly granitic type of crust that makes up the continents.'],
        ['Oceanic crust', 'The denser, mainly basaltic type of crust beneath the oceans.'],
        ['Moho discontinuity', 'The boundary between Earth’s crust and mantle.'],
        ['Mantle', 'The extensive layer of rock between Earth’s crust and core.'],
        ['Outer core', 'The liquid iron-and-nickel layer surrounding the inner core.'],
        ['Inner core', 'Earth’s solid central region, composed mainly of iron and nickel.'],
        ['Rock', 'A solid material made up of minerals.'],
        ['Magma', 'Molten rock that can cool and solidify to form igneous rock.'],
        ['Intrusive igneous rock', 'Igneous rock that forms when magma cools and solidifies inside Earth.'],
        ['Extrusive igneous rock', 'Igneous rock that forms when molten rock cools and solidifies at Earth’s surface.'],
        ['Sediment', 'Loose material produced when existing rock breaks down.'],
        ['Deposition', 'The stage when transported sediment is laid down.'],
        ['Compaction', 'The pressing together of deposited sediment.'],
        ['Cementation', 'The binding together of sediment grains into solid rock.'],
        ['Metamorphic rock', 'Rock formed when an existing rock changes under heat and pressure.'],
        ['Rock cycle', 'The continuous transformation of rock through processes that can follow different pathways.']
    ];

    const terms = [
        ['Landforms', 'What word describes features of the landscape whose formation the introduction links to forces from within Earth and at its surface?'],
        ['Sial', 'Which short name combines the clues silicon and aluminium?'],
        ['Sima', 'Which short name combines the clues silicon and magnesium?'],
        ['Granite', 'Which example links the lesson’s study of continental crust with underground cooling of magma?'],
        ['Basalt', 'Which example links the lesson’s study of oceanic crust with cooling at the surface?'],
        ['Peridotite', 'What rock does the mantle slide identify as its main material?'],
        ['Plastic', 'Which word on the mantle slide describes behaviour that is capable of deformation instead of being rigid?'],
        ['Tectonic plates', 'What units does the lesson say are moved through processes in the mantle?'],
        ['Magnetic field', 'What surrounding feature does the diagram show with lines looping around Earth and relate to its liquid metallic layer?'],
        ['Extreme pressure', 'What condition does the core slide use to explain why the centre stays solid?'],
        ['Minerals', 'What building materials can differ within a single sample of rock?'],
        ['Plutonic', 'What alternative label does the PDF put in brackets after “intrusive”?'],
        ['Volcanic', 'What alternative label does the PDF put in brackets after “extrusive”?'],
        ['Fossils', 'Which remains found in some sedimentary rocks does the lesson list as an identifying clue?'],
        ['Limestone', 'Which pictured sedimentary rock is specifically linked to making cement?'],
        ['Siltstone', 'Which pictured sample has a name beginning with the sediment word “silt”?'],
        ['Marble', 'Which named metamorphic rock is used in building and decoration?'],
        ['Weathering', 'Which process helps turn exposed rock into loose fragments before they are carried away?'],
        ['Transport', 'Which step moves loose material to a place where it can later settle?'],
        ['Melting', 'Which rock-cycle process reverses the change from magma to solid rock?']
    ];

    const spinChoice = [
        ['Which list orders Earth’s three main layers from the surface towards the centre?', 'Crust, mantle, core', 'Crust, core, mantle', 'Mantle, crust, core', 'Core, mantle, crust'],
        ['Which group contains one process from inside Earth and one process at its surface?', 'Tectonic movement and erosion', 'Weathering and erosion', 'Compaction and cementation', 'Cooling and solidification'],
        ['Which comparison accounts for the crust riding above the mantle in the lesson’s explanation?', 'The crust is less dense than the mantle', 'The crust and mantle have the same density', 'The crust is denser than the mantle', 'The mantle lies inside the inner core'],
        ['What combination helps identify a crust sample as oceanic using the PDF?', 'Mainly basalt and relatively dense', 'Mainly granite and relatively light', 'Mainly peridotite and plastic', 'Mainly iron and nickel and liquid'],
        ['Which two materials appear in both descriptions of the core?', 'Iron and nickel', 'Silicon and aluminium', 'Silicon and magnesium', 'Granite and basalt'],
        ['In the cutaway diagram, where would you place the liquid layer made of iron and nickel?', 'Between the mantle and the inner core', 'Between the crust and the mantle', 'Above the continental crust', 'At the solid central point'],
        ['Which observation is best for deciding a rock’s main class?', 'Evidence of how the rock formed', 'Its size on the day it was found', 'Whether it was found above sea level', 'Which group found the sample'],
        ['Two samples formed when magma cooled. One is fine textured and the other is coarse textured. What do they have in common?', 'Both can belong to the igneous class', 'Both must have formed underground', 'Both must have formed at the surface', 'Both formed by sediment settling'],
        ['Which igneous pair in the lesson illustrates two different cooling locations?', 'Granite and basalt', 'Limestone and siltstone', 'Marble and limestone', 'Siltstone and basalt'],
        ['Which characteristic gives a practical reason to choose an igneous rock for construction?', 'Its hardness and durability', 'Its tendency to erode easily', 'Its layers of loose sediment', 'Its fossils of past life'],
        ['Which outcome is given as an advantage of weathering some igneous rocks?', 'It can help create fertile soil', 'It can directly make more magma', 'It can stop sediment transport', 'It produces a solid inner core'],
        ['Which sequence follows loose particles from movement to a solid sedimentary rock?', 'Transport, deposition, compaction, cementation', 'Transport, compaction, cementation, deposition', 'Deposition, cementation, transport, compaction', 'Compaction, transport, deposition, cementation'],
        ['Which combination most closely matches the description of sedimentary rock?', 'Visible layers and possible fossils', 'Pure liquid iron and nickel', 'Cooled magma and no deposited grains', 'Existing rock changed mainly by heat and pressure'],
        ['Which group of fuels does the lesson associate with sedimentary rocks?', 'Coal, oil and gas', 'Coal, gold and marble', 'Oil, basalt and nickel', 'Gas, granite and diamonds'],
        ['An existing rock is exposed to heat and pressure that change its texture. Which classification fits the changed rock?', 'Metamorphic', 'Intrusive igneous', 'Extrusive igneous', 'Sedimentary'],
        ['Which comparison best distinguishes cementation from melting?', 'Cementation binds grains, while melting produces magma', 'Cementation makes liquid rock, while melting compresses grains', 'Both processes bind sediment grains', 'Both processes turn existing rock into magma'],
        ['A sample of igneous rock breaks down and its particles are carried away. What part of the cycle are the particles in at this point?', 'Sediment', 'Magma', 'Metamorphic rock', 'Cemented sedimentary rock'],
        ['Which arrow on the rock-cycle diagram involves cooling?', 'Magma to igneous rock', 'Rock to magma', 'Sediment to sedimentary rock', 'Sedimentary rock to metamorphic rock'],
        ['What is needed for a sedimentary rock to become metamorphic directly?', 'Heat and pressure', 'Surface cooling', 'Transport and deposition', 'Melting followed by cooling'],
        ['Which material can form from the weathering and erosion of all three main rock classes?', 'Sediment', 'Basalt', 'Marble', 'Molten iron and nickel']
    ];

    const trueFalse = [
        ['Tectonic movement is included among the forces that shape landforms.', true, 'The introduction names tectonic movements as internal forces that influence Earth’s surface.'],
        ['Erosion is given as an example of a force acting from inside Earth.', false, 'The lesson groups erosion with processes acting on Earth’s surface.'],
        ['The crust accounts for only a small share of Earth’s volume.', true, 'The crust is thin and accounts for a small fraction of Earth’s total volume.'],
        ['Oceanic crust is described as thicker than continental crust in the crust comparison.', false, 'The lesson gives the thicker range to continental crust.'],
        ['The mantle takes up most of Earth’s volume in the lesson’s description.', true, 'The mantle is the largest share by volume.'],
        ['The mantle lies between the outer core and inner core.', false, 'The mantle lies outside the whole core, below the crust.'],
        ['The lesson links mantle processes to earthquakes and volcanoes through plate movement.', true, 'The mantle slide connects the movement of tectonic plates with both phenomena.'],
        ['The two parts of the core have the same physical state.', false, 'The outer core is liquid and the inner core is solid.'],
        ['The core takes up less of Earth’s volume than the mantle.', true, 'The lesson gives the mantle most of Earth’s volume, leaving a smaller share for the core and crust together.'],
        ['All igneous rocks form at Earth’s surface.', false, 'Intrusive igneous rock forms inside Earth.'],
        ['The PDF describes igneous rocks as often dark in colour.', true, 'Dark colouring is given as a common characteristic.'],
        ['The lesson describes igneous rocks as having only a fine texture.', false, 'It allows both fine and coarse textures.'],
        ['The PDF lists gold and diamonds as examples of valuable materials that may be found in igneous rocks.', true, 'The lesson mentions them when describing the importance of igneous rocks.'],
        ['Cementation takes place before the sediment is transported in the sequence shown.', false, 'Transport begins the given sequence and cementation comes at the end.'],
        ['The lesson describes sedimentary rock as generally easier to erode than igneous rock.', true, 'It describes sedimentary rock as often soft and easily eroded, and igneous rock as hard and durable.'],
        ['Metamorphism leaves the original rock’s physical and chemical characteristics untouched.', false, 'The lesson describes physical and chemical changes during metamorphism.'],
        ['Metamorphic rocks can have visible patterns or textures.', true, 'Patterns and texture are highlighted as common characteristics.'],
        ['Only newly formed sediment can provide material for a metamorphic rock.', false, 'Existing rocks can change under heat and pressure.'],
        ['Igneous rock can melt and become magma again.', true, 'The rock-cycle diagrams show a melting route back to magma.'],
        ['Every rock has to pass through the three main rock classes in the same order.', false, 'The diagrams show more than one path between materials, and the cycle can repeat.']
    ];
    const sections = [
        {
            title: 'Crust and Surface Forces',
            memory: [
                ['Geomorphology', 'Changes to Earth’s surface and its landforms'],
                ['Tectonic movement', 'A cause of landscape change acting from within Earth'],
                ['Weathering and erosion', 'Two processes that shape the surface from outside'],
                ['Crust', 'The outer layer that includes continents and ocean floors'],
                ['Moho', 'The dividing line between crust and mantle'],
                ['Sial', 'Continental crust rich in silicon and aluminium'],
                ['Sima', 'Oceanic crust rich in silicon and magnesium'],
                ['Ocean floors', 'Where Earth’s thinner, denser type of crust is found']
            ],
            drag: [
                ['Movement of tectonic plates', 'Internal influence'],
                ['Breakdown and removal of surface rock', 'External influence'],
                ['Mainly granite beneath a continent', 'Sial'],
                ['Mainly basalt under an ocean floor', 'Sima']
            ],
            snake: [
                ['Which project investigates a change to a landform over time?', 'Compare the shape of an eroding slope in older and newer images', 'List the minerals in two rocks with no observations of the surrounding land', 'Record only the current weight of a granite sample', 'Label the two metals found in Earth’s core'],
                ['Rock on an exposed slope is broken down by surface processes. Which explanation belongs in the surface column of a landform investigation?', 'Weathering', 'Extreme pressure in the core', 'Motion in the mantle', 'Movement of a tectonic plate from below'],
                ['A learner identifies Earth’s outer layer only on land. Which other area should the model include?', 'The ocean floor', 'The outer core', 'The inner core', 'The part below the mantle'],
                ['A cross-section of crust marks G on the landward side and B on the ocean side. Which labels would match the rocks emphasised in the lesson?', 'G for granite and B for basalt', 'G for basalt and B for granite', 'G for peridotite and B for iron', 'G for nickel and B for marble'],
                ['A sample mainly contains basalt. Which other feature would strengthen the case that it represents oceanic crust?', 'It comes from the thinner type of crust', 'It is from the thicker, granite-rich type of crust', 'It is from the liquid part of the core', 'It comes from below the whole mantle'],
                ['Which element would be present in a simplified composition card for both sial and sima?', 'Silicon', 'Aluminium', 'Magnesium', 'Nickel'],
                ['A journey from Earth’s surface stops at the Moho. What has just been crossed before reaching that boundary?', 'The crust', 'The entire mantle', 'The outer core', 'The inner core'],
            ]
        },
        {
            title: 'Mantle and Core',
            memory: [
                ['Mantle', 'Major layer between the thin solid exterior and the metallic centre'],
                ['Peridotite', 'The material named for the mantle'],
                ['Plastic behaviour', 'Rock can deform instead of staying rigid'],
                ['Tectonic plates', 'Large units the mantle helps move'],
                ['Iron and nickel', 'Metals shared by both parts of the core'],
                ['Outer core', 'Liquid layer linked to Earth’s magnetic field'],
                ['Inner core', 'Solid part of the core at Earth’s centre'],
                ['Extreme pressure', 'The explanation given for the inner core being solid']
            ],
            drag: [
                ['Rock composed mainly of peridotite', 'Mantle'],
                ['Liquid layer beyond the mantle towards the centre', 'Outer core'],
                ['Solid centre of Earth', 'Inner core'],
                ['Lines circling Earth from the core illustration', 'Magnetic field']
            ],
            snake: [
                ['Which feature of the mantle helps explain how it can be linked to movement instead of acting like a rigid shell?', 'It can deform', 'It is made mostly of iron and nickel', 'It forms only under the ocean floor', 'It is the smallest layer by volume'],
                ['A cutaway makes the crust and mantle appear equally large. Which revision would better match their stated proportions?', 'Make the mantle occupy much more of the cross-section', 'Make the crust occupy more than half of the cross-section', 'Place the crust below the mantle and change nothing else', 'Divide both regions into equal bands of iron and nickel'],
                ['A crust-and-mantle model uses a thin sheet over a thick piece that can slowly change shape. What would make the model less faithful to the mantle’s behaviour in the lesson?', 'Replace the thick piece with one that cannot deform', 'Leave the flexible piece underneath the thin sheet', 'Make the mantle thicker than the crust', 'Label the material of the thick piece as peridotite'],
                ['Which feature makes the inner core easier to distinguish from the outer core even if both are labelled iron and nickel?', 'Its solid condition', 'Its main metals', 'Its classification as part of the core', 'Its position below the crust'],
                ['If you hid the outer core in an illustration, which feature would lose the layer the PDF credits with producing it?', 'Earth’s magnetic field', 'The Moho discontinuity', 'The ocean floor', 'Earth’s continental crust'],
                ['Starting in the mantle and moving straight towards the centre, what is the first material change shown in the model?', 'From peridotite to liquid iron and nickel', 'From peridotite to basaltic oceanic crust', 'From granite to peridotite', 'From solid iron and nickel to the continental crust'],
                ['What would be missing from a model that labels only crust, mantle and a single unbroken core region?', 'The difference between the liquid outer and solid inner core', 'The basic ordering of the three main layers', 'The location of the outermost layer', 'The existence of the mantle between crust and core']
            ]
        },
        {
            title: 'Rock Types and Uses',
            memory: [
                ['Granite', 'An example of igneous rock that cools below the surface'],
                ['Basalt', 'A surface-formed igneous rock named in the lesson'],
                ['Igneous classification', 'Depends on cooling and solidification of magma'],
                ['Sedimentary rocks', 'The group associated with deposited and bound sediments'],
                ['Limestone', 'The rock named for use in cement'],
                ['Fossil remains', 'A possible clue in a layered sedimentary sample'],
                ['Metamorphism', 'Changes to existing rock due to heat and pressure'],
                ['Marble', 'The metamorphic example used for building and decoration']
            ],
            drag: [
                ['Siltstone', 'Sedimentary rock pictured with limestone'],
                ['Silver-grey basalt sample', 'Extrusive igneous rock'],
                ['Granite sample', 'Intrusive igneous rock'],
                ['Marble decoration', 'Use of a metamorphic rock']
            ],
            snake: [
                ['Two solid samples of similar size contain different minerals. What further evidence would allow you to give each a rock type?', 'How each sample formed', 'How far apart they were found', 'Whether they fit in the same display case', 'Which weighs more on a scale'],
                ['Which display card contradicts the PDF’s example of granite?', 'Formed when molten rock cooled at Earth’s surface', 'An example of intrusive igneous rock', 'Formed when magma solidified underground', 'A rock found mainly in continental crust'],
                ['Which evidence would make a layered, fossil-bearing rock a strong candidate for the sedimentary group?', 'Its particles were deposited and later bound together', 'Its minerals formed entirely from a liquid core layer', 'Its texture changed under pressure in an existing solid rock', 'It formed directly from cooling magma on the surface'],
                ['A builder wants a material durable enough for decoration. Which example meets that goal and was changed by heat and pressure?', 'Marble', 'Limestone', 'Basalt', 'Granite'],
                ['A display needs a sample that illustrates the origin of sedimentary rock and its role in manufacturing cement. Which would fit?', 'Limestone', 'Marble', 'Granite', 'Basalt'],
                ['A classmate uses darkness alone to label a sample igneous. Why is that incomplete?', 'Being often dark is a clue, but classification depends on formation', 'All igneous rocks must be light', 'The colour is enough to prove it is metamorphic instead', 'Darkness determines where every rock formed'],
                ['Which change would make a study of rock samples more like geomorphology?', 'Investigate how the rocks break down and shape the surface over time', 'Write down only the personal names of the collectors', 'Arrange samples only by how recently they were found', 'List the colours and leave out where and how the rocks changed']
            ]
        },
        {
            title: 'The Rock Cycle',
            memory: [
                ['Magma', 'Molten material at the start of a cooling pathway'],
                ['Cooling', 'Change leading from magma to solid igneous rock'],
                ['Weathering and removal', 'Rock breaks up and loose material is carried away'],
                ['Deposition', 'Moving sediment settles in a new place'],
                ['Compaction', 'Deposited grains are pressed closer together'],
                ['Cementation', 'Grains become bound as a rock'],
                ['Heat and pressure', 'An existing rock changes and can become metamorphic'],
                ['Melting', 'A route back from solid rock to magma']
            ],
            drag: [
                ['Magma becomes igneous rock', 'Cooling and solidification'],
                ['Sediment becomes sedimentary rock', 'Compaction and cementation'],
                ['Sedimentary rock becomes metamorphic rock', 'Heat and pressure'],
                ['Metamorphic rock becomes magma', 'Melting']
            ],
            snake: [
                ['A river has carried loose material away from a slope and is now laying it down. Which step is happening as it settles?', 'Deposition', 'Compaction', 'Cementation', 'Melting'],
                ['Burial presses deposited grains closer together, but they are still loose enough to separate. Which step has started and which needs to follow to bind them?', 'Compaction has started, and cementation needs to follow', 'Cementation has started, and transport needs to follow', 'Cooling has started, and compaction needs to follow', 'Deposition has started, and melting needs to follow'],
                ['A rock has changed under heat and pressure and later melts. What is the immediate product of the final step?', 'Magma', 'Sediment', 'Igneous rock', 'Sedimentary rock'],
                ['A learner draws an arrow from solid granite directly to solid basalt and labels it “cooling”. What is missing before that cooling step?', 'The granite must first melt into magma', 'The granite must first compact into sediment', 'The basalt must first become marble', 'The sediment must first harden into limestone'],
                ['A model predicts that any process involving heat will always produce magma. Which example challenges it?', 'Rock changing texture under heat and pressure while remaining solid', 'Rock melting on its way to becoming magma', 'Cooling magma forming solid rock', 'Loose particles settling and then compacting'],
                ['What makes the diagram a cycle rather than a path with a final rock type?', 'Rocks can become material for further changes', 'Each rock type only forms once', 'Cementation stops all later changes', 'Metamorphic rock cannot change after it forms'],
                ['Two pieces break from the same igneous rock. One is heated under pressure and the other erodes into loose grains. What does the different result show?', 'Different conditions can send the same starting rock down different paths', 'The two pieces must have come from different original rocks', 'All igneous rock immediately becomes sedimentary rock', 'Both processes always end with the same product']
            ]
        }
    ];

    const millionaire = [
        ['Which word should complete a heading reading “The Changing Surface of the Earth”?', 'Geomorphology', 'Magnetic field', 'Cementation', 'Core composition', 'Look for the name of the field, rather than one process it studies.'],
        ['A cross-section has the inner and outer core marked separately. How many main layers will the answer list if it groups the two as one?', 'Three', 'Two', 'Four', 'Five', 'Treat both core regions as a single main layer.'],
        ['Which model component represents the two areas on which people find continental and oceanic crust?', 'The thin shell enclosing the other layers', 'The thick region immediately outside the core', 'The liquid metal shell', 'The solid centre', 'Both types belong in a single major layer at the outside.'],
        ['Which step adds a missing underground route to an explanation that describes landforms only through weathering and erosion?', 'Allow for tectonic movement from inside Earth', 'Reclassify erosion as a property of marble', 'Replace landforms with information about the price of cement', 'Describe cooling without relating it to the Earth’s surface', 'The introduction distinguishes processes at the surface from those beneath it.'],
        ['A layer is marked by a lower boundary called the Moho and an upper boundary at Earth’s surface. Which layer is it?', 'The crust', 'The mantle', 'The outer core', 'The inner core', 'The layer is on the surface side of the Moho.'],
        ['Surface samples are grouped under silicon with aluminium, or silicon with magnesium. Which label belongs below the second heading?', 'Sima', 'Sial', 'Granite', 'Peridotite', 'Match the magnesium clue to the appropriate type of crust.'],
        ['Which statement gives two useful contrasts between continental and oceanic crust?', 'Continental crust is generally thicker and less dense', 'Continental crust is generally thinner and less dense', 'Continental crust is generally thicker and denser', 'Continental crust is generally thinner and denser', 'Use both thickness and density from the crust comparison.'],
        ['A student traces crust on a simplified model. Which type does the PDF describe as continuous, in contrast to the crust forming separate continents?', 'Oceanic crust', 'Continental crust', 'Sial', 'Granite-rich crust', 'The difference appears in the comparison of the two crust types.'],
        ['Which change would correct a model that shows the outer core as solid and the inner core as liquid?', 'Swap the state labels while leaving the layers in place', 'Swap the states of the crust and mantle instead', 'Change both core labels to solid', 'Move the core to the outside of the mantle', 'The problem is the state shown for each part of the core.'],
        ['Which rock example would fit on a label for the seafloor and again on a panel for extrusive igneous rocks?', 'Basalt', 'Granite', 'Marble', 'Siltstone', 'Find the example that links the oceanic material to surface cooling.'],
        ['Which two observations belong to a sedimentary sample and a corresponding example of its use?', 'Layers are often visible and limestone can go into cement', 'Magma cooled underground and basalt goes into cement', 'Heat and pressure changed the rock and limestone goes into marble', 'Iron and nickel stayed liquid and siltstone forms continents', 'Check both the typical appearance and the named building material.'],
        ['Which question best tests whether deposition has been completed in a demonstration?', 'Have the moving grains settled in a new spot?', 'Have the settled grains been bound together yet?', 'Did solid rock melt into magma?', 'Have heat and pressure changed a solid rock?', 'Focus on what changes when sediment stops being transported.'],
        ['A diagram has one box for rock broken down at the surface and another for rock turned into hot liquid. What should the boxes contain?', 'Sediment and magma, respectively', 'Magma and sediment, respectively', 'Basalt and granite, respectively', 'Marble and limestone, respectively', 'One box describes loose particles and the other describes molten material.'],
        ['Which path creates a rock with an origin in loose debris, rather than in cooled magma?', 'Debris settles, is compacted and is cemented', 'Magma cools and hardens below the surface', 'Magma cools and hardens at the surface', 'Solid rock melts and the resulting magma cools', 'Look for the path that turns loose particles into one solid rock.'],
        ['A caption says “metamorphic rock forms when minerals set as magma cools”. Which part of the caption should replace that process?', 'Existing rock changes under heat and pressure', 'Transported grains settle into layers', 'Existing rock breaks down into sediment', 'Deposited grains are pressed and bound together', 'Look for a change that begins in an existing rock.'],
        ['A learner has a layered rock and a patterned rock. Which new evidence would best help tell whether the pattern came from metamorphism?', 'Evidence that heat and pressure altered the original rock', 'A record of the mass of both samples today', 'The depth of the nearby ocean measured in kilometres', 'A photo showing both rocks have similar colours', 'Look at the process that can transform an existing solid rock.'],
        ['Which finding supports the lesson’s explanation for why the hottest central region can be solid?', 'The material there experiences extreme pressure', 'Its rocks are exposed to surface weathering', 'It has the same conditions as an ocean floor', 'It is made up of compacted sediment', 'The explanation relies on the conditions at the centre.'],
        ['A cross-section rotates so the surface appears at the bottom. Which feature still shows how to find the mantle?', 'It sits between the crust and the core', 'It is always at the top of the page', 'It touches open air at Earth’s surface', 'It appears only where there is an ocean above it', 'Use the layer’s neighbours rather than the drawing’s orientation.'],
        ['Which result of mantle activity would belong in two lesson panels titled Ground Shaking and Eruptions?', 'Movement of tectonic plates', 'Deposition of loose sediment', 'Cementation of buried material', 'Cooling of the inner core', 'The lesson links both panels to a common process below the crust.'],
        ['A diagram makes the Moho look like a separate major layer. How should it be redrawn?', 'Mark it as a line between the crust and mantle', 'Show it as a second name for the outer core', 'Place it between the liquid and solid core regions', 'Move it to the point where loose rock turns to sediment', 'This term names the division between two layers.'],
        ['One sample from the surface is basalt and another is marble. Which evidence shows that they formed through different routes?', 'One cooled from molten material and the other changed in the solid state', 'Both are solids and contain minerals', 'Both are shown as examples of rocks', 'Both can have a visible texture', 'The difference lies in what happened before each sample became its current rock.'],
        ['Coal, oil and gas are marked beside one rock group in a lesson poster. What other value from the PDF could go beside the same group?', 'Limestone for cement', 'Marble for decoration', 'Granite as an intrusive example', 'Basalt as a seafloor material', 'These fuels and the correct building material are discussed on the same slide.'],
        ['A site has fertile soil, but no one has examined the rock beneath it. What can be inferred from the two rock-use slides?', 'Soil fertility alone cannot separate the igneous and sedimentary possibilities', 'The soil proves the rock beneath it was formed by cooling magma', 'The soil proves the rock beneath it contains fossils', 'The soil proves the rock beneath it was changed by heat and pressure', 'Check which rock groups are associated with fertile soils.'],
        ['A diagram shows weathering from igneous rock to sediment but leaves out the fate of weathered metamorphic rock. Which arrow should be added?', 'Metamorphic rock to sediment', 'Metamorphic rock directly to granite by compaction', 'Metamorphic rock to the outer core', 'Metamorphic rock to sedimentary rock by cooling', 'The loose material can come from more than one rock type.'],
        ['A teacher wants a path starting at magma and ending with metamorphic rock through only one intermediate material. Which fits?', 'Magma, igneous rock, metamorphic rock', 'Magma, sediment, metamorphic rock', 'Magma, sedimentary rock, metamorphic rock', 'Magma, metamorphic rock, metamorphic rock', 'Magma first hardens. The solid product can then change under heat and pressure.'],
        ['A researcher identifies a solid as metamorphic using chemical changes. Which other observation from the PDF could support that conclusion?', 'Its physical texture has also changed', 'Several molten metals are circulating around it', 'Its only layers are still made of loose grains', 'It remained unchanged after exposure to heat and pressure', 'The PDF describes changes in both composition and appearance.'],
        ['A sedimentary rock takes a path towards magma through a metamorphic stage. What separates its first and second changes?', 'It is first altered by heat and pressure, then melted', 'It first melts, then is compacted', 'It first cools, then melts', 'It is first cemented, then transported as loose grains', 'Compare the change into metamorphic rock with the change into magma.'],
        ['Which test would challenge the idea that “hard rock” is enough to separate igneous from metamorphic rock?', 'Check whether either hard rock cooled from magma or changed under heat and pressure', 'Compare the two samples only by how hard they feel', 'Sort both by appearance without considering origin', 'Assume both rocks formed inside Earth in the same way', 'Both rock groups can include durable rocks. Seek evidence of origin.'],
        ['Which two routes can change a finished sedimentary rock into materials that no longer belong to that rock class?', 'Weathering and erosion can produce sediment, or heat and pressure can produce metamorphic rock', 'The sediment in its layers can be deposited and then compacted again without breaking down', 'Cooling forms basalt, or deposition forms granite', 'Compaction produces loose grains, or cementation produces magma', 'Look for processes that start with the finished rock.'],
        ['A sample is first formed underground from cooling magma and then brought into conditions that change it in the solid state. Which description applies across its history?', 'Its class changes from intrusive igneous to metamorphic', 'It stays sedimentary as its minerals melt', 'Its class changes from extrusive igneous to sedimentary', 'Its class changes from metamorphic to intrusive igneous', 'Use the original location of cooling and the later process that changes the solid rock.']
    ];

    const jeopardy = [
        ['Distinguish an internal influence on Earth’s surface from an external one and give an example of each.', 'An internal influence acts from within Earth, such as tectonic movement. An external influence acts at the surface, such as weathering or erosion.'],
        ['How can internal and external forces shape the same landform over time?', 'Tectonic movements can change its position or shape from within Earth. Weathering and erosion can then break down or remove surface material.'],
        ['What pair of surface settings would give a class one example of each main kind of crust?', 'A continent for continental crust and an ocean floor for oceanic crust.'],
        ['Explain how the density comparison helps keep the thin outer layer above the mantle.', 'The crust is less dense, so it sits or floats above the denser material below.'],
        ['A cutaway model labels a thin outer band as crust. Where should a marker for the Moho be placed in relation to that band?', 'At the base of the band, along the boundary with the mantle.'],
        ['How does the chemical clue inside the name SIAL differ from the clue inside SIMA?', 'Both refer to silicon. SIAL points to aluminium and SIMA points to magnesium.'],
        ['Why would a drawing that makes the crust roughly as thick as the mantle give the wrong impression of Earth’s structure?', 'The crust is a thin outer layer, while the mantle accounts for the largest share of Earth’s volume.'],
        ['A map calls the thicker, lighter, granite-rich portions of the crust one group. How would you describe the other group in the same terms?', 'Oceanic crust is generally thinner, denser and made mainly of basalt.'],
        ['The lesson describes the mantle as plastic. What does that tell you about how its rock behaves?', 'It can deform or move gradually, instead of behaving as a rigid material.'],
        ['Give the material named for the mantle and contrast it with the main materials named for the core.', 'The mantle is made mainly of peridotite. Both parts of the core are described as iron and nickel.'],
        ['The diagram shows field lines surrounding Earth. Where would you place a pointer to the source identified in the lesson?', 'Place it on the liquid outer core surrounding the solid inner core.'],
        ['Why is “metal” an incomplete key for distinguishing the two parts of the core on a diagram?', 'Both contain the same main metals. Liquid and solid are the distinctions the key should also show.'],
        ['Describe what a probe moving inward would encounter immediately before it reaches the solid centre.', 'It would pass through the liquid outer core. The main materials in both the liquid layer and the solid centre are iron and nickel.'],
        ['What chain of events connects the mantle to an earthquake in the lesson’s explanation?', 'Mantle processes contribute to tectonic plate movement, and that movement can lead to earthquakes.'],
        ['Name the three rock classes and give one formation clue for each.', 'Igneous rock forms when magma cools. Sedimentary rock forms from deposited and consolidated sediment. Metamorphic rock forms when existing rock changes under heat and pressure.'],
        ['How does the evidence needed to describe what a rock contains differ from the evidence needed to classify the rock?', 'The minerals tell you what it contains. Evidence of how the rock formed determines its class.'],
        ['Why can granite be used in the lesson as an example of both a crust material and a rock type?', 'Granite is a main material of continental crust and is also an example of intrusive igneous rock.'],
        ['Find the common process behind rock that forms from magma underground and rock that forms from molten material at the surface.', 'In both locations, molten material cools and solidifies.'],
        ['A coarse sample and a fine sample were both formed by solidifying magma. What conclusion can you draw from the formation history, and what can texture alone not tell you here?', 'Both are igneous. Their different textures alone do not establish the location of cooling from the evidence given.'],
        ['Give a practical use of a hard igneous rock and a different benefit it can provide after weathering.', 'It can be used in construction. Weathering can help form fertile soil.'],
        ['Which information would support using an igneous deposit for more than construction material?', 'Evidence of valuable materials in it, such as the gold or diamonds mentioned in the lesson.'],
        ['Describe two clues you would look for on a sedimentary sample before finding out more about its origin.', 'Visible layers and fossil remains are two clues from the lesson. Softness or easier erosion can also be accepted.'],
        ['Why might a weathered outcrop expose sedimentary layers clearly while also wearing away easily?', 'Sedimentary rock often contains layers and can be relatively soft, so erosion can wear it down.'],
        ['Give one reason a lesson on sedimentary rock may include fertile soil and another reason it may include energy resources.', 'Sedimentary rock is linked to fertile soil and can contain fuels such as coal, oil or gas.'],
        ['How can a limestone rock sample and a fossil pictured in a different sample teach two distinct things about sedimentary rocks?', 'Limestone illustrates an example with a practical use in cement. The fossil illustrates something that can be preserved in sedimentary rock.'],
        ['Describe what happens to the sediment between deposition and the point at which the grains stay bound together.', 'Deposited grains are pressed together during compaction and are then bound in cementation.'],
        ['Which changes in a pile of grains would show compaction and cementation as two separate stages?', 'The grains becoming more tightly packed shows compaction. The grains sticking together as a solid rock shows cementation.'],
        ['What is the difference between a process that moves broken rock and one that lays it down?', 'Transport carries the broken material away or to another place. Deposition leaves it at a site.'],
        ['Why do the patterned samples and the decorative marble example belong in the same part of the lesson?', 'Both illustrate metamorphic rock. The patterns are a possible characteristic, and marble demonstrates a use.'],
        ['How could you justify classifying a sample as metamorphic even if its original rock type was sedimentary?', 'Heat and pressure can change the original sedimentary rock. The transformed material is then classified by its metamorphic origin.'],
        ['What two kinds of change does the lesson say heat and pressure can cause in an existing rock?', 'Physical changes such as a changed texture and chemical changes to the rock.'],
        ['What distinction would you draw between the evidence for sedimentary layering and the evidence for metamorphic patterning?', 'Sedimentary layers can record deposition. Metamorphic patterns can result from an existing rock being altered by heat and pressure.'],
        ['Describe a route from igneous rock to sedimentary rock, including the loose intermediate material.', 'Weathering and erosion produce sediment. It is then deposited, compacted and cemented to form sedimentary rock.'],
        ['A model begins with a solid rock and ends with igneous rock from the same material. Name the steps involving changes of state.', 'The original solid must melt into magma. The magma then cools and solidifies.'],
        ['Which link would let igneous rock become metamorphic without first breaking down into sediment?', 'A direct link through heat and pressure.'],
        ['If sedimentary rock changes to sediment and then to sedimentary rock again, why is that still part of the cycle?', 'The material has broken down and been deposited and consolidated again, even though it returns to the same class.'],
        ['What happens to rock material differently when it melts and when it undergoes weathering and erosion?', 'Melting produces magma. Weathering and erosion produce and move loose sediment.'],
        ['Why should sediment and magma have separate boxes even though neither is shown as a finished solid rock?', 'Sediment is loose broken material and magma is molten. They produce different rocks through different steps.'],
        ['Describe two different processes that can act on an existing igneous rock and name two different products.', 'It can change under heat and pressure into metamorphic rock, melt into magma, or break down into sediment. Any two complete routes.'],
        ['A cycle diagram only allows one route from each type of rock. What important idea from the lesson would a second route help illustrate?', 'A rock can follow different pathways under different conditions. The transformations can repeat without every sample following the same order.']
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
