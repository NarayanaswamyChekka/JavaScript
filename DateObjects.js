let date = new Date()

let currentDate = date.getDate()
console.log("Date :" + currentDate);

let currentDay = date.getDay()
console.log("Day : " + currentDay);

let currentMonth = date.getMonth()
console.log("Month :" + currentMonth);

let currentyear = date.getFullYear()
console.log("Year :" + currentyear);

let currenthours = date.getHours()
console.log("Hours :" + currenthours);

let currentMints = date.getMinutes()
console.log("Mintes :" + currentMints);

let currentsectins = date.getSeconds()
console.log("Sections :" + currentsectins);

let currentTime = date.toLocaleTimeString()
console.log("Time :" + currentTime);

let current = date.toLocaleDateString()
console.log("toLocaleDateString :" + current);
