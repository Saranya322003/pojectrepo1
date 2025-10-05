

    const form =document.querySelector("form");
const itemInput =document.getElementById("item-input");
 
const itemlist =document.getElementById("itemlist");
 
const clear=document.getElementById("clear");
 
const filter=document.getElementById("filter");

function addItem(event){
    event.preventDefault();

 let newItem =itemInput.value;
 console.log(newItem);

const li =document.createElement("li");
const btn=document.createElement("button");
const icon =document.createElement("i");


li.appendChild(document.createTextNode(newItem));
btn.classList ="remove-item btn-link text-red";
icon.classList="fa-solid fa-xmark";
btn.appendChild(icon);
li.appendChild(btn);

itemlist.appendChild(li);
newItem.value='';

}
 
 form.addEventListener('submit', addItem);

