// let a = 10;
// let b = 15;
// let c = 20;
// let largest=Math.max(a,b,c);
// console.log(largest);

let a = 10;
let b = 15;
let c = 20;
let largest;
if(a>=b && a>=c){
    largest=a;
}else if(b>=c && b>=a){
    largest=b;
}else{
    largest=c;
}
console.log(largest);