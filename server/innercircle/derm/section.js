'use strict';

const pair = require('../vignettePair');

// One short retrieval prompt and two independent clinical cases per diagnosis.
// Share the differential and its option notes to keep both tracks consistent.
module.exports = items => ({
  rapid: items.map(item => {
    const others = items.filter(o => o !== item);
    const options = [item.dx, ...others.map(o => o.dx)];
    const why = Object.fromEntries(others.map(o => [o.dx, o.contrast]));
    return [item.dx, item.page, item.rapid, options, '==' + item.contrast + '==', item.take,
      { exp: item.exp, why }];
  }),
  clinical: pair(items.map(item => ({ ...item, reason: item.contrast }))),
});
