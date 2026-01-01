// INSERT ELEMENT
let btn = document.createElement("button");
btn.innerText = "click me";
console.log(btn);

let div = document.querySelector("div");
div.append(btn);

let div1 = document.querySelector("div");
div.prepend(btn);

