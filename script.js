const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "C") {
      display.value = "";
    } 
    else if (btn.textContent === "⌫") {
      display.value = display.value.slice(0, -1);
    } 
    else if (btn.textContent === "=") {
      try {
        display.value = eval(display.value.replace("×", "*").replace("÷", "/"));
      } catch {
        display.value = "Error";
      }
    } 
    else {
      display.value += btn.textContent;
    }
  });
});
