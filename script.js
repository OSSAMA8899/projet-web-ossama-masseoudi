// Message de bienvenue
window.onload = function(){
alert("Bienvenue dans le site des Savants Musulmans");
};


// Dark Mode
function darkMode(){
document.body.classList.toggle("dark-mode");
}


// Bouton retour en haut
window.onscroll = function(){

let btn = document.getElementById("topBtn");

if(btn){

if(document.documentElement.scrollTop > 300){
btn.style.display = "block";
}

else{
btn.style.display = "none";
}

}

};function darkMode(){
document.body.classList.toggle("dark-mode");
}