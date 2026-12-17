const CORE_CACHE_NAME = 'may-learning-core-v69-grade12-geography-september-exams';
const RUNTIME_CACHE_NAME = 'may-learning-runtime-pages';
const CERTIFICATE_DOWNLOAD_CACHE = 'may-learning-certificate-downloads';
const CERTIFICATE_DOWNLOAD_PATH = '/certificate-download/';
const SERVICE_WORKER_VERSION = '155-grade10-term2-earthquakes-games';

const CORE_ASSETS = [
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/spin1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/jeopardy1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/match1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/millionaire1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/snake1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/drag1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/Earthquakes.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/earthquakes-data.js',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/spin1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/jeopardy1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/match1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/millionaire1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/snake1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/drag1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/FoldingAndFaulting.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/folding-and-faulting-data.js',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/spin1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/jeopardy1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/match1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/millionaire1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/snake1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/drag1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/PlateTectonics.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/plate-tectonics-data.js',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/spin1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/jeopardy1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/match1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/millionaire1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/snake1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/drag1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/LayersOfTheEarth.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/layers-of-the-earth-data.js',
  '/Geography/Term-2/Grade-10/Games/games.html',
  '/Geography/Term-2/Grade-10/Games/content-games.css',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/OpportunitiesForDevelopment.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/opportunities-for-development-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/FactorsAffectingDevelopment.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/factors-affecting-development-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/Development.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/development-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/SuperpowersColdWar.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/superpowers-cold-war-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/EndOfWorldWarIIInThePacific.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/pacific-war-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/NuclearAgeColdWar.html',
  '/Social-Sciences/Term-2/Grade-9/Games/games.html',
  '/Social-Sciences/Term-2/Grade-9/Games/content-games.css',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/nuclear-age-cold-war-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/ClimateAroundTheWorld.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/climate-around-the-world-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/ElementsOfWeather.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/elements-of-weather-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/TemperatureAndRainfall.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/temperature-rainfall-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/TurningPoint.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/turning-point-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/DeepLevelMining.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/deep-level-mining-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/IncreasingLabourControl.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/games.html',
  '/Social-Sciences/Term-2/Grade-8/Games/content-games.css',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/increasing-labour-control-data.js',
  '/presentation-ribbon.css',
  '/presentation-ribbon.js',
  '/Geography/Term-1/Grade-10/Notes/notes.html',
  '/Geography/Term-1/Grade-10/Notes/presentation-player.html',
  '/Geography/Term-1/Grade-11/Notes/notes.html',
  '/Geography/Term-1/Grade-11/Notes/presentation-player.html',
  '/Geography/Term-1/Grade-12/Notes/notes.html',
  '/Geography/Term-1/Grade-12/Notes/presentation-player.html',
  '/Life-Sciences/Term-1/Grade-10/Notes/notes.html',
  '/Life-Sciences/Term-1/Grade-10/Notes/presentation-player.html',
  '/Life-Sciences/Term-1/Grade-11/Notes/notes.html',
  '/Life-Sciences/Term-1/Grade-11/Notes/presentation-player.html',
  '/Life-Sciences/Term-1/Grade-12/Notes/notes.html',
  '/Life-Sciences/Term-1/Grade-12/Notes/presentation-player.html',
  '/Social-Sciences/Term-1/Grade-8/Notes/notes.html',
  '/Social-Sciences/Term-1/Grade-8/Notes/presentation-player.html',
  '/Social-Sciences/Term-1/Grade-9/Notes/notes.html',
  '/Social-Sciences/Term-1/Grade-9/Notes/presentation-player.html',
  '/Life-Sciences/Term-1/Grade-12/Games/content-games.css',
  '/Life-Sciences/Term-1/Grade-12/Games/hangman-game.js',
  '/Life-Sciences/Term-1/Grade-12/Games/1.%20DNA%20Code%20of%20Life/dna-code-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/2.%20Protein%20Synthesis/protein-synthesis-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/3.%20Meiosis/meiosis-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/4.%20Abnormal%20Meiosis/abnormal-meiosis-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/5.%20Reproductive%20Strategies/reproductive-strategies-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/6.%20Human%20Reproduction/human-reproduction-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/7.%20Menstrual%20Cycle/menstrual-cycle-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/PowerPoint%20Games/revision-games-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/content-games.css',
  '/Life-Sciences/Term-1/Grade-11/Games/hangman-game.js',
  '/Life-Sciences/Term-1/Grade-11/Games/1.%20Bacteria%20and%20Viruses/bacteria-viruses-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/2.%20Protista%20and%20Fungi/protista-fungi-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/3.%20Roles%20of%20Micro%20Organisms/microorganism-roles-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/4.%20Micro%20Organism%20Diseases/microorganism-diseases-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/5.%20Immunity/immunity-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/6.%20Bryophyta%20vs%20Pterophyta/bryophyta-pteridophyta-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/7.%20Gymnosperms%20vs%20Angiospersms/gymnosperm-angiosperm-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/8.%20Types%20of%20Phyla/animal-phyla-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/PowerPoint%20Games/revision-games-data.js',
  '/Life-Sciences/Term-1/Grade-10/Games/content-games.css',
  '/Life-Sciences/Term-1/Grade-10/Games/hangman-game.js',
  '/Life-Sciences/Term-1/Grade-10/Games/1.%20Chemistry%20of%20Life/chemistry-life-data.js',
  '/Life-Sciences/Term-1/Grade-10/Games/2.%20Tour%20of%20The%20Cell/cell-tour-data.js',
  '/Life-Sciences/Term-1/Grade-10/Games/3.%20The%20Cell%20Cycle/cell-cycle-data.js',
  '/Life-Sciences/Term-1/Grade-10/Games/PowerPoint%20Games/revision-games-data.js',
  '/Geography/Term-1/Grade-12/Games/content-games.css',
  '/Geography/Term-1/Grade-12/Games/hangman-game.js',
  '/Geography/Term-1/Grade-12/Games/1.%20Mid%20Latitude%20Cyclones/mid-latitude-cyclones-data.js',
  '/Geography/Term-1/Grade-12/Games/2.%20Tropical%20Cyclones/tropical-cyclones-data.js',
  '/Geography/Term-1/Grade-12/Games/3.%20Sub%20Tropical%20Anticyclones/subtropical-anticyclones-data.js',
  '/Geography/Term-1/Grade-12/Games/4.%20Valley%20Climates/valley-climates-data.js',
  '/Geography/Term-1/Grade-12/Games/5.%20Urban%20Climates/urban-climates-data.js',
  '/Geography/Term-1/Grade-12/Games/6.%20Drainage%20Systems%20in%20SA/drainage-systems-data.js',
  '/Geography/Term-1/Grade-12/Games/7.%20Fluvial%20Processes/fluvial-processes-data.js',
  '/Geography/Term-1/Grade-12/Games/PowerPoint%20Games/revision-games-data.js',
  '/Geography/Term-1/Grade-11/Games/content-games.css',
  '/Geography/Term-1/Grade-11/Games/1.%20Earths%20Energy%20Balance/energy-balance-data.js',
  '/Geography/Term-1/Grade-11/Games/2.%20Global%20Air%20Circulation/global-air-circulation-data.js',
  '/Geography/Term-1/Grade-11/Games/3.%20Africas%20Weather%20and%20Climate/africa-weather-climate-data.js',
  '/Geography/Term-1/Grade-11/Games/4.%20Drought%20and%20Desertification/drought-desertification-data.js',
  '/Geography/Term-1/Grade-11/Games/PowerPoint%20Games/revision-games-data.js',
  '/Geography/Term-1/Grade-10/Games/content-games.css',
  '/Geography/Term-1/Grade-10/Games/1.%20Composition%20and%20Structure/atmosphere-structure-data.js',
  '/Geography/Term-1/Grade-10/Games/2.%20Atmospheric%20Heating%201/atmospheric-heating-1-data.js',
  '/Geography/Term-1/Grade-10/Games/3.%20Atmospheric%20Heating%202/atmospheric-heating-2-data.js',
  '/Geography/Term-1/Grade-10/Games/4.%20Atmospheric%20Moisture%201/atmospheric-moisture-1-data.js',
  '/Geography/Term-1/Grade-10/Games/5.%20Atmospheric%20Moisture%202/atmospheric-moisture-2-data.js',
  '/Geography/Term-1/Grade-10/Games/6.%20Synoptic%20Weather%20Maps/synoptic-weather-data.js',
  '/Geography/Term-1/Grade-10/Games/7.%20PowerPoint%20Games/revision-games-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/content-games.css',
  '/Social-Sciences/Term-1/Grade-9/Games/History/1.%20The%20Rise%20of%20Nazi%20Germany/nazi-germany-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/History/2.%20World%20War%20II%20in%20Europe/europe-war-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/History/3.%20World%20War%20II%20In%20The%20Pacific/pacific-war-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/Geography/4.%20Contour%20Lines/contour-lines-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/Geography/5.%20Topographic%20Maps/topographic-maps-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/Geography/6.%20Orthophoto%20Maps/orthophoto-maps-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/History/Term%201%20Revision/revision-games-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/Geography/Term%201%20Revision/revision-games-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/content-games.css',
  '/Social-Sciences/Term-1/Grade-8/Games/History/1.%20Industrial%20Revolution%20Changes/industrial-revolution-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/History/2.%20Southern%20Africa%20Before%201860/southern-africa-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/History/3.%20Kimberly%20Diamond%20Mining/diamond-mining-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/Geography/4.%20Maps%20and%20Atlases/maps-atlases-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/Geography/5.%20The%20Globe/globe-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/Geography/6.%20Satellite%20Images/satellite-images-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/History/Term%201%20Revision/revision-games-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/Geography/Term%201%20Revision/revision-games-data.js',
  '/universal-search.css',
  '/universal-search-index.js',
  '/universal-search.js',
  '/lesson-plans-data.js',
  '/mayhub-app-share.css',
  '/mayhub-app-share.js',
  '/mayhub-app-qr.png',
  '/mayhub-website-qr.png',
  '/may-certificate-actions.js',
  '/may-certificate-history.js',
  '/certificate-preview.js',
  '/may-certificate-renderer.js',
  '/assessment-certificate.js',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/algebra-expressions-data.js',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/maths-games.css',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/games.html',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/spin1.html',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/jeopardy1.html',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/match1.html',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/millionaire1.html',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/snake1.html',
  '/Collaboration%20Hub/Maths/Grade%2010/Algebraic%20Expressions/drag1.html',
  '/Social-Sciences/Term-4/Grade-8/Games/History/1.%20Reasons%20Why%20World%20War%20I%20Broke%20Out/world-war-one-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/History/2.%20Experiences%20of%20World%20War%20I/world-war-one-experiences-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/History/3.%20Women%20and%20the%20End%20of%20World%20War%20I/women-and-war-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/Geography/4.%20Trade%20and%20Transport%20Around%20the%20World/trade-and-transport-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/Geography/5.%20Trade%20and%20Transport%20in%20South%20Africa/south-africa-transport-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/Geography/6.%20People%20and%20Transport%20in%20Urban%20Areas/urban-transport-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/History/1.%20Causes%20Leaders%20and%20Events%20of%2016%20June/soweto-uprising-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/History/2.%20Events%20Leading%20to%20the%201994%20Election/transition-to-democracy-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/History/3.%20Unbanning%20and%20the%20Road%20to%20Democracy/unbanning-and-democracy-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/Geography/4.%20Natural%20Resources%20and%20Unwise%20Use/natural-resources-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/Geography/5.%20Sustainable%20Use%20of%20Resources/sustainable-resources-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/Geography/6.%20Food%20Resources/food-resources-data.js',
  '/Geography/Term-4/Grade-10/Games/1.%20Rivers%20Lakes%20and%20Dams/rivers-lakes-dams-data.js',
  '/Geography/Term-4/Grade-10/Games/2.%20Providing%20Free%20Basic%20Water/free-basic-water-data.js',
  '/Geography/Term-4/Grade-10/Games/3.%20Floods/floods-data.js',
  '/Geography/Term-4/Grade-10/Games/4.%20Flood%20Management/flood-management-data.js',
  '/Geography/Term-4/Grade-11/Games/1.%20Soil%20Erosion/soil-erosion-data.js',
  '/Geography/Term-4/Grade-11/Games/2.%20Conventional%20Energy%20Sources/conventional-energy-data.js',
  '/Geography/Term-4/Grade-11/Games/3.%20Non-Conventional%20Energy%20Sources/non-conventional-energy-data.js',
  '/Geography/Term-4/Grade-11/Games/4.%20Energy%20Management%20in%20South%20Africa/energy-management-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/1.%20Gaseous%20Exchange/gaseous-exchange-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/2.%20Human%20Gas%20Exchange/human-gas-exchange-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/3.%20Excretion/excretion-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/4.%20Urinary%20System/urinary-system-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/5.%20Population%20Size/population-size-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/6.%20Interactions%20in%20the%20Environment/environmental-interactions-data.js',
  '/certificate-history.html',
  '/profile-dashboard.html',
  '/profile-dashboard.js',
  '/mayhub-auth-state.js',
  '/certificate-history-page.js',
  '/game-audio.js',
    '/May%20Learning%20Hub%20Logo.png',
    '/May%20Learning%20Hub%20Signature-transparent.png',
  '/Sounds/Correct.mp3',
  '/Sounds/Wrong.mp3',
  '/Sounds/Pass.mp3',
  '/Sounds/Fail.mp3',
  '/Sounds/Wheel.mp3',
  '/Sounds/MovingSnake.mp3',
  '/Sounds/SnakeBite.mp3',
  '/Geography/Term-3/Grade-11/Notes/notes.html',
  '/Geography/Term-3/Grade-11/Notes/data/presentation-player.html',
  '/Geography/Term-3/Grade-11/Notes/data/browsersupport.js?C5F3A3C1',
  '/Geography/Term-3/Grade-11/Notes/data/player.js?C5F3A3C1',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/assessment-games.html',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/GeoQuest.html',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/geoquest.css',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/geoquest.js',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/stage1-data.js',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/stage2-data.js',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/stage3-data.js',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/sources/population-pyramid-country-k.jpg',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/stage4-data.js',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/sources/population-change-ledger.jpg',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/stage5-data.js',
  '/Geography/Term-3/Grade-10/Games/Assessment%20Games/GeoQuest/sources/rural-urban-journey.jpg',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/GeoQuest.html',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/geoquest.css',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/geoquest.js',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/source-packs.js',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/stage2-data.js',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/stage3-data.js',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/stage4-data.js',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/stage5-data.js',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/sources/development-crossroads.jpg',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/sources/trade-gatekeepers.jpg',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/sources/aid-operations-brief.jpg',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/sources/trade-brief-a.jpg',
  '/Geography/Term-3/Grade-11/Games/Assessment%20Games/GeoQuest/sources/trade-brief-b.jpg',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/history-assessment-games.html',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/HistoryQuest.html',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/historyquest.css',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/essay-stage.css',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/historyquest.js',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/stage1-data.js',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/stage2-data.js',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/stage3-data.js',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/stage4-data.js',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/stage5-data.js',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/stage6-data.js',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/sources/berlin-conference-cartoon.jpg',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/sources/causes-of-colonisation.jpg',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/sources/patterns-of-colonisation.jpg',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/sources/results-of-colonisation.jpg',
  '/Social-Sciences/Term-3/Grade-8/Games/History%20Assessment%20Games/HistoryQuest/sources/ashanti-resistance.jpg',
  '/Collab-Hub.html'
];

