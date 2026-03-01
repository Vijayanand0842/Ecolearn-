var score=0;

function login(){

window.location="chapters.html";

}


function quizPage(){

window.location="quiz.html";

}


function answer(correct){

if(correct){

score=10;

document.getElementById("result").innerHTML="Correct";

}

else{

score=0;

document.getElementById("result").innerHTML="Wrong";

}

localStorage.setItem("score",score);

}


function taskPage(){

window.location="task.html";

}


window.onload=function(){

if(document.getElementById("score")){

var s=localStorage.getItem("score");

document.getElementById("score").innerHTML=s;


var ctx=document.getElementById('myChart');

new Chart(ctx,{

type:'bar',

data:{

labels:['Quiz Score'],

datasets:[{

data:[s]

}]

}

});

}

}