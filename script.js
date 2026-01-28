let input=document.getElementById("string");
let result = document.getElementById("result");
function getLength(){
    result.value=input.value.length;
}
function replaceText(){
    let oldchar=prompt("Enter the old charcter to be replaced:");
    let newchar=prompt("Enter new character:");
    result.value=input.value.replace(oldchar,newchar);
}
function getIndexOf(){
    let char=prompt("Enter character:")
    result.value=input.value.indexOf(char);
}
function checkStartWith(){
    let letter=prompt("Enter the character:")
    result.value=input.value.startsWith(letter);
}
function checkEndWith(){
    let letter1=prompt("Enter the character:")
    result.value=input.value.endsWith(letter1);
}
function convertUpper(){
    result.value=input.value.toUpperCase();
}
function convertLower(){
    result.value=input.value.toLowerCase();
}
function searchText(){
    let search=prompt("Enter value to search:");
    result.value=input.value.search(search);
}
function concatText(){
    let add=prompt("Enter value to add:");
    result.value=input.value.concat(add);
}
function trimText(){
    result.value=input.value.trim();
}
function sliceText(){
    let start=prompt("Enter start index:");
    let End=prompt("Enter  End index:");
    result.value=input.value.slice(start,End);
}