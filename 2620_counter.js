"use strict";
// Leetcode -> Easy -> 2620
function createCounter(n) {
  return function () {
    return n++;
  };
}

const countFrom5 = createCounter(5);
console.log(countFrom5());
console.log(countFrom5());
console.log(countFrom5());
