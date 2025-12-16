console.log("javascript is running---->");

// js is case sensitive
// best practice is Camel case

// let myArr = [1, 2, 3,5];
// console.log(myArr);                undefined milega

// console.log ("hasan".toLowerCase()) == "Hasan".toLowerCase();

// let myName = "Hasan";
// console.log(myName[1]);

// let randomPara = ` dolorLorem ipsum $ dolor sit amet $consectetur $adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.`;

// console.log(randomPara.replace("Lorem", "HELLO"));
// console.log(randomPara.replaceAll("Lorem", "HELLO"));

//  console.log(randomPara.replace(/dolor/g, "Pakistan Rupees"));   /*g ka matlab global hoga yani sari jagah replace karega/*/

 
//  console.log(Math.round(Math.random()));
//              Math.floor     niche krdega
//              Math.ceil      upar krdega
let colorsArr = ["red", "green", "blue", "yellow", "pink", "purple", "orange"];
function changeColor() {
    document.body.style.backgroundColor = colorsArr[Math.floor(Math.random() * colorsArr.length)];}


// var currentDate = new Date();
// console.log(currentDate);    

// console.log(currentDate.getTime);    




var day = "wed";

switch (day) {
    case "Tue":
        console.log("class hai --->");
        break;
    case "Sun":
        console.log("off hai --->");
        break
    default:
        console.log("aj jummah hai --->");}