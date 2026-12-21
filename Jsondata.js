let person = {
    id: 99,
    name: "chinna",
    name: "YADAV",
    age: 22,
    company: {
        name: "xyz",
        details: {
            isMarried: "true"
        },
        id: 79,
    }
}
console.log(person.company);
console.log(person.company.name);
console.log(person.company.details.isMarried);


console.log(person);
console.log(person.age);
console.log(person.name);
console.log(person.id);
console.log(typeof (person));

let jsondata = JSON.stringify(person)
console.log(jsondata);
console.log(typeof (jsondata));

let objectdata = JSON.parse(jsondata)
console.log(objectdata);
console.log(typeof(objectdata));

// console.log(person.name); //UPDATE name

