// DOM vs Virtual DOM 
// DOM = Application of DOM is not directly associated with JS
// DOM - Browser - General - IN Every Language
// Document - Object - Model 
// Document = Browser Representation - HTML representation (document)
// Object = Accessisibly -> Object
// Model - 

// HTML
// |
// Body || Head
// |        |
        //   meta data
// elements


// Model  - Tree
// Main three nodes in tree

// 1) HTML
// 2) Head 
// 3) Body


// --------------------------------------------------------------------
// Fundamentals Webpage Nodes
// 1) Text
// 2) Element 
// 3) Comment


// Window 







// console.log("Hello");
// window.console.log("Hello");
// console.log(document);
// console.dir(document);


// document.body;
// document.head;
// document.body.firstChild;
// document.body.lastChild;
// document.firstChild;
// document.head.firstChild;
// document.documentElement;
// document.body;
// document.body.childNodes;
// document.body.previousSibling;
// document.body.previousElementSibling;
// document.body.nextSibling;
// document.body.nextElementSibling;
// document.body.firstElementChild;
// document.body.lastElementChild;
// document.parentElement

// Searching the DOM

// getElementById = get Element by ID
// const heading = document.getElementById("head1");
// console.log(heading);

// getElementsByClass
// const paragraph = document.getElementsByClass("para1");
// console.log(paragraph);

// getElementsByTagName
// const element = document.getElementsByTagName("h1");
// console.log(element);

// getElementByName
// const element = document.getElementsByName("email");
// console.log(element);


// QuerySelector - first matching element
// const heading = document.querySelector("#head1");
// console.log(heading);

// QuerySelectorAll - All matching element in nodelist
const heading = document.querySelectorAll("#head1");
console.log(heading);