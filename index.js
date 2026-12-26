// ① 2 つの数の余りを返す関数
function mod(a, b) {
  return a % b;
}

console.log(mod(10, 3));
console.log(mod(20, 6));

// ② 偶数かどうかを判定する関数
function isEven(n) {
  return n % 2 === 0;
}

console.log(isEven(4));
console.log(isEven(7));

// ③ 1 〜 n までの合計を返す関数
function sum(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}

console.log(sum(10));
console.log(sum(100));