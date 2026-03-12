let stars= document.getElementById('stars');
let moon= document.getElementById('moon');
let mountains3= document.getElementById('mountains3');
let mountains4= document.getElementById('mountains4');
let river= document.getElementById('river');
let boat= document.getElementById('boat');
let nouvil = document.querySelector('.nouvil');

window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + "px";
    moon.style.top = value *3+ "px";
    mountains3.style.top = value *1.5+ "px";
    mountains4.style.top = value *1.2 + "px";
    river.style.top = value  + "px";
    boat.style.top = value + "px";
    boat.style.left = value*3 + "px";
    nouvil.style.fontSize = value + "px";
    if(scrollY >= 67){
        nouvil.style.fontSize = 67 + "px";
        nouvil.style.position = "fixed";
        if(scrollY >= 446){
            nouvil.style.display= "none";
        }else{
            nouvil.style.display = "block";
        }
        if(scrollY >= 149){
            document.querySelector('.main').style.background = 'linear-gradient(#3a5f7e, #10001f)'
        }else{
             document.querySelector('.main').style.background = 'linear-gradient(#200016, #10001f)'
        }

    }
}
let menu = document.querySelector(".menu-toggle");
let nav = document.querySelector(".nav-links");

menu.onclick = function(){
  nav.classList.toggle("active");
}


















