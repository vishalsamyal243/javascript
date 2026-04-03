//1. Ways to print in JavaScript
//console.log("Hello World")
//alert("me")
// document.write("This is document write")

//2. Javascript console API(Application Programming Interface)
// console.log("Hello World", 4 + 6, "Another log")
// console.warn("This is warning")
// console.error("This is an error")

//3. JavaScript Variables

var number1 = 34;
var number2 = 56;
// console.log(number1 + number2);

//4. JavaScript Datatypes

//Numbers
var num1 = 455;
var num2 = 56.76;

//String
var str1 = "This is a String";
var str2 = "This is also  a String";

//Objects

var marks = {
    ravi: 35,
    shubham: 78,
    harry: 99.97
}
// console.log(marks);


//Boolean

var a = true;
var b = false;
// console.log(a,b);

//Undefined

// var und = undefined;
var und;
// console.log(und)

//Null

var n = null;
// console.log(n)

//Array

var arr = [1, 2, 3, "Vishal", 4, 5];
// console.log(arr);

//Opeartors
//Arithematic Opeartor

var a = 34;
var b = 55;
// console.log("The value of a+b is: ", a+b);
// console.log("The value of a-b is: ", a-b);
// console.log("The value of a/b is: ", a/b);
// console.log("The value of a*b is: ", a*b);

//Assignment Operator

var c = b;
// c += 2; c = c+2
// c /= 2;
// console.log(c);

//Comparison Operator

var x = 34;
var y = 56;
// console.log(x==y);
// console.log(x>=y);
// console.log(x<=y);
// console.log(x>y);
// console.log(x<y);

//Logical Operators

//Logical AND
// console.log(true && true);
// console.log(true && false);
// console.log(false && false);

//Logical OR
// console.log(true || true);
// console.log(true || false);
// console.log(false || false);

//Logical NOT

// console.log(!false);
// console.log(!true);

//Function in JavaScript
function avg(a, b) {
    return (a + b) / 2;
}
//DRY = Do not repeat yourself
c1 = avg(4, 6);
c2 = avg(14, 16);
// console.log(c1, c2); 

//conditionals in JavaScript

var age = 41;
//Single if statement
// if(age > 18){
//     console.log("You can Drink rasna water");
// }
//If - else statement
// if(age > 18){
//     console.log("You can Drink rasna water");
// }
// else{
//     console.log("You can't drink rasna water");
// }

//if - else Ladder
/*
age = 25;
if(age > 32){
    console.log("You are not a kid");
}
else if(age > 26){
    console.log('Bachhe nahi rahe');
}
else if(age > 22){
    console.log('Yes Bachhe nahi rahe');
}
else if(age > 18){
    console.log('18 Bachhe nahi rahe');
}
else{
    console.log("Bachee rahe");
}
console.log("End of Ladder");
*/

//For loop
var arr = [1, 2, 3, 4, 5, 6, 7];
// console.log(arr);
// for(var i =0; i<arr.length; i++){
//     console.log(arr[i]);
// }

//for each

// arr.forEach(function (element) {
//     console.log(element);
// })

//While loop

// const ac = 0;
// ac++;
//ac = ac + 1;
 let j = 10;
// while(j<arr.length){
//     console.log(arr[j])
//     j++;
// }

//do while loop

// do{
//     console.log(arr[j]);
//     j++;
// }while(j<arr.length);

//break statement

// for(var i =0; i<arr.length; i++){
//     if(i == 2){
//         break;
//     }
//     console.log(arr[i]);
// }

//continue statement

// for(var i =0; i<arr.length; i++){
//     if(i == 2){
//         continue;
//     }
//     console.log(arr[i]);
// }

//Array Methods

let myArr = ["Fan", "Camera", 34, null, true];
// console.log(myArr.length);
// myArr.pop();
// console.log(myArr);
// myArr.push("Vishal");
// console.log(myArr);
// myArr.shift();
// console.log(myArr);
// console.log(myArr.unshift("Vishal"));
// const newLen = myArr.unshift("Vishal")
// console.log(newLen);
// console.log(myArr);
// let string = myArr.toString();
// console.log(string);
// myArr.sort();
// console.log(myArr);
// console.log(myArr.at(3));
// console.log(myArr.join("-"));
//  delete myArr[1];
//  console.log(myArr);

