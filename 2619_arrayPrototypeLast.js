"use strict";
// Leetcode -> Easy -> 2619
Array.prototype.last = function () {
  const lastIdx = this.length - 1;
  return lastIdx === -1 ? -1 : this[this.length - 1];
};

console.log([null, {}, 3].last());
console.log([].last());
