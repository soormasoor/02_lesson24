function filter(arr = [], callbackFn) {
  const filteredArr = [];
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    if (callbackFn(value, i)) {
      filteredArr.push(value);
    }
  }
  return filteredArr;
}