const CORE_NETWORK_FIRST_PATHS = new Set([
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/spin1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/jeopardy1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/match1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/millionaire1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/snake1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/drag1.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/Earthquakes.html',
  '/Geography/Term-2/Grade-10/Games/4.%20Earthquakes/earthquakes-data.js',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/spin1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/jeopardy1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/match1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/millionaire1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/snake1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/drag1.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/FoldingAndFaulting.html',
  '/Geography/Term-2/Grade-10/Games/3.%20Folding%20and%20Faulting/folding-and-faulting-data.js',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/spin1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/jeopardy1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/match1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/millionaire1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/snake1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/drag1.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/PlateTectonics.html',
  '/Geography/Term-2/Grade-10/Games/2.%20Plate%20Tectonics/plate-tectonics-data.js',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/spin1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/jeopardy1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/match1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/millionaire1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/snake1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/drag1.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/LayersOfTheEarth.html',
  '/Geography/Term-2/Grade-10/Games/1.%20Layers%20of%20the%20Earth/layers-of-the-earth-data.js',
  '/Geography/Term-2/Grade-10/Games/games.html',
  '/Geography/Term-2/Grade-10/Games/content-games.css',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/OpportunitiesForDevelopment.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/6.%20Opportunities%20for%20Development/opportunities-for-development-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/FactorsAffectingDevelopment.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/5.%20Factors%20Affecting%20Development/factors-affecting-development-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/Development.html',
  '/Social-Sciences/Term-2/Grade-9/Games/Geography/4.%20Development/development-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/SuperpowersColdWar.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/3.%20Superpowers%20and%20the%20Cold%20War/superpowers-cold-war-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/EndOfWorldWarIIInThePacific.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/2.%20The%20End%20of%20World%20War%20II%20in%20the%20Pacific/pacific-war-data.js',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/spin1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/match1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/snake1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/drag1.html',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/NuclearAgeColdWar.html',
  '/Social-Sciences/Term-2/Grade-9/Games/games.html',
  '/Social-Sciences/Term-2/Grade-9/Games/content-games.css',
  '/Social-Sciences/Term-2/Grade-9/Games/History/1.%20The%20Nuclear%20Age%20and%20the%20Cold%20War/nuclear-age-cold-war-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/ClimateAroundTheWorld.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/6.%20Climate%20Around%20the%20World/climate-around-the-world-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/ElementsOfWeather.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/5.%20Elements%20of%20Weather/elements-of-weather-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/TemperatureAndRainfall.html',
  '/Social-Sciences/Term-2/Grade-8/Games/Geography/4.%20Factors%20Affecting%20Temperature%20and%20Rainfall/temperature-rainfall-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/TurningPoint.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/3.%20A%20Turning%20Point%20in%20South%20Africa/turning-point-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/DeepLevelMining.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/2.%20Deep%20Level%20Mining/deep-level-mining-data.js',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/IncreasingLabourControl.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/spin1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/jeopardy1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/match1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/millionaire1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/snake1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/drag1.html',
  '/Social-Sciences/Term-2/Grade-8/Games/games.html',
  '/Social-Sciences/Term-2/Grade-8/Games/content-games.css',
  '/Social-Sciences/Term-2/Grade-8/Games/History/1.%20Increasing%20Labour%20Control/increasing-labour-control-data.js',
  '/presentation-ribbon.css',
  '/presentation-ribbon.js',
  '/Geography/Term-1/Grade-10/Notes/notes.html',
  '/Geography/Term-1/Grade-10/Notes/presentation-player.html',
  '/Geography/Term-1/Grade-11/Notes/notes.html',
  '/Geography/Term-1/Grade-11/Notes/presentation-player.html',
  '/Geography/Term-1/Grade-12/Notes/notes.html',
  '/Geography/Term-1/Grade-12/Notes/presentation-player.html',
  '/Life-Sciences/Term-1/Grade-10/Notes/notes.html',
  '/Life-Sciences/Term-1/Grade-10/Notes/presentation-player.html',
  '/Life-Sciences/Term-1/Grade-11/Notes/notes.html',
  '/Life-Sciences/Term-1/Grade-11/Notes/presentation-player.html',
  '/Life-Sciences/Term-1/Grade-12/Notes/notes.html',
  '/Life-Sciences/Term-1/Grade-12/Notes/presentation-player.html',
  '/Social-Sciences/Term-1/Grade-8/Notes/notes.html',
  '/Social-Sciences/Term-1/Grade-8/Notes/presentation-player.html',
  '/Social-Sciences/Term-1/Grade-9/Notes/notes.html',
  '/Social-Sciences/Term-1/Grade-9/Notes/presentation-player.html',
  '/Life-Sciences/Term-1/Grade-12/Games/content-games.css',
  '/Life-Sciences/Term-1/Grade-12/Games/hangman-game.js',
  '/Life-Sciences/Term-1/Grade-12/Games/1.%20DNA%20Code%20of%20Life/dna-code-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/2.%20Protein%20Synthesis/protein-synthesis-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/3.%20Meiosis/meiosis-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/4.%20Abnormal%20Meiosis/abnormal-meiosis-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/5.%20Reproductive%20Strategies/reproductive-strategies-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/6.%20Human%20Reproduction/human-reproduction-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/7.%20Menstrual%20Cycle/menstrual-cycle-data.js',
  '/Life-Sciences/Term-1/Grade-12/Games/PowerPoint%20Games/revision-games-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/content-games.css',
  '/Life-Sciences/Term-1/Grade-11/Games/hangman-game.js',
  '/Life-Sciences/Term-1/Grade-11/Games/1.%20Bacteria%20and%20Viruses/bacteria-viruses-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/2.%20Protista%20and%20Fungi/protista-fungi-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/3.%20Roles%20of%20Micro%20Organisms/microorganism-roles-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/4.%20Micro%20Organism%20Diseases/microorganism-diseases-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/5.%20Immunity/immunity-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/6.%20Bryophyta%20vs%20Pterophyta/bryophyta-pteridophyta-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/7.%20Gymnosperms%20vs%20Angiospersms/gymnosperm-angiosperm-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/8.%20Types%20of%20Phyla/animal-phyla-data.js',
  '/Life-Sciences/Term-1/Grade-11/Games/PowerPoint%20Games/revision-games-data.js',
  '/Life-Sciences/Term-1/Grade-10/Games/content-games.css',
  '/Life-Sciences/Term-1/Grade-10/Games/hangman-game.js',
  '/Life-Sciences/Term-1/Grade-10/Games/1.%20Chemistry%20of%20Life/chemistry-life-data.js',
  '/Life-Sciences/Term-1/Grade-10/Games/2.%20Tour%20of%20The%20Cell/cell-tour-data.js',
  '/Life-Sciences/Term-1/Grade-10/Games/3.%20The%20Cell%20Cycle/cell-cycle-data.js',
  '/Life-Sciences/Term-1/Grade-10/Games/PowerPoint%20Games/revision-games-data.js',
  '/Geography/Term-1/Grade-12/Games/content-games.css',
  '/Geography/Term-1/Grade-12/Games/hangman-game.js',
  '/Geography/Term-1/Grade-12/Games/1.%20Mid%20Latitude%20Cyclones/mid-latitude-cyclones-data.js',
  '/Geography/Term-1/Grade-12/Games/2.%20Tropical%20Cyclones/tropical-cyclones-data.js',
  '/Geography/Term-1/Grade-12/Games/3.%20Sub%20Tropical%20Anticyclones/subtropical-anticyclones-data.js',
  '/Geography/Term-1/Grade-12/Games/4.%20Valley%20Climates/valley-climates-data.js',
  '/Geography/Term-1/Grade-12/Games/5.%20Urban%20Climates/urban-climates-data.js',
  '/Geography/Term-1/Grade-12/Games/6.%20Drainage%20Systems%20in%20SA/drainage-systems-data.js',
  '/Geography/Term-1/Grade-12/Games/7.%20Fluvial%20Processes/fluvial-processes-data.js',
  '/Geography/Term-1/Grade-12/Games/PowerPoint%20Games/revision-games-data.js',
  '/Geography/Term-1/Grade-11/Games/content-games.css',
  '/Geography/Term-1/Grade-11/Games/1.%20Earths%20Energy%20Balance/energy-balance-data.js',
  '/Geography/Term-1/Grade-11/Games/2.%20Global%20Air%20Circulation/global-air-circulation-data.js',
  '/Geography/Term-1/Grade-11/Games/3.%20Africas%20Weather%20and%20Climate/africa-weather-climate-data.js',
  '/Geography/Term-1/Grade-11/Games/4.%20Drought%20and%20Desertification/drought-desertification-data.js',
  '/Geography/Term-1/Grade-11/Games/PowerPoint%20Games/revision-games-data.js',
  '/Geography/Term-1/Grade-10/Games/content-games.css',
  '/Geography/Term-1/Grade-10/Games/1.%20Composition%20and%20Structure/atmosphere-structure-data.js',
  '/Geography/Term-1/Grade-10/Games/2.%20Atmospheric%20Heating%201/atmospheric-heating-1-data.js',
  '/Geography/Term-1/Grade-10/Games/3.%20Atmospheric%20Heating%202/atmospheric-heating-2-data.js',
  '/Geography/Term-1/Grade-10/Games/4.%20Atmospheric%20Moisture%201/atmospheric-moisture-1-data.js',
  '/Geography/Term-1/Grade-10/Games/5.%20Atmospheric%20Moisture%202/atmospheric-moisture-2-data.js',
  '/Geography/Term-1/Grade-10/Games/6.%20Synoptic%20Weather%20Maps/synoptic-weather-data.js',
  '/Geography/Term-1/Grade-10/Games/7.%20PowerPoint%20Games/revision-games-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/content-games.css',
  '/Social-Sciences/Term-1/Grade-9/Games/History/1.%20The%20Rise%20of%20Nazi%20Germany/nazi-germany-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/History/2.%20World%20War%20II%20in%20Europe/europe-war-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/History/3.%20World%20War%20II%20In%20The%20Pacific/pacific-war-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/Geography/4.%20Contour%20Lines/contour-lines-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/Geography/5.%20Topographic%20Maps/topographic-maps-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/Geography/6.%20Orthophoto%20Maps/orthophoto-maps-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/History/Term%201%20Revision/revision-games-data.js',
  '/Social-Sciences/Term-1/Grade-9/Games/Geography/Term%201%20Revision/revision-games-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/content-games.css',
  '/Social-Sciences/Term-1/Grade-8/Games/History/1.%20Industrial%20Revolution%20Changes/industrial-revolution-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/History/2.%20Southern%20Africa%20Before%201860/southern-africa-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/History/3.%20Kimberly%20Diamond%20Mining/diamond-mining-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/Geography/4.%20Maps%20and%20Atlases/maps-atlases-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/Geography/5.%20The%20Globe/globe-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/Geography/6.%20Satellite%20Images/satellite-images-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/History/Term%201%20Revision/revision-games-data.js',
  '/Social-Sciences/Term-1/Grade-8/Games/Geography/Term%201%20Revision/revision-games-data.js',
  '/',
  '/index.html',
  '/lesson-plans-data.js',
  '/Collab-Hub.html',
  '/signin.html',
  '/certificate-history.html',
  '/profile-dashboard.html',
  '/profile-dashboard.js',
  '/signup.html',
  '/favicon.ico',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/apple-touch-icon.png',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png',
  '/site.webmanifest',
  '/activity-auth-guard.js',
  '/mayhub-auth-state.js',
  '/may-certificate-actions.js',
  '/certificate-preview.js',
  '/may-certificate-renderer.js',
  '/assessment-certificate.js',
  '/Social-Sciences/Term-4/Grade-8/Games/History/1.%20Reasons%20Why%20World%20War%20I%20Broke%20Out/world-war-one-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/History/2.%20Experiences%20of%20World%20War%20I/world-war-one-experiences-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/History/3.%20Women%20and%20the%20End%20of%20World%20War%20I/women-and-war-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/Geography/4.%20Trade%20and%20Transport%20Around%20the%20World/trade-and-transport-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/Geography/5.%20Trade%20and%20Transport%20in%20South%20Africa/south-africa-transport-data.js',
  '/Social-Sciences/Term-4/Grade-8/Games/Geography/6.%20People%20and%20Transport%20in%20Urban%20Areas/urban-transport-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/History/1.%20Causes%20Leaders%20and%20Events%20of%2016%20June/soweto-uprising-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/History/2.%20Events%20Leading%20to%20the%201994%20Election/transition-to-democracy-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/History/3.%20Unbanning%20and%20the%20Road%20to%20Democracy/unbanning-and-democracy-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/Geography/4.%20Natural%20Resources%20and%20Unwise%20Use/natural-resources-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/Geography/5.%20Sustainable%20Use%20of%20Resources/sustainable-resources-data.js',
  '/Social-Sciences/Term-4/Grade-9/Games/Geography/6.%20Food%20Resources/food-resources-data.js',
  '/Geography/Term-4/Grade-10/Games/1.%20Rivers%20Lakes%20and%20Dams/rivers-lakes-dams-data.js',
  '/Geography/Term-4/Grade-10/Games/2.%20Providing%20Free%20Basic%20Water/free-basic-water-data.js',
  '/Geography/Term-4/Grade-10/Games/3.%20Floods/floods-data.js',
  '/Geography/Term-4/Grade-10/Games/4.%20Flood%20Management/flood-management-data.js',
  '/Geography/Term-4/Grade-11/Games/1.%20Soil%20Erosion/soil-erosion-data.js',
  '/Geography/Term-4/Grade-11/Games/2.%20Conventional%20Energy%20Sources/conventional-energy-data.js',
  '/Geography/Term-4/Grade-11/Games/3.%20Non-Conventional%20Energy%20Sources/non-conventional-energy-data.js',
  '/Geography/Term-4/Grade-11/Games/4.%20Energy%20Management%20in%20South%20Africa/energy-management-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/1.%20Gaseous%20Exchange/gaseous-exchange-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/2.%20Human%20Gas%20Exchange/human-gas-exchange-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/3.%20Excretion/excretion-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/4.%20Urinary%20System/urinary-system-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/5.%20Population%20Size/population-size-data.js',
  '/Life-Sciences/Term-3/Grade-11/Games/6.%20Interactions%20in%20the%20Environment/environmental-interactions-data.js',
  '/may-certificate-history.js',
  '/certificate-history-page.js',
  '/game-audio.js',
  '/universal-search.css',
  '/universal-search-index.js',
  '/universal-search.js',
  '/mayhub-app-share.css',
  '/mayhub-app-share.js',
  '/mayhub-app-qr.png',
  '/mayhub-website-qr.png',
  '/sw.js'
]);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CORE_CACHE_NAME).then(cache => Promise.all(
      CORE_ASSETS.map(async assetPath => {
        try {
          const assetRequest = new Request(new URL(assetPath, self.location.origin).href, { cache: 'reload' });
          const response = await fetch(assetRequest);
          if (response && response.ok) await cache.put(assetRequest, response);
        } catch (error) {
          console.log('Service Worker: Core asset will be cached when next available.', assetPath, error);
        }
      })
    )).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => Promise.all(
      cacheNames.map(cacheName => {
        const isEarlierCoreCache = cacheName.startsWith('may-learning-core-') && cacheName !== CORE_CACHE_NAME;
        return isEarlierCoreCache ? caches.delete(cacheName) : null;
      })
    )).then(() => self.clients.claim())
  );
});

