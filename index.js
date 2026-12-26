// ① 余り（剰余）の理解
console.log(10 % 3);
console.log(20 % 5);
console.log(7 % 2);

// ② 偶数判定の定番パターン
let num = 8;
console.log(num % 2);
console.log(num % 2 === 0);

// ③ 加算代入で積み上げる
let total = 0;
total += 5;
total += 10;
total += 3;
console.log(total);

// ④ 比較と論理を組み合わせる
let age = 18;
let hasLicense = true;

console.log(age >= 18 && hasLicense);
console.log(age < 18 || !hasLicense);