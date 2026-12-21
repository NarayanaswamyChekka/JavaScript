let x = document.getElementById("head");
let y = document.getElementById("btn");
let stop = document.getElementById("stop")
let v;
y.addEventListener("click", function () {
    let num = 0;
//     console.log("start");
//     x.innerText = "I am Chinna"
//     x.style.cssText="color:red; background-color:black; text-align:center"
//     y.style.cssText="background-color:green; color:whitesmoke;"

//     setTimeout(function () {
//         num = num + 10;
//         console.log(num);

//     }, 2000)
//     console.log("stop");
    
// })



    // console.log(num);
    // x.innerText = "I am Chinna"
    // x.style.cssText="color:red; background-color:black; text-align:center"
    // y.style.cssText="background-color:green; color:whitesmoke;"

     v = setInterval(function () {
        num = num + 1;
        console.log(num);

    }, 2000)
    // console.log(v);
})

stop.addEventListener('click', function(){
    clearInterval(v);
    console.log("stop");
})


