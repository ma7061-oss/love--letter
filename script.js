// الباسورد

function unlock(){

  let pass =
  document.getElementById("password").value;

  if(pass == "love"){

    window.location.href =
    "love.html";

  }

  else{

    alert("Wrong Password 💔");

  }
function playMusic(){
  document.getElementById("song").play();
}
}
// القلوب المتحركة

for(let i = 0; i < 30; i++){

  let heart =
  document.createElement("div");

  heart.innerHTML = "❤️";

  heart.classList.add("heart");

  heart.style.left =
  Math.random() * 100 + "vw";

  heart.style.fontSize =
  Math.random() * 20 + 15 + "px";

  heart.style.animationDuration =
  Math.random() * 3 + 3 + "s";

  document.body.appendChild(heart);

}