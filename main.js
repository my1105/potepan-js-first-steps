// 問題 1：四則演算の余りを返す関数
function mod(a, b) {
  return a % b;
}

console.log("--- 問題 1 ---");
console.log(mod(10, 3));
console.log(mod(20, 6));
console.log(mod(15, 5));

// 問題 2：偶数か奇数かを返す関数
function evenOrOdd(n) {
  if (n % 2 === 0) {
    return "偶数";
  }
  return "奇数";
}

console.log("--- 問題 2 ---");
console.log(evenOrOdd(4));
console.log(evenOrOdd(7));
console.log(evenOrOdd(0));

// 問題 3：1 〜 n までの合計を返す関数
function sum(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}

console.log("--- 問題 3 ---");
console.log(sum(10));
console.log(sum(100));
console.log(sum(1));

// 問題 4：1 〜 n の中の偶数だけを足す
function sumEven(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      total += i;
    }
  }
  return total;
}

console.log("--- 問題 4 ---");
console.log(sumEven(10));
console.log(sumEven(5));

// 問題 5：FizzBuzz
function fizzbuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

console.log("--- 問題 5 ---");
fizzbuzz(15);

// 問題 6：配列の最大値を返す関数
function findMax(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
}

console.log("--- 問題 6 ---");
console.log(findMax([3, 7, 1, 9, 4]));
console.log(findMax([100, 50, 200, 25]));

// もう少し練習：for 文を手で追う
let total = 0;
for (let i = 1; i <= 5; i++) {
  total += i * 2;
}
console.log("--- for 追跡練習 ---");
console.log(total);