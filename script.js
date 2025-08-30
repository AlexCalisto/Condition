const ageInput = document.getElementById("ageInput");
const submitAge = document.getElementById("submitAge");
const resultElement = document.getElementById("resultElement");
let age;

submitAge.onclick = function(){

    age = ageInput.value;
    age = Number(age);

    if(age > 60){  
       // console.log("You are too old to enter this site");
        resultElement.textContent = 'You are too old to enter this site'
    }
    
    else if(age >= 18){
       // console.log("You are old enough to enter this site");
        resultElement.textContent ='You are old enough to enter this site'
    }
    
    else if(age < 0){
       // console.log("Your age can't be below 0");
        resultElement.textContent ='Your age can not be below (0)'
    }
    
    else{
        //console.log("You must be 18+ to enter this site");
        resultElement.textContent ='You must be 18+ to enter this site'
    }
}
  
document.body.style.fontFamily = "sans-serif,";
document.body.style.display = "flex";
document.body.style.alignItems = "center";
document.body.style.justifyContent = "center";
document.body.style.height = "100vh";
document.body.style.margin = "0";
document.body.style.backgroundImage = "url('bg.jpg')";
document.body.style.backdropFilter = "blur(10px)";
document.body.style.backgroundSize = "cover";
document.body.style.backgroundPosition = "center";


document.getElementById("label").style.marginBottom = "50px";
document.getElementById("label").style.color="#35d0ffff";


const container = document.getElementById("container");
container.style.backgroundColor = "#ffffffff";
container.style.padding = "30px";
container.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.19)";
container.style.borderRadius = "10px";
container.style.height="155px";
container.style.border = "1px solid #35d0ffff";


["ageInput"].forEach(id => {
  const input = document.getElementById(id);
  input.style.padding = "10px";
  input.style.width = "250px";
  input.style.marginBottom = "10px";
  input.style.border = "1px solid #35d0ffff";
  input.style.borderRadius = "50px";
});

const button = document.getElementById("submitAge");
button.style.width = "270px";
button.style.padding = "10px";
button.style.backgroundColor = "#35d0ffff";
button.style.color = "white";
button.style.border = "none";
button.style.borderRadius = "50px";
button.style.cursor = "pointer";

button.addEventListener("mouseover", () => {
  button.style.backgroundColor = "#009fcfff";
  button.style.transform = "scale(1.05)";
  button.style.transition = "0.3s";
});

button.addEventListener("mouseout", () => {
  button.style.backgroundColor = "#35d0ffff";
  button.style.transform = "scale(1)";
});

document.getElementById("resultElement").style.color="#008da0ff";
document.getElementById("resultElement").style.padding = "2px 45px";
//document.getElementById("resultElement").style.justifyContent="center";
document.getElementById("resultElement").style.fontSize="12px";
document.getElementById("resultElement").style.fontFamily="sans-serif"