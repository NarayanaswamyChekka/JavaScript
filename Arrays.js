' ARRAYS '

'--> Strore multiple Values in single variable'
'--> Array is Non primitive Datatype it can store homogenous & heterogenous'
'homogenous --> Same Datatype'
'heterogenous --> Different'
'--> Retuen type object'

' CRUD '
'--> Using LITERAL Way '
'1 let arr = [10,20,30];'
'2 let arr1 = new Array();'


// Creating an Array

// 1. LITERAL WAY
 
// let arr = [10,"chinna",true,undefined,null];
// console.log(arr);
// console.log(arr.length);
// console.log(typeof(arr));

// console.log(arr[2]);

// 2. new

// let arr1 = new Array();
// console.log(arr1);
// arr1[0] = 100;
// arr1[1] = 200;
// console.log(arr1);

// UPDATE

// let arr2 = [9,"chinna",true];
// console.log(arr2);
// arr2[1] = "alex"
// console.log(arr2);
// arr2[3] = false;
// console.log(arr2);

// DELETE

// delete arr2[0]
// console.log(arr2);

' ARRAY METHODS '
'--> Array helper Methods'
'1 push ()'
'1 use , 2 Arguments , 3 Retuens , 4 Orignal Array'

'1 PUSH '
'--> Add values at end of an Array'
'--> N no of Arguments'
'--> Retuen new length of an'


' 1 PUSH METHOD '

// let arr = [10,20,30,40];
// console.log("Orignal Array: ",arr);
// console.log(arr.push(50,60,70));
// console.log("new Array: ",arr)

' 2 POP '

// let arr = [10,20,30,40,50];
// console.log(arr);
// console.log(arr.pop());
// console.log(arr);

' 3 UNSHIFT '

// let arr = [10,20,30];
// console.log(arr);
// console.log(arr.unshift(100,200))
// console.log(arr);

' 4 SHIFT '

// let arr = [10,20,30,40];
// console.log(arr);
// console.log(arr.shift());
// console.log(arr);

' 5 SPILICE '

'--> add or remove '
'--> 3 Arguments 1 index position 2 Delete count 3 add elements'

// let arr = [10,20,30,40,50,60,70];
// console.log(arr);
// console.log(arr.slice(2,2,100,200));
// console.log(arr);

' 6 INDEXOF '

// let arr = [10,20,30,40,50,60,70,40];
// console.log(arr);
// console.log(arr.indexOf(40));
// console.log(arr);

' 7 LASTINDEX '

// let arr = [10,20,30,40,50,40,60,70];
// console.log(arr);
// console.log(arr.lastIndexOf(40));
// console.log(arr);

' 8 SLICE '

'--> Some part of Array'

// let arr = [1,2,3,4,5];
// console.log(arr.slice(1,4));
// console.log(arr);

' 9 Includes '

// let arr = [10,20,30,40,50];
// console.log(arr.includes(20));
// console.log(arr);

' 10 Reverse '

// let arr = [1,2,3,4,5];
// console.log(arr.reverse());
// console.log(arr);
