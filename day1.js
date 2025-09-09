const passwordInput = document.getElementById("password");
const uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase="abcdefghijklmnopqrstuvwxyz";
const numbers="0123456789";
const symbols="!@#$%^&*()_+~`|}{[]:;?><,./-=";
const all=uppercase+lowercase+numbers+symbols;
function generatePassword(){
    let password="";
    password+=uppercase[Math.floor(Math.random()*uppercase.length)];
    password+=lowercase[Math.floor(Math.random()*lowercase.length)];
    password+=numbers[Math.floor(Math.random()*numbers.length)];
    password+=symbols[Math.floor(Math.random()*symbols.length)];
    while(password.length<8){
        password+=all[Math.floor(Math.random()*all.length)];
    }
    passwordInput.value=password;
}
function copyPassword(){
    passwordInput.select();
    passwordInput.setSelectionRange(0,99999);
    document.execCommand("copy");
    alert("Password copied to clipboard!");
}
