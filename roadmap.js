
function loadProgress(){

let skills=["html","css","js","node"];

let completed=0;

skills.forEach(function(skill){

if(localStorage.getItem(skill)=="done"){

document.getElementById(skill+"Status").innerHTML="Completed ✅";

completed++;

}

else{

document.getElementById(skill+"Status").innerHTML="Not Completed ❌";

}

});


let percent=(completed/skills.length)*100;

document.getElementById("progressBar").style.width=percent+"%";

document.getElementById("progressText").innerHTML=percent+"% Completed";

}

loadProgress();