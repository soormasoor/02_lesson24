"use strict";
// Leetcode -> Easy -> 2629
function compose(functions) {
  return function (x) {
    let result = x;
    for (let i = functions.length - 1; i >= 0; i--) {
      result = functions[i](result);
    }
    return result;
  };
}

const compFn1 = compose([(x) => x + 1, (x) => x * x, (x) => 2 * x]);

console.log(compFn1(4));
