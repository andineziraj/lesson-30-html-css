var x = 1;

if (x > 2) {
    console.log("x value is greater than 2");
}else {
    console.log("x value is not greater than 2");
}

var input = document.getElementById("input_id");
var button = document.getElementById("btn_id");
var text = document.getElementById("text_id");

button.onclick = function() {
    text.innerHTML = input.value;   
}

var input1 = document.querySelector("#input1_id");
var input2 = document.querySelector("#input2_id");
var button1 = document.querySelector("#btn1_id");
var text1 = document.querySelector("#text1_id");

btn2.addEventListener("click", function() {
    ans.innerHTML = parseInt(input1.value) + parseInt(input2.value);
});