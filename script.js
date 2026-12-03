
const screen = document.getElementById("screen");
const screen2 = document.getElementById("screen2");
screen.textContent = "0";
let hasCalculated = false;
let firstNumber = "";
let operator = "";
let secondNumber = "";
let result = "";
const percentBtn = document.getElementById("percentBtn");
const dltBtn = document.getElementById("dltBtn");

function calculate() {
            let num1 = Number(firstNumber);
            let num2 = Number(secondNumber);

                     result = "";
            if (operator === "+") {
               result = num1 + num2;
            } else if (operator === "-") {
               result = num1 - num2;
            } else if (operator === "*") {
               result = num1 * num2;
            } else if (operator === "/") {
               result = num1/num2;
            } 

            firstNumber = String(result);
            secondNumber = "";
            screen2.textContent = firstNumber;
      }
      

let numbers = document.querySelectorAll(".numbers");
numbers.forEach(function(button) {
   button.addEventListener("click", function(){
      
      if (hasCalculated === true) {
         firstNumber = "";
         secondNumber = "";
         operator = "";
         hasCalculated = false;
      }

      if (operator === "") {
         firstNumber += button.textContent;
         screen.textContent = firstNumber;
      } else {
         secondNumber += button.textContent;
         screen.textContent = secondNumber;
      }

   });
});
let operators = document.querySelectorAll(".operators");
operators.forEach(function(button){
   button.addEventListener("click", function(){
         
      if (hasCalculated === true) {
         firstNumber = String(result);
         secondNumber = "";
         hasCalculated = false;
      } else if (secondNumber !== "") {
         calculate();
      }
      operator = button.textContent;
      screen.textContent += button.textContent;
})
});

percentBtn.addEventListener("click", function(){
   if (hasCalculated === true || operator === "") {
      if (firstNumber !== "") {
         firstNumber = String(Number(firstNumber) / 100);
         screen.textContent = firstNumber;
      }
   } else if (secondNumber !== "") {
      secondNumber = String(Number(secondNumber) / 100);
      screen.textContent = secondNumber;
   }
});

dltBtn.addEventListener("click", function(){
   if (hasCalculated === true) {
      return;   // don't edit an answer, use clear instead
   }

   if (operator === "") {
      firstNumber = firstNumber.slice(0, -1);
      screen.textContent = firstNumber || "0";
   } else if (secondNumber !== "") {
      secondNumber = secondNumber.slice(0, -1);
      screen.textContent = secondNumber || "0";
   } else {
      operator = "";
      screen.textContent = firstNumber || "0";
   }
   
});

const equals = document.getElementById("equalsBtn");
equals.addEventListener("click", function(){
   
   if (secondNumber !== "") {
      calculate();
      hasCalculated = true;
   }
   
});

const clearBtn = document.getElementById("clearBtn");
clearBtn.addEventListener("click", function(){
   screen.textContent = "0";
   screen2.textContent = "";
   firstNumber = "";
   operator = "";
   secondNumber = "";
   hasCalculated = false;
})