window.MayGrade11Term2Slopes = (() => {
    const definitions = [
        ['Slope', 'The angle that the land surface makes with the horizontal.'],
        ['Plateau', 'The relatively flat interior landform that is lower in western South Africa and higher in the east.'],
        ['Escarpment', 'The mountainous boundary between the raised interior plateau and the lower land towards the coast.'],
        ['Coastal plain', 'The generally low strip of land along South Africa’s coast.'],
        ['Gentle slope', 'A low-gradient surface shown by widely spaced contours on a map.'],
        ['Steep slope', 'A surface that gains or loses height quickly over a short horizontal distance.'],
        ['Convex slope', 'An outward-curving profile that is gentler near its upper end and becomes steeper downhill, as shown in the diagram.'],
        ['Concave slope', 'An inward-curving profile that is steeper near its upper end and flattens towards the base.'],
        ['Primary tectonic slope', 'A slope formed by deformation such as folding or faulting.'],
        ['Fault scarp', 'A steep step at the surface formed where movement on a fault displaces the land vertically.'],
        ['Primary erosion slope', 'A slope cut by one main erosion agent, as in the lesson’s example of a river cutting canyon walls.'],
        ['Secondary erosion slope', 'A slope reshaped by further processes after the original erosion slope forms.'],
        ['Depositional slope', 'A slope formed by the accumulation of material.'],
        ['Crest', 'The uppermost element of the hill profile, shown with a gently convex outline and thin soil.'],
        ['Cliff or free face', 'The very steep, exposed rock element below the crest.'],
        ['Talus slope', 'The slope built from fragments that collect below a cliff or near the foot of a hill.'],
        ['Pediment', 'The gentle, concave erosion surface below the debris slope.'],
        ['Knickpoint', 'A distinct change in gradient between neighbouring slope elements.'],
        ['Slope retreat', 'Backward movement of the slope parallel to its earlier position, retaining its height and gradients in King’s model.'],
        ['Slope decline', 'The development of a lower, gentler slope as erosion occurs in Davis’s model.']
    ];

    const terms = [
        ['Horizontal', 'What reference direction is used when the angle of the ground is measured?'],
        ['Kalahari Basin', 'Which named basin is in the lower, western part of the plateau in the lesson?'],
        ['Drakensberg', 'Which mountain range marks the highest eastern part of the escarpment?'],
        ['Hex River Mountains', 'Where do the bands of the Cape Fold Mountains meet in the source?'],
        ['Atlantic Ocean', 'What ocean marks the western end of the profile across South Africa?'],
        ['Indian Ocean', 'Which ocean lies beyond the eastern coastal plain on the cross-section?'],
        ['Floodplains and plateaus', 'Which two settings does the lesson use as examples of places with gentle slopes?'],
        ['Contour lines', 'What map lines does the lesson use to show steep and gentle terrain by their spacing?'],
        ['Humid environments', 'Which climate setting does the final table associate with the theory in which slopes become lower and gentler?'],
        ['Anticline and syncline', 'Which two fold types are named as examples of primary tectonic slopes?'],
        ['Canyon walls', 'Which landform does the source use to illustrate steep sides created by a river cutting down?'],
        ['Sand dunes', 'Which depositional example is shown in the desert photograph on the deposition slide?'],
        ['Alluvial fans', 'Which depositional example is named for rivers on that slide?'],
        ['Scree', 'What other name does the PDF give to the loose debris that builds a talus slope?'],
        ['Soil creep', 'Which process in the crest column gradually moves weathered material towards the foot of the hill?'],
        ['Joints', 'What features does the detailed table associate with uneven weathering on the cliff face?'],
        ['Gravity', 'What force can move soil down the debris slope, according to the detailed table?'],
        ['Rocky outcrops', 'What can be visible on the erosion surface below the debris slope?'],
        ['L. C. King', 'Which South African is credited in the table with the theory of parallel slope retreat?'],
        ['W. M. Davis', 'Who developed the slope decline theory listed alongside King’s theory?']
    ];

    const spinChoice = [
        ['Which sequence matches the major features on the cross-section from the Atlantic side to the Indian Ocean side?', 'Western coastal plain, interior plateau, eastern escarpment, eastern coastal plain', 'Eastern escarpment, western coastal plain, interior plateau, eastern coastal plain', 'Interior plateau, eastern coastal plain, eastern escarpment, western coastal plain', 'Western coastal plain, eastern escarpment, interior plateau, eastern coastal plain'],
        ['What would distinguish the eastern plateau from the western plateau on the lesson’s transect?', 'The interior land rises to a higher elevation towards the eastern escarpment', 'The plateau lies at sea level in the east', 'The western end of the plateau has the highest escarpment peaks', 'The land stays at exactly the same height across the interior'],
        ['How does the land between the eastern escarpment crest and the Indian Ocean change in the cross-section?', 'It descends towards the low coastal land', 'It rises all the way out to sea', 'It remains an inland plateau at the same elevation', 'It descends into the Kalahari Basin before reaching the coast'],
        ['Why is “low-lying everywhere” an incomplete description of the coastal plain in the source?', 'Rugged ranges of the Cape Fold Mountains interrupt the low terrain', 'The entire coastal plain is the highest part of the Drakensberg', 'The plain rises continuously to the Kalahari Basin', 'There are no landforms near the coastline'],
        ['Two profiles rise 50 m. The first does so over 100 m horizontally and the second over 500 m. How do the average gradients compare?', 'The first is five times as steep by rise over run', 'The second is five times as steep by rise over run', 'Both have the same gradient because their total rise matches', 'The first is twice as steep because 100 m is twice the rise'],
        ['On one map, which set of contours shows the most abrupt change in height over a short horizontal distance?', 'The lines packed closest together', 'The lines with the largest gaps', 'The lines that are all given the same colour', 'The lines that happen to be drawn at the bottom of the page'],
        ['You walk downhill on the convex profile drawn in the PDF. What change does the diagram show before you reach the flatter ground beyond it?', 'The gradient becomes steeper as you leave the gentler upper part', 'The entire descent keeps a constant low gradient', 'The profile flattens from the steep upper part towards the foot', 'The height rises before the downhill walk begins'],
        ['A learner compares the same-sized drops in elevation at the top and foot of a concave slope. Where should the horizontal distance for that drop be greater?', 'At the foot where the profile flattens', 'At the top where the profile is steeper', 'The distance must match at both places because the drop is equal', 'At neither place because a concave slope has no gradient'],
        ['An uplifted rock block leaves a step where it meets a lower block. Which origin fits this step?', 'Movement across a fault', 'Sediment deposited as a dune', 'A river deepening its channel in one place', 'Debris collecting below an existing cliff'],
        ['Which pair shows two different origins for steep slopes?', 'A fault step and a river-cut canyon wall', 'Two parts of the same sand dune', 'Two deposited foot slopes built with debris', 'Two valley walls both cut by the same river'],
        ['A river cuts down into a plateau, leaving steep sides. Water then runs down those sides and gentler slopes develop. Which order applies to the two forms?', 'Primary erosion slopes then secondary erosion slopes', 'Secondary erosion slopes then primary erosion slopes', 'Depositional slopes then folded slopes', 'Fault slopes then sand dunes'],
        ['Which observation would support a depositional origin rather than a slope cut into existing rock?', 'The slope is built out of material that accumulated at the site', 'Rock has been removed to make a channel deeper', 'Bedded rock is offset along a fault', 'The drawing shows the cover has been worn away'],
        ['A walker follows the model slope from hilltop to foot. Which order lists the four main elements?', 'Crest, cliff, talus, pediment', 'Crest, talus, pediment, cliff', 'Cliff, crest, pediment, talus', 'Pediment, cliff, crest, talus'],
        ['Which part of the profile supplies most of the fallen fragments in the main slope-elements diagram?', 'The cliff face above the debris slope', 'The valley floor above the crest', 'The rocky plain far beyond the slope', 'The knickpoint itself as a separate rock layer'],
        ['Which angle pair matches the detailed table’s talus and pediment ranges respectively?', '20°–30° and 0.5°–5°', '0.5°–5° and 20°–30°', '5°–10° and 30°–45°', '45°–60° and 20°–30°'],
        ['A profile keeps a nearly straight 25° descent across loose material, then bends into a much gentler surface. What marks the transition?', 'A knickpoint', 'The hill crest', 'A second vertical cliff', 'The summit end of the free face'],
        ['In the detailed table, which property helps determine the height of the cliff?', 'Thickness of the resistant rock', 'Thickness of soil on the pediment', 'Length of the coastal plain', 'Width of the dune field'],
        ['Which three processes does the lesson group together as ways slopes evolve?', 'Weathering, erosion and mass movement', 'Folding, coastal flooding and lava cooling', 'Rainfall, deposition of lava and contour drawing', 'Rock uplift, crystal growth and groundwater storage'],
        ['What stays comparable on successive outlines drawn according to King’s retreat model?', 'Slope height and the gradient of corresponding elements', 'The horizontal position of the cliff while its gradient changes', 'The total length of the summit as the valley narrows', 'The locations of every loose fragment on the debris slope'],
        ['Which sketch matches Davis’s model more closely than King’s?', 'Three profiles become lower and gentler at each stage', 'Three steep cliff faces shift back with the same gradient and height', 'Three cliffs grow higher without any erosion', 'Three identical land surfaces stay in the same place']
    ];

    const trueFalse = [
        ['The interior plateau is lower on the Kalahari side than towards the eastern escarpment in the cross-section.', true, 'The source describes a lower west and a higher east across the interior.'],
        ['The label “escarpment” on the cross-section points to the low strip beside the sea.', false, 'It points to the mountainous boundary. The strip beside the sea is the coastal plain.'],
        ['The Cape Fold Mountains include bands running in different directions.', true, 'The lesson shows west–east bands in the south and a north–south band in the west.'],
        ['Two routes of equal horizontal length are equally steep even if one crosses more equal-height contour intervals going uphill.', false, 'The route that crosses more intervals climbs farther over the same distance.'],
        ['Both the convex and concave profiles in the source diagrams change gradient along the slope.', true, 'The curves show that the steepness varies between their upper and lower parts.'],
        ['A primary tectonic slope can form only through deposition of loose material.', false, 'Folding and faulting produce the examples in that section.'],
        ['A river’s initial downward incision can make a primary erosion slope.', true, 'The lesson uses canyon sides as the example.'],
        ['The gentler secondary slopes in the river diagram form before the steep sides of the primary valley.', false, 'The secondary slopes are shaped after the initial downward cutting.'],
        ['Weathered debris can accumulate into a foot slope.', true, 'The deposition slide includes foot slopes built from weathered debris.'],
        ['A thin soil layer at the top is the defining position of the pediment.', false, 'Thin soil at the top is linked with the crest. The pediment is below the debris slope.'],
        ['The detailed table describes a cliff as nearly vertical and the talus as having a more uniform angle.', true, 'The rock face and the debris slope have different profiles.'],
        ['Every part of the pediment has to be equally steep from its upper edge to its lower edge.', false, 'The table describes a concave slope that is steeper closer to the talus.'],
        ['The knickpoint can mark a boundary between the talus and pediment in a slope profile.', true, 'The main slope diagram places it at that change in gradient.'],
        ['The rounded crest is shown below the knickpoint separating debris from the gentle foot slope.', false, 'The crest is the uppermost element. The knickpoint in the diagram is below the cliff and near the base of the talus.'],
        ['King’s theory is presented as relevant to the arid and semi-arid Karoo setting.', true, 'The final table explicitly associates these environments with parallel retreat.'],
        ['In the slope development table, Davis’s model shows erosion making successive slope profiles taller.', false, 'The land becomes lower and gentler with erosion.'],
        ['The growing talus contains material that can have fallen from both the crest and the cliff.', true, 'The table identifies both as sources of material that collects on the talus.'],
        ['Weathering, erosion and mass movement have no role in the slope history outlined in the PDF.', false, 'The slope development slide names all three.'],
        ['A slope profile can have convex and concave portions even without a marked free face.', true, 'One diagram shows convex and concave portions and explicitly marks no free face.'],
        ['Every parallel-retreat stage in King’s diagram changes the face’s tilt even if the face itself moves back.', false, 'The theory keeps the gradient of each slope element broadly the same.']
    ];
    const sections = [
        {
            title: 'South African Relief and Contours',
            memory: [
                ['Plateau', 'Relatively level interior shown higher in the east'],
                ['Escarpment', 'Mountainous rim between the interior and the coast'],
                ['Coastal plain', 'Generally low ground beside the sea'],
                ['Kalahari Basin', 'Lower part of the western interior'],
                ['Drakensberg', 'Highest part of the eastern escarpment'],
                ['Hex River Mountains', 'Meeting place of the fold-mountain bands'],
                ['Gentle terrain', 'Contours spread over more horizontal distance'],
                ['Steep terrain', 'Contours packed into less horizontal distance']
            ],
            drag: [
                ['High interior on the west-to-east section', 'Plateau'],
                ['Mountainous rim on the eastern side of the interior', 'Escarpment'],
                ['Low strip between the mountains and the sea', 'Coastal plain'],
                ['Southern and western ranges that meet at the Hex River Mountains', 'Cape Fold Mountains']
            ],
            snake: [
                ['A west-to-east diagram is accidentally mirrored. Which combination can help restore its orientation?', 'The Atlantic and western coastal plain should be at the west end', 'The Indian Ocean belongs at the west end', 'The Kalahari Basin belongs beyond the coast in the east', 'The Drakensberg and Atlantic both mark the eastern end'],
                ['Starting in the lower western interior, a survey team travels inland towards the eastern rim. Which profile change should it anticipate?', 'An overall rise in the plateau before the steep descent to the coast', 'An immediate fall into the Indian Ocean', 'A continuous descent from the plateau to the west coast', 'An unbroken flat route at ocean level'],
                ['On the same map, two routes each cross four equal contour intervals. Which route is steeper on average?', 'The route that crosses them over the shorter horizontal distance', 'The route that takes the longest horizontal distance', 'Neither route can differ since both cross four intervals', 'The route whose contour labels are printed in a larger font'],
                ['Two paths have similar horizontal length. One follows a level coastal site, while the other crosses close contours at the escarpment. Which is likely to gain more height across those contours?', 'The path crossing the escarpment contours', 'The path across the level coastal site', 'Both necessarily gain the same amount', 'Neither because contour spacing is unrelated to gradient'],
                ['Walking downhill, you cross contours that get farther apart towards the foot. Which region of the profile is gentler?', 'The lower region', 'The upper region', 'Both regions have the same gradient', 'Neither region can be described without naming a rock'],
                ['A map of an even gentle slope is enlarged to twice its size. Why should the wider-looking contour gaps alone never be used to claim the real slope has changed?', 'The map scale changed while the terrain stayed the same', 'The contour interval always doubles whenever a page is enlarged', 'Enlargement removes the horizontal reference from the ground', 'Wide spacing represents a steeper slope after enlargement'],
                ['A field sketch puts the steepest contour gaps on a level summit. What part of the sketch should a learner check first?', 'Whether that summit segment really gains height rapidly over a short distance', 'Whether the summit is drawn in the same colour as the sea', 'Whether the hard rock is called scree', 'Whether the nearest plain contains an alluvial fan']
            ]
        },
        {
            title: 'How Slopes Form',
            memory: [
                ['Folding', 'Bends beds to form primary tectonic slopes'],
                ['Faulting', 'Can leave a fault scarp after vertical movement'],
                ['Canyon incision', 'A river cuts a plateau downward'],
                ['Runoff down valley sides', 'Can reshape the first, steeper valley slopes'],
                ['Secondary erosion slopes', 'Result after further reshaping of the original valley'],
                ['Sand dune', 'A slope built by deposited sand'],
                ['Alluvial fan', 'Depositional example associated with rivers'],
                ['Debris foot slope', 'Builds when weathered pieces collect near the base']
            ],
            drag: [
                ['Beds are bent into an anticline or syncline', 'Primary tectonic slope'],
                ['A river cuts its initial steep walls down into a plateau', 'Primary erosion slope'],
                ['Water running down the walls reshapes an existing valley', 'Secondary erosion slope'],
                ['Loose material adds to the land surface instead of cutting into it', 'Depositional slope']
            ],
            snake: [
                ['Which feature in a section would make fault movement a better explanation than folding for a slope?', 'Beds are offset vertically across a break', 'The same beds are smoothly bent without a break', 'Loose debris collects at the foot of a cliff', 'The lower slope has a gentle curve'],
                ['A river has incised a channel, but its side slopes have not yet been reshaped in the model. Which part should be drawn at this stage?', 'A narrow valley with steep sides from downcutting', 'A wide valley made by many later changes to the sides', 'A low coastal plain beyond the escarpment', 'A depositional foot slope with no channel cut into it'],
                ['In the primary-and-secondary erosion diagram, which extra arrows distinguish reshaping of the valley sides from downward cutting by the river?', 'Arrows running down the existing sides towards the channel', 'Only one vertical arrow inside the channel', 'Arrows moving the same bedding vertically along a fault', 'Arrows showing wind depositing a sand dune outside the valley'],
                ['A diagram shows a dune profile. What second observation would best support its formation by deposition?', 'A build-up of loose sand makes up the slope', 'A fault displaces the original beds under the surface', 'A deep cut separates two old rock walls', 'A free face forms solely when more rock is cut out below it'],
                ['A river-made fan is drawn beside a river-cut canyon. Which process in the fan drawing is opposite to the main process in the canyon?', 'Material builds up rather than being cut away', 'Rock is removed faster because the whole surface is raised', 'The valley is reshaped by water running down both sides', 'The upper slope becomes steeper with erosion'],
                ['A hillfoot is gaining material while the cliff above it loses rock. What does this show about the processes occurring at the same time?', 'Deposition below can accompany removal higher up', 'The whole slope must be gaining rock everywhere', 'The cliff is formed by deposition because the foot slope grows', 'Nothing can move from a higher slope element to a lower one'],
                ['Two steep slopes look alike on the map. What observation would tell which one formed directly by crustal deformation?', 'Evidence of folding or a displaced fault at one slope', 'How many contour gaps are close on both slopes', 'The names of the oceans on another map', 'A scale bar giving the full length of the page']
            ]
        },
        {
            title: 'Crest, Cliff, Talus and Pediment',
            memory: [
                ['Crest', 'Convex hilltop element with thin soil'],
                ['Cliff', 'Hard rock face below the crest'],
                ['Rockfall', 'Moves loose material off the cliff'],
                ['Talus', 'Collects fallen debris near the cliff foot'],
                ['Knickpoint', 'A break in gradient between elements'],
                ['Pediment', 'Gentle concave surface below the debris slope'],
                ['Soil creep', 'Can move weathered material from the crest downhill'],
                ['Gravity', 'Drives downslope movement on the debris slope']
            ],
            drag: [
                ['Small convex portion at the very top', 'Crest'],
                ['Nearly vertical hard rock immediately below the top', 'Cliff'],
                ['Accumulated scree below the free face', 'Talus'],
                ['Low-angle erosion surface below the scree', 'Pediment']
            ],
            snake: [
                ['A profile has a label for the talus but none for the first steep element above it. Which feature should receive that missing label?', 'The exposed cliff that supplies debris', 'The low pediment below the pile', 'The coastal strip beyond the hill', 'The joint between two underground intrusive bodies'],
                ['A survey angle of 24° was taken across a debris slope. Which extra observation would make it consistent with the table’s talus profile?', 'Other points on the same debris slope have a similar angle', 'The slope becomes almost vertical farther down', 'It has less than half a degree of gradient throughout', 'The lower part lies above the top of the cliff'],
                ['You trace the pediment uphill towards the talus. How should its angle vary in the detailed table?', 'It rises gradually and gets steeper near the talus', 'It becomes completely vertical on approach', 'It remains at a uniform 25° all the way', 'It becomes flatter towards the talus than towards the low ground'],
                ['A notch has been labelled knickpoint halfway along an otherwise uniform scree slope. What should be checked before keeping the label?', 'Whether the gradient changes noticeably at that point', 'Whether every fragment is made of the same rock', 'Whether the map is rotated northwards', 'Whether fresh soil on the crest looks darker'],
                ['On which part of the main profile should a crew look for a nearly vertical hard-rock surface weathered along joints?', 'Below the crest and above the scree accumulation', 'Below the pediment and beyond the plain', 'Across the whole talus floor at constant angle', 'Only where the ground still has thin crest soil'],
                ['A thick resistant layer is exposed immediately below the crest. Which aspect of the cliff can the thickness of that layer help explain?', 'The possible height of the free face', 'The type of erosion that created all river canyons', 'The exact angle at every point on the pediment', 'The compass direction of the western coastal plain'],
                ['A table groups the talus and pediment as if both were deposits. Which revision fits the detailed descriptions?', 'Talus is a debris deposit, while the pediment is an erosion surface', 'Both should instead be called cliff faces', 'Both should be called deposits produced by the crest alone', 'The pediment supplies the cliff with the rock that later falls']
            ]
        },
        {
            title: 'Slope Retreat and Slope Decline',
            memory: [
                ['L. C. King', 'Associated with parallel slope retreat'],
                ['W. M. Davis', 'Associated with slope decline'],
                ['Karoo setting', 'Arid and semi-arid example linked with King’s model'],
                ['Humid setting', 'Environment linked with Davis’s model'],
                ['Parallel shift', 'Corresponding parts move back and keep their gradients'],
                ['Declining height', 'A slope becomes lower as it erodes in Davis’s model'],
                ['Rockfall and accumulation', 'A retreating cliff can supply growing talus'],
                ['Wider pediment', 'The lower element can extend as the upper slope retreats']
            ],
            drag: [
                ['The same-shaped face moves back through dated outlines', 'Parallel retreat'],
                ['Successive profiles lose height and become gentler', 'Slope decline'],
                ['Fallen fragments add to the debris slope', 'Talus growth'],
                ['The basal erosion surface grows as the slope recedes', 'Pediment development']
            ],
            snake: [
                ['Three profiles from the same hill show cliff positions 25 m, 32 m and 43 m along one inland reference line. How far has the cliff moved between the first and third stages?', '18 m', '7 m', '11 m', '43 m'],
                ['A diagram places a later retreat position to the left of the earlier face. Which extra evidence would show the face retreated parallel to itself?', 'The faces have the same angle to the horizontal', 'The later face has a different colour', 'The two profiles have the same stage label', 'The later cliff has become flatter than all earlier slopes'],
                ['A dated profile drops from 60 m high to 48 m and its steepest segment becomes gentler. Which change points specifically towards Davis’s theory?', 'Loss of height together with a decrease in gradient', 'A backward shift alone with height and angles retained', 'The cliff angle stays completely unchanged', 'A coastal plain becomes a higher plateau'],
                ['A dry rocky landscape is offered as a candidate for King’s model. What additional evidence would help test it rather than relying on climate?', 'Compare the slope’s height and angle after the face moves back', 'Use only the absence of recent rain', 'Assume the relief stays unchanged even if no changes were measured', 'Read the name of the nearest river and infer the slope angle from it'],
                ['A photograph taken after rockfall shows loose material at the cliff foot. Which dated observation would support growth of the talus?', 'More debris accumulated in the same zone than was seen in the earlier record', 'The crest has the same name in both records', 'The scale bar was moved from the top to the bottom of the image', 'The sedimentary beds above the crest are no longer labelled'],
                ['A profile begins with a gently convex top and ends in a concave foot, with no distinct vertical step. Which feature of the four-element model is absent?', 'The cliff or free face', 'The upper convex part', 'The lower concave portion', 'Every change of gradient'],
                ['An older and newer profile use different vertical scales. Which correction is needed before claiming either retreat or decline?', 'Redraw to common scales or compare measurements of the actual gradients and heights', 'Declare the larger drawing the older hill without checking', 'Measure the apparent curve using the page width only', 'Assign the two profiles to different climates based on font size']
            ]
        }
    ];

    const millionaire = [
        ['A learner measures the angle of the ground from a vertical wall. Which change would make the measurement agree with the lesson’s definition?', 'Measure the angle from a horizontal reference', 'Measure the width of the wall instead', 'Use the gap between the coastal plain and the sea', 'Take the angle from a second, steeper hillside', 'The definition specifies the reference surface.'],
        ['The west-to-east section shows low land twice. What observation explains why both areas can have the same landform label?', 'Each is a low strip next to the sea on its side of the country', 'Both lie in the middle of the plateau', 'Both meet the Hex River Mountains at the highest point', 'Both are parts of a single inland escarpment', 'Look at where each strip sits compared with its ocean.'],
        ['Which entry correctly pairs the lower western interior with the range at the high eastern escarpment?', 'Kalahari Basin in the west and Drakensberg in the east', 'Drakensberg in the west and Kalahari Basin in the east', 'Hex River Mountains in the west and Atlantic Ocean in the east', 'Cape Fold Mountains in both positions', 'Use the two places in the more detailed regional description.'],
        ['Imagine the bands of Cape Fold Mountains on the same map. Which drawing matches their arrangement in the source?', 'Two west–east bands lie in the south and one north–south band lies in the west', 'One west–east band lies in the south and two north–south bands lie in the west', 'All three bands run west–east across the eastern escarpment', 'The southern bands all run north–south beside the Indian Ocean', 'Compare both the number and direction of the bands.'],
        ['A student has drawn the escarpment as a thin, completely level line across the highest land. What change would match the PDF’s regional description?', 'Show a boundary made up of mountain ranges with slopes descending towards the coast', 'Draw it as an isolated sand dune on the western coastal plain', 'Move it entirely into the Atlantic Ocean', 'Place it flat at the foot of the talus without any change of height', 'The label describes a mountainous boundary and its slopes.'],
        ['Equal contour intervals are shown at steadily increasing horizontal gaps as a learner goes downhill. Which change should the profile show?', 'A descent that becomes gentler', 'A descent that becomes steeper', 'No change of angle along the entire slope', 'An abrupt climb before reaching the next contour', 'Each height interval takes more horizontal distance.'],
        ['Which map observation distinguishes a gentle, even slope from a steep, even one when both have uniformly spaced contours?', 'The gentle one has wider gaps between neighbouring contours', 'The gentle one always has more contour lines on the page', 'The steep one has no contours anywhere', 'The line gaps must be the same because both slopes are even', 'Even spacing describes the pattern within a slope. Gap size distinguishes the two slopes.'],
        ['A learner labels every outward curve on a contour map “convex” without drawing a profile. Which check would improve the classification?', 'Look at how the gradient changes in the downhill side profile', 'Use only the curve’s direction on the printed page', 'Compare the names of the nearest two rivers', 'Count landform labels instead of checking the slope', 'Convex describes the shape seen in section, so the direction of height change matters.'],
        ['A sketch has an outward-curving upper part and an inward-curving foot. What is the clearest way to label it?', 'Label each part by its shape rather than assigning one curve to the entire line', 'Call both parts steep even though their gradients change', 'Label both as coastal plain because they occur on the same hillside', 'Rename the whole line a fault because it changes direction', 'The PDF includes a profile with different kinds of curvature.'],
        ['A road planner wants to avoid the location where a path crosses the most closely packed contours. What terrain is the planner trying to avoid?', 'The steepest crossing on that map', 'The broadest stretch of gentle ground', 'A contour interval of zero height', 'A foot slope merely because it lies below a crest', 'Use the relationship between horizontal spacing and change in height.'],
        ['A field guide describes an inclined hillside following the side of a geological fold. Which process label fits?', 'Tectonic deformation', 'Deposition of debris', 'Vertical river incision through a plateau', 'Parallel retreat driven by erosion', 'The example links the slope directly to a fold.'],
        ['Why does the lesson put a fault scarp and a primary erosion slope in different origin groups even though both can form first in their sequences?', 'Vertical displacement creates one and removal of rock by an agent creates the other', 'Both are made by the deposition of river sediment', 'Only a fault scarp can have a steep face', 'Both terms refer to where an escarpment is found in South Africa', 'Primary can describe the initial slope in more than one process group.'],
        ['An initial river channel is drawn with steep walls. What would the side profile look like once it shows the secondary erosion in the lesson?', 'The sides are reshaped into gentler slopes leading toward the channel', 'The channel is removed and all beds are folded upward', 'The walls gain height through new rock deposited at the top', 'The valley is changed into a sand dune', 'Use what happens after water works on the sides.'],
        ['A report must distinguish the material arriving at the foot of a cliff from the cliff surface being cut back. Which two processes belong with those observations?', 'Deposition below and erosion above', 'Erosion below and deposition above', 'Crustal uplift below and intrusion above', 'Slope decline below and folding within a dune above', 'One part gains material while the other loses it.'],
        ['A river deposits material as an alluvial fan. Why does the same agent not make that slope a primary erosion slope?', 'The fan is built from material laid down by the river', 'A fan cannot be associated with water', 'Any slope produced by water is defined as a fault scarp', 'Primary erosion is determined only by the angle of the resulting slope', 'Classify what the river does at that site.'],
        ['A team labels the upper rounded part of a hill as a crest but puts the thin soil description below the talus. Where should the description go?', 'On the rounded hilltop with the crest', 'On the near-vertical cliff alone', 'Between the talus and pediment at the knickpoint', 'At the far end of the coastal plain', 'The lesson groups the upper location, convexity and thin soil.'],
        ['A cliff has many joints and an irregular face. Which explanation in the detailed table can account for that unevenness?', 'Weathering works along the joints in the exposed rock', 'The joints cause a river to deposit a dune across the cliff', 'The cliff stays exactly straight wherever it is jointed', 'Uniform debris covers the entire rock face and produces fresh beds', 'Look for where breakdown happens on the free face.'],
        ['A talus surface is measured at 28°, and a lower erosion surface is measured at 3°. How much smaller is the lower angle?', '25°', '3°', '28°', '31°', 'Subtract the lower gradient angle from the higher one.'],
        ['All four slope elements are drawn, but a marker for the knickpoint sits partway down a straight segment. Where would you usually move it in this profile?', 'To the break in gradient where the talus gives way to the pediment', 'To any point of the straight talus because all its angles are equal', 'To the middle of an unrelated straight cliff face', 'To the first contour at sea level on a separate map', 'Mark a change between elements.'],
        ['A later photograph shows a pale rock patch exposed low on the pediment. What does that observation fit in the detailed table?', 'An erosion surface on which rocky outcrops can be visible', 'Thin crest soil has made the low ground the highest part', 'A debris slope built only by a growing dune', 'A vertical fault must have just created the entire pediment', 'The table names a feature visible on the basal surface.'],
        ['Three dated cliff profiles move 8 m and then another 11 m back while keeping the same height. What statement fits that record?', 'The overall retreat is 19 m, with no recorded lowering of the face', 'The overall lowering is 19 m, with no horizontal shift', 'The final face is 3 m farther back than the first', 'The gradient must have increased by 19°', 'Add the backward distances and keep them separate from height.'],
        ['At the foot of a receding cliff the gentle basal surface extends farther than in an earlier survey. Which element has grown?', 'The pediment', 'The crest', 'The free face', 'The plateau from one coast to the other', 'The source names the gentle erosion surface below the talus.'],
        ['Which observation from a dated pair would contradict a strict reading of King’s model even if both profiles have the same cliff angle?', 'The later slope has much less height', 'The later face is farther back', 'The heights of corresponding elements remain comparable', 'The steep segment keeps a comparable gradient', 'King’s model requires more than retaining the face angle.'],
        ['A later profile is drawn below the older one, but corresponding sections keep the same gradient. Why is that evidence incomplete for Davis’s model?', 'The drawing shows lowering but has not shown gentling', 'The drawing shows gentling but no lowering', 'The model only applies if the later profile stands higher', 'A cliff must move horizontally by the same amount as its height', 'Davis’s description combines two changes.'],
        ['An illustrator copies the first slope stage and shifts every slope element the same distance back. Which label describes the use of the copied outline?', 'The profile retreats parallel to itself', 'Only its height has declined', 'The gradient has become gentler at each element', 'The debris did not move anywhere in the surrounding area', 'A translated outline retains its shape.'],
        ['A council compares two regions for a classroom exhibit. Which pairing follows the final table?', 'A dry Karoo example for King and a humid example for Davis', 'A humid Karoo example for Davis and an arid example exclusively for Davis', 'A humid example for King and an arid example for Davis', 'A low coastal plain for both with no attention to climate', 'Look up the setting attached to each theory.'],
        ['Which change would make a younger profile more concave in the example linking cliff erosion to talus growth?', 'The lower portion extends into a gentler curve while the exposed face retreats', 'The entire profile becomes one vertical line', 'The lower portion rises until it is above the crest', 'Only the outline of the crest changes colour', 'Follow the outline from the remaining cliff to the foot.'],
        ['An outcrop sheds material that falls through the air, while weathered soil moves gradually down from the top. What can a report distinguish?', 'Rockfall from the cliff and soil creep from the crest', 'Two identical examples of vertical river incision', 'Folding across the talus and uplift of the coastal plain', 'Two examples of magma intrusion into the same joint', 'Describe both the source and the way the material moves.'],
        ['A learner has a photo with loose debris low on a hill and asks whether the hill has undergone parallel retreat. What additional evidence would answer that question?', 'Earlier and later profiles showing backward movement and retained gradients', 'A second photo of the loose debris taken at the same time', 'The depth of a distant river’s channel', 'A rock name for a single boulder with no positional measurements', 'The loose debris is an observation from one moment.'],
        ['A slope report needs to tell whether a physical process explains the shape, rather than just listing labels on a diagram. Which entry does that best?', 'Falling rock accumulates at the foot of the cliff to build the talus', 'The crest is above the cliff and the caption is printed below both', 'The lower line is called a pediment and has an arrow pointing to it', 'The sketch begins at a point written near the page edge', 'Look for an action that produces a slope element.']
    ];

    const jeopardy = [
        ['Why could a profile of a gentle slope show a substantial rise between its endpoints without contradicting the slope label?', 'Gradient depends on height change relative to horizontal distance. A substantial rise spread over enough distance can still be gentle.'],
        ['What different pieces of information do the height labels and horizontal gaps between contours provide?', 'The labels show elevation. On the same map, the spacing shows how much horizontal distance that height change takes and helps compare steepness.'],
        ['A map extract has contours that bunch together towards one end but their heights are missing. Why is it premature to choose between a concave and a convex side profile?', 'The close lines indicate the steeper end, but without knowing which end is higher or lower you cannot tell whether the slope steepens or flattens downhill.'],
        ['How can a side profile be drawn to show an even slope yet keep it distinct from the curved examples in the source?', 'Use a straight inclined line with a constant gradient. The convex and concave examples are drawn with changing gradients.'],
        ['A concave slope has a steeper upper part and a lower part close to the horizontal. Describe what a downhill walk feels like without repeating just the landform name.', 'The descent starts at a greater angle and gets progressively gentler approaching the foot.'],
        ['How might an east-to-west profile across South Africa differ from the printed one while still representing the same landforms?', 'The sequence is reversed. It starts at the Indian Ocean side, crosses the low coast and climbs the eastern escarpment before crossing the interior towards the Atlantic.'],
        ['Which statement in the regional description qualifies the word “flat” when it is used for the plateau?', 'The plateau is relatively flat, but the interior is lower in the west around the Kalahari Basin and rises towards the eastern escarpment.'],
        ['How do the plateau and escarpment labels answer different questions about the same side of the country?', 'The plateau labels the broad inland surface. The escarpment identifies the mountainous edge from which land descends towards the coastal plain.'],
        ['If a sketch shows the western mountain band ending before meeting the southern ones, what named part of the source’s description is missing?', 'The meeting of the Cape Fold Mountain bands at the Hex River Mountains.'],
        ['What evidence would keep a field team from identifying every steep hillside near the coast as part of the Drakensberg?', 'The lesson locates the Drakensberg on the eastern escarpment and also identifies separate rugged Cape Fold Mountain bands on parts of the coastal plain. Check the site’s position and setting.'],
        ['How would a cross-section show that an anticline slope was formed by bending whereas a fault scarp involved displacement?', 'It would trace beds curving through the anticline, and show beds offset vertically along a break at the fault scarp.'],
        ['Explain why a hill produced by tectonic forces could later show an erosion-shaped section without losing its original history.', 'The first slope can originate in folding or faulting. Running water or weathering can reshape parts of that original slope later.'],
        ['Why does the PDF’s primary erosion example use the word “vertical” when describing the river’s action?', 'The river cuts down into the plateau. The movement responsible for deepening the channel is downward incision.'],
        ['A river deepens its valley at the same time as the sides recede. What two parts of the cross-section must the observer record to separate the changes?', 'Track the floor of the channel to record deepening and then trace the position or gradient of the sides to record their reshaping.'],
        ['How can the water in one river-valley diagram help explain both primary and secondary erosion slopes?', 'The channel’s downward cutting produces the first steep sides. Water running down those sides and other weathering or erosion then reshape them.'],
        ['Give two depositional examples in the source that use different materials or settings.', 'A sand dune accumulates sand. A river builds an alluvial fan by depositing material, and a foot slope can instead accumulate weathered debris from a higher slope. Any two.'],
        ['What observation makes the term “deposition” meaningful even if a sand dune and a debris foot slope have different shapes?', 'Both slopes are built by material accumulating. The shapes and sources of their material can differ.'],
        ['How can the same survey record distinguish the crest from the cliff below it without naming the composition of each rock?', 'The crest is the small, gently convex uppermost part. The cliff immediately below it is very steep or nearly vertical.'],
        ['A model exaggerates the soil on the hilltop and leaves out the shape of the top. Which two details in the crest entry should be restored?', 'Show a thin soil layer with a gently convex crest.'],
        ['Why does a hard-rock cliff still supply loose fragments even though its rock is described as resistant?', 'Weathering can act along joints in the face. Fragments loosen and fall, so a resistant rock face can still supply debris.'],
        ['What connection would a field observer make between a jointed cliff and a pile of matching fragments just beneath it?', 'Pieces can detach from the cliff and move down by rockfall. Accumulation of those pieces can build the talus.'],
        ['How does weathered material from the crest reach the talus without requiring every piece to start on the cliff face?', 'Weathered material can creep downslope from the crest. The table describes the lower debris slope as collecting material from the crest as well as the cliff.'],
        ['A 22° reading was taken from a relatively even surface just below a cliff. Which further detail would show that the reading describes talus rather than a measurement of the free face itself?', 'The measured surface is covered by accumulated scree and descends at a relatively uniform angle, rather than being a steep exposed rock wall.'],
        ['If a learner draws the transition from debris slope to pediment as a smooth line with no marked change, why is the knickpoint hard to identify?', 'A knickpoint is recognised where the gradient changes sharply. A line without a distinct change hides the place where the elements meet in the lesson’s diagram.'],
        ['What information can the sight of bedrock outcrops on the pediment give that a thick pile of loose material on the talus cannot?', 'The visible rock can indicate an exposed erosion surface. A loose pile records material that accumulated rather than simply the surface cut beneath it.'],
        ['Compare the slope angles in the table using a range and one observation about shape for each of the two lower elements.', 'The talus is more uniform, around 20°–30°. The pediment is concave and lower in angle, around 0.5°–5°.'],
        ['What is missing from a claim that weathering is the only action needed to explain the lesson’s cliff-to-talus sequence?', 'Rock must also move downslope, such as by rockfall, and accumulate. The development slide includes erosion and mass movement as well as weathering.'],
        ['Describe the layout of the pediment and pediplain labels in the scarp-retreat figure.', 'The pediment is the gentler area at the base or out from the scarp, and the pediplain label is farther out on the low surface.'],
        ['Why would measuring only the widening of the basal slope be insufficient to show the full change in King’s diagram?', 'The widening says something about the foot. The model also requires comparing backward movement and whether height and gradients stay broadly the same.'],
        ['If all of a slope moves parallel to itself in the worksheet, which measurements should change and which should stay the same?', 'Locations of the corresponding parts shift horizontally. Their height and gradients remain comparable in the model.'],
        ['What do the horizontal reference lines in the stages of King’s diagram help a learner compare?', 'They align corresponding slope elements at the same heights, making it easier to see backward movement without a matching loss of height.'],
        ['In Davis’s diagram the lowest parts of the curves approach the same area while the tops are lower in successive stages. What does the spacing between the high ends convey?', 'The later profiles are lower above the base. The changing profile also shows gradients becoming gentler with erosion.'],
        ['A report says humid conditions prove Davis’s model applies at a specific hill. What field record would be stronger evidence?', 'Comparable profiles taken at different times showing the hill becoming lower and its gradient gentler. Climate provides context but does not show the actual change at the site.'],
        ['If a steep face moves back and also becomes substantially gentler, why is it difficult to call it pure parallel retreat?', 'Its movement fits the retreat direction, but its changing gradient conflicts with the unchanged gradients in King’s model.'],
        ['How could a geographer keep evidence of horizontal movement separate from a decrease in height on one dated survey overlay?', 'Use a fixed horizontal position to compare where the face stands and a common elevation reference to compare the vertical heights.'],
        ['What can a younger profile with a gentler foot and a growing debris pile illustrate about the material being removed higher up?', 'Part of it can move downhill and accumulate as talus instead of disappearing from the slope system immediately. The lower outline can change as a result.'],
        ['In the diagram with no free face, which slope portions can still be described and why?', 'The upper convex and lower concave portions are still identifiable by their curvature even though the cliff and distinct middle element are absent.'],
        ['Why can the word “scarp” identify a segment of a hill or occur in a larger regional label without the two having exactly the same scale?', 'The hill’s scarp is its individual steep free face. The South African escarpment is a mountainous boundary formed by ranges across a much larger area.'],
        ['How would the example of a river-cut slope and that of a talus slope help a class distinguish removal from relocation?', 'A river removes material as it cuts into the rock. Fallen fragments can be moved from the cliff and deposited nearby, creating the talus.'],
        ['A report needs one observation about shape, one about origin and one about change over time. Give a source-based example of each.', 'For shape, describe a gentle concave pediment. For origin, connect a fault scarp with vertical movement. For change, compare dated outlines to see a scarp retreat or a slope become lower and gentler.']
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
