let v = fetch("https://fakestoreapi.com/products").
then((xyz)=>{
    // console.log(xyz);
    return xyz.json();  
}).
then((data)=>{
    console.log(data);
})
// console.log("I am Fetch Method");

console.log(v);

