let heading = document.getElementById("head");
let butt = document.getElementById("btn");

// butt.addEventListener("click",function(){
//     console.log("This is function");
    
// })

// butt.addEventListener("dblclick",function(){
//     console.log("This is function");
    
// })

// butt.addEventListener("mouseover",function(){
//     console.log("This is function");
    
// })

// butt.addEventListener("mouseout",function(){
//     console.log("This is function");
    
// })

// butt.addEventListener("keydown",function(){
//     console.log("This is function");
    
// })

// butt.addEventListener("keyup",function(){
//     console.log("This is function");
    
// })

// butt.addEventListener("click",function(){
//     heading.innerText= "Hello World...!"
//     heading.style.backgroundColor="red"
//     heading.style.color="blue"
// })

// butt.addEventListener("click",function(){
//     if(heading.innerText=="Heading"){
//     heading.innerText= "Hello World...!"
//     heading.style.backgroundColor="red"
//     heading.style.color="blue"
//     }
//     else{
//     heading.innerText= "Heading"
//     heading.style.backgroundColor="purple"
//     heading.style.color="violet"
//     }
// })


butt.onclick=function(){
        if(heading.innerText=="Heading"){
    heading.innerText= "Hello World...!"
    heading.style.backgroundColor="red"
    heading.style.color="blue"
    }
    else{
    heading.innerText= "Heading"
    heading.style.backgroundColor="purple"
    heading.style.color="violet"
    }
}