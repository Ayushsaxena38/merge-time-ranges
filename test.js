const { mergeTimeRanges } = require('./mergeTimeRanges');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];

const threshold = 200;

console.log(JSON.stringify(mergeTimeRanges(ranges, threshold), null, 2));
// Expected output:
// [ [1000, 2000], [2500, 4100], [8000, 9500] ]
