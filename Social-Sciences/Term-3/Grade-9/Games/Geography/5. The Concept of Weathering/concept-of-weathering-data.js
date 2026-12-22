'use strict';

// Based on The Concept of Weathering.pdf, pages 1–16.
window.MayGrade9Term3Weathering = (() => {
    const definitions = [
        ['Weathering', 'The breakdown of rocks and minerals at Earth’s surface in the place where they are found.'],
        ['Physical weathering', 'The breakdown of rock by mechanical processes such as temperature changes or freezing and thawing.'],
        ['Chemical weathering', 'The breakdown of rock through reactions that alter its minerals.'],
        ['Biological weathering', 'The breakdown of rock through the activity of living organisms.'],
        ['Freeze-thaw action', 'Rock breakdown caused by repeated freezing and melting of water in cracks.'],
        ['Expansion', 'An increase in volume, as when liquid water freezes in a crack.'],
        ['Contraction', 'A decrease in volume, as when a heated rock cools at night.'],
        ['Exfoliation', 'The cracking and peeling away of a rock’s outer layers.'],
        ['Thermal stress', 'Strain in a rock caused by repeated expansion and contraction as temperatures change.'],
        ['Carbonation', 'Chemical weathering in which weak acid formed from carbon dioxide and water reacts with minerals in rock.'],
        ['Carbonic acid', 'The weak acid that forms when carbon dioxide dissolves in water.'],
        ['Limestone', 'A rock rich in calcium carbonate that can gradually dissolve during carbonation.'],
        ['Soluble', 'Able to dissolve in water.'],
        ['Karst landscape', 'Terrain shaped by the dissolution of rock, with features such as caves and sinkholes.'],
        ['Oxidation', 'Chemical weathering involving a reaction between oxygen and minerals in rocks.'],
        ['Rust', 'Iron oxides formed when iron reacts with oxygen.'],
        ['Root action', 'Plant roots grow into rock cracks and force the rock apart as they grow.'],
        ['Erosion', 'The movement of weathered material from one place to another.'],
        ['Deposition', 'The settling and accumulation of transported particles when the carrier loses energy.'],
        ['Transporting medium', 'The moving substance, such as water, wind or ice, that carries weathered particles.']
    ];

    const terms = [
        ['Ice', 'What solid forms when water trapped in a rock crack freezes?'],
        ['About 9%', 'By roughly what percentage does water increase in volume when it freezes?'],
        ['Thawing', 'What is the name for ice melting back to liquid water?'],
        ['A wider crack', 'When trapped water freezes and expands against both walls, what change occurs in the opening?'],
        ['Hot, dry climates', 'In what type of climate does exfoliation mainly occur?'],
        ['Onion', 'Which vegetable is used as a comparison for the peeling away of rock layers?'],
        ['Dome-shaped hills', 'What rounded hill form can develop as outer rock layers peel off?'],
        ['Carbon dioxide', 'Which gas from the atmosphere dissolves in water at the start of carbonation?'],
        ['Calcium carbonate', 'Which compound in limestone has the formula CaCO₃?'],
        ['Calcium bicarbonate', 'Which soluble product forms when carbonic acid reacts with calcium carbonate?'],
        ['Caves', 'Which underground openings can form as limestone gradually dissolves?'],
        ['Sinkholes', 'What surface depressions are named alongside caves as features produced by limestone dissolution?'],
        ['Iron', 'Which metal in rocks makes them particularly susceptible to rusting?'],
        ['Oxygen', 'Which gas combines with iron to form iron oxides?'],
        ['Reddish-brown', 'What colour often appears on iron-bearing rock as a result of oxidation?'],
        ['Durability', 'Which property of a rock describes how well it withstands wear and breakdown?'],
        ['Microorganisms', 'What term describes the tiny living organisms that can contribute to biological weathering?'],
        ['Gravity', 'Which force can move weathered material down a slope without wind, water or ice carrying it?'],
        ['Wind', 'Which moving form of air can transport weathered particles?'],
        ['Loss of energy', 'What happens to the transporting medium’s energy immediately before it starts dropping particles?']
    ];

    const spinChoice = [
        ['Which three types of weathering does this lesson distinguish?', 'Physical, chemical and biological', 'Freezing, erosion and deposition', 'Gravity, wind and water', 'Expansion, contraction and transport'],
        ['Which observation shows weathering before erosion has happened?', 'A rock cracks and its fragments remain where they formed', 'A current carries fragments away', 'Wind blows loose grains across the ground', 'Transported particles pile up when a flow slows'],
        ['What must reach the inside of a crack for freeze-thaw action to begin?', 'Liquid water', 'Dry air only', 'Peeling rock layers', 'Deposited grains'],
        ['Why is a single drop in temperature only part of a freeze-thaw cycle?', 'The ice also has to melt when it warms again', 'The broken rock has to move downhill immediately', 'The crack has to turn reddish-brown', 'The outer rock has to peel before water enters'],
        ['What happens to the outer part of a rock heated strongly during the day?', 'It expands', 'It contracts', 'It becomes soluble immediately', 'It is deposited by gravity'],
        ['How can daily temperature changes cause the surface to peel?', 'Warming and cooling repeatedly strain the outer rock', 'Cooling makes the rock expand while heating makes it contract', 'Each warm day removes all oxygen from the rock', 'The cold turns the whole rock into calcium bicarbonate'],
        ['What appearance can result from exfoliation over time?', 'A smooth, rounded surface', 'A reddish-brown surface caused by rust', 'An underground cave formed by dissolution', 'A pile of grains carried by a river'],
        ['Which process is named as a type of chemical weathering alongside oxidation and carbonation?', 'Hydrolysis', 'Exfoliation', 'Freeze-thaw action', 'Deposition'],
        ['Why does carbonation occur readily in rainy limestone areas?', 'Rain supplies water, and limestone supplies calcium carbonate that can react', 'Rain keeps every rock too dry to react', 'Limestone can only break when it peels like an onion', 'Limestone keeps carbon dioxide out of water'],
        ['Which formula represents the weak acid made when carbon dioxide dissolves in water?', 'H₂CO₃', 'CO₂', 'CaCO₃', 'Ca(HCO₃)₂'],
        ['Which formula represents the soluble product that water can carry away during carbonation?', 'Ca(HCO₃)₂', 'H₂CO₃', 'CO₂', 'CaCO₃'],
        ['What turns a local chemical reaction into gradual loss of material from limestone?', 'Water carries the dissolved product away', 'The water freezes and leaves the dissolved product behind as rust', 'All of the dissolved material returns immediately to the original rock', 'The rock heats up and deposits its outer layers'],
        ['What combination directly produces a rusty colour on iron-bearing rocks?', 'Oxygen reacting with iron', 'Water freezing without reacting', 'Carbon dioxide turning directly into limestone', 'Roots moving fragments onto the surface'],
        ['Which conditions favour oxidation?', 'Plenty of moisture and oxygen', 'Permanent absence of moisture and oxygen', 'Great heat with no oxygen at all', 'No iron and no exposure to the air'],
        ['What change accompanies the reddish-brown colour on a rock undergoing oxidation?', 'The rock structure weakens', 'The rock necessarily becomes harder', 'The rock turns into a smooth dome overnight', 'The rock immediately stops interacting with moisture'],
        ['What identifies rock breakage by growing roots as biological weathering?', 'A living organism causes the breakage', 'The roots have first been carried downstream', 'The rock developed a rusty colour', 'A gas reacted with limestone before every root grew'],
        ['Which two groups, besides plants, are named as agents of biological weathering?', 'Animals and microorganisms', 'Wind and ice', 'Water and gravity', 'Iron and oxygen'],
        ['When does erosion begin in a sequence that starts with a rock breaking apart?', 'When weathered particles move from their original place', 'When the rock first cracks in place', 'When transported particles stop and settle', 'When roots first appear near a rock'],
        ['A stream loses energy and begins dropping particles. Which stage is taking place?', 'Deposition', 'Oxidation', 'Freeze-thaw action', 'Biological weathering'],
        ['Which sequence matches breakdown, movement and settling, in that order?', 'Weathering, erosion, then deposition', 'Deposition, erosion, then weathering', 'Erosion, deposition, then weathering', 'Weathering, deposition, then erosion']
    ];

    const trueFalse = [
        ['An exposed rock can weather while remaining in the same place.', true, 'Weathering breaks material down where it is.'],
        ['Ice takes up less space than the liquid water from which it forms.', false, 'Water expands by about 9% when it freezes.'],
        ['Repeated freezing and melting can gradually split rock.', true, 'Pressure builds repeatedly against the walls of the crack.'],
        ['Freeze-thaw action continues to repeat if the temperature remains permanently below freezing.', false, 'The cycle needs temperatures to rise enough for thawing as well as drop enough for freezing.'],
        ['Daytime heat and nighttime cooling can affect the same rock in opposite ways.', true, 'Heat causes expansion and cooling causes contraction.'],
        ['Exfoliation is the removal of layers by a chemical reaction that creates rust.', false, 'It is physical weathering in which stressed outer layers peel off.'],
        ['Carbonation can gradually reshape limestone below the surface.', true, 'Dissolution can form caves and other karst features over time.'],
        ['Carbonic acid is described as a strong acid in the lesson.', false, 'It is described as a weak acid.'],
        ['Carbonation produces a compound that can remain dissolved in water.', true, 'Calcium bicarbonate is soluble in water.'],
        ['Iron oxides form when iron combines with carbon dioxide alone.', false, 'Iron and oxygen react to form iron oxides.'],
        ['Chemical reactions in rocks can affect the appearance of soils as well as rocks.', true, 'Oxidation can change the appearance of both rocks and soils.'],
        ['Oxidation only affects the look of a rock and leaves its structure just as strong as before.', false, 'It can weaken the structure and make the rock crumble.'],
        ['Plants are one of several groups of organisms involved in biological weathering.', true, 'Animals and microorganisms can also contribute.'],
        ['A growing root can only break rock after the rock has been transported.', false, 'Roots can grow into cracks and break rock apart in place.'],
        ['Ice can carry particles that have already been weathered.', true, 'Ice is one of the ways weathered material can be moved.'],
        ['Erosion means particles have stopped moving and begun to build up.', false, 'Movement is erosion. The settling and accumulation are deposition.'],
        ['Wind can be involved in both transporting grains and dropping them.', true, 'It transports grains and can deposit them when it loses energy.'],
        ['Particles must continue to move for deposition to occur.', false, 'Deposition allows transported particles to settle and build up.'],
        ['Weathering can prepare material that is later moved by water.', true, 'It breaks down rock into smaller particles that water can carry.'],
        ['Gravity cannot move weathered material unless a stream is also flowing.', false, 'Gravity is listed as a separate way weathered particles can move.']
    ];

    const sections = [
        {
            title: 'Physical Weathering',
            memory: [
                ['Freeze-thaw action', 'Ice forms in a crack and helps split rock'],
                ['About 9%', 'The extra volume taken up by water when it freezes'],
                ['Melting', 'Ice returns to liquid water as temperatures rise'],
                ['Exfoliation', 'Sheets of rock peel away from the surface'],
                ['Daytime heat', 'Makes a rock expand'],
                ['Nighttime cooling', 'Makes a rock contract'],
                ['Onion layers', 'The comparison used to explain peeling'],
                ['Rock domes', 'Rounded hills that can result from exfoliation']
            ],
            drag: [
                ['Water entry', 'Liquid seeps into an opening before the temperature falls.'],
                ['First freeze', 'The liquid changes to a solid and pushes against the sides of the crack.'],
                ['Thaw', 'Rising temperatures melt the ice.'],
                ['Repeated cycles', 'The crack widens until the material eventually splits.']
            ],
            snake: [
                ['Which process explains cracks that widen after alternating cold and mild periods?', 'Freeze-thaw action', 'Carbonation', 'Oxidation', 'Deposition'],
                ['When in the freeze-thaw cycle is outward pressure applied to the sides of a crack?', 'As the water turns into ice and expands', 'As transported grains settle downstream', 'As water carries dissolved minerals away', 'When dry outer layers cool without ice'],
                ['What do freezing and melting change during freeze-thaw action?', 'The state of water in the crack', 'The amount of iron already present in the rock', 'The mineral name of limestone', 'The direction of a transporting wind'],
                ['Which part of a rock comes away during exfoliation?', 'Its outer layers', 'Its dissolved calcium bicarbonate', 'Its trapped iron oxides', 'Its central layer while the outside stays intact'],
                ['Which two changes alternate during exfoliation?', 'Expansion and contraction', 'Dissolving and rusting', 'Movement and settling', 'Root growth and ice transport'],
                ['Which clue would make daily temperature changes a more likely explanation than oxidation?', 'Outer sheets are peeling in a hot, dry setting', 'An iron-rich surface has turned reddish-brown', 'Rust has formed in a damp area', 'The rock is weakening where iron reacts with oxygen'],
                ['How do broken layers differ from dissolved minerals?', 'Broken layers remain pieces of rock', 'Each broken sheet becomes a dissolved compound', 'Both necessarily involve rust', 'Both can only occur beneath the water table']
            ]
        },
        {
            title: 'Carbonation',
            memory: [
                ['Atmosphere', 'Source of the carbon dioxide that enters water'],
                ['CO₂', 'Formula for carbon dioxide'],
                ['H₂CO₃', 'Formula for carbonic acid'],
                ['CaCO₃', 'Formula for calcium carbonate'],
                ['Ca(HCO₃)₂', 'Formula for calcium bicarbonate'],
                ['Limestone', 'Calcium carbonate-rich rock affected by carbonation'],
                ['Abundant rainfall', 'Provides water in settings where carbonation is common'],
                ['Karst terrain', 'Landscape shaped by rock dissolution']
            ],
            drag: [
                ['Dissolving gas', 'Atmospheric carbon dioxide enters water.'],
                ['Weak acid', 'Carbonic acid forms in the water.'],
                ['Mineral reaction', 'The acid reacts with the calcium carbonate in limestone.'],
                ['Material removal', 'Water can carry off the soluble product.']
            ],
            snake: [
                ['What can form when carbon dioxide mixes with and dissolves in rainwater?', 'A weak acid', 'An iron oxide', 'A sheet of solid rock', 'A root that splits stone'],
                ['Which compound is present in the limestone before the weak acid reacts with it?', 'Calcium carbonate', 'Calcium bicarbonate', 'Rust', 'Carbon dioxide'],
                ['Which pair correctly identifies a reactant in the rock and the soluble product?', 'Calcium carbonate and calcium bicarbonate', 'Calcium bicarbonate and calcium carbonate', 'Iron oxides and iron', 'Carbonic acid and oxygen'],
                ['How does the reaction product leave the limestone area?', 'It dissolves in water and is carried away', 'It peels as dry sheets of solid rock', 'It is lifted only by wind as large rust flakes', 'It stays permanently inside the rock'],
                ['Which landform is compatible with limestone dissolving underground?', 'A limestone cave', 'A dome created by exfoliation', 'An ice-wedged crack with no dissolution', 'A pile of sediment settling in a stream'],
                ['Why is frequent rain relevant even when a cave develops underground?', 'It supplies water that can carry dissolved carbon dioxide through the limestone', 'It stops all reactions once it reaches the ground', 'It turns the cave floor into iron', 'It removes the need for a mineral reaction'],
                ['What makes carbonation a chemical process even when water moves the product away?', 'The reaction changes the rock’s minerals', 'The same solid pieces are moved unchanged', 'The water must freeze in the crack before every reaction', 'Only organisms can make the rock react']
            ]
        },
        {
            title: 'Oxidation and Living Organisms',
            memory: [
                ['Iron', 'The metal that reacts with oxygen in oxidation'],
                ['Oxygen', 'Gas that reacts with iron'],
                ['Iron oxide', 'Compound formed by the rusting reaction'],
                ['Reddish-brown', 'Colour often associated with oxidation of iron-bearing rock'],
                ['Moist conditions', 'A setting that commonly favours oxidation when oxygen is present'],
                ['Plant roots', 'Grow into cracks and wedge rock apart'],
                ['Animals', 'Living contributors to weathering other than plants and microbes'],
                ['Microorganisms', 'Tiny living contributors to rock breakdown']
            ],
            drag: [
                ['Oxidation', 'Oxygen reacts with minerals and can produce rust.'],
                ['Change in appearance', 'Iron-bearing rock can take on a reddish-brown colour.'],
                ['Change in structure', 'Weakened iron-bearing rock can eventually crumble.'],
                ['Root growth', 'A growing plant widens a crack without first moving the whole rock.']
            ],
            snake: [
                ['Which familiar process is comparable to iron-bearing rocks turning rusty?', 'The rusting of metal objects', 'An onion being peeled', 'Ice melting in a glass', 'A stream dropping sand'],
                ['What distinguishes oxidation from freeze-thaw action?', 'Oxidation involves a chemical reaction', 'Oxidation requires ice to push against crack walls', 'Freeze-thaw makes iron react with oxygen', 'Both always produce the same dissolved product'],
                ['What does the reddish-brown stain on iron-rich rock suggest has formed?', 'Iron oxides', 'Calcium bicarbonate', 'Carbonic acid', 'Liquid water from ice'],
                ['What can happen to rock after oxidation has weakened it for some time?', 'It crumbles more easily', 'It resists breakdown indefinitely', 'It becomes ice as it reacts', 'It changes directly into a root'],
                ['Which clue identifies biological weathering in a crack?', 'A root is growing and pressing against its walls', 'Rainwater has frozen there overnight', 'Iron is reacting with oxygen on its sides', 'Wind has moved loose grains along it'],
                ['Why do animals and microorganisms fit the same broad weathering category as roots?', 'All are living contributors to the breakdown of rock', 'All are kinds of rock minerals', 'All carry sediment only through water', 'All form weak acid when they freeze'],
                ['What might happen to soils as well as rocks in an area where iron minerals oxidise?', 'Their appearance can change', 'They must become smooth rock domes', 'They stop containing minerals', 'They can only lose material through wind']
            ]
        },
        {
            title: 'Weathering, Erosion and Deposition',
            memory: [
                ['Weathering', 'Rock breaks down where it is'],
                ['Erosion', 'Weathered particles change location'],
                ['Deposition', 'Transported material settles and collects'],
                ['Wind', 'Moving air that can transport loose grains'],
                ['Water', 'A transporting medium in a stream'],
                ['Ice', 'A solid transporting medium'],
                ['Gravity', 'The force that can cause movement down a slope'],
                ['Less transport energy', 'The condition that makes a carrier drop particles']
            ],
            drag: [
                ['Fragmentation in place', 'A rock cracks but the pieces stay beside it.'],
                ['Wind erosion', 'An air current carries grains away.'],
                ['Movement by gravity', 'Loose fragments move down a slope.'],
                ['Deposition by a stream', 'Particles settle after flowing water slows.']
            ],
            snake: [
                ['Which process comes before a stream can carry pieces broken off a stationary rock?', 'Weathering', 'Deposition', 'Settling out', 'The end of all transport'],
                ['Which observation confirms that a particle has been eroded?', 'It has been moved away from its starting location', 'It has changed colour but stayed where it was', 'It has cracked off the parent rock without moving', 'It has remained fixed at the same point'],
                ['Which force can move loose rock even when there is no carrier such as wind or water?', 'Gravity', 'Carbonic acid', 'A drop in iron content', 'Rust'],
                ['What name applies when moving ice carries rock fragments to a new place?', 'Erosion', 'Exfoliation', 'Oxidation', 'Deposition'],
                ['What happens to the particles when a flow can no longer keep carrying them?', 'They settle', 'They must all freeze', 'They immediately turn into iron', 'They expand by 9%'],
                ['A pile of loose material has built up where wind slowed. Which part of the process made the pile?', 'Deposition', 'Freeze-thaw action', 'Chemical weathering', 'The initial transport'],
                ['Which description connects weathering to erosion without confusing the two?', 'The rock first breaks apart, then the pieces are transported', 'Transport makes the pieces settle without moving them', 'The rock is moved only after it settles at its destination', 'The same step necessarily breaks, moves and settles every particle']
            ]
        }
    ];

    const millionaire = [
        ['A boulder changes after years outdoors but never leaves its original site. What does its location tell you?', 'It can weather without being eroded to another place', 'It must have been deposited there during the change', 'It can only have changed by transport', 'It could not have weathered', 'Separate the breakdown of rock from movement of its pieces.'],
        ['Why are alternating cold and warm periods important to ice wedging?', 'Cold makes ice expand in the crack and warmth melts it so the cycle can happen again', 'Heat keeps a crack permanently filled with solid ice', 'Cold dissolves the rock into calcium bicarbonate', 'Warmth creates rust before every freeze', 'Freezing provides pressure. Melting allows the cycle to repeat.'],
        ['Which crack is better placed for repeated freeze-thaw damage?', 'A crack that admits water and experiences both freezing and thawing', 'A dry crack kept hot continuously', 'A crack that cannot admit water at all', 'A crack containing water but kept below freezing without change', 'Consider both the water and the changing temperatures.'],
        ['Why can several freeze-thaw cycles do more damage than one?', 'They repeatedly press outward on the same opening', 'They turn ice into rust at the end of each cycle', 'Each cycle reverses all the widening caused by the last one', 'The rock is instantly transported after every freeze', 'Think about pressure building up over time.'],
        ['Which sequence correctly describes exfoliation?', 'Heat expands the rock, cooling contracts it, stress builds, and outer layers peel', 'Cooling expands the rock, heat contracts it, and the layers rust', 'The rock first dissolves, then heats, and new layers are added', 'The outer sheets grow into roots, then ice carries them away', 'Put the daily temperature changes before the loss of layers.'],
        ['Why is peeling compared with an onion rather than with rust on metal?', 'Layers are shed from the outside of the rock', 'Exfoliation forms red iron oxides', 'Heat turns the outer layers into a weak acid', 'The rock disintegrates only when a living root enters it', 'The analogy is about the form in which material comes away.'],
        ['Which contrast correctly distinguishes ice wedging from peeling?', 'Ice wedges apart a water-filled crack, while exfoliation sheds outer layers under temperature stress', 'Ice wedging forms a karst landscape, while peeling requires rainfall and limestone', 'Ice wedging is caused by roots, while peeling is always a rust reaction', 'Both refer to sediment settling in still water', 'Compare what changes in a crack and what changes at a rock’s surface.'],
        ['A smooth, rounded hill has layers coming loose. Which explanation fits the observed form?', 'Layers have been shed gradually through repeated heating and cooling', 'Transported particles have all been carried away in one flow', 'Iron has reacted and left the entire shape unchanged', 'Ice has kept the rock covered at a constant temperature', 'Rounded surfaces and domes are part of the exfoliation section.'],
        ['Why is carbonation classed separately from exfoliation?', 'Carbonation alters minerals through a reaction', 'Carbonation only splits rocks mechanically', 'Both names refer to outer layers peeling', 'Exfoliation always dissolves calcium carbonate in rainwater', 'Look for a change in composition.'],
        ['What role does water have before it reaches the limestone in carbonation?', 'It takes up carbon dioxide and becomes weakly acidic', 'It first converts iron into a dry flake without oxygen', 'It keeps carbon dioxide in the atmosphere and does not interact with it', 'It turns limestone into solid ice before dissolving anything', 'Start with the gas that enters the water.'],
        ['How do carbonic acid and calcium bicarbonate fit into different stages of the same process?', 'The acid helps react with the rock and the bicarbonate is formed afterwards', 'The bicarbonate is the acid that forms before any gas dissolves', 'Both are names for rust on iron-bearing rocks', 'The acid is made only after solid layers peel off', 'Sort the reactant from the product.'],
        ['Why can some material be removed from limestone even when large lumps remain in place?', 'Water can remove dissolved material without moving large pieces', 'Dissolved material can only be moved when a boulder rolls downhill', 'Limestone grows whenever a reaction occurs', 'The rock stays the same unless roots pull it away', 'Consider the different ways solid rock and a dissolved compound can move.'],
        ['Two areas both have limestone, but one receives much more rain. Which has the conditions highlighted for carbonation?', 'The rainier area, because it offers more water for the reaction and removal of dissolved material', 'The drier area, because water prevents the gas from dissolving', 'Neither area, because carbonation only happens in iron-rich rock', 'Both are equally dry once carbon dioxide dissolves', 'Keep the rock type the same and compare the availability of water.'],
        ['Which combination connects a carbonate reaction with landscape change?', 'Limestone dissolves gradually, allowing caves and sinkholes to develop', 'Oxidation immediately forms rounded rock domes', 'Roots dissolve every rock and transport it with ice', 'A stream’s deposited grains begin to rust and become a cave', 'Think of openings created by loss of rock material.'],
        ['Which observation points more to oxidation than to carbonation?', 'A reddish-brown surface develops on iron-bearing rock', 'Soluble calcium bicarbonate is carried away', 'Caves develop in limestone in a rainy area', 'Carbonic acid forms from water and dissolved carbon dioxide', 'Compare the colour change with the process that dissolves limestone.'],
        ['What would be missing from the reaction if iron-bearing rock had no contact with oxygen?', 'The gas required to form iron oxides', 'The rock needed for freeze-thaw action', 'The ground needed for gravity to act', 'The weak acid required for exfoliation', 'Rust forms from iron and oxygen.'],
        ['Why is oxidation more than a colour change?', 'The reaction can make the rock crumble and reduce its durability', 'The colour makes the rock permanently stronger', 'It guarantees that all pieces are transported', 'It requires the rock to form outer sheets overnight', 'Think about what happens to the structure.'],
        ['Which pair illustrates two different processes that use water in different ways?', 'Liquid water helps make a weak acid in carbonation, while frozen water presses apart a crack', 'Water produces rust without oxygen and produces a cave without rock', 'Exfoliation needs water to freeze and carbonation always produces ice', 'Water acts only as a transporter in both cases', 'Compare the chemical role and the mechanical role of water.'],
        ['Which observation alone is insufficient to tell root action from ice wedging?', 'The crack has widened', 'A living root fills the crack and pushes against it', 'Water inside the crack freezes and expands', 'The rock breaks as a root grows inside it', 'Look at what the root or the ice does to the sides of the crack.'],
        ['What makes root action different from exfoliation, even when pieces remain at the site?', 'Root action depends on a living plant, whereas exfoliation comes from repeated warming and cooling', 'Root action requires oxidation, whereas exfoliation requires boiling water', 'Root action only moves pieces, whereas exfoliation always deposits them', 'Both are exclusively chemical', 'Identify the agent responsible for the breakdown.'],
        ['Which set of living agents describes biological weathering more fully than naming roots alone?', 'Plants, animals and microorganisms', 'Plants, wind and gravity', 'Animals, iron and oxygen', 'Water, ice and moving air', 'Each member of the answer is living.'],
        ['A root loosens pieces that are then blown away. What changes between the two stages?', 'The first breaks the rock and the second moves the pieces', 'The first deposits the pieces and the second restores the rock', 'Both stages leave every piece where it formed', 'The second grows a new root inside the original crack', 'Separate the action of the root from the action of the wind.'],
        ['A cracked rock sits at the top of a slope until fragments fall. When does erosion first occur?', 'As the fragments start moving down the slope', 'When the first crack appears but nothing moves', 'Only once the fragments accumulate at the bottom', 'Before any rock has changed or moved', 'Use the movement of material to mark the change of stage.'],
        ['How does a change in stream flow separate erosion from deposition in the lesson?', 'Flow carries particles during erosion and drops them as it loses energy', 'A stream only erodes when it has stopped flowing', 'Particles are deposited while they are still being carried', 'When flow slows it automatically turns the particles into minerals', 'Think about the ability of the stream to keep particles moving.'],
        ['A boulder weathers, wind carries grains from it, and grains build up behind an obstacle. Which stage built the pile?', 'Deposition', 'The original weathering', 'Erosion while the grains were still airborne', 'Chemical oxidation inside the boulder', 'Focus on the point at which the grains collect.'],
        ['Which comparison shows that erosion is not limited to water?', 'Wind can carry grains and ice can move fragments', 'Water and carbonic acid both contain oxygen', 'Only a stream can transport loose fragments', 'Only living roots can carry loose grains', 'Identify moving agents other than liquid water.'],
        ['If a rock crumbles into a small pile without any material travelling, why is that pile not necessarily evidence of deposition?', 'Its particles have not been transported and then dropped', 'Sediment always needs to be red-brown to be deposited', 'A pile made by ice cannot count as deposition', 'Deposition has to involve both wind and water at once', 'Deposition comes after transport.'],
        ['Which two observations show different stages even though both involve small particles?', 'Particles crack off in place and other particles settle after being carried', 'Particles crack in place and remain in the same crack', 'A stream is still transporting both sets of particles', 'Two rocks change colour without leaving their sites', 'Look for a difference between breakdown and settling.'],
        ['What determines whether a carrier in the lesson keeps transporting particles or starts depositing them?', 'Whether it has enough energy to continue moving the particles', 'Whether the original rocks contain the same amount of iron', 'Whether the particles formed only from roots', 'Whether the rocks were originally found in a cave', 'The carrier loses something when material settles.'],
        ['Which explanation connects the three stages without suggesting they are the same process?', 'Rock breaks down, the resulting particles can be carried elsewhere, and later those particles can settle', 'Every broken rock immediately becomes a deposit without moving', 'Particles can only be carried after they have settled for the last time', 'Rock must be transported before weathering can start', 'Look for three separate roles from start to finish.']
    ];

    const jeopardy = [
        ['What kinds of material does weathering break down at Earth’s surface?', 'Rocks and minerals.'],
        ['Why can a landscape change shape even without all of its weathered material leaving immediately?', 'Weathering alters rock in place, before any fragments are transported.'],
        ['Give a process linked to each of the three types of weathering.', 'For example, freeze-thaw for physical weathering, carbonation for chemical weathering and root growth for biological weathering.'],
        ['What sequence in a crack begins with rain and ends with an increase in pressure?', 'Water enters the crack, freezes as temperatures fall, expands and pushes against the walls.'],
        ['If 100 units of liquid-water volume increase by about 9% on freezing, what volume does the ice occupy?', 'About 109 units of volume.'],
        ['Why could a wet crack show little ice wedging over a period when the temperature never drops low enough?', 'The water stays liquid, so there is no expansion caused by freezing.'],
        ['Describe the role of the warm part of an ice-wedging cycle.', 'It melts ice back to water and permits another cycle of expansion when temperatures fall again.'],
        ['How do the opening of a crack and the final splitting of a rock relate to each other?', 'The opening gets wider under repeated pressure until some of the rock breaks apart.'],
        ['If a rock expands in the afternoon and contracts overnight, what can accumulate even when it does not peel on the first day?', 'Stress in the rock from repeated changes in volume.'],
        ['What does the onion comparison explain about the direction in which exfoliation removes material?', 'It removes outer layers, leaving the rock underneath exposed.'],
        ['How can the weathering around the surface of a hill affect its overall shape?', 'As outer rock sheets peel away repeatedly, a smoother, rounded or dome-shaped surface can develop.'],
        ['Why would dry daytime heating and nighttime cooling suggest exfoliation even if no water is visible in cracks?', 'Repeated warming and cooling can create the stress that makes outer layers peel without ice wedging.'],
        ['What is the shared feature of oxidation, hydrolysis and carbonation in how they break rock down?', 'They involve chemical reactions rather than only mechanical breakage.'],
        ['Why can water become part of a chemical reaction before it touches a limestone surface?', 'Carbon dioxide can dissolve in the water and form carbonic acid.'],
        ['If a sample is rich in calcium carbonate, which of the chemical processes described can gradually dissolve it in rainwater containing carbon dioxide?', 'Carbonation. Carbonic acid reacts with the calcium carbonate.'],
        ['Distinguish the compound originally in limestone from the compound formed when it reacts with carbonic acid.', 'Limestone contains calcium carbonate. The reaction produces calcium bicarbonate.'],
        ['Write the formulas for the gas that starts carbonation and the acid it forms in water.', 'Carbon dioxide is CO₂ and carbonic acid is H₂CO₃.'],
        ['How do water’s two roles in carbonation differ?', 'It provides the liquid in which carbon dioxide dissolves to form acid and carries away the resulting soluble compound.'],
        ['Why can a cavity grow even though little solid rubble is taken out of it?', 'Some limestone dissolves into a soluble product that water removes, enlarging the space.'],
        ['Give one landscape feature at the surface and one below ground that can develop from the dissolution of limestone.', 'A sinkhole at the surface and a cave underground.'],
        ['What difference in raw materials separates carbonation of limestone from oxidation of an iron-bearing rock?', 'Carbonation uses weak acid formed from carbon dioxide and water to react with calcium carbonate. Oxidation uses oxygen to react with minerals such as iron.'],
        ['Which colour clue could suggest oxidation without first showing that particles have moved?', 'A reddish-brown colour can develop as iron oxides form in place.'],
        ['Why can two effects of oxidation be observed at different times?', 'Colour can change as rust forms, while structural weakening and crumbling can develop over time.'],
        ['Name the mineral ingredient and environmental conditions that together favour the oxidation described.', 'Iron in rock and conditions with moisture and oxygen.'],
        ['What would comparing a rusted metal object with an altered rock help explain?', 'Both can change in appearance when iron reacts with oxygen and forms iron oxides.'],
        ['Name all three groups of organisms identified as causes of biological weathering.', 'Plants, animals and microorganisms.'],
        ['Why can a growing root cause rock fragments even if no ice is present?', 'The root expands as it grows in a crack, pressing against the sides and separating the rock.'],
        ['What conclusion can be drawn if a tree grows from a crack and rock pieces remain at its base?', 'The rock can be breaking apart in place through root action. The pieces staying at the base alone does not show they were transported.'],
        ['Give one similarity and one difference between root action and ice wedging.', 'Both can widen a crack. One is caused by a living plant and the other by freezing water.'],
        ['Why does the appearance of fragments around an iron-bearing rock not establish erosion by itself?', 'Oxidation may have weakened the rock and caused it to crumble there. Erosion requires movement away.'],
        ['Give one way the same fragment could be moved by a fluid and one way it could be moved without a fluid.', 'A stream can carry it in water, and gravity can move it downhill. Moving ice is another possible example without a fluid.'],
        ['What do wind, water and ice have in common when considered as agents of erosion?', 'All can transport weathered particles to another location.'],
        ['What must have happened to small grains before an old heap of rock fragments can be described as a deposit?', 'The grains were transported and then stopped moving and accumulated.'],
        ['How does the energy of a transporting medium affect where loose particles build up?', 'Particles can accumulate where the medium loses enough energy to drop its load.'],
        ['How would you tell whether grains moving downhill are at the erosion or deposition stage?', 'They are being eroded while moving, and deposition happens when they settle and collect.'],
        ['A root splits a rock, fragments fall downhill and then gather at the base. Name the stages in this example.', 'The root causes biological weathering. The downhill movement is erosion by gravity. The buildup at the base is deposition.'],
        ['In the lesson, what would be lost by describing a coloured or cracked rock simply as having been “carried away”?', 'It would confuse changes that can happen in place with the separate transport process.'],
        ['What is the difference between a fragment supplied by physical breakdown and a soluble compound produced by chemical weathering?', 'The first is a smaller piece of rock. The second is a result of a chemical reaction and can dissolve in water.'],
        ['A rock face has an opening widened by ice and an iron-rich surface that is beginning to rust. Name the processes occurring on that face.', 'Freeze-thaw action in the opening and oxidation on the iron-rich surface.'],
        ['How can one process prepare rock material, a second redistribute it, and a third build a new accumulation?', 'Weathering makes smaller pieces or changes minerals, erosion takes weathered material elsewhere, and deposition leaves transported particles to accumulate.']
    ];

    const toChoice = ([q, answer, first, second, third, hint], index) => {
        const a = index % 4;
        const options = [first, second, third];
        options.splice(a, 0, answer);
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
