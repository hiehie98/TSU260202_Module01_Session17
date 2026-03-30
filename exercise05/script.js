let form = document.querySelector('form');

form.addEventListener("submit", function(event){
    let emailValue = form.email.value;
    let passwordValue = form.password.value;

    if(emailValue != 'huanrose@gmail.com' || passwordValue != '123456'){
        alert('Đăng nhập thất bại');
    } else {
        alert('Đăng nhập thành công');
    }
});