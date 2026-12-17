var findKthPositive = function (arr, k) {
  let num = 1;
  let i = 0;

  while (true) {
    if (arr[i] === num) {
      i++;
    } else {
      k--;
      if (k === 0) return num;
    }
    num++;
  }
};