//String Methods in JavaScript

let myString = "Vishal is an an an good good engineer";
// console.log(myString.length);
// console.log(myString.indexOf("an"));
// console.log(myString.lastIndexOf("an"));

// console.log(myString.slice(1,4));
// d = myString.replace("Vishal", "Yuvraj");
// d = d.replace("good", "bad");
// console.log(d, myString);

//Date in js

// myDate = new Date();
// console.log(myDate.getTime());
// console.log(myDate.getFullYear());
// console.log(myDate.getDay());
// console.log(myDate.getMinutes());
// console.log(myDate.getHours());

//DOM Manipulation (Document Object Model)

let elem = document.getElementById('click');
// console.log(elem);

let elem1 = document.getElementsByClassName("container");
// console.log(elem1);
// elem1[0].style.background = "yellow";
elem1[0].classList.add("bg-primary");
elem1[0].classList.remove("text-success");
// console.log(elem.innerHTML);
// console.log(elem.innerText);

// console.log(elem1[0].innerHTML);
// console.log(elem1[0].innerText);
// tn = document.getElementsByTagName('div');
// console.log(tn);
// createdElement = document.createElement('p');
// createdElement.innerText = "This is a created Para";
// tn[0].appendChild(createdElement);
// createdElement2 = document.createElement('p');
// createdElement2.innerText = "This is a created bold";
// tn[0].replaceChild(createdElement2, createdElement);
//remove Child(element) -> removes an element 

//Selecting using Query

// sel = document.querySelector('.container');
// console.log(sel);
// sel = document.querySelectorAll('.container');
// console.log(sel);

//Events

// function clicked(){
//     console.log("Button was clicked");
// }

// window.onload = function(){
//     console.log("Document was loaded");
// }

// firstContainer.addEventListener('click', function(){
//     document.querySelectorAll('.container')[1].innerHTML = "<b> We have clicked</b>";
//     console.log("clicked on container");
// })

// firstContainer.addEventListener('click', function(){
//     console.log("clicked on container")
// })

// firstContainer.addEventListener('mouseover', function(){
//     console.log("mouse on container")
// })

// firstContainer.addEventListener('mouseout', function(){
//     console.log("clicked on container")
// })

// let prevHTML = document.querySelectorAll('.container')[1].innerHTML;
// firstContainer.addEventListener('mouseup', function(){
//     document.querySelectorAll('.container')[1].innerHTML = prevHTML;
//     console.log("Mouse up clicked on container")
// })

// firstContainer.addEventListener('mousedown', function(){
//     document.querySelectorAll('.container')[1].innerHTML = "<b> We have clicked</b>";
//     console.log("Mousedown clicked on container")
// })

//Arrow Function

summ = (a,b)=>{
    return a+b;
}
logKaro = ()=>{
    document.querySelectorAll('.container')[1].innerHTML = "<b> Set timeout fired</b>";
    // console.log("I am your log");
}

//SetTimeout and setinterval

// clr = setTimeout(logKaro, 5000);  
// clr = setInterval(logKaro, 2000);
//use clearInterval(clr)/clearTimeout(clr) to cancel setInterval and setTimeout

//JavaScript Local Storage

// localStorage.setItem('name', 'vishal');
// localStorage.getItem('name');
// localStorage.removeItem('name');
// localStorage.clear();

//json

// obj = {name: "vishal", length: 1, a: {this: "that"}}
// jso = JSON.stringify(obj);
// console.log(typeof jso);
// console.log(jso);
// parsed = JSON.parse(`{"name":"vishal","length":1,"a":{"this":"that"}}`)
// console.log(parsed);

//Backticks - Template literals

a = 34;
console.log(`This is my ${a}`);