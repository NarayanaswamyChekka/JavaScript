'FUNCTIONS'
'--> set of instructions used to perfrom task'
'--> code reusability'

' TYPES OF FUNCTIONS '
'1 Named function,2 Anonymous function,3 Arrow function,'
'4 Self invoking/Immediat invoking function express,5 Call back,6 Higher Order function,'
'7 Nested function,8 Generator function'

'PARAMETERS'
'--> Variables declared in function declaration'
'--> We dont specify Variables types in javascript'
'--> We can N define N no of Parameters'

' AGRIMENTS'
'--> '

' 4 Cases'

'--> function with parameter & with return type'
'--> function without parameter & with return type'
'--> function with parameter & without return type'
'--> function without parameter & without return'


'Ex :- Addition of two numbers'
'Case 1:- function with parameter & with return'


' 1 NAMES FUNCTION '


// 1 --> With parameter and with return type

// function add(a,b){
//     return a + b;
// }
// console.log(add(10,20))

// function chinna(c,d){
//    return c - d ;
// }
// console.log(chinna(10,1));

// 2 --> without parameter and with return type

// function add(){
//     let a = 100;
//     let b = 200;
//     return a + b
// }
// console.log(add())

// function sub(){
//     let a = 100;
//     let b = 200;
//     return a - b
// }
// console.log(sub())

// 3 --> with parameter and without return type

// function add(p,q){
//     console.log(p + q);
// }
// add(80,19)

// 4 --> without parameter and without return type

// function add(){
//     let n = 99;
//     let v = 99;
//     console.log(n + v)    
// }
// add();

' 2 ANONYMOUS FUNCTION '

// let a = function (x, y) {
//     return x + y;
// }
// console.log(a(80, 19));

' 3 ARROW FUNCTION '

// let z = (x, y)=>{
//     return x + y;
// }
// console.log(z(97, 2));

' 4 SELF INVOKING (1 Anyone FUNCTION)(2 AGRIMENTS); '

'--> Global name space pollution'

// console.log(((x, y) =>{
//     return x + y;
// }
// )(89, 19))

// function sum(a,b){
//     console.log(`sum of a + b is ${a + b}`);
// }
// sum(5,10)

' 5 CALL BACK FUNCTION '

'--> It is passed as Agriment'
'--> The function which is passed as an Agriment to the Another function is called callback'


// function add(x,y, callback){
//     console.log(`add this two numbers x + y : ${x + y}`);
//     callback();
// }
// add(79,20,()=>{
//     console.log("This is callback function")
// });

' 6 HIGHER ORDER FUNCTIONS '

'--> The function which accepts another function as an Agriment is called HIGHER ORDER FUNCTIONS'

' 7 NESTED FUNCTION '

'--> '

// function outer(){
   
//     function inner(){
//         console.log("This is inner function");
//     }
//     inner();
//      console.log("This is outer function");
// }
// outer();

" 8 GENERATOR FUNCTION "

'--> yield; next();'

// function* generator(x,y,z){
//     console.log(x);
//     yield;
//     console.log(y);
//     yield;
//     console.log(z);
// }
// let a = generator(10,19,79);
// console.log(a.next());
// console.log(a.next());

// let a = 10;
// var b = 9;
// const c = 79;
// console.log(a);
// console.log(b);
// console.log(c);

// {
//     let x = 99;
//     var y = 11;
//     const z = 79;
// }
// console.log(x);
// console.log(y);
// console.log(z);


' HOISTING '

'--> Process of moving Variables or function to the top of its scope'
'1 Variable Hoisting '
'2 Function Hoisting '

// sum (10,30);
// function sum(a,b){
//     console.log(a + b);
// }