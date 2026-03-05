//Initialize an empty array
let array = ["Banana", "Orange", "Mango", "Papaya" ];

//add element to end (Push)
function addElement() {
    let input = document.getElementById("elementInput").ValueMax;

    if(input === ""){
        alert("Please enter a value");
        return;
    }
    array.push(input);

    document.getElementById("ElementInput").value = "";
    displayArray();
}

//Add element to beginning (Unshift)
function addFirst() {
    let input = document.getElementById("elementInput").value;

    if(input === ""){
        alert("Please enter a value");
        return;
    }
    array.unshift(input);

    document.getElementById("elementInput").value = "";
    displayArray();
}

//remove Last Element (Pop)
function removeLast(){

    if(array.length === 0){
        alert("Array is empty");
        return;
    }
    array.pop();
    displayArray();
}

//Remove first element (Shift)
function removeFirst(){

    if(array.length === 0){
        alert("Array is empty");
        return;
    }
    array.shift();
    displayArray();
}

//Remove element by Index (Splice)
function removeIndex(){

    let index = document.getElementById("removeIndex").value;

    if(index === "" || index < 0 || index >= array.length){
        alert("Invalid index");
        return;
    }
    array.splice(index, 1);

    document.getElementById("removeIndex").value = "";
    displayArray();
}

//Display array using forEach
function displayArray(){

    let displayDiv = document.getElementById("arrayElements");

    displayDiv.innerHTML = "";
    array.forEach(function(element, index){
        let item = document.createElement("p");
        item.textContent = "Element " + index + ": " + element;
        displayDiv.appendChild(item);
    });
};

