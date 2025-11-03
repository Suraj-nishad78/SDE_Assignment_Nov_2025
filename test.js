import * as module from "./my-module.js";

const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500],
];
const threshold1 = 200;
console.log(module.mergeTimeRanges(ranges1, threshold1));
// Expected: [ [1000, 2000], [2500, 4100], [8000, 9500] ]

const ranges2 = [
  [0, 10],
  [15, 20],
  [25, 30],
];
const threshold2 = 4;
console.log(module.mergeTimeRanges(ranges2, threshold2));
// Expected: [ [0, 10], [15, 20], [25, 30] ]

const ranges3 = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35],
];
const threshold3 = 3;
console.log(module.mergeTimeRanges(ranges3, threshold3));
// Expected: [ [0, 35] ]
