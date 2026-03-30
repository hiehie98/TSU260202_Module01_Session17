let btn = document.querySelector('.btn');
let message = document.querySelector('.modal-message');
let close = document.querySelector('.close');

btn.onclick = function() {
    message.style.display = "flex";
}

close.onclick = function() {
    message.style.display = "none";
}