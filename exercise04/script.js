let container = document.querySelector('.container');
let color = document.querySelectorAll('.box');

color.forEach((el) => {
    el.onmouseover = function() {
        container.style.backgroundColor = el.getAttribute('id');
    };
});