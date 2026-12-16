'use strict';

// Each differential has five alternatives. A second independent case asks for a
// supporting finding, so "Ask me again" changes both the patient and the task.
// Store the explanation with its alternative to keep them paired on shuffle.
module.exports = function pair(cases) {
  return cases.flatMap(item => {
    const options = [item, ...cases.filter(other => other !== item)];
    const common = {
      c: item.key, topic: item.dx, page: item.page, exp: item.exp, take: item.take,
    };
    return [
      {
        ...common, stem: item.first, img: item.img, alt: item.alt,
        options: options.map(o => o.dx),
        why: options.slice(1).map(o => o.contrast),
        clue: item.clue, reason: item.reason,
      },
      {
        ...common, stem: item.second,
        options: options.map(o => o.finding),
        why: options.slice(1).map(o => o.dx + ' — ' + o.contrast),
        clue: item.link, reason: item.follow,
      },
    ];
  });
};