async function matchCurrentOrPreservedCache(request, currentCache) {
  const currentResponse = await currentCache.match(request);
  if (currentResponse) return currentResponse;

  const preservedResponse = await caches.match(request);
  if (!preservedResponse) return null;
  try {
    await currentCache.put(request, preservedResponse.clone());
  } catch (error) {
    console.log('Service Worker: Could not promote preserved cached response.', error);
  }
  return preservedResponse;
}

async function cacheOfflinePack(assetPaths) {
  if (!Array.isArray(assetPaths)) return { cached: 0, failed: 0, code: 'invalid_assets' };
  const requestedPaths = [...new Set(assetPaths.filter(path => typeof path === 'string' && path.length <= 500))].slice(0, 150);
  const runtimeCache = await caches.open(RUNTIME_CACHE_NAME);
  let cached = 0;
  let failed = 0;

  for (const assetPath of requestedPaths) {
    try {
      const assetUrl = new URL(assetPath, self.location.origin);
      if (assetUrl.origin !== self.location.origin) {
        failed += 1;
        continue;
      }
      const request = new Request(assetUrl.href, { cache: 'reload' });
      const response = await fetch(request);
      if (!response || !response.ok) {
        failed += 1;
        continue;
      }
      await runtimeCache.put(request, response);
      cached += 1;
    } catch {
      failed += 1;
    }
  }
  return { cached, failed, code: failed ? 'partially_cached' : 'cached' };
}

