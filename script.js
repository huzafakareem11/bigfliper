// console.log("Hello");
let colors = ["red",
    "orange",
    "Blue",
    "Green",
    "purple",
    "Indigo",
    "Magenta",
    "Crimson",
    "DeepSkyBlue",
    "Gold",
    "Orchid",
    "Tomato",
    "SlateBlue",
    "OrangeRed",
    "DarkTurquoise",
    "HotPink",
    "LimeGreen",
    "RoyalBlue",
    "IndianRed",
    "Coral",
    "DarkViolet",
    "DodgerBlue"]


let body = document.getElementById("body")
let text = document.getElementById("topText")



function bgflipper() {
    let randomNum = Math.floor(Math.random() * colors.length)
    text.innerHTML = colors[randomNum]
    body.style.backgroundColor = colors[randomNum]
    body.style.transition = "1s"
    text.style.color = colors[randomNum]
}