'use strict';

const pair = require('../../vignettePair');

// The diagnostic explanation also distinguishes that option in the other cases.
module.exports = items => pair(items.map(item => ({ ...item, reason: item.contrast })));