self.addEventListener('message', event => {
  const data = event.data || {};
  const replyPort = event.ports && event.ports[0];
  if (data.type === 'MAYHUB_GET_SW_VERSION' && replyPort) {
    replyPort.postMessage({ version: SERVICE_WORKER_VERSION });
  }
  if (data.type === 'MAYHUB_SKIP_WAITING') {
    self.skipWaiting();
  }
  if (data.type === 'MAYHUB_CACHE_OFFLINE_PACK') {
    event.waitUntil(cacheOfflinePack(data.assets).then(result => {
      if (replyPort) replyPort.postMessage(result);
    }));
  }
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  const isSameOrigin = requestUrl.origin === self.location.origin;
  if (!isSameOrigin) return;

  const isCertificateDownload = requestUrl.pathname.startsWith(CERTIFICATE_DOWNLOAD_PATH);
  if (isCertificateDownload) {
    event.respondWith(
      caches.open(CERTIFICATE_DOWNLOAD_CACHE).then(cache => cache.match(event.request)).then(response => {
        if (response) return response;
        return new Response('Certificate download expired. Please return to the game and download it again.', {
          status: 404,
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      })
    );
    return;
  }

  const isCoreAsset = CORE_NETWORK_FIRST_PATHS.has(requestUrl.pathname);
  const isHtmlPage = event.request.mode === 'navigate'
    || event.request.destination === 'document'
    || requestUrl.pathname.endsWith('.html');
  const cacheName = isCoreAsset ? CORE_CACHE_NAME : RUNTIME_CACHE_NAME;
  const useNetworkFirst = isCoreAsset || isHtmlPage;

  event.respondWith(
    caches.open(cacheName).then(async cache => {
      if (useNetworkFirst) {
        try {
          const networkResponse = await fetch(event.request);
          if (networkResponse && networkResponse.status === 200) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        } catch (error) {
          const cachedResponse = await matchCurrentOrPreservedCache(event.request, cache);
          if (cachedResponse) return cachedResponse;
          throw error;
        }
      }

      const cachedResponse = await matchCurrentOrPreservedCache(event.request, cache);
      const networkFetch = fetch(event.request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200) {
          cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      }).catch(error => {
        console.log('Network fetch failed, relying on cache.', error);
      });

      return cachedResponse || networkFetch;
    })
  );
});
