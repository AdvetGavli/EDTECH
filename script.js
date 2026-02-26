document.getElementById("skillForm")?.addEventListener("submit", function(e){

e.preventDefault();

let skills =
document.getElementById("skills").value
.toLowerCase()
.split(",");

let job =
document.getElementById("job").value;


let requiredSkills = [];


/* Job Skill Database */

if(job=="Web Developer"){

requiredSkills =
["html","css","javascript","react"];

}

if(job=="Data Scientist"){

requiredSkills =
["python","machine learning","statistics"];

}

if(job=="Software Engineer"){

requiredSkills =
["java","datastructures","algorithms"];

}

if(job=="AI Engineer"){

requiredSkills =
["python","deep learning","ai"];

}



/* Find Missing Skills */

let missingSkills = [];

requiredSkills.forEach(function(skill){

if(!skills.includes(skill)){

missingSkills.push(skill);

}

});


localStorage.setItem(
"missing",
JSON.stringify(missingSkills)
);


window.location="result.html";

});



/* Show Result */

let resultList =
document.getElementById("resultList");


if(resultList){

let data =
JSON.parse(localStorage.getItem("missing"));

data.forEach(function(skill){

let li =
document.createElement("li");

li.textContent = skill;

resultList.appendChild(li);

});

}
<script>

document.querySelector("form")
.addEventListener("submit",function(e){

e.preventDefault();

window.location="dashboard.html";

});

</script>