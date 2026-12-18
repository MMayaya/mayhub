window.MayGrade11Term2HorizontalStrata = (() => {
    const definitions = [
        ['Weathering', 'The breakdown of rock where it is exposed.'],
        ['Mechanical weathering', 'Physical breakdown of rock, such as that associated with temperature changes.'],
        ['Chemical weathering', 'Breakdown or alteration of rock through reactions, such as those involving acidic rainwater.'],
        ['Biological weathering', 'Breakdown of rock caused by living organisms such as plant roots.'],
        ['Erosion', 'The removal of rock material by agents such as wind, water or ice.'],
        ['Topography', 'The shape and relief of the land, including its slopes and valleys.'],
        ['Horizontal rock strata', 'Flat-lying beds of rock, illustrated here by sediment laid down in successive layers.'],
        ['Bedding plane', 'A surface that separates one sedimentary layer from the next.'],
        ['Differential erosion', 'The wearing away of adjacent rock types at different rates because they have different resistance.'],
        ['Cap rock', 'A resistant upper rock layer that forms the top of a landform and helps protect material beneath.'],
        ['Basaltic plateau', 'An extensive, high, flat-topped surface built from lava flows that spread out and cooled.'],
        ['Vertical erosion', 'Downward cutting by a river into the land beneath its channel.'],
        ['Canyon', 'A deep valley cut by river erosion, such as those shown within a plateau.'],
        ['Igneous intrusion', 'A rock body formed when magma enters existing rock and cools underground.'],
        ['Sill', 'An intrusion that extends between layers of existing rock.'],
        ['Dolerite', 'The resistant igneous rock that forms flat sill caps in the Karoo example.'],
        ['Mesa', 'A flat-topped hill whose top is wider than the hill is high in the lesson’s comparison.'],
        ['Butte', 'A smaller flat-topped hill whose top is narrower than the hill is high in the lesson’s comparison.'],
        ['Conical hill', 'The rounded remnant shown after a butte has collapsed and the broad flat cap is gone.'],
        ['Plateau', 'An elevated area with a broad, relatively flat upper surface.']
    ];

    const terms = [
        ['Temperature changes', 'Which example on the key concepts slide belongs with mechanical weathering?'],
        ['Acid rain', 'What weather-related example is listed for reactions that break down rock?'],
        ['Plant roots', 'Which living agents are named in the source’s short list of weathering examples?'],
        ['Wind, water and ice', 'Which three agents are named for the removal of broken rock?'],
        ['Sea floors and floodplains', 'Which two settings does the key concepts slide give for the original deposition of horizontal sedimentary beds?'],
        ['Sedimentary rock', 'What rock class includes the built-up beds shown underneath the resistant layers in the examples?'],
        ['Sandstone', 'Which named rock is shown forming the resistant cap in the flat-topped hill diagram?'],
        ['Shale', 'Which named rock forms the more easily eroded section below that sandstone cap?'],
        ['Rock composition', 'Which property is used on the strata slide to explain why neighbouring layers can erode differently?'],
        ['Steep slopes', 'Which profile is associated with resistant rock on the topography slide?'],
        ['Humid climate', 'Which climate setting is associated with less rugged, gentler terrain in the PDF’s slope comparison?'],
        ['Arid climate', 'What climate setting is linked to steep, rugged slopes in one slide and to the canyon example in the recap table?'],
        ['Runny lava', 'What kind of molten material is described as spreading over large areas in the basaltic plateau example?'],
        ['Drakensberg', 'Which mountain region illustrates the South African basaltic plateau example?'],
        ['Powerful rivers', 'What can cut through the highly resistant plateau rock and make deep valleys?'],
        ['Magma', 'What material entered between existing sedimentary beds in the Karoo example before becoming a sill?'],
        ['Platberg', 'What name appears next to the photograph on the Karoo Landforms overview slide?'],
        ['Semi-arid', 'Which climate category is placed under the Karoo in the final comparison table?'],
        ['Top width', 'Which horizontal measurement does the lesson compare with height to distinguish a mesa from a butte?'],
        ['Flat plains', 'What type of low surrounding terrain is paired with the flat-topped hills on the Karoo overview slide?']
    ];

    const spinChoice = [
        ['Fragments loosen from a rock face and remain at its foot until a stream carries them away. Which sequence describes the two events?', 'Weathering followed by erosion', 'Erosion followed by deposition of a sill', 'Intrusion followed by weathering', 'Downcutting followed by lava cooling'],
        ['Which line on a road-cut cross-section should be given a bedding-plane label?', 'The contact between two adjacent sedimentary beds', 'The outline of the road at the foot of the cut', 'The overall skyline above the cut', 'An arrow showing the movement of a stream'],
        ['Which feature combination is consistent with the sandstone-and-shale diagram?', 'Steep upper edge and gentler slope below it', 'Rounded upper slope and steep shale wall beneath it', 'Gentle cap and a completely vertical slope below it', 'A single unbroken slope with no contrast between beds'],
        ['Which observation would make rock composition a stronger explanation for a slope break than a difference in regional climate?', 'The break coincides with a change from one rock to another in the same exposure', 'Two photographs were taken in different countries', 'The gentler slope was measured in summer only', 'One site is shown in a much larger photograph'],
        ['Two rock faces have the same bed sequence but occur in the humid and arid settings in the PDF. Where would the more rugged profile be expected?', 'In the arid setting', 'In the humid setting', 'In both settings with no possible difference', 'Only where neither setting contains horizontal beds'],
        ['What would you look for in a model to check that the lava could build a broad plateau?', 'Flows extending far out across the surface before hardening', 'Molten material staying in a narrow gap below ground', 'A river cutting downward before the rock it cuts exists', 'A single narrow pillar with no spreading at its base'],
        ['What would a canyon add to the profile of an otherwise flat-topped plateau?', 'A deep cut into the raised surface', 'One more continuous horizontal layer above the top', 'A domed top that continues without interruption', 'A uniform increase in elevation everywhere'],
        ['Which pair of processes establishes the order of the basaltic plateau and canyon in the lesson?', 'Lava builds a surface first, and river incision cuts into it later', 'Rivers stop cutting once new lava builds above them', 'A sill cools below the plain, then floods deposit the canyon walls', 'The last canyon has to form before any rock hardens'],
        ['What distinguishes the dolerite cap in the Karoo example from a surface lava layer?', 'The material that became the cap started between existing sedimentary layers', 'The cap is described as material transported to a hilltop by a river', 'The cap accumulated as loose fragments blown in from a distant canyon', 'The contrast comes only from whether a flat top is visible today'],
        ['An early diagram has a buried sill and a later one shows it at the hilltop. Which change can account for that exposure?', 'Removal of softer rock that had been above or around the resistant layer', 'Movement of the entire sill into the sky', 'New rock settling on top of the sill faster than it is removed', 'The dark cap turning into water and flowing out of the hill'],
        ['In a scaled profile the top is 180 m wide and the hill is 120 m high. Which classification follows the PDF’s dimensions?', 'Mesa', 'Butte', 'Conical hill', 'Canyon'],
        ['Which calculation would test whether a 75 m wide top on a hill 100 m high meets the butte criterion?', 'Compare 75 m with 100 m and check that the width is the smaller value', 'Add 75 m to 100 m and check whether the total is positive', 'Compare the height with the width of the surrounding plain', 'Replace the top width with the entire width of the base'],
        ['A diagram shows a large flat-topped surface being reduced. Which remnant is shown first after the plateau in the source’s sequence?', 'Mesa', 'Conical hill', 'Butte', 'A new uncut plateau'],
        ['Which visual change separates the last two landforms in the Karoo sequence?', 'The small flat top gives way to a rounded profile', 'The top becomes wider than the entire plateau', 'A valley is filled with lava to make a new mesa', 'All beds begin to tilt upwards together'],
        ['A caption pairs a canyon and a conical hill with their formation settings. Which pairing matches the recap?', 'River downcutting for the canyon and weathering with erosion for the Karoo hill', 'Weathering alone for the canyon and no rock removal for the hill', 'Sill intrusion for the canyon and river incision alone for the hill', 'Surface lava deposition for the canyon and wind deposition alone for the hill'],
        ['Which outline best conveys that the flat-topped Karoo hills stand as features above a plain?', 'Separate raised remnants with flatter low ground between them', 'A single unbroken high surface filling the whole view', 'An isolated trench lower than all the surrounding terrain', 'A tilted bed with no change in relief across the view'],
        ['Which observation would strengthen the identification of a deep feature as a canyon in the recap’s sense?', 'A river channel passes along the valley floor between steep rock walls', 'The feature is an elevated isolated hill with a small flat cap', 'An intrusion is entirely enclosed between beds and no deep cut is present', 'Only an unusually coarse soil sample was collected'],
        ['Which part of a sequence drawing shows preserved height rather than the amount of remaining top surface?', 'The vertical distance from the plain to the cap', 'The horizontal distance between the sides of the cap', 'The width of the whole illustration', 'The number of landform labels printed beneath the drawing'],
        ['A profile has a height and top width of exactly 100 m. What does the PDF’s strict comparison let you conclude?', 'The equal values meet neither of its stated inequalities', 'Equal values automatically mean the hill is a mesa', 'Equal values automatically mean the hill is a butte', 'Equal values prove that no flat top exists'],
        ['Which comparison is about rock structure rather than climate, relief or the agent doing the erosion?', 'Horizontal layers compared with a combination of sills and sedimentary beds', 'Arid compared with semi-arid', 'Deep valleys compared with flat-topped hills', 'River erosion compared with weathering and erosion together']
    ];

    const trueFalse = [
        ['Fragments can be weathered from a rock face even if they are still at that site.', true, 'Weathering breaks rock down. Erosion is the removal step.'],
        ['Bedding planes are the sediment grains that fill an entire bed.', false, 'They are the dividing surfaces between beds.'],
        ['Layers drawn horizontally can have different resistance to erosion.', true, 'Orientation and composition are different properties.'],
        ['Shale is shown forming the resistant cap above the sandstone in the flat-topped hill diagram.', false, 'The resistant cap is sandstone and the softer slope material includes shale.'],
        ['Both climate and rock resistance are included in the explanation of slope form.', true, 'The topography slide compares both characteristics.'],
        ['The humid example in the lesson is characterised by the steepest, most rugged profiles.', false, 'The lesson associates the rugged, steeper profile with arid settings.'],
        ['The basaltic plateau example involves lava cooling after it has spread on the surface.', true, 'Surface flows build extensive flat-topped rock.'],
        ['A river cutting into a plateau is an example of rock building upward by deposition.', false, 'The river erodes downward in the canyon example.'],
        ['The distribution slide gives a South African plateau example without limiting all basaltic plateaus to South Africa.', true, 'The Drakensberg is one example of a worldwide landform.'],
        ['Every flat-topped landform in the PDF is explained by the same rock-forming process.', false, 'The plateau example uses surface lava, while the Karoo cap example involves subsurface intrusion.'],
        ['Erosion can leave resistant dolerite exposed even though the magma originally cooled between sedimentary beds.', true, 'Softer material is removed while the resistant cap remains visible.'],
        ['The Karoo example describes dolerite as less resistant than the soft rock removed around it.', false, 'Dolerite is described as the more resistant rock.'],
        ['A mesa and a butte can both show a flat top.', true, 'The lesson separates them using the relationship between the top width and height.'],
        ['The perimeter around the hill’s base is the measurement used for the mesa–butte width comparison.', false, 'The PDF compares the width of the top with height.'],
        ['The landform sequence gives an example of changing topography over time.', true, 'It shows a broad plateau and successively different remnants.'],
        ['The sequence shows the conical hill before the butte that collapses to form it.', false, 'The butte comes before the conical hill.'],
        ['A high exposed cap can mark a remnant while erosion continues in adjacent terrain.', true, 'The Karoo example shows more resistant upper rock persisting as softer material is removed.'],
        ['The recap assigns the Karoo example the arid category and the canyon example the semi-arid category.', false, 'The table lists arid for the canyon and semi-arid for the Karoo.'],
        ['A deep valley and an isolated flat-topped hill represent different kinds of relief in the recap.', true, 'The first is a cut into the terrain. The other rises above its surroundings.'],
        ['Topography in the key concepts slide refers to rock composition alone.', false, 'It refers to the shape or relief of the land.']
    ];
    const sections = [
        {
            title: 'Beds, Weathering and Slopes',
            memory: [
                ['Weathering in place', 'Rock breaks before it is carried away'],
                ['Removal of loose rock', 'The erosion stage'],
                ['Temperature', 'Mechanical weathering example'],
                ['Acidic rainwater', 'Chemical weathering example'],
                ['Roots', 'Biological weathering example'],
                ['Bedding surface', 'Boundary separating neighbouring layers'],
                ['Resistant sandstone', 'Forms the cap in the diagram'],
                ['Easily eroded shale', 'Forms a gentler slope below the cap']
            ],
            drag: [
                ['Loose pieces accumulate where the face is breaking down', 'Weathering'],
                ['Water carries these pieces away', 'Erosion'],
                ['A line separates two beds in the cutting', 'Bedding plane'],
                ['The profile records the shape of the slope and valley', 'Topography']
            ],
            snake: [
                ['Rainwater affects a rock through reactions, while roots affect a neighbouring layer. Which two categories would keep these observations separate?', 'Chemical and biological weathering', 'Mechanical weathering and lava deposition', 'Biological weathering and vertical river erosion', 'Plateau formation and sill formation'],
                ['A cliff photograph is tilted. Which check would support a claim that its beds are actually horizontal?', 'Compare the bedding surfaces with a reliable level reference', 'Assume the bottom edge of the photograph is always horizontal in the field', 'Use the steep cliff face as the line running along the beds', 'Use the colour of the highest bed to decide its tilt'],
                ['A new exposure shows softer material where the profile is gentle, but a hard ledge where it turns steep. Which field note records the strongest link?', 'Each change in shape lines up with a change in resistance', 'The bed colours stay the same across every shape', 'The climate changes at each ledge within the same exposure', 'Both changes are caused by magma leaving a fissure'],
                ['In a field check, the upper bed wears more slowly than the one underneath it. Which inference is best supported even before the rocks are named?', 'The upper bed is more resistant at that site', 'The lower bed has to be dolerite', 'The upper bed deposited most recently just because it wore more slowly', 'The two beds are equally resistant because both are layered'],
                ['A model steepens one slope by swapping soft rock for resistant rock and keeps the climate fixed. Which explanation is it testing?', 'How rock resistance can affect steepness', 'How the arid comparison was chosen in the recap table', 'How quickly a lava flow spreads on the surface', 'How the scale bar changes with the size of a photograph'],
                ['Which note correctly reports topography without assuming a rock type from a photograph?', 'A steep upper wall gives way to a gentler slope lower down', 'The upper rock must be sandstone simply because it is high', 'Every visible layer is an intrusion', 'The valley was cut only by ice because fragments are visible'],
                ['A floodplain model receives several sediment deposits at different times. Which feature could record where one deposit ends and the next begins?', 'A surface separating the layers', 'The entire thickness of one deposit', 'The full width of the plain at present', 'An arrow pointing down the river channel']
            ]
        },
        {
            title: 'Basaltic Plateaus and Canyons',
            memory: [
                ['Runny lava', 'Spreads across a large area before cooling'],
                ['Solidified flows', 'Build the plateau surface'],
                ['Resistant basalt', 'Hard for a river to cut through'],
                ['Powerful river', 'Can carve into the resistant plateau'],
                ['Downcutting', 'River erosion directed deeper into the land'],
                ['Canyon', 'Deep valley within the plateau'],
                ['Drakensberg', 'South African example shown on the slide'],
                ['Arid', 'Climate category of the canyon example in the recap']
            ],
            drag: [
                ['Molten material spreads widely across the surface', 'Lava flow'],
                ['The river lowers its channel into the rock', 'Vertical erosion'],
                ['A narrow, deep valley interrupts the high surface', 'Canyon'],
                ['Raised flat land remains on either side of the cut', 'Plateau']
            ],
            snake: [
                ['A canyon cuts through several layers. What does that relationship tell you about the layers intercepted by the cut?', 'They had formed before the river cut through them', 'They were all formed by the river after it made the canyon', 'Each layer must have formed from dolerite at the same instant', 'The canyon existed before any of those layers formed'],
                ['A river survey finds that the gap between the valley floor and nearby plateau surface is getting larger while the rim elevation is unchanged. Which change fits?', 'The river is cutting downward', 'The plateau surface is rising uniformly', 'The valley is being filled from the bottom up', 'The river is turning the rim into a dolerite sill'],
                ['A model uses a short, narrow lava flow and then shows an extensive flat area. Which part of the formation explanation should be improved?', 'Show the flow spreading over a wider surface', 'Name the smaller hills on a different drawing', 'Add a steeper outline to a shale layer only', 'Put a sill between the plateau surface and the sky'],
                ['Which item would you put in an exhibit about the present-day basaltic plateau rather than one showing the active formation process?', 'A photograph of the flat-topped Drakensberg landscape', 'A photograph of molten material still flowing', 'A sketch showing hot lava spreading before it hardens', 'A diagram of magma entering a sedimentary layer gap'],
                ['A drawn river arrow points across a plateau from one rim to the other. Which second arrow is needed to show how a canyon forms?', 'An arrow showing the channel cutting down into rock', 'An arrow raising the whole plateau from its base', 'An arrow showing hot material entering between beds', 'An arrow placing loose sediment on both rims'],
                ['Two parts of a plateau are equal in height, but only one is cut by a deep valley. Which inference keeps the plateau-forming stage separate from the later change?', 'The raised surface can extend beyond the part that a river has cut', 'Every part of the plateau has to be a deep valley before lava can cool', 'The valley proves that the lava spread only within the channel', 'A plateau cannot remain around a canyon'],
                ['Which finding would make a recent slow stream a poor explanation for the full canyon in the lesson’s basalt example?', 'The rock is very resistant and the lesson links incision to powerful rivers', 'The stream today contains water', 'The stream passes through a rocky area', 'The stream can be labelled with a name']
            ]
        },
        {
            title: 'Dolerite Caps and Karoo Landforms',
            memory: [
                ['Magma', 'Enters existing strata before hardening within them'],
                ['Sedimentary layers', 'The beds enclosing the intrusion in the model'],
                ['Dolerite sill', 'Resistant intrusion that becomes an exposed cap'],
                ['Softer rock removal', 'Reveals the more durable upper material'],
                ['Dolerite hilltop', 'Relatively flat raised remnant above the plain'],
                ['Mesa', 'Top width exceeds height'],
                ['Butte', 'Height exceeds top width'],
                ['Conical hill', 'Rounded stage after collapse of a butte']
            ],
            drag: [
                ['Molten material hardens between older beds', 'Sill intrusion'],
                ['A durable igneous layer is exposed at the top of a hill', 'Dolerite cap'],
                ['The hilltop is considerably broader than the hill is high', 'Mesa'],
                ['The flat summit is narrower than the height of the hill', 'Butte']
            ],
            snake: [
                ['A team sketches a sheet of rock between two sedimentary beds, with no evidence of eruption above the ground. How should it classify the sheet in the Karoo model?', 'As a sill formed below the surface', 'As a lava flow that spread across the upper surface', 'As the river channel of a canyon', 'As a rounded hill formed after cap collapse'],
                ['A layer at the summit is identified as dolerite. Which finding below it would support the combination described in the source?', 'Sedimentary beds associated with the cap', 'A single rock with no trace of layering', 'Fresh molten basalt covering the plain', 'Only river water extending to the summit'],
                ['Both hills are 90 m high, but the first has a 120 m top and the second a 60 m top. What does the common height allow you to compare fairly?', 'Whether each top width is above or below the same height threshold', 'Which cliff has always been made of sandstone', 'Whether the two hills originally had the same total area', 'Which hill contains the widest river channel'],
                ['A butte is drawn immediately after an intact plateau, followed by a conical hill. Which stage is missing in the source’s sequence?', 'Mesa before the butte', 'A second plateau after the conical hill', 'A canyon between the butte and conical hill', 'A sill between the plateau and conical hill as a separate landform'],
                ['Which evidence would give a better reason to place a hill after the butte stage than just showing that the hill is smaller?', 'The flat cap is gone and the profile is rounded', 'It still has a flat top wider than its height', 'Its summit has a large intact cap', 'Its base rests on a flat plain'],
                ['Why could a map label the same rock type on several isolated Karoo hilltops?', 'Erosion can leave separate remnants of a resistant layer', 'A river necessarily deposited a new sill on every hilltop', 'Rock on each hill changes composition whenever it becomes isolated', 'All surviving caps have to be part of an unbroken plateau top'],
                ['A student marks the higher and lower surviving beds but wants an inset showing the time of intrusion. Which stage should the inset depict?', 'Magma entering between the existing layers before the cap is exposed', 'A river widening a completed canyon before any sediment was deposited', 'A broken butte growing into a new intact plateau', 'A field photograph taken long after the hill becomes rounded']
            ]
        },
        {
            title: 'Comparing Canyon and Karoo Landscapes',
            memory: [
                ['Canyon agent', 'A river carrying out vertical erosion'],
                ['Karoo processes', 'Weathering together with erosion'],
                ['Canyon relief', 'Deep valleys in the recap'],
                ['Surviving hill remnants', 'Mesa, butte and conical hill'],
                ['Canyon example climate', 'Arid in the comparison table'],
                ['Karoo example climate', 'Semi-arid in the comparison table'],
                ['Canyon rock arrangement', 'Horizontal layers in the recap'],
                ['Karoo rock combination', 'Dolerite sills with sedimentary rock']
            ],
            drag: [
                ['Compare rivers with weathering and erosion', 'Agents and processes'],
                ['Compare horizontal beds with sills and sedimentary beds', 'Rock structure'],
                ['Compare deep valleys with remnant hills', 'Typical relief'],
                ['Compare arid and semi-arid settings', 'Climate setting']
            ],
            snake: [
                ['A caption says “semi-arid” under a rock-type heading. Which part of the comparison table should that label actually belong to?', 'The regional climate comparison', 'The dominant rock entry', 'The heading for typical relief', 'The description of the erosion agent'],
                ['What makes the term “Karoo landforms” in the recap broader than the name of a single steep-sided hill?', 'The list includes different remnants at successive stages', 'The recap identifies only a single figure as a mesa', 'The name is a measurement of a canyon’s depth', 'The label refers to one bedding plane visible in the source'],
                ['A comparison photograph shows only a narrow section of a steep wall. What should be added to tell whether it borders a cut or a raised remnant?', 'A wider profile showing the valley floor or the surrounding plain', 'One more close-up of the same rock colour', 'The date on which the photograph was copied', 'A count of the marks used for the north arrow'],
                ['Why might a flat line across the top of two silhouettes be insufficient to match both of them to the Karoo intrusion example?', 'The source also shows flat surfaces made by widely spread lava', 'The Karoo landforms never have any flat top', 'All flat outlines in the presentation identify canyon floors', 'A flat top establishes that a river created a sill'],
                ['A report copies “rivers” and “dolerite sills” into the same row as equivalent entries. Which correction restores the distinction?', 'Rivers are an erosion agent and dolerite sills are part of the rock structure', 'Both refer to regional climate', 'Both are names for the shape of the valley floor', 'Dolerite sills are an erosion agent and rivers are rock layers'],
                ['A profile has a deep cut interrupting an extensive surface, while the second shows a cap rising above a flat plain. What should a caption emphasise?', 'The first feature is cut into high land and the second stands above low land', 'Both features are lowered floors between high rims', 'Both features are high cap surfaces above the same plain', 'The second must be a canyon because both profiles contain slope breaks'],
                ['Which evidence would help someone describe how a landform changed over time rather than simply sorting it by its climate region?', 'Compare profiles or remaining caps representing more than one stage', 'Read only the arid or semi-arid label', 'Rename all the profiles using the same climate term', 'Record only the local climate without looking at the former shape'],
            ]
        }
    ];

    const millionaire = [
        ['A crate catches pieces falling off an exposed face before any water or wind can move them. What has the crate helped document first?', 'Rock breaking down at the exposure', 'A river excavating a deep canyon', 'A sedimentary layer turning into an intrusion', 'A sill spreading as lava over the plain', 'Look at what happened before the pieces were carried away.'],
        ['A field sheet has a relief column and a rock-type column. Where should “steep above and gentle below” go?', 'Relief, because it describes the profile', 'Rock type, because every steep surface is sandstone', 'Rock type, because gentleness identifies dolerite', 'Neither column, because slopes are unrelated to land shape', 'Think about what the observer directly recorded.'],
        ['A sedimentary cutting displays four marked beds. How many internal bedding planes separate neighbouring beds if the beds are stacked directly on top of each other?', 'Three', 'Two', 'Four', 'Eight', 'Count the internal contacts rather than the beds.'],
        ['Rainwater carries loose material down the lower shale slope. Which observation would suggest that this lower part has less resistance than the sandstone top?', 'The shale surface recedes more quickly when both rocks are exposed to similar conditions', 'Sandstone and shale have different names on the drawing', 'The upper rock was photographed in sunlight', 'The lower slope faces a distant blue horizon', 'Compare actual wear under similar exposure.'],
        ['A gently sloping exposure turns out to be made mainly of resistant rock. Which further observation would let you investigate the second influence on slopes in the PDF?', 'Check whether the site is in a humid climatic setting', 'Count the total number of pages in the presentation', 'Rename the resistant rock shale without studying it', 'Measure only how wide another hill is at its base', 'The source considers climate as well as resistance.'],
        ['Both outcrops are in an arid setting. One consists mainly of easily eroded material and the other has a resistant bed exposed. Which comparison isolates the rock effect?', 'Compare slope form across the two exposures while keeping the climatic setting similar', 'Compare only whether the labels use the same font', 'Assume they must have identical profiles because both are arid', 'Use relief from a humid landscape as the only comparison', 'Keep one influence similar and examine the other.'],
        ['A profile shows a nearly level cap above a hard upper wall and a soft slope. Which evidence explains why the entire profile is not equally steep?', 'The underlying softer layer wears more easily than the cap', 'Both layers have exactly the same resistance', 'All horizontal strata produce vertical walls from top to bottom', 'The climate changes between the top and bottom of the drawing', 'Follow the transition from the resistant to the less resistant zone.'],
        ['A learner places the initial sediment at the top of a blank flowchart and the finished exposed landform at the bottom. Which intermediate stage explains the strata it contains?', 'Successive deposits build layers before the landform is cut', 'The current hilltop creates its underlying beds after exposure', 'The final canyon must already exist before any layered rock can form', 'River water travels sideways through rock that has no layers', 'Start with deposition and leave the later shaping for after there are beds.'],
        ['A model contrasts two similar volumes of lava. One spreads thinly over the surface while the other remains in one small area. Which is more consistent with the lesson’s plateau-forming process?', 'The lava that spreads broadly across the surface', 'The lava that remains restricted to a small spot', 'Neither, because the PDF puts plateau lava between underground beds', 'Both, because the area covered has no connection to the extent of the plateau', 'The extent of the flow helps explain the extent of the flat top.'],
        ['A cross-section shows the same basalt surface at 900 m on either side of a river. The channel floor is at 640 m. How far has the channel cut below the upper surface in this simplified profile?', '260 m', '640 m', '900 m', '1,540 m', 'Subtract the channel elevation from the top elevation.'],
        ['Which follow-up would help check whether the river incised into a plateau rather than whether the entire plateau fell to a lower elevation?', 'Compare the changing channel floor with the elevations of the surfaces on either side', 'Compare only the colour of the water on a single date', 'Count the labels used for flat areas', 'Use only the width of the map as a measure of incision', 'A river cut can leave adjoining parts of the plateau relatively unchanged.'],
        ['A museum wants to explain two flat surfaces of different origins. Which pair of labels best fits the PDF?', 'Cooled surface lava and an exposed sill that formed within sedimentary beds', 'Two surfaces created only by recent water deposition', 'Two cap layers formed only as exposed sandstone', 'One bed formed by plants and the other by a change in temperature', 'Compare a material that spreads on the surface with one that hardens below it.'],
        ['A learner moves the sill to the very beginning of the Karoo sequence, before any enclosing beds exist. Which revision fixes the timing?', 'Place formation of the sedimentary beds ahead of the intrusion', 'Put the final conical hill before deposition instead', 'Place river downcutting after an unrelated plateau has fully collapsed', 'Put the sill between two beds that have still not formed', 'The magma enters pre-existing strata.'],
        ['What detail most clearly separates the stage when a dolerite sill was formed from the stage when it became a visible cap?', 'It was first enclosed by rock, then exposed as softer material was worn away', 'It was first a river and then became a canyon floor', 'It was first the cap of a conical hill and later became water', 'It did not exist until after the present-day hill was photographed', 'Formation and exposure are different events.'],
        ['A mapped sill runs below an intact sedimentary surface at one site and forms a cap on a nearby hill. Which test would support linking the two exposures?', 'Check whether the same dolerite layer can be traced between the sites', 'Compare only the visible height of two unrelated hills', 'Assume every dark rock in the region is part of the same sill', 'Measure the current speed of a nearby river without examining the rock', 'The surface shape can differ even if the underlying layer is the same.'],
        ['The rim of one surviving flat top is 110 m across and the remnant stands 55 m high. How does its width compare with its height?', 'Its top is twice its height in width', 'Its height is twice its top width', 'Its top and its height are equal', 'Its top is four times its height', 'Compare the quantities directly before deciding how it fits the lesson.'],
        ['A survey gives the width of a hill at the foot of its slopes but gives no width at the summit. Why is that insufficient to sort a flat-topped hill using the source’s rule?', 'The rule uses the width of the cap at the top', 'The rule only uses the depth of the sedimentary beds', 'The rule uses the height of the tallest nearby canyon wall', 'Any width is interchangeable with the width of the top', 'Make sure the horizontal distance comes from the correct part of the profile.'],
        ['A hill starts with a 130 m top and a height of 100 m. Later its top narrows to 70 m while its height stays close to 100 m and its top stays flat. What transition is supported?', 'From mesa dimensions to butte dimensions', 'From butte dimensions to mesa dimensions', 'From conical hill to intact plateau', 'From canyon floor to floodplain deposition', 'Check the comparison with the same height at each stage.'],
        ['Two flat-topped remnants shrink. The first still has a top wider than its height; the second has lost its flat top. What conclusion is best?', 'The first can still be a mesa, while the second may represent the later rounded stage', 'They must both remain mesas because both originally had flat tops', 'They are both buttes solely because their sizes decreased', 'Both become canyons because there is less rock on the surface', 'A change in size matters together with the shape of the remaining top.'],
        ['A record ends when a remnant is a butte. Which observation would let the surveyor document the start of the next stage?', 'The flat summit begins to break down into a rounded profile', 'The summit widens until it exceeds the height again', 'The surrounding plain starts to rise until it meets the cap', 'The same intact summit is measured at the same width again', 'The PDF connects the final stage to the collapse of the butte.'],
        ['In the all-in-one landscape diagram, smaller capped hills are labelled separately from the broad high surface. What does placing them in one landscape help illustrate?', 'Remnants at different stages can be represented side by side', 'The labels give the dates of four separate intrusions', 'All landforms must have the same top-to-height ratio', 'The shapes differ only because each is drawn at another scale', 'Look at how the figure compares remaining landforms in one view.'],
        ['A plateau remnant has an intact cap but the terrain between it and a neighbouring cap is much lower. Which feature most strongly suggests that erosion has removed rock around the remnant?', 'The adjacent terrain lies below the level of the resistant caps', 'The rounded hill and canyon labels use different colours', 'The plateau title includes the name of a mountain', 'The outer edge of the drawing is straight', 'Compare the preserved portions with what remains between them.'],
        ['One report describes a river deepening its channel. A second describes rock weakening before material disappears from around a resistant hilltop. How should the two reports be organised?', 'Place the first with canyon development and the second with the Karoo processes', 'Place both under magma emplacement between rocks', 'Place the first under a new dolerite cap and the second under surface lava accumulation', 'Place both under climate comparison alone', 'Match each description with the agent or processes in the recap.'],
        ['What would a classification based only on whether an area is arid or semi-arid miss in this PDF?', 'The rock arrangement, landform and processes that distinguish the two examples', 'The exact font size of the recap table', 'Whether the pictures were on consecutive slides', 'Whether both profiles were printed in the same colour', 'Climate is only one row of the comparison.'],
        ['A field record describes horizontal layers. Which additional observation would make the canyon comparison more convincing than the Karoo hills comparison?', 'These layers are exposed in a deep river-cut valley', 'The hilltops preserve resistant dolerite sills over older sedimentary rock', 'The site has a small flat cap higher than the plain', 'Separate rounded remnants rise above low surroundings', 'Use the position of the feature and how it was shaped.'],
        ['A report needs a section on terrain and a separate section on its erosion agent. Which two entries are an appropriate pair for the canyon example?', 'Deep valley for the terrain and river downcutting for the agent’s action', 'Semi-arid for the terrain and horizontal strata for the action', 'Dolerite for the terrain and conical hill for the action', 'Vertical erosion for the terrain and sandstone for the agent', 'Keep the resulting shape separate from what produced it.'],
        ['A photograph shows some flat high ground beyond both banks of a valley. Which observation would help test whether it was once part of one surface?', 'Compare the elevation and continuity of the layers on the two sides', 'Count the clouds above each bank from one photograph', 'Compare the names of roads without looking at the rock', 'Check the temperature once on both sides with no profile', 'Look for evidence that the cut separates matching material.'],
        ['A presenter pairs the Platberg photo with the Drakensberg photo to show why a flat profile alone is not a complete explanation. Which next slide would add the most useful information?', 'Two cutaways showing the buried sill origin and the surface flow origin', 'Two more skyline photos with all rock labels removed', 'A single climate label covering both photographs', 'An unlabeled enlargement of the hills without their surroundings', 'Use structure below and at the surface to distinguish similar silhouettes.'],
        ['A map of a cluster of Karoo remnants shows one small summit point and three broad flat outlines. Which measurement makes the distinction easiest to check in the field?', 'Record whether each summit has a level surface of measurable width or narrows into a rounded top', 'Use only the length of the road between the hills', 'Compare the elevation of one distant plateau with the height of every label', 'Treat the line around each hill’s base as its summit outline', 'Check the summit itself before using the width-to-height rule.'],
        ['Which summary correctly links three scales of observation?', 'A plane separates beds, differences in resistance shape part of the slope, and large-scale removal gives contrasting landscape profiles', 'Bedding planes are entire valleys and individual beds decide the region’s climate on their own', 'Layer contacts mark the order of every live lava flow and eliminate the effects of erosion', 'A broad landscape can be described fully just by naming one sediment grain', 'Connect the bed boundary, the local slope and the larger landscape.']
    ];

    const jeopardy = [
        ['A ledge throws a shadow that looks like a dark bed. Which part of the cross-section would you trace to show there really are two separate beds?', 'Trace the contact between identifiable layers through the exposure. A surface shadow alone does not locate the bedding plane.'],
        ['Give one observation of weathering and one observation of erosion that could occur on the same hillside.', 'Rock fragments breaking loose illustrate weathering. Wind, water or ice carrying the fragments away illustrates erosion.'],
        ['How can roots and changes in temperature both break rock while belonging to different examples on the key concepts slide?', 'Roots come from living organisms and represent biological weathering. Changes in temperature produce physical breakdown and are listed under mechanical weathering.'],
        ['If a rock profile and a map of wind direction are both available, which one directly describes topography and why?', 'The rock or land profile shows slope height, angle and relief. The wind map shows a possible erosion agent’s direction.'],
        ['Explain why sedimentary beds can be flat even where a river has cut a steep valley wall through them.', 'The beds describe how the rock lies. The valley wall is the later surface left where the river cut through those beds.'],
        ['What can the bedding planes tell you about a cutting that only the overall height of the wall cannot?', 'They show where successive beds meet and let you identify parts of the rock sequence separately, even within a wall of one overall height.'],
        ['Why would a sandstone cap and a shale slope give better evidence of different erosion rates than two rocks identified by colour alone?', 'They show contrasting shapes tied to identifiable materials. The resistant sandstone remains as a cap while the less resistant shale wears more readily.'],
        ['How would you describe the effect of an easily eroded bed lying above a more resistant bed instead of below it?', 'The steep and gentle parts can occur in a different order because the more resistant bed can still maintain a steeper face at its own level.'],
        ['Two hills sit under similar climatic conditions. What should a geographer examine before blaming the difference in their slopes on climate?', 'Compare what each exposed bed is made of and how resistant it is. Rock composition may account for a slope difference even with a similar climate.'],
        ['Give an example of evidence from the land and a separate example from its regional setting that could help explain a rugged profile.', 'The land itself may expose resistant beds in its steep sections. An arid climate is a separate regional clue associated with rugged slopes in the lesson.'],
        ['How can a fluid flow lead to a flat-topped landform that is later very difficult for water to cut?', 'Runny lava can spread over a broad area. After cooling it forms resistant basalt, which the lesson says requires powerful river erosion to cut.'],
        ['Why is a photograph of glowing lava useful beside the later Drakensberg example even if it does not show a modern eruption there?', 'It illustrates an earlier stage of the process. Lava spreads first, then cools into a resistant plateau like the landform shown in the Drakensberg image.'],
        ['Can depth alone tell a learner whether a valley formed inside a basaltic plateau? What other evidence would help?', 'Depth describes the relief. Evidence of basalt in the surrounding high surface and a river cutting down through it would link the valley to that example.'],
        ['If a river floods sideways onto a flat surface and later cuts its channel deeper, which part of that story is the canyon-forming process from the chart?', 'The downward cutting of the channel. The chart identifies rivers carrying out vertical erosion for the canyon.'],
        ['Explain how the same river cut can produce exposed layers on both sides without adding strata to either wall.', 'As the river cuts downward through existing deposits, it removes central material and exposes the beds already present on both sides.'],
        ['Two sketches disagree about whether a lava-built top should remain once a canyon forms. How can the lesson’s two stages be combined in one sketch?', 'Keep the broad upper surface on either side and draw the deep valley cutting through part of it. The canyon can interrupt a plateau without removing all of it.'],
        ['What would a researcher need to confirm before using a named South African case to support the claim that basaltic plateaus occur globally?', 'The Drakensberg illustrates the landform in South Africa. A global claim can be supported by identifying comparable examples in other regions as well.'],
        ['Why must the origin of magma in the Karoo diagram be described differently from the lava shown building a basaltic plateau?', 'The Karoo magma enters between sedimentary beds and solidifies underground. The basaltic plateau is formed by lava that spreads at the surface.'],
        ['How does the position of a sill in the original cross-section explain why the surviving exposed cap is flat?', 'The magma entered along or between relatively flat sedimentary beds. Once the surrounding soft rock was removed, the exposed resistant layer could retain that flat form.'],
        ['What two pieces of evidence would help distinguish a buried sill from a sandstone layer within otherwise sedimentary beds?', 'Check the rock’s composition and the contact with the surrounding beds. An igneous dolerite body that entered between existing layers supports the sill explanation.'],
        ['How could a resistant cap affect both what remains on top and the shape of softer rocks beneath it?', 'The cap can remain as a flat upper surface while softer rock wears more readily and forms lower, gentler slopes.'],
        ['Explain how originally buried dolerite can end up on a summit without having risen through the hill.', 'Weathering and erosion strip the material above and around it, exposing the sill as a resistant cap.'],
        ['What information does the Platberg picture supply, and what extra information comes from the process notes on the same slide?', 'The photo shows the profile of a raised flat-topped landform. The notes explain a mechanism involving intrusion, resistant dolerite and removal of softer material.'],
        ['The two landforms in a photo both have steep sides. Why would that fact alone be weaker than measuring their widths and heights to tell a mesa from a butte?', 'Both can have steep sides. The PDF compares the width of each flat top with the full height of its hill.'],
        ['If two drawings show the same measured top-to-height relationship but one is twice as large on the page, does its classification have to change?', 'No. A change in drawing scale alone preserves the width-to-height relationship and does not change which type the rule describes.'],
        ['In a record of changing landforms, how would a stable summit width and a decreasing height affect the width-to-height relationship?', 'The top width becomes larger relative to the shrinking height. The distinction depends on the relationship rather than width alone.'],
        ['What observation should make a learner stop using the width rule for a flat cap and consider a conical hill instead?', 'The cap has been lost and the top has become rounded. The mesa–butte comparison applies while there is a flat top to measure.'],
        ['How would you explain the difference between an intact plateau and a mesa without presenting them as two unrelated formations?', 'The lesson treats the mesa as a more limited flat-topped remnant remaining after a broader plateau was reduced by erosion.'],
        ['Why is showing a mesa, a butte and a conical hill together useful when explaining how a landscape changes?', 'The three forms let learners compare how the surviving flat area decreases and eventually disappears in the sequence, even without viewing the same hill over time.'],
        ['Why does losing its cap generally change a butte’s outline more than a small decrease in the width of a cap that remains intact?', 'A narrower cap can keep the outline flat-topped. Losing the cap changes the shape of the summit in the rounded stage.'],
        ['What does the recap’s “agent” entry for a canyon tell you that the “common landforms” entry does not?', 'The agent entry identifies rivers and their downward erosion. The common landform entry names the deep valley that results.'],
        ['Why might a description of the rock left behind be easier to write than a description of what has already eroded around a Karoo hill?', 'The remaining sedimentary beds and dolerite can be observed directly. Material already removed has to be inferred from the surviving profile and remnants.'],
        ['The recap contrasts arid and semi-arid examples. How would you phrase that difference without claiming those climates are the only places each shape could ever occur?', 'Say that arid and semi-arid are the settings assigned to the two examples in the source. The climate row does not establish an exclusive rule for every landform.'],
        ['What would you miss by comparing only the resistant surfaces and leaving out where the removed rock was located?', 'You would miss whether removal cut a channel below a high surface or stripped softer rock away around a raised capped remnant.'],
        ['A narrow cross-section ends at the steep slope of a raised flat top. What should an extended drawing show before using that outline to support the Karoo example?', 'Include the low plain around the remnant and, if possible, the resistant cap above sedimentary beds to show the larger setting and structure.'],
        ['One learner writes “erosion happened” for both landscapes. How could each statement be made more precise using the final comparison table?', 'Specify downward river erosion for the canyon. For the Karoo, describe weathering and subsequent removal of weaker material around capped remnants.'],
        ['A graph stretches the vertical scale but keeps the horizontal scale unchanged. How could this affect comparisons with the PDF’s sandstone and shale hill profile?', 'The slopes may look steeper than they are, so learners should compare real angles or use the same scales before drawing conclusions about the rock.'],
        ['How could a river valley and a Karoo hill both show horizontal bedding without having the same final appearance?', 'Bedding describes the underlying structure. River incision can cut downward through it, while differential erosion can leave a resistant cap standing above a plain.'],
        ['Give two useful clues a field team could record without seeing any lava flowing or magma entering the ground.', 'Examples include the geometry of exposed beds, the rock type of a cap, the form of the surrounding plain or the floor and walls of a deep cut.'],
        ['A field report can include one comparison of rocks, one of processes and one of profiles. Give an appropriate entry for each using the recap.', 'Compare horizontal beds with dolerite sills and sedimentary rock, river downcutting with weathering and erosion, and deep valleys with mesa, butte or conical hill remnants.']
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
