let images = document.getElementById("image")
let button1 = document.getElementById("b1")
let button2 = document.getElementById("b2")
let button3 = document.getElementById("b3")
let button4 = document.getElementById("b4")

button1.addEventListener("click",function(){
    images.style.height = "100vh";
    images.style.width = "50vw";
    images.src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-spring-xs-img.png"
})

button2.addEventListener("click",function(){
    images.style.height = "100vh";
    images.style.width = "50vw";
    images.src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-summer-xs-img.png"
})

button3.addEventListener("click",function(){
    images.style.height = "100vh";
    images.style.width = "50vw";
    images.src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-autumn-xs-img.png"
})

button4.addEventListener("click",function(){
    images.style.height = "100vh";
    images.style.width = "50vw";
    images.src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/seasons-switcher-winter-xs-img.png"
})