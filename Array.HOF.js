' Higher Order Functions '

' 1 MAP '

'--> Used to Herate Array & perfrom common operation of all elements '
'--> It accepts callback functions '
'--> New Array '
'--> it will not Orignal Array'


// let arr = [10, 20, 30, 40, 50];

// let x = arr.map((element, index, array) => {
//     // console.log(element);
//     // console.log(index);
//     // console.log(array);

//     return element + 10;
// });

// console.log(x);
// console.log(arr);

' 2 forEach '

// let arr = [100,200,300,400,500];

// let x = arr.forEach((ele)=>{
//     return ele;
// })
// console.log(x);
// console.log(arr);


' 3 filter '

// let arr = [10,15,30,45,50];

// let x = arr.filter((ele) => {
//     return ele % 2 == 0;
// })
// console.log(x);
// console.log(arr);

' 4 reduce '

// let arr = [10,20,30,40,50];

// let x = arr.reduce((a,b) =>{
//     return a + b
// })
// console.log(x);
// console.log(arr);

' 5 some'

// let arr = [10,25,30,45,50];

// let x = arr.reduce((ele) =>{
//     return ele % 20 == 0;
// })
// console.log(x);
// console.log(arr);

' 5 every '

// let arr = [100,200,300,400,500];

// let x = arr.every((ele) =>{
//     return ele > 200;
// })
// console.log(x);
// console.log(arr);

' 6 sort '

// let arr = [100,200,300,400,500];

// let x = arr.sort((a ,b) =>{
//     return b - a;
// })
// console.log(x);
// console.log(arr);