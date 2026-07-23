let display = document.getElementById("display");

let history = JSON.parse(localStorage.getItem("history")) || [];
let saved = JSON.parse(localStorage.getItem("saved")) || [];


// =====================
// CALCULATOR
// =====================

function addValue(value){
    display.value += value;
}


function clearDisplay(){
    display.value = "";
}


function deleteLast(){
    display.value = display.value.slice(0,-1);
}


function calculate(){

    try{

        let result = eval(display.value);

        history.push(display.value + " = " + result);

        localStorage.setItem("history",JSON.stringify(history));

        display.value = result;

    }

    catch{

        display.value = "Error";

    }

}


// =====================
// SAVE
// =====================

function saveResult(){

    if(display.value !== ""){

        saved.push(display.value);

        localStorage.setItem("saved",JSON.stringify(saved));

        alert("Saved!");

    }

}


// =====================
// HISTORY
// =====================

function openHistory(){

    document.getElementById("historyPage").style.display="block";

    let list=document.getElementById("historyList");

    list.innerHTML="";

    history.forEach(item=>{

        list.innerHTML += item+"<br>";

    });

}


function openSaved(){

    document.getElementById("savedPage").style.display="block";

    let list=document.getElementById("savedList");

    list.innerHTML="";

    saved.forEach(item=>{

        list.innerHTML += item+"<br>";

    });

}


// =====================
// CLOSE WINDOWS
// =====================

function closePages(){

    document.querySelectorAll(
    "#features,#historyPage,#savedPage,#converter,#aboutPage,#themePage"
    )
    .forEach(page=>{

        page.style.display="none";

    });

}


// =====================
// FEATURES
// =====================

function openFeatures(){

    document.getElementById("features").style.display="block";

}


// =====================
// CONVERTER
// =====================

function openConverter(){

    document.getElementById("converter").style.display="block";

}


function convert(){

    let value =
    Number(document.getElementById("tempInput").value);

    let type =
    document.getElementById("conversionType").value;


    let answer;


    if(type==="CtoF"){

        answer=(value*9/5)+32;

    }

    else{

        answer=(value-32)*5/9;

    }


    alert("Result: "+answer);

}


// =====================
// ABOUT
// =====================

function openAbout(){

    document.getElementById("aboutPage").style.display="block";

}


// =====================
// THEMES
// =====================

function openTheme(){

    document.getElementById("themePage").style.display="block";

}


function marvellousTheme(){

    document.body.className="marvellous";

}


function sakuraTheme(){

    document.body.className="sakura";

}


function galaxyTheme(){

    document.body.className="galaxy";

}


function defaultTheme(){

    document.body.className="";

}