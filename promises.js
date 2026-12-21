let promise = new Promise((resolve, reject) => {
    let age = 18;

    if (age >= 18) {
        resolve("Eligible");
    } else {
        reject("Not Eligible");
    }    
}).then((resp) => {
    console.log(resp);
}).catch((err) => {
    console.log(err);
});

console.log("Start");
console.log(promise);

