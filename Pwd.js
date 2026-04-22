let password = document.getElementById("password");
let show = document.getElementById("show");

show.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text"; 
    show.className = "fa-solid fa-eye-slash";
  } else {
    password.type = "password"; // 
    show.className = "fa-solid   fa-eye";
  }
});

let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowercase = "abcdefghijklmnopqrstuvwxyz";
let numbers = "1234567890";
let symbols = "`~@#$%^&*()_+-=<>,.?/{}[]|";
const all = uppercase + lowercase + numbers+symbols;
let length =12;

function createPassword(){
  let p="";
  p += uppercase[Math.floor(Math.random() *uppercase.length)];
  p += lowercase[Math.floor(Math.random()*lowercase.length)];
  p += numbers[Math.floor(Math.random() *numbers.length)];
  p += symbols[Math.floor(Math.random() * symbols.length)];
  console.log(p)

  while(length > p.length ){
    p += all[Math.floor(Math.random() * all.length)]

  }
  password.value =p;
}
let button = document.getElementsByTagName("button")[0];
button.addEventListener("click", () => {
  createPassword();
  // let p = "";
  // for (let i = 0; i < 12; i++) {
  //   p += Math.floor(Math.random() * 10);
  // }
  // password.value = p;
});