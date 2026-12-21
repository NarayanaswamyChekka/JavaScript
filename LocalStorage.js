// localStorage.setItem("name", "chinna")
// let name = localStorage.getItem("name")
// document.writeln(name);
// console.log(name);

// localStorage.removeItem("name");



// localStorage.setItem("age", 22)
// let age = localStorage.getItem("age")
// document.writeln(age);

// localStorage.removeItem("age")

// sessionStorage.setItem("name", "chinna")
// let x = sessionStorage.getItem("name")
// document.writeln(name);


function saveData() {

    let user = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        mobile: document.getElementById("mobile").value,
        email: document.getElementById("email").value
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Data Saved Successfully");
}
let user = JSON.parse(localStorage.getItem("user"));

console.log("Chinna");
console.log(22);
console.log(6300903543);
console.log("Veeray810@gmail");