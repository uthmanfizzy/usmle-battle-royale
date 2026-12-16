'use strict';

const pair = require('../vignettePair');

// Both tracks use the same differential, figures and feedback. Only the
// stems differ, so each track retains its own question IDs and ratings.
module.exports = items => ({
  clinical: pair(items),
  rapid: items.flatMap(item => {
    const others = items.filter(other => other !== item);
    const options = [item, ...others];
    return [
      [item.dx, item.page, item.rapidDx, options.map(o => o.dx),
        '==' + item.contrast + '==', item.take, {
          img: item.img, alt: item.alt, exp: item.exp,
          why: Object.fromEntries(others.map(o => [o.dx, o.contrast])),
        }],
      [item.dx, item.page, item.rapidFinding, options.map(o => o.finding),
        '==' + item.follow + '==', item.take, {
          exp: item.exp,
          why: Object.fromEntries(others.map(o => [o.finding, o.dx + ' — ' + o.follow])),
        }],
    ];
  }),
});
