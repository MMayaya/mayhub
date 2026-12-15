/* Shared lesson-plan labels for the home page and the universal search builder.
 * Topics checked against the uploaded PDFs. Grade 8 Geography Week 3's repeated heading
 * is clarified here using its objectives and actual lesson content; PDFs stay unchanged.
 */
(function (browserWindow) {
  'use strict';
  const plans = [
    { subjectArea: 'History', week: 1, topic: 'Industrial Revolution in Britain (Part 1)',
      description: 'Life before industrialisation, machines, factories, steam power, transport and enclosure.' },
    { subjectArea: 'History', week: 2, topic: 'Industrial Revolution in Britain (Part 2)',
      description: 'Urbanisation, working conditions, child labour, worker resistance and trade unions.' },
    { subjectArea: 'History', week: 3, topic: 'Southern Africa before 1860',
      description: 'Political settlements, indentured labour in Natal and passenger Indians.' },
    { subjectArea: 'History', week: 4, topic: 'Diamond Mining in Kimberley from 1867',
      description: 'Diamond discoveries, mining companies, De Beers and control of diamond supply.' },
    { subjectArea: 'Geography', week: 1, topic: 'Maps and Atlases (Scales)',
      description: 'Line, word and ratio scales, measuring distances and locating places on maps.' },
    { subjectArea: 'Geography', week: 2, topic: 'Latitude, Longitude and Time Zones',
      description: 'Coordinates, atlas indexes, rotation, day and night, world time and South African Standard Time.' },
    { subjectArea: 'Geography', week: 3, topic: 'Earth’s Revolution and Seasons',
      description: 'Revolution, axial tilt, equinoxes, solstices and seasonal changes in daylight and temperature.' },
    { subjectArea: 'Geography', week: 4, topic: 'Satellite Images',
      description: 'Uses and interpretation of satellite images, including water, vegetation, land use and clouds.' },
    { subject: 'Geography', grade: 10, subjectArea: 'Geography', week: 1,
      topic: 'Composition and Structure of the Atmosphere',
      description: 'Atmospheric gases and layers, the ozone layer and ozone depletion, plus latitude and longitude mapwork.' },
    { subject: 'Geography', grade: 10, subjectArea: 'Geography', week: 2,
      topic: 'Source of Heat in the Atmosphere',
      description: 'Insolation, reflection, scattering, absorption, terrestrial radiation, conduction and convection, plus map scales.' },
    { subject: 'Geography', grade: 10, subjectArea: 'Geography', week: 3,
      topic: 'Factors Affecting Temperature',
      description: 'Latitude, altitude, ocean currents and distance from the sea, plus topographic map referencing.' },
    { subject: 'Geography', grade: 10, subjectArea: 'Geography', week: 4,
      topic: 'Greenhouse Effect and Global Warming',
      description: 'Greenhouse gases, causes and effects of global warming, climate change in Africa and map symbols.' },
    { subject: 'Geography', grade: 10, subjectArea: 'Geography', week: 5,
      topic: 'Forms of Water and Atmospheric Processes',
      description: 'States of water, the water cycle, evaporation, condensation, precipitation, humidity, dew point and map symbols.' },
    { subject: 'Geography', grade: 10, subjectArea: 'Geography', week: 6,
      topic: 'Precipitation and Rainfall Mechanisms',
      description: 'Forms of precipitation, convectional, relief and frontal rainfall, plus GIS, raster and vector data and resolution.' },
    { subject: 'Geography', grade: 10, subjectArea: 'Geography', week: 7,
      topic: 'Reading and Interpreting Synoptic Weather Maps',
      description: 'Weather elements and symbols, isobars, pressure systems, fronts and interpreting synoptic weather conditions.' },
    { subject: 'Geography', grade: 11, subjectArea: 'Geography', week: 1,
      topic: 'Earth’s Energy Balance (Part 1)',
      description: 'Unequal heating, axial tilt, revolution, seasons and energy transfer, with aerial photographs, orthophoto and topographic maps.' },
    { subject: 'Geography', grade: 11, subjectArea: 'Geography', week: 2,
      topic: 'Earth’s Energy Balance (Part 2)',
      description: 'Radiation, conduction, convection, ocean currents and global winds, with map referencing and compass directions.' },
    { subject: 'Geography', grade: 11, subjectArea: 'Geography', week: 3,
      topic: 'Global Air Circulation (Part 1)',
      description: 'Pressure belts, tri-cellular circulation, air temperature, pressure and winds, with grid referencing and world maps.' },
    { subject: 'Geography', grade: 11, subjectArea: 'Geography', week: 4,
      topic: 'Global Air Circulation (Part 2)',
      description: 'Pressure gradient, Coriolis force, geostrophic flow, global and local winds and air masses, with true and magnetic bearings.' },
    { subject: 'Geography', grade: 11, subjectArea: 'Geography', week: 5,
      topic: 'Africa’s Weather and Climate (Part 1)',
      description: 'Subsidence, convergence, ocean influences and African rainfall, with GIS and remote sensing.' },
    { subject: 'Geography', grade: 11, subjectArea: 'Geography', week: 6,
      topic: 'Africa’s Weather and Climate (Part 2)',
      description: 'El Niño and La Niña, Africa’s weather, synoptic weather maps and topographic cross-sections.' },
    { subject: 'Geography', grade: 11, subjectArea: 'Geography', week: 7,
      topic: 'Droughts and Desertification (Part 1)',
      description: 'Definitions and natural and human causes of droughts and desertification, satellite images and GIS in climatology.' },
    { subject: 'Geography', grade: 11, subjectArea: 'Geography', week: 8,
      topic: 'Droughts and Desertification (Part 2)',
      description: 'Impacts, vulnerability and management strategies, with GIS points, lines, nodes, map scales and interpretation.' }
  ].map(plan => {
    const subject = plan.subject || 'Social Sciences';
    const grade = plan.grade || 8;
    const term = plan.term || 1;
    const basePath = plan.basePath || subject.replace(/\s+/g, '-');
    const subjectFolder = subject === 'Social Sciences' ? encodeURIComponent(plan.subjectArea) + '/' : '';
    return Object.freeze({
      ...plan, subject, grade, term,
      label: `Week ${plan.week}: ${plan.topic}`,
      href: `${basePath}/Term-${term}/Grade-${grade}/Lesson%20Plans/${subjectFolder}Week%20${plan.week}.pdf`
    });
  });
  const catalogue = Object.freeze(plans);
  if (browserWindow) browserWindow.MAY_LESSON_PLANS = catalogue;
  if (typeof module === 'object' && module.exports) module.exports = catalogue;
})(typeof window === 'undefined' ? null : window);
