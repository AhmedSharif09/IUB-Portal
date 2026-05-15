
function toggleMenu(btn){

const navLinks =
document.getElementById('navLinks');

navLinks.classList.toggle('active');

btn.innerHTML =
navLinks.classList.contains('active')
? '<i class="fa-solid fa-xmark"></i>'
: '<i class="fa-solid fa-bars"></i>';

}

