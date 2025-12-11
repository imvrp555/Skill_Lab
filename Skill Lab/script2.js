let a=23;
let b=42;
console.log('a is '+a);
console.log('b is '+b);
console.log('add '+(a+b));
console.log('sub '+(a-b));
console.log('div '+(a/b));
console.log('product '+(a*b));
console.log('remainder '+(a%b));
let h1=document.querySelector('h1');
let p=document.querySelector('p');
h1.innerHTML='<p>this is a heading(changed)</p>'; 
p.style.color='red';
p.style.fontSize='20px';

let c = document.querySelector("button");
c.addEventListener("click", function(){
    c.style.color= "white" ;
    c.style.backgroundColor = "black";
    h1.innerHTML = "hello";
})