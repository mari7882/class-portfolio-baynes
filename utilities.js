function clickOMatic() {
    document.body.classList.toggle("dark-mode");
}

    const button = document.getElementById("theme-mode");
    button.addEventListener("click", clickOMatic);
 





window.onload = function() {
    ScrollReveal().reveal(".site", {delay: 1000});
}


/*
function clickOMatic() {
    alert("Hello!");
}
    standard funtion declaration
*/
/*
let clickOMatic = function() {
    alert("Hello!");
};
function expression 
below is an arrow function expression
*/
/*
let clickOMatic = () => alert("Hello!");
*/
