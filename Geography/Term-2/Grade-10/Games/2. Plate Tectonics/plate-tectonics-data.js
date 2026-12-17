window.MayGrade10Term2PlateTectonics = (() => {
    const definitions = [
        ['Plate tectonics', 'The theory that Earth’s outer shell is divided into moving plates and that plate interactions help explain earthquakes, volcanoes and mountains.'],
        ['Continental drift', 'The idea that continents have changed position over geological time.'],
        ['Supercontinent', 'A single landmass formed from continents joined together.'],
        ['Pangaea', 'The ancient supercontinent from which the continents later separated in Wegener’s reconstruction.'],
        ['Laurasia', 'The northern landmass shown after Pangaea split.'],
        ['Gondwanaland', 'The southern landmass shown after Pangaea split.'],
        ['Continental shelf', 'The submerged extension of a continent used to trace a better fit between landmasses.'],
        ['Fossil evidence', 'Clues from preserved remains, such as the same organisms turning up on continents now separated by oceans.'],
        ['Glacial deposits', 'Earth materials left by glaciers that can record a colder past climate.'],
        ['Fold mountains', 'Mountain ranges formed as rock layers are bent or folded.'],
        ['Ocean-floor spreading', 'The formation and outward movement of new oceanic crust at an underwater ridge.'],
        ['Mid-ocean ridge', 'An underwater mountain chain where plates separate and new oceanic crust forms.'],
        ['Magnetic striping', 'Bands in ocean-floor rocks recording the direction of Earth’s magnetic field when the rocks formed.'],
        ['Convection current', 'Circulation in which hotter material rises and cooler material sinks.'],
        ['Plate boundary', 'An edge where one tectonic plate meets another.'],
        ['Divergent boundary', 'A plate boundary where the neighbouring plates move away from one another.'],
        ['Convergent boundary', 'A plate boundary where the neighbouring plates move towards one another.'],
        ['Transform boundary', 'A plate boundary where neighbouring plates slide sideways past one another.'],
        ['Subduction', 'The sinking of one plate beneath another where plates converge.'],
        ['Pacific Ring of Fire', 'A belt around much of the Pacific Ocean with frequent earthquakes and volcanic activity.']
    ];

    const terms = [
        ['Alfred Wegener', 'Who proposed the continental drift theory described in the lesson?'],
        ['1912', 'Which year does the lesson give for Wegener’s proposal?'],
        ['Western coast of Africa', 'Which African coastline would you place against eastern South America in the jigsaw reconstruction?'],
        ['Mesosaurus', 'Which fossil evidence involves a freshwater reptile found on opposite sides of the Atlantic?'],
        ['Glossopteris', 'Which fossil plant does the PDF identify on four widely separated landmasses?'],
        ['Appalachian Mountains', 'What North American mountain range is used in the lesson to compare geological structures across the Atlantic?'],
        ['Caledonian Mountains', 'Which European range lines up with the Appalachians when the continents are reconstructed?'],
        ['Coal deposits', 'Which material gives the lesson its example of a warmer past climate in Antarctica?'],
        ['Mantle', 'In which layer does the PDF place the main convection currents shown beneath the plates?'],
        ['Magma', 'What rises into the gap at a spreading ridge and later forms new rock?'],
        ['Cooling', 'Which process at the ridge changes the rising molten material into rock?'],
        ['Symmetry', 'What property do magnetic bands display when they mirror each other across a ridge?'],
        ['Ocean trench', 'Which deep ocean-floor feature can form where one plate bends down beneath another?'],
        ['San Andreas Fault', 'Which named feature illustrates sideways plate motion?'],
        ['Earthquakes', 'Which events can occur when plates slide past one another at the boundary in the San Andreas example?'],
        ['Tectonic plates', 'What moving sections of Earth are labelled individually on the world map?'],
        ['Nazca Plate', 'Which labelled plate lies between the Pacific Plate and the west side of South America on the lesson’s plate map?'],
        ['Eurasian Plate', 'Which labelled plate covers much of both Europe and Asia on the lesson’s plate map?'],
        ['Indonesia', 'Which country named in the tectonic-activity list lies north of Australia?'],
        ['Western Americas', 'Which side of the two American continents is named among the areas of frequent tectonic activity?']
    ];

    const spinChoice = [
        ['Which order matches the three globes in the continental drift sequence?', 'Pangaea, Laurasia and Gondwanaland, modern continents', 'Modern continents, Pangaea, Laurasia and Gondwanaland', 'Laurasia and Gondwanaland, modern continents, Pangaea', 'Pangaea, modern continents, Laurasia and Gondwanaland'],
        ['Which comparison tests the strongest jigsaw fit described in the PDF?', 'The continental shelf edges on either side of the South Atlantic', 'Only the visible coastlines on either side of the South Atlantic', 'The current positions of mountains wholly within North America', 'The locations of present-day coal deposits only'],
        ['A fossil map shows the same freshwater reptile on both sides of the Atlantic. Which present-day barrier would a land-connection reconstruction remove?', 'The wide stretch of salt water between the sites', 'The dividing line between two layers of rock at a single site', 'The change in climate at one site', 'The gap between two stripes on one side of a ridge'],
        ['Which set contains only locations where the PDF lists Glossopteris fossils?', 'Africa, India, Antarctica and Australia', 'Africa, India, Antarctica and Japan', 'Australia, Japan, Africa and North America', 'Indonesia, Australia, India and the western Americas'],
        ['What would strengthen the matching-rock evidence across the Atlantic?', 'A matching sequence of rock layers on both landmasses', 'Both rock samples were collected on the same day', 'The modern coastlines look equally long on a map', 'The samples weigh the same in the laboratory'],
        ['What does ice-laid material in areas of Africa and India that are warm today indicate?', 'Those areas experienced much colder conditions in the past', 'Their climates have always matched their climates today', 'New oceanic crust must be forming under every deposit', 'They lost ice only after the continents stopped moving'],
        ['Which observation comes from the seafloor and gives direct support to the idea that spreading continues?', 'The youngest rocks cluster along mid-ocean ridges', 'The Appalachians line up with European ranges', 'Coal has been found in Antarctica', 'Old shoreline outlines can be fitted together'],
        ['If magnetic bands formed in pairs on either side of a ridge, where would you look for the partner of a stripe 10 km west of the axis?', 'About 10 km east of the axis', 'About 20 km west of the axis', 'Along the centre of the axis', 'About 10 km farther west of the first stripe'],
        ['Which change completes the convection pattern after hot material has moved upward and cooled?', 'Cooler material descends', 'The hot material stays at the top permanently', 'Cooler material rises faster than the hot material', 'Both hot and cool parts stop circulating'],
        ['Using 2 cm per year as the example rate from the PDF, how far would a point move in 25 years at that constant rate?', '50 cm', '25 cm', '12.5 cm', '27 cm'],
        ['On a plate map, what would a line drawn between two named plates represent?', 'A boundary between moving plates', 'A division between the crust and mantle by depth', 'The route followed by an ancient freshwater reptile', 'A line connecting points of equal rock age'],
        ['Two arrows point away from a central seam. What process can fill the new space in the ocean-floor model?', 'Rising magma cools and forms crust', 'An existing plate sinks under the seam', 'Old crust moves up without any new material', 'Two plates slide along the seam without separating'],
        ['A diagram shows touching blocks moving in opposite directions along their shared edge. Which key best translates the arrows into words?', 'Sideways sliding along the boundary', 'Opening a gap across the boundary', 'Moving head-on towards the boundary', 'One block rising while the other stays in place'],
        ['Which observation best identifies the example as subduction?', 'One plate is bending down under a neighbouring plate', 'Two plates are moving away from a ridge', 'A matching pair of magnetic stripes lies at equal distances from a ridge', 'Two plates are sliding past each other along the surface'],
        ['Which set of features does the PDF associate with convergent boundaries?', 'Ocean trenches, volcanoes and mountains', 'Mid-ocean ridges, paired magnetic bands and newly formed seafloor', 'Sideways motion, the San Andreas Fault and a spreading ridge', 'Continental shelves, fossil beds and glacial deposits'],
        ['Which clue helps distinguish a convergent diagram from a divergent one even when both show magma?', 'The direction the plates move relative to each other', 'The width of the piece of paper used', 'Whether a coastline appears in the background', 'The colour chosen for the magma'],
        ['What broad pattern should appear when earthquake and volcano locations are plotted against plate boundaries?', 'Many locations cluster near plate edges', 'They lie at equal distances from all plate edges', 'They form a grid across the centres of plates', 'They occur only where modern shorelines meet'],
        ['Which of these is listed as a high-activity area on the western side of the Pacific?', 'Japan', 'Scotland', 'Antarctica', 'East coast of South America'],
        ['Which pair of clues helps connect continents even without judging the appearance of their edges?', 'Matching fossils and corresponding rock formations', 'Matching coastlines and matching continental shelf outlines', 'The year of Wegener’s proposal and the page number of a map', 'Two modern coastlines that have similar lengths'],
        ['Which claim goes further than the evidence in the lesson supports?', 'All coastlines are boundaries between tectonic plates', 'Some continents were joined in the past', 'Plates can continue moving today', 'New ocean crust can form where plates move apart']
    ];

    const trueFalse = [
        ['The modern continents developed after the breakup began.', true, 'The sequence goes from Pangaea through the two large landmasses to the modern continents.'],
        ['Gondwanaland is drawn north of Laurasia in the breakup model.', false, 'Laurasia lies to the north and Gondwanaland lies to the south.'],
        ['The PDF treats Earth’s continents as still moving today.', true, 'It gives a present-day movement example in centimetres per year.'],
        ['The jigsaw fit is closest when the submerged edges of the continents are ignored.', false, 'The comparison fits better when continental shelves are used.'],
        ['Both fossil examples from the lesson are found in Africa.', true, 'Africa is named for both Mesosaurus and Glossopteris.'],
        ['The lesson uses identical fossil sites to show that the organisms could easily cross wide oceans.', false, 'The argument is that the organisms could not cross wide oceans and the land may once have been connected.'],
        ['Fold mountain ranges can be compared even when they now lie on opposite sides of an ocean.', true, 'The PDF compares the Appalachians and Caledonians as ranges that may have formed together.'],
        ['The coal evidence shows that Antarctica was just as cold when the coal formed as it is today.', false, 'The lesson uses the coal as evidence of a warmer past in Antarctica.'],
        ['Seafloor formed at the ridge can be displaced away from the ridge as spreading continues.', true, 'New crust forms at the ridge and the surrounding plates move outwards.'],
        ['Ocean-floor rocks become younger as a learner moves away from the spreading ridge.', false, 'The newest crust is closest to where it forms at the ridge.'],
        ['The plate map gives some plates names that do not match a land continent.', true, 'It shows named oceanic plates, such as the Pacific and Nazca plates.'],
        ['The PDF pictures plate boundaries as lines between ocean basins and continents in every case.', false, 'The map also shows boundaries out in the oceans.'],
        ['Mantle movement is linked to the forces acting on plates from inside Earth.', true, 'The lesson presents convection beneath the plates as a cause of movement.'],
        ['The hot and cool parts of a convection cell always move vertically in the same direction.', false, 'Hotter material rises in one part and cooler material descends in another.'],
        ['A converging pair of plates can include a plate that sinks underneath its neighbour.', true, 'Subduction is shown as one possible outcome when plates converge.'],
        ['An arrow pointing directly into the neighbouring plate would illustrate transform motion.', false, 'Transform motion is sideways along the shared boundary.'],
        ['A transform sketch can show the contact line staying closed while surface features on either side shift past one another.', true, 'Sideways motion takes place along the edge, so an opening gap is unnecessary.'],
        ['Volcanism is the main outcome shown for the San Andreas type of sideways motion.', false, 'The transform slide associates sideways motion with earthquakes.'],
        ['Pacific-margin areas shown in the lesson include regions on both sides of the ocean.', true, 'The western Americas and areas on the western Pacific side are both named.'],
        ['The Pacific Ring of Fire is identified as a belt through the middle of the Atlantic.', false, 'The belt is around the Pacific Ocean.']
    ];
    const sections = [
        {
            title: 'Continental Drift and Evidence',
            memory: [
                ['Alfred Wegener', 'Proposed the continental drift theory in 1912'],
                ['Laurasia and Gondwanaland', 'The two large landmasses shown after Pangaea began to break up'],
                ['Jigsaw fit', 'Western Africa fits against eastern South America'],
                ['Mesosaurus', 'Freshwater reptile remains on two continents now separated by the Atlantic'],
                ['Glossopteris', 'Fossil plant shared by four widely separated landmasses'],
                ['Matching rock layers', 'A geological sequence that can be compared across an ocean'],
                ['Appalachians and Caledonians', 'Fold ranges that line up in the continental reconstruction'],
                ['Glacial materials in warm regions', 'Evidence of a colder ancient climate']
            ],
            drag: [
                ['Puzzle outline on either side of the South Atlantic', 'Fit of continental margins'],
                ['Remains of the same freshwater animal across the Atlantic', 'Shared fossil record'],
                ['Fold ranges line up in North America and Europe', 'Matching mountain belts'],
                ['Antarctica contains coal', 'Clue about an earlier climate']
            ],
            snake: [
                ['A reconstruction places eastern Africa against western South America. Which adjustment would match the PDF’s example?', 'Use western Africa and eastern South America', 'Use southern Africa and western South America', 'Use eastern Africa and eastern South America', 'Leave both labelled edges in the same position'],
                ['When comparing a sketch of one landmass with a sketch of Laurasia and Gondwanaland, which change should explain the new gap?', 'The earlier landmass began to separate', 'The two later landmasses first joined to make the earlier sketch', 'Continental movement had permanently stopped', 'The gap represents a transform fault with no separation'],
                ['Which fossil map would allow a comparison across the largest number of landmasses in the PDF?', 'Glossopteris across Africa, India, Antarctica and Australia', 'Mesosaurus in South America and Africa', 'Mesosaurus on the east coast of South America alone', 'Glossopteris on the African site alone'],
                ['Which item would you remove from a display devoted only to matching geological structures?', 'A fossil of Glossopteris', 'A matching rock layer from Scotland', 'An outline of the Appalachian fold belt', 'A map of the Caledonian Mountains'],
                ['Two fold belts end at opposite sides of an ocean on a modern map. Which change to the map tests whether the belts once continued as one?', 'Bring the landmasses together and check if the belt ends line up', 'Move the landmasses farther apart and measure the ocean again', 'Hide the geological marks and compare only today’s temperatures', 'Count the names of all the nearby modern plates'],
                ['What conclusion fits both the coal example from Antarctica and glacial deposits in presently warm areas?', 'Past climates could differ greatly from today’s climates', 'The climate in every location has stayed the same', 'All continental interiors used to have the same climate', 'Both discoveries are examples of ancient marine fossils'],
                ['Which pair would give evidence of former connections in both living organisms and geological structures?', 'Identical fossils and matching rock layers', 'Glacial deposits and coal', 'A fault-line drawing and a diagram of boiling water', 'Modern movement rates and a plate-count estimate'],
            ]
        },
        {
            title: 'Plate Structure, Convection and Spreading',
            memory: [
                ['Named plate', 'One moving section shown on the world map'],
                ['Plate edges', 'Where boundaries are drawn on a plate map'],
                ['Mantle', 'Layer beneath the plates where the lesson shows circulation'],
                ['Hotter material', 'Rising part of the convection cell'],
                ['Cooler material', 'Descending part of the convection cell'],
                ['Boiling-water analogy', 'Circulation beneath can move the lid above'],
                ['Newest ocean-floor rocks', 'Found close to a spreading ridge'],
                ['Paired magnetic bands', 'A mirrored record on either side of a ridge']
            ],
            drag: [
                ['Heated material at depth', 'Rises within a convection cell'],
                ['Material that cools after rising', 'Sinks back into the mantle'],
                ['Melt reaches a mid-ocean ridge', 'Cools to form new ocean crust'],
                ['Matching magnetic bands on opposing flanks', 'Evidence for spreading on both sides']
            ],
            snake: [
                ['A route drawn from a point on the Pacific Plate ends on the Nazca Plate. What must the route do at least once?', 'Cross a plate boundary', 'Cross a continental shore', 'Pass over a mountain range on land', 'Leave the Pacific Ocean altogether'],
                ['Two teams model convection. One draws only an upward arrow. What should it add to depict a circulating cell?', 'A path back down for the cooler material', 'A second upward arrow with no return route', 'A still layer that stops everything at the surface', 'A national border above the upward arrow'],
                ['In the convection diagram, what relative motion at the ridge is shown above mantle material spreading out near the surface?', 'The two sides move away from the ridge', 'The two sides both move towards the ridge', 'One side sinks under the other', 'The plates slide along the ridge in opposite directions'],
                ['A spot moves at the lesson’s example rate of 2 cm per year. After how many years would it have moved 1 metre?', '50 years', '20 years', '100 years', '200 years'],
                ['A rock was formed at an active mid-ocean ridge long ago. Where would you expect it compared with rock forming at that ridge today?', 'Farther from the ridge axis', 'At the axis in the same spot', 'Above the ridge in the overlying water', 'In the pot used to model mantle motion'],
                ['One side of a magnetic striping diagram reads ridge–normal–reversed–normal. Read outwards from the ridge on the other side. What should it show?', 'Ridge–normal–reversed–normal', 'Ridge–reversed–normal–reversed', 'Ridge–normal–normal–reversed', 'Ridge–reversed–reversed–normal'],
                ['Which new finding would make a proposed spreading model harder to defend?', 'The oldest rocks consistently occupy the ridge where new crust should form', 'Matching stripes occur at similar distances on each side', 'Magma rises into the gap between plates', 'Young rock occupies the centre of the ridge']
            ]
        },
        {
            title: 'Plate Boundary Processes',
            memory: [
                ['Divergent motion', 'Arrows point away from the shared edge'],
                ['Convergent motion', 'Arrows point towards the shared edge'],
                ['Transform motion', 'Arrows follow the shared edge in opposite directions'],
                ['Subduction', 'One plate turns down beneath a neighbouring plate'],
                ['Ocean trench', 'Deep feature that may mark where a plate starts bending down'],
                ['Mid-ocean ridge', 'Site where separating oceanic plates gain new crust'],
                ['Mountain building', 'One possible effect where plates come together'],
                ['San Andreas Fault', 'Named example of lateral sliding in the lesson']
            ],
            drag: [
                ['Two ridge flanks separate', 'Divergent boundary'],
                ['Plate margins travel towards one another', 'Convergent boundary'],
                ['Opposite directions along a single fault line', 'Transform boundary'],
                ['One moving plate turns beneath its neighbour', 'Subduction']
            ],
            snake: [
                ['A straight fault runs north–south. Which pair of motion arrows could depict opposite movements along a transform edge?', 'One northward and one southward along the fault', 'One eastward and one westward directly away from the fault', 'Both directly towards the fault from opposite sides', 'One down into the mantle and one straight up'],
                ['Which grid sketch would best illustrate convergence if the dividing line runs vertically down the page?', 'Left arrow points right and right arrow points left', 'Left arrow points left and right arrow points right', 'Left arrow points up and right arrow points down', 'Both arrows point up parallel to the line'],
                ['A diagram places a trench on a plate that is bending down. Where should its pointer land?', 'Near the start of the downward bend at the plate contact', 'At the crest of an offshore spreading ridge', 'Along a sideways fault with no downward bend', 'At the far edge of an unrelated continent'],
                ['Two volcanic scenes are shown. In one, there is also a rising mountain ridge on the floor of an opening ocean. What does the extra clue indicate?', 'A divergent setting', 'A transform setting', 'An ancient fossil distribution', 'A glacial deposit left on a continent'],
                ['Which observation would best rule out transform motion as the movement shown by a particular pair of arrows?', 'The arrows move apart across the edge', 'The plates are in contact along an edge', 'Two plate names appear beside the arrows', 'Earthquakes have occurred nearby'],
                ['Why is a volcano by itself a weak clue for choosing between a spreading margin and a subduction margin?', 'Both settings can involve volcanism', 'Both margins always have an ocean trench', 'Only transform boundaries can show volcanic activity', 'Volcanoes tell you every detail about plate direction'],
                ['A learner lists “volcano” under convergent movement. Which additional feature would make a stronger case for one plate descending?', 'A trench close to the boundary', 'Young ocean crust at the middle of a ridge', 'A mirror pattern of magnetic stripes at a ridge', 'Lateral motion along the San Andreas Fault']
            ]
        },
        {
            title: 'Global Patterns and Map Skills',
            memory: [
                ['Pacific Ring of Fire', 'A major belt of seismic and volcanic activity'],
                ['Western Americas', 'High-activity region along the eastern side of the Pacific'],
                ['Japan', 'High-activity island country on the western side of the Pacific'],
                ['Indonesia', 'High-activity region north of Australia'],
                ['Nazca Plate', 'Shown immediately offshore from western South America'],
                ['Eurasian Plate', 'Plate label covering much of Europe and Asia'],
                ['Antarctic Plate', 'Broad plate around the far south of the map'],
                ['Pacific Plate', 'Plate label shown at both outside edges of the lesson’s flattened world map']
            ],
            drag: [
                ['Wide blue area repeated at both map edges', 'Pacific Plate'],
                ['Plate drawn immediately west of the South American Plate', 'Nazca Plate'],
                ['Plate around the continent at the bottom of the map', 'Antarctic Plate'],
                ['Highlighted arc of activity around the Pacific Ocean', 'Pacific Ring of Fire']
            ],
            snake: [
                ['If a map wraps around from its far left to its far right, why might the same plate name appear on both edges?', 'The edges cut across a single plate to make the globe fit onto a flat map', 'Each name must identify a different type of boundary', 'A plate has no connection to the shape of the map', 'A plate turns into a different plate every time it crosses an ocean'],
                ['At which map location would an investigation of a Pacific-margin activity belt be most relevant?', 'The western margin of South America', 'The coastline jigsaw example on the eastern margin of South America', 'A coal deposit in Antarctica', 'An Appalachian rock bed far from a modern Pacific margin'],
                ['Which high-activity location from the lesson demonstrates that the belt extends to Southeast Asia?', 'Indonesia', 'Scandinavia', 'Eastern South America', 'Antarctica'],
                ['How could you look directly for a connection between earthquake locations and the boundaries on the world map?', 'Overlay the locations on the plate-edge map and look for clusters', 'Count the names of the continents in a fossil list', 'Compare them with the age of coal deposits only', 'Group the locations by their distance from a capital city without the plate map'],
                ['Which pair of high-activity areas from the PDF illustrates opposite sides of the Pacific?', 'Japan and the western Americas', 'Japan and Indonesia', 'Scotland and Scandinavia', 'East South America and West Africa'],
                ['A map marks many earthquakes but no ridge or volcano in a local area. What further evidence would support transform motion there?', 'Two blocks are shifting sideways past one another', 'Two blocks are separating at a ridge', 'One block is diving beneath another plate', 'Young crust is forming along an underwater mountain chain'],
                ['Why would a world map of plate edges be useful alongside the lesson’s Ring of Fire map?', 'It helps connect a belt of frequent activity to interacting plates', 'It tells exactly when the next earthquake will occur', 'It replaces the evidence needed to compare ancient fossils', 'It plots the depth of every coal seam in Antarctica']
            ]
        }
    ];

    const millionaire = [
        ['Which question about mountains can the theory of plate tectonics help answer?', 'How interaction between moving plates can help build a mountain range', 'How many hikers visited a range this year', 'Why two climbers give different names to the same view', 'Who drew the page margins on the map', 'Look for a link between movement deep in Earth and a physical feature.'],
        ['In the three-globe sequence, which picture shows the greatest number of separate continental landmasses?', 'The modern world', 'The first picture of Pangaea', 'The middle picture divided into Laurasia and Gondwanaland', 'They all show the same number of landmasses', 'Notice how the land breaks into more pieces during the sequence.'],
        ['A map marks Mesosaurus in exactly two of the locations listed. Which pair fits the fossil example?', 'South America and Africa', 'Africa and India', 'India and Australia', 'South America and Antarctica', 'The fossil reptile gives a link across the Atlantic.'],
        ['Which group separates the two examples of past climate from the two examples of preserved organisms?', 'Climate: glacial deposits and Antarctic coal. Organisms: Mesosaurus and Glossopteris.', 'Climate: Mesosaurus and Antarctic coal. Organisms: glacial deposits and Glossopteris.', 'Climate: Antarctic coal and Glossopteris. Organisms: Mesosaurus and glacial deposits.', 'Climate: Mesosaurus and Glossopteris. Organisms: glacial deposits and Antarctic coal.', 'Sort the clues by whether they reveal former conditions or identify a particular organism.'],
        ['Which result would count against a proposed reconstruction based on corresponding rock formations?', 'The claimed sequence of matching layers is different on each landmass when examined', 'The layers can be traced into matching positions on the rejoined landmasses', 'The mountain belts line up when the old margins are rejoined', 'Several matching fossils lie near the reconstructed join', 'Look for a result that weakens the match rather than supporting it.'],
        ['Which place is named alongside Scotland in the lesson’s comparison with Appalachian mountain geology?', 'Scandinavia', 'Japan', 'Indonesia', 'India', 'Both named areas are in the northern part of Europe.'],
        ['The lesson describes about 14 plates. What would give a more accurate impression of the map than a poster showing one plate for each continent?', 'Show named plates under the oceans as well as plates that carry continents', 'Replace each continental outline with a second outline of the same size', 'Remove the plate names from every ocean', 'Make the plate count equal the number of continents', 'Several named areas on the plate map lie chiefly under the oceans.'],
        ['Two markers lie at equal distances east and west of a spreading ridge. Which observations would agree with the magnetic data and rock-age pattern together?', 'Comparable rock ages and the same magnetic band pattern at the two spots', 'Very different rock ages and unrelated magnetic bands at the two spots', 'Only one side records a magnetic pattern and neither side contains rock', 'Older rocks at the ridge and younger rocks at both markers', 'The PDF shows corresponding material moving away from a common centre.'],
        ['A drill collects rock at the ridge axis and 20 km and 40 km away on one side. In which order should it have collected samples from oldest to youngest?', '40 km away, 20 km away, then the axis', 'The axis, 20 km away, then 40 km away', '20 km away, the axis, then 40 km away', '40 km away, the axis, then 20 km away', 'The farther crust has had longer to move away from the place it formed.'],
        ['The ridge forms new ocean floor while older pieces move outward. If the ridge remained active for longer, what would a growing strip of new crust do to the older strips?', 'Carry them farther from the centre of the ridge', 'Bring them back together at the centre', 'Keep the older strips fixed while every new strip forms far away', 'Erase all magnetic bands on only one side', 'New material is added where the plates move apart.'],
        ['The magnetic diagram distinguishes normal and reversed polarity. What does a change between those two labels tell you about the bands?', 'They record different directions of magnetisation', 'One label indicates fossil age and the other indicates the current climate', 'The words label the shallower and deeper parts of a trench', 'The words distinguish the continents on opposite sides of the Atlantic', 'Both labels describe magnetism.'],
        ['A convection diagram shows hot material rising. In the lesson’s water analogy, why does the cooler material sink?', 'It is denser than the warmer material', 'It is less dense than the warmer material', 'It has already hardened into the pot lid', 'It carries crust away from a mid-ocean ridge', 'Read the two density labels alongside the arrows in the pot.'],
        ['What feature common to a plate diagram and boiling-water demonstration is essential for illustrating convection?', 'A circulating path with rising and sinking movement', 'A layer of rock with a preserved fossil on each side', 'A coastline that matches another coastline', 'A heavy lid that never moves', 'Look at what the material below the surface does over time.'],
        ['Which sequence describes where the oceanic crust is made in the divergent diagram?', 'Separation opens space, magma rises, and cooling forms crust', 'Cooling closes a trench, plates converge, and hot material sinks', 'One plate subducts, the gap opens sideways, and old crust replaces new crust', 'Continents match, fossils move, and the ocean crust vanishes', 'Follow the process from the motion arrows to the cooled material.'],
        ['In the PDF’s convergence sketch, a dipping plate has an arrow along its path. Which direction does a point on that plate travel once it passes under its neighbour?', 'It continues inward and deeper below the surface', 'It stays at the same depth as the upper plate throughout its path', 'It rises straight to the top of the neighbouring plate', 'It travels away from the boundary while staying at the surface', 'Follow the lower plate along the bend.'],
        ['Which pair gives the two processes shown in the diagrams when plates are moving apart and when a plate is sinking beneath its neighbour?', 'New crust forming at a ridge and a trench associated with the sinking plate', 'A trench at a spreading ridge and a ridge at a sideways fault', 'Glacial deposits at a transform edge and coal forming at every trench', 'Fossil remains under every ridge and sideways motion at every converging edge', 'The first process builds seafloor and the second involves bending down.'],
        ['Which revision would make a sideways-fault diagram show a convergent boundary while keeping the same shared line?', 'Turn both arrows so they point towards the line', 'Make both point away from the line', 'Change only the names on the blocks', 'Rotate the entire page and leave the arrows linked to their old positions', 'The directions must change relative to the line itself.'],
        ['If two arrows are parallel to a boundary, what must be checked before interpreting the diagram as plates sliding past each other?', 'The plates move differently along the shared edge', 'The boundary is drawn directly above a trench', 'The plate names belong to the same continent', 'Both arrows point directly into the contact line', 'Movement is defined relative to the neighbouring plate.'],
        ['Which report is consistent with the transform example even without identifying the fault by name?', 'Earthquake activity accompanies lateral movement along the fault', 'Magma repeatedly builds an ocean ridge while both sides move apart', 'A trench forms as one block slips below the other', 'The same mountain belt has been traced across two continents', 'The slide shows what can happen where the plates move sideways.'],
        ['The high-activity list includes Japan and Indonesia. Why may a map show both within one larger zone?', 'Both sit within the broader belt of activity around the Pacific', 'They mark the former junction of Africa and South America', 'They are part of the same coal deposit described in the PDF', 'They mark opposite shores of the South Atlantic', 'The lesson highlights a zone that extends around much of one ocean.'],
        ['If an earthquake-and-volcano map shows a long curved belt around an ocean’s margins, what named pattern from the PDF could explain it?', 'The Pacific Ring of Fire', 'The rock-layer match between Scotland and North America', 'The mid-ocean ridge magnetic record only', 'The former outline of Laurasia', 'The pattern is a zone of repeated activity around much of an ocean.'],
        ['Where are earthquake and volcano locations expected to be less concentrated in the lesson’s global comparison?', 'Far from most plate edges, in the middle of plates', 'Along the edge of the Pacific', 'Along a belt of converging boundaries', 'Close to a major mapped plate boundary', 'Reverse the pattern associated with clustering near edges.'],
        ['Which plate name is printed between the Arabian and Australian plate regions north of the Indian Ocean on the lesson’s plate map?', 'Indian Plate', 'Pacific Plate', 'Nazca Plate', 'North American Plate', 'Use the plate named for the landmass immediately north of that ocean.'],
        ['Which area is between the Antarctic Plate and the Eurasian region on the southeast side of the lesson’s world plate map?', 'Australian Plate', 'Nazca Plate', 'Caribbean Plate', 'North American Plate', 'Look between the Asian part of the map and the southernmost plate.'],
        ['What separates the fossil comparison from magnetic striping as evidence?', 'Fossils link former land habitats, while striping records the formation and spread of seafloor', 'Both show where glacial material was collected', 'The fossils identify the oldest point of a ridge, and striping identifies fossil plants', 'Both depend only on how well coastlines fit together', 'Distinguish past land connections from a recorded ocean process.'],
        ['A display groups rock-layer matches and fold belts together. Which title fits both kinds of evidence?', 'Matching features of the land’s geology', 'Clues from ancient fossils alone', 'A map of present-day convection', 'Evidence from coal and glaciers only', 'The two examples concern physical structures that can be traced across continents.'],
        ['A class accepts that continents were joined long ago. What further question would the lesson answer with modern evidence from ocean floors?', 'Whether plates are still spreading at ridges', 'Who first used the term Pangaea in class', 'Which direction every old river on Pangaea flowed', 'How many fossils formed in 1912', 'Modern evidence can test whether movement continues.'],
        ['A learner claims “the continents drifted because old fossils formed on today’s seafloor”. Which correction fits the two evidence sets?', 'Fossil matches link once-connected land, and seafloor rocks show new crust forming as plates spread', 'Fossils and magnetic bands both form only in warm continental soil', 'New seafloor is made when two fossil species cross an ocean', 'The fossil maps locate youth and age in the rocks of the seafloor', 'Treat the fossil map and ridge evidence as separate lines of evidence.'],
        ['What would be the strongest combination for testing whether the same geological belt extended across two former neighbours?', 'Rejoin the shelf margins and test whether the ages and sequence of the matching rocks agree', 'Measure the size of the modern ocean and ignore the rocks', 'Count nearby modern volcanoes and disregard the former positions', 'Compare only whether both present-day continental edges are warm', 'Combine a reconstruction with a check on the actual geology.'],
        ['A model must explain both the early breakup of land and why the world map is still changing. Which evidence best covers these two times?', 'Shared land fossils from the past and seafloor age and magnetic patterns that show ongoing spreading', 'The date of the theory and the modern names of two continents', 'Two sediment samples from a single glacier site', 'Just one earthquake plotted on a modern plate edge', 'Choose one way to reconstruct the past and one to test a process that still occurs.']
    ];

    const jeopardy = [
        ['In Wegener’s account, how do the two major early landmasses connect the original supercontinent with the present-day continents?', 'Laurasia and Gondwanaland were the large northern and southern pieces formed during breakup. Further movement produced the modern arrangement.'],
        ['A diagram calls the northern half Gondwanaland and the southern half Laurasia. Explain how to repair its labels without changing the shapes.', 'Swap the two names. Laurasia is the northern landmass and Gondwanaland the southern one.'],
        ['What premise is shared by the jigsaw fit, fossil and matching-rock arguments for continental drift?', 'Continents now separated could once have been joined, letting their margins and evidence align.'],
        ['Why can a reconstruction compare two continental margins even where present water covers part of each one?', 'The submerged continental shelves are extensions of the landmasses and give a better outline for comparing the fit.'],
        ['Why would identical fossils found far apart be weaker evidence for a land connection if that organism could readily cross an ocean?', 'An ocean crossing would be another way for it to reach both places, so the shared fossils would give less reason to infer a land connection.'],
        ['What extra inference can the four-landmass plant distribution support beyond the two-landmass reptile comparison?', 'It suggests that former connections may have extended across more than just South America and Africa. The plant sites link Africa, India, Antarctica and Australia.'],
        ['A rock sample from Scotland and one from North America look alike. Why would a match through a stack of adjoining layers make the comparison stronger?', 'Correspondence in a whole sequence suggests a shared formation more strongly than resemblance between two isolated samples.'],
        ['Why are Scotland and Scandinavia relevant to the Appalachians even though these regions are separated by the Atlantic today?', 'The lesson uses geological matches there to support the idea that North America and parts of Europe were once joined.'],
        ['What does the alignment of the Appalachian and Caledonian ranges suggest about the timing of their folding relative to the opening of the ocean between them?', 'They may have formed together before the landmasses separated.'],
        ['How do the glacier and coal examples record opposite kinds of climate change when you compare the past with the present?', 'Warm parts of Africa and India preserve evidence of colder conditions, while cold Antarctica has coal that points to a warmer past.'],
        ['The PDF connects old climate clues to continental movement. How could changing position explain them without assuming that each continent always stayed where it is now?', 'A continent may have occupied a different position with a different climate when those deposits formed.'],
        ['Which part of Wegener’s account would still need testing if all the fossil and geological matches were accepted, but there were no modern observations?', 'Whether the continents and plates continue to change position today. Ridge rock ages and magnetic patterns provide modern evidence.'],
        ['How is the shape of a shelf a different kind of evidence from signs of past climate?', 'The shelf outline tests whether the landmasses fit. Past climate deposits test whether their former conditions may have differed from their present positions.'],
        ['A sample ages outward from a ridge on one flank. Why should the pattern be checked on the second flank before using it to support spreading on both sides?', 'Matching trends on both flanks would show that the age pattern is consistent with new crust leaving the ridge in both directions.'],
        ['Explain why the ridge can still be in the middle of the youngest material even after it has been forming new rock for a long time.', 'The ridge keeps adding new material at its centre while older crust is carried away from that centre.'],
        ['What would a band pattern of normal, reversed and normal magnetisation on both sides let you infer about how the bands formed?', 'Corresponding bands can have formed at the same time near the ridge under the same magnetic conditions, then moved apart.'],
        ['Why would magnetic stripes on a single flank tell less about symmetrical spreading than two matching sets?', 'You need the second flank to see whether bands of the same pattern repeat in corresponding positions across the ridge.'],
        ['If a stripe is near a ridge today, where would you expect it to be after several more bands form and why?', 'It would be farther out, because newer rock forms at the ridge and the flank moves away as spreading continues.'],
        ['A learner calls every line on the plate map a coastline. Explain why the labels around the Pacific would expose that mistake.', 'Some lines cut through the ocean between distinct plates, such as the Nazca and Pacific plates. The lines show plate edges regardless of where the shore is.'],
        ['What can the plate map show that the three drawings of Pangaea’s breakup do not show in the same way?', 'It shows present plate boundaries and named plates, while the breakup sequence primarily shows changes in the positions of continents.'],
        ['How can the moving lid in the PDF’s analogy stand for movement at Earth’s surface even though a lid and a tectonic plate are made of different materials?', 'The analogy shows activity below transferring movement to something above. The lid represents the plates moving above currents in the mantle.'],
        ['What is the importance of the descending branch in the convection diagram?', 'It provides a return path for cooler material so that the motion is circulation rather than a single upward movement.'],
        ['Why is a rate given in centimetres per year compatible with continents ending up far apart?', 'Small amounts of movement can accumulate over very long periods.'],
        ['Why is it misleading to decide the type of plate boundary only by the colour of an area on a classroom diagram?', 'The classification depends on the plates’ motion relative to one another. Colour alone does not show whether they separate, converge or slide.'],
        ['What is the sequence from magma rising into a spreading gap to a belt of new rock becoming part of the ocean floor?', 'Magma rises, cools and solidifies. The new crust becomes part of the ocean floor and is carried outward as the plates continue separating.'],
        ['How can a trench help distinguish a subduction margin from a spreading ridge even though both can lie beneath the ocean?', 'A trench can mark a plate bending down below another plate. A ridge is where plates separate and new oceanic crust forms.'],
        ['How do the words “may subduct” in the lesson differ from claiming that every convergent diagram must show a plate sinking?', 'They identify sinking as a possible outcome. The defining movement is the plates approaching one another.'],
        ['Name two clues besides volcanoes that can appear where plates converge, and explain why they are useful in your interpretation.', 'Trenches and mountains can form. They add information about a plate bending down or land being built up where plates come together.'],
        ['Two blocks stop moving sideways past one another and start moving directly apart. What changes about how the shared edge is classified?', 'It changes from transform to divergent because the motion goes from along the edge to separating across it.'],
        ['If a plate-boundary sketch is turned a quarter turn, why must a transform boundary remain a transform boundary even when its arrows change compass directions?', 'Transform is defined by sideways relative movement along the edge. Rotating the sketch preserves the arrows’ directions relative to that edge.'],
        ['What finding would make it more plausible that a block diagram showing earthquakes near its edge represents a subduction rather than lateral sliding?', 'It would also show one plate turning downward beneath the other, possibly near a trench.'],
        ['Why can an earthquake alone tell you less about boundary type than an earthquake together with the motion of the adjoining plates?', 'Earthquakes occur along plate boundaries. The relative motion is what lets you distinguish the kinds of boundary.'],
        ['Explain how the two maps of the Pacific region can show both the geographical distribution of activity and a reason for that pattern.', 'An activity map shows events clustered around the Pacific. The plate map shows boundaries near those clusters where moving plates interact.'],
        ['If you were labelling the Ring of Fire map, where would the western Americas sit relative to Japan and Indonesia?', 'The western Americas are on the eastern side of the Pacific. Japan and Indonesia are on the western side of the broader belt.'],
        ['What would a map need to show before you could judge whether the boundary pattern applies globally, rather than only around the Pacific?', 'It should include events and plate boundaries elsewhere, as well as in the Pacific, to see whether the events generally cluster near edges.'],
        ['What can “mainly along plate boundaries” tell you about a global map, and what does that wording leave open?', 'It predicts that many events cluster along boundaries. It leaves open that some events may occur away from those edges.'],
        ['Explain why coal at an Antarctic site and paired stripes at a ridge should not be treated as two measurements of the same process.', 'The coal is evidence about a past land climate. Magnetic stripes record the formation and outward movement of seafloor rock.'],
        ['What would you place side by side to test the case for a past continental connection and a case for an active converging margin?', 'Use features such as matching fossils or geology for the past connection. Use the direction of current plate motion, with evidence such as a trench or a sinking plate, for convergence.'],
        ['A class uses the continental shelf fit to compare movement and uses ridges to compare movement again. What is the important difference between the two comparisons?', 'The shelf fit reconstructs the earlier positions of separated continents. The ridge provides evidence of the mechanism and continuation of seafloor spreading.'],
        ['Which two clues from the PDF could be used to include mountain building and earthquake activity in a single account of moving plates?', 'Mountains can form where plates converge. Earthquakes can occur along interacting plate edges, including places where plates slide past each other.']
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
