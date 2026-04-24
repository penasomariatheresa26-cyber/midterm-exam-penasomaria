// A. Variables and Output
let name = "Your Name";
let course = "Your Course";

document.getElementById("display").innerHTML =
    "Name: " + name + "<br>Course: " + course;


// B. Button Function
function showAlert() {
    alert("Button clicked");
}


// C. User Input
function showInput() {
    let value = document.getElementById("inputName").value;
    document.getElementById("output").innerHTML = value;
}


// D. Event Handling
function changeText() {
    document.getElementById("title").innerHTML = "Content Changed";
}