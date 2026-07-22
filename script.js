// ===============================
// CalcX Pro - Part 1
// Calculator Logic
// ===============================

const display = document.getElementById("display");

const buttons = document.querySelectorAll(".buttons button");

let history = [];
let savedValues = [];

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        switch(value){

            case "C":

                display.value = "";
                break;

            case "⌫":

                display.value = display.value.slice(0,-1);
                break;

            case "=":

                calculate();
                break;

            case "%":

                percentage();
                break;

            case "×":

                display.value += "*";
                break;

            case "÷":

                display.value += "/";
                break;

            case "⭐":

                saveCurrentValue();
                break;

            case "⚙️":

                openFeatures();
                break;

            default:

                display.value += value;

        }

    });

});

function calculate(){

    try{

        const expression = display.value;

        const answer = eval(expression);

        history.push(expression + " = " + answer);

        display.value = answer;

    }

    catch{

        display.value = "Error";

    }

}

function percentage(){

    try{

        display.value = eval(display.value)/100;

    }

    catch{

        display.value = "Error";

    }

}

function saveCurrentValue(){

    if(display.value !== ""){

        savedValues.push(display.value);

        alert("⭐ Value Saved!");

    }

}// ===============================
// CalcX Pro - Part 2
// Features Menu
// ===============================

const calculator = document.querySelector(".calculator");

const features = document.getElementById("features");
const historyPage = document.getElementById("historyPage");
const savedPage = document.getElementById("savedPage");
const converter = document.getElementById("converter");
const aboutPage = document.getElementById("aboutPage");

function hideAllPages(){

    calculator.style.display = "none";
    features.style.display = "none";
    historyPage.style.display = "none";
    savedPage.style.display = "none";
    converter.style.display = "none";
    aboutPage.style.display = "none";

}

function openFeatures(){

    hideAllPages();

    features.style.display = "block";

}

document.getElementById("backBtn").onclick = function(){

    hideAllPages();

    calculator.style.display = "block";

};

document.querySelectorAll(".backHome").forEach(button=>{

    button.onclick=function(){

        hideAllPages();

        calculator.style.display="block";

    };

});

document.getElementById("historyBtn").onclick=function(){

    hideAllPages();

    historyPage.style.display="block";

    const historyList=document.getElementById("historyList");

    if(history.length===0){

        historyList.innerHTML="No history yet.";

    }

    else{

        historyList.innerHTML=history.join("<br>");

    }

};

document.getElementById("savedBtn").onclick=function(){

    hideAllPages();

    savedPage.style.display="block";

    const savedList=document.getElementById("savedList");

    if(savedValues.length===0){

        savedList.innerHTML="No saved values.";

    }

    else{

        savedList.innerHTML=savedValues.join("<br>");

    }

};

document.getElementById("aboutBtn").onclick=function(){

    hideAllPages();

    aboutPage.style.display="block";

};

document.getElementById("tempBtn").onclick=function(){

    hideAllPages();

    converter.style.display="block";

}; // ===============================
// CalcX Pro - Part 3
// Temperature Converter
// ===============================

function convertTemp(){

    const temp = Number(document.getElementById("tempInput").value);

    const type = document.getElementById("conversionType").value;

    let answer;

    if(type === "ctof"){

        answer = (temp * 9 / 5) + 32;

        document.getElementById("result").innerHTML =
        answer.toFixed(2) + " °F";

    }

    else{

        answer = (temp - 32) * 5 / 9;

        document.getElementById("result").innerHTML =
        answer.toFixed(2) + " °C";

    }

}

// ===============================
// Keyboard Support
// ===============================

document.addEventListener("keydown", function(event){

    const key = event.key;

    if("0123456789+-*/.".includes(key)){

        display.value += key;

    }

    else if(key === "Enter"){

        calculate();

    }

    else if(key === "Backspace"){

        display.value = display.value.slice(0,-1);

    }

    else if(key === "Escape"){

        display.value = "";

    }

});

// ===============================
// Startup
// ===============================

hideAllPages();

calculator.style.display = "block";

console.log("CalcX Pro Loaded Successfully!");