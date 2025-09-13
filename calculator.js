const buttonValues = [
    "AC", "+/-", "%", "÷",
    "7", "8", "9", "x",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "="
];


//Array of button values for the calculator

const rightSymbols = ["÷", "x", "-", "+", "="];
const topSymbols = ["AC", "+/-", "%"];

//Symbols that are right-aligned and top-aligned on the calculator

const display = document.getElementById("display");



let A = 0;
let operator = null;
let B = null;

function clearAll(){
    A = 0;
    operator = null;
    B = null;

}

for(let i = 0; i < buttonValues.length; i++){

    let value = buttonValues[i];
    let button = document.createElement("button");
    button.innerText = value; // Takes the symbol
    
    if (value == "0") {
        button.style.width = "200px";
        button.style.gridColumn = "span 2";
    }
    if(rightSymbols.includes(value)){
        button.style.backgroundColor = "#FF9500";
    }
    else if(topSymbols.includes(value)){
        button.style.backgroundColor = "#D4D4D4";
        button.style.color = "black";
    }



    button.addEventListener("click", function() {
        if (rightSymbols.includes(value)) {
            if(value == "="){
                if(A != null){
                    B = display.value;
                    let numA = Number(A);
                    let numB = Number(B);

                    if(operator == "+"){
                        display.value = numA + numB;
                    }
                    else if(operator == "-"){
                        display.value = numA - numB;
                    }
                    else if(operator == "x"){
                        display.value = numA * numB;
                    }

                    else if(operator == "%"){
                        display.value = numA % numB;
                    }
                    
                    clearAll();

                }

            }
            else{
                operator = value;
                A = display.value;
                display.value = "";
            }


        }   


        else if (topSymbols.includes(value)) {

            if(value == "AC"){
                clearAll();
                display.value = "";

            }

            else if(value == "+/-"){
                if(display.value != "0" && display.value != ""){
                    if(display.value[0] == "-"){
                        display.value = display.value.slice(1);
                    }
                    else{
                        display.value = "-" + display.value;
                    }
                }
            }

            else if(value == "%"){
                display.value = Number(display.value)/100; 
            }
        }



        else {

            if(value == "."){
                if (display.value != "" && !display.value.includes(value)){
                    display.value += value;
                }

                
            }
            else if(display.value == "0"){
                display.value = value;

            }
            else{
                display.value += value;
            }
        }        


    });


    // it add the button to the calculator
    document.getElementById("buttons").appendChild(button);

}

