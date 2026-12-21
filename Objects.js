' Objects '
'--> Real world entity which has  its own properties & behaviour'
'properties : colour , brand , speed'
''
'--> Stored in the form of key value pairs. colour :black '
'--> Non-primitive Data type'


' 1 LITERAL way IMP '

// Creating

// let obj={
//     name : "chinna",
//     age : 22
// }

// Accessing

// console.log(obj.name);
// console.log(obj['age']);

// Updating

// obj.name="official";
// console.log(obj.name)
// console.log(obj);

// Deleting

// delete obj . age
// console.log(obj);

' 2 Constructor Way '

// function car(colour,price){
//     this.colour = colour;
//     this.price = price;
// }
// let car1 = new car("Black",50000000);
// console.log(car1);

// let car2 = new car("white",90000000);
// console.log(car2);

' METHODS '

' 1 Custom Method  or USER '
' 2 Predifined or Built '

' BUILT IN METHODS '

'Object.key(obj)'

// Creating

let car = {
    color : "White",
    brand :"Mg",
    price : 790000000
}
// console.log(Object.keys(car));

// Accessing keys

let keys = Object.keys(car);
console.log(keys);

// Accessing Values

let values = Object.values(car);
console.log(values);

// Adding keys values to object

car.milege = 18
console.log(car);

//  Seal

Object.seal(car);

car.color = "red"
console.log(car);

// isSealed

console.log(Object.isSealed(car));

// freeze

Object.freeze(car);

// frozen

Object.isFrozen(car);

// entries

console.log(Object.entries(car));