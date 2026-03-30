let btn = document.querySelector('.btn');
let div = document.querySelector('div');

btn.onclick = function() {
    div.classList.toggle('dark-background');
}