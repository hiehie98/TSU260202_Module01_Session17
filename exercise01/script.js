let hideText = document.querySelector('.hide');
let showText = document.querySelector('.show');

let h1 = document.querySelector('h1');

hideText.onclick = function() {
    h1.style.display = "none";
}

showText.onclick = function() {
    h1.style.display = "block";
}