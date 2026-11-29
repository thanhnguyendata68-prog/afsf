// DOM Nagigation = The process of navigation through the structure of an HTML document using Js

// .firstElementChild
// .lastElementChild
// .nextElementSibling 
// .previousElementSibling
// .parentElement
// .children

// ---------- firstElementChild ----------
// const element = document.getElementById("vegetables");
// const firstChild = element.firstElementChild;
// firstChild.style.backgroundColor = "red";

// const ulElements = document.querySelectorAll("ul");

// ulElements.forEach(ulElement => {
//   const firstChild = ulElement.firstElementChild;
//   firstChild.style.backgroundColor = "yellow";
// });



//---------- lastElementChild ----------
const element = document.getElementById("desserts");
const lastChild = element.lastElementChild;
lastChild.style.backgroundColor = "blue";

const ulElements = document.querySelectorAll("ul");

ulElements.forEach(ulElement => {
  const lastChild = ulElement.lastElementChild;
  lastChild.style.backgroundColor = "green";
})

// ---------- nextElementSibling  ----------
// const element = document.getElementById("ice cream");
// const nextSibling = element.nextElementSibling;
// nextSibling.style.backgroundColor = "orange";


// ---------- previousElementSibling  ----------
// const element = document.getElementById("cake");
// const previousSibling = element.previousElementSibling;
// previousSibling.style.backgroundColor = "pink";

// ---------- parentElement  ----------
// const element = document.getElementById("carrot");
// const parentElement = element.parentElement;
// parentElement.style.backgroundColor = "lightblue";


// // ---------- children  ----------
// const element = document.getElementById("desserts");
// const children = element.children;

// // Array.from(children).forEach(child => {
// //   child.style.backgroundColor = "lightgreen";
// // })

// children[0].style.backgroundColor = "lightgreen";
// children[1].style.backgroundColor = "lightgreen";
// children[2].style.backgroundColor = "lightgreen";