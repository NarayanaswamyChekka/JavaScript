' Add Styles Dyanamically '
' 1 target.Style.propertiesname="" '
' 2 target.Style.csstext '

// let x = document.getElementById("head")
// x.innerText="Official"

// 1. way

// x.style.color="red"
// x.style.backgroundColor="black"

// 2 . way

// x.style.cssText="color:blue; background-color:grey; text-align:center"


// let y = document.getElementById("scrolling")
// y.setAttribute('direction','left')

// let z = document.getElementById("mark")
// z.setAttribute('direction','right')

// let n = document.getElementById("demo")
// n.className="demo"
// n.classList.add("demo","head","sty")
// console.log(n.classList.contains("demo"));


// let a = document.getElementById("marq")
// a.setAttribute('direction',"right")

// a.className="let"
// a.classList.add("demo","info")
// a.classList.remove("info")
// // a.classList.toggle("demo")
// console.log(a.classList.contains("demo"));


// let k = document.createElement("div");
// k.innerText="Div Constainer"
// console.log((k.innerText));
// document.body.appendChild(k)

// let l = document.createElement("h1");
// l.innerText="heading"
// // k.appendChild(l)


// let j = document.createElement("p");
// j.innerText="This is paragraph"
// console.log(j.innerText);
// // document.body.appendChild(j)

// let d = document.createElement("button");
// d.innerText="Submit"
// console.log(d.innerText);
// // document.body.appendChild(d)
// k.append(l,j,d)


let r = document.getElementById("head");


function demo() {
    // r.innerText="Official-79"

    if(r.innerText=="Official"){
        r.innerText="Official-79"
    }
    else{
        r.innerText="Official"
    }
}