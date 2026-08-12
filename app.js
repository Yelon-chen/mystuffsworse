const button = document.querySelector(".massive-a");
let clickCount = 0;

button.addEventListener("click", () => {
  clickCount += 1;
  button.classList.remove("is-clicked");
  void button.offsetWidth;
  button.classList.add("is-clicked");
  button.setAttribute("aria-label", `Massive A button clicked ${clickCount} times`);
});
