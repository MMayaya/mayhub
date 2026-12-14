/* Shared lesson-plan labels for the home page and the universal search builder.
 * Topics checked against the uploaded PDFs. Geography Week 3's repeated heading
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
      description: 'Uses and interpretation of satellite images, including water, vegetation, land use and clouds.' }
  ].map(plan => Object.freeze({
    subject: 'Social Sciences',
    grade: 8,
    term: 1,
    ...plan,
    label: `Week ${plan.week}: ${plan.topic}`,
    href: `Social-Sciences/Term-1/Grade-8/Lesson%20Plans/${plan.subjectArea}/Week%20${plan.week}.pdf`
  }));
  const catalogue = Object.freeze(plans);
  if (browserWindow) browserWindow.MAY_LESSON_PLANS = catalogue;
  if (typeof module === 'object' && module.exports) module.exports = catalogue;
})(typeof window === 'undefined' ? null : window);
