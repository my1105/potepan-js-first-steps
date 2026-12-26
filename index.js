// ① 1 〜 10 を順に表示する
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// ② 1 〜 10 の合計を計算する
let total = 0;
for (let i = 1; i <= 10; i++) {
  total += i;
}
console.log(total);

// ③ 偶数だけ表示する
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}