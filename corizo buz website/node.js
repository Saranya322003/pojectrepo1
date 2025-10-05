const form =document.getElementById("item-form");
const itemInput =document.getElementById("item-input");
 
const itemlist =document.getElementById("item-list");
 
const clear=document.getElementById("clear");
 
const filter=document.getElementById("filter");

function addItem(event){
    event.preventDefault()
    console.log("hello");
}
 
 form.addEventListener('submit',addItem);