let display = document.querySelector("input");
let buttons = document.querySelectorAll("button");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    // console.dir(button);
    let operator = ["%", "÷", "x", "-", "+", "."];
    // console.dir(display)
    if (button.id === "C") {
      display.value = "";
    } else if (button.id === "Back") {
      display.value = display.value.slice(0, -1);
    } else {
      if (
        operator.includes(button.textContent) &&
        operator.includes(display.value.at(-1))
      ) {
        display.value = display.value + "";
      }else if(button.id === "equal"){
        let expression = display.value;
        expression = expression.replaceAll("x", "*");
        expression = expression.replaceAll("÷","/")
        expression = expression.replaceAll("%","/100")
        let result = eval(expression);
        display.value =  result
      } else {
        display.value += button.textContent;
      }
    }
  });
});

