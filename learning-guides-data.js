/* Learning Guide labels and display order shared by the home page and search builder. */
(function (browserWindow) {
  'use strict';

  // Each guide lists its filename stem, display title and optional Social Sciences area.
  const groups = [
    { subject: "Social Sciences", grade: 8, term: 1, guides: [
      ["Changes-During-The-Industrial-Revolution","Changes During the Industrial Revolution","History"],
      ["Southern-Africa-Before-1860","Southern Africa Before 1860","History"],
      ["Diamond-Mining-In-Kimberley-From-1867-Onwards","Diamond Mining in Kimberley from 1867 Onwards","History"],
      ["Maps-and-Atlases","Maps and Atlases","Geography"],
      ["Globes","Globes","Geography"],
      ["Satellite-Images","Satellite Images","Geography"]
    ] },
    { subject: "Social Sciences", grade: 9, term: 1, guides: [
      ["The-Rise-of-Nazi-Germany","The Rise of Nazi Germany","History"],
      ["World-War-II-in-Europe","World War II in Europe","History"],
      ["World-War-II-in-The-Pacific","World War II in the Pacific","History"],
      ["Contour-Lines","Contour Lines","Geography"],
      ["Topographical-Maps","Topographical Maps","Geography"],
      ["Orthophoto-Maps","Orthophoto Maps","Geography"]
    ] },
    { subject: "Geography", grade: 10, term: 1, guides: [
      ["Composition-and-Structure-of-the-Atmosphere","Composition and Structure of the Atmosphere"],
      ["Atmospheric-Heating-1","Atmospheric Heating 1"],
      ["Atmospheric-Heating-2","Atmospheric Heating 2"],
      ["Atmospheric-Moisture-1","Atmospheric Moisture 1"],
      ["Atmospheric-Moisture-2","Atmospheric Moisture 2"],
      ["Synoptic-Weather-Maps","Synoptic Weather Maps"]
    ] },
    { subject: "Geography", grade: 11, term: 1, guides: [
      ["Earths-Energy-Balance","Earth's Energy Balance"],
      ["Global-Air-Circulation","Global Air Circulation"],
      ["Africas-Weather-and-Climate","Africa's Weather and Climate"],
      ["Droughts-and-Desertification","Droughts and Desertification"]
    ] },
    { subject: "Geography", grade: 12, term: 1, guides: [
      ["Mid-Latitude-Cyclones","Mid-latitude Cyclones"],
      ["Tropical-Cyclones","Tropical Cyclones"],
      ["Subtropical-Anticyclones","Subtropical Anticyclones"],
      ["Valley-Climates","Valley Climates"],
      ["Urban-Climates","Urban Climates"],
      ["Drainage-Systems-in-South-Africa","Drainage Systems in South Africa"],
      ["Fluvial-Processes","Fluvial Processes"]
    ] },
    { subject: "Life Sciences", grade: 10, term: 1, guides: [
      ["The-Chemistry-of-Life","The Chemistry of Life"],
      ["The-Cell-Structure","The Cell Structure"],
      ["The-Cell-Cycle-Mitosis","The Cell Cycle (Mitosis)"]
    ] },
    { subject: "Life Sciences", grade: 11, term: 1, guides: [
      ["Biodiversity-of-Micro-Organisms-Bacteria-and-Viruses","Biodiversity of Micro-organisms: Bacteria and Viruses"],
      ["Biodiversity-of-Micro-Organisms-Protista-and-Fungi","Biodiversity of Micro-organisms: Protista and Fungi"],
      ["Roles-of-Micro-Organisms","Roles of Micro-organisms"],
      ["Micro-Organisms-Diseases","Micro-organism Diseases"],
      ["Immunity","Immunity"],
      ["Bryophyta-vs-Pterophyta","Bryophyta vs Pterophyta"],
      ["Gymnosperms-vs-Angiosperms","Gymnosperms vs Angiosperms"],
      ["The-Concept-of-Phyla","The Concept of Phyla"]
    ] },
    { subject: "Life Sciences", grade: 12, term: 1, guides: [
      ["DNA-The-Code-of-Life","DNA: The Code of Life"],
      ["Protein-Synthesis","Protein Synthesis"],
      ["Meiosis","Meiosis"],
      ["Abnormal-Meiosis","Abnormal Meiosis"],
      ["Reproductive-Strategies","Reproductive Strategies"],
      ["Human-Reproduction","Human Reproduction"],
      ["Menstrual-Cycle","Menstrual Cycle"]
    ] },
    { subject: "Social Sciences", grade: 8, term: 2, guides: [
      ["Increasing-Labour-Control","Increasing Labour Control"],
      ["Deep-Level-Mining","Deep-Level Mining"],
      ["Turning-Point-In-SA","Turning Point In SA"],
      ["Factors-Affecting-Temperature-and-Rainfall","Factors Affecting Temperature and Rainfall"],
      ["Elements-of-Weather","Elements of Weather"],
      ["Climate-Around-The-World","Climate Around The World"]
    ] },
    { subject: "Geography", grade: 10, term: 2, guides: [
      ["Structure-of-the-Earth","Structure of the Earth"],
      ["Plate-Tectonics","Plate Tectonics"],
      ["Folding-and-Faulting","Folding and Faulting"]
    ] },
    { subject: "Geography", grade: 11, term: 2, guides: [
      ["Hilly-Landscapes-and-Plateaus","Hilly Landscapes and Plateaus"],
      ["Horizontal-Rock-Strata","Horizontal Rock Strata"],
      ["Inclined-Rock-Strata","Inclined Rock Strata"],
      ["Massive-Igneous-Rocks","Massive Igneous Rocks"],
      ["Slopes","Slopes"],
      ["Factors-Influencing-Slope-Development","Factors Affecting Slope Development"],
      ["Mass-Movements","Mass Movements"],
      ["Mass-Movements-Impacts","Mass Movement Impacts & Solutions"]
    ] },
    { subject: "Geography", grade: 11, term: 3, guides: [
      ["1.TheConceptOfDevelopment","Development Concept"],
      ["2.FactorsAffectingDevelopment","Factors Affecting Development"],
      ["3.Trade&Development","Trade and Development"],
      ["4.Globalisation","Globalisation"],
      ["5.DevelopmentImpacts","Environmental Development Impact"],
      ["6. DevelopmentAid","Role of Development Aid"]
    ] }
  ];

  const guides = Object.freeze(groups.flatMap(({ subject, grade, term, guides }) => {
    const subjectPath = subject.replaceAll(' ', '-');
    const folder = `${subjectPath}/Term-${term}/Grade-${grade}/LearningGuides`;
    return guides.map(([filename, title, subjectArea = subject]) => Object.freeze({
      subject, grade, term, subjectArea, title,
      href: `${folder}/${encodeURIComponent(filename + '.pdf')}`
    }));
  }));

  if (browserWindow) browserWindow.MAY_LEARNING_GUIDES = guides;
  if (typeof module === 'object' && module.exports) module.exports = guides;
})(typeof window === 'undefined' ? null : window);
