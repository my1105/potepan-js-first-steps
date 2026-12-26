let count = 0;

const btn = document.getElementById("myBtn");
const countEl = document.getElementById("count");

btn.addEventListener("click", () => {
  count++;
  countEl.textContent = count;
});