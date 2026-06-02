let start = document.getElementById("start")
let question = document.getElementById("question")
let result = document.getElementById("result")
let yes = document.getElementById("yes")
let no = document.getElementById("no")
let sound = document.getElementById("sound")

start.onclick = function() {
    start.style.display = "none"
    question.classList.remove("hide")
}

yes.onclick = function() {
    sound.play()
    question.style.display = "none"
    result.classList.remove("hide")
    setInterval(createHeart, 200)
}

no.onmouseover = function() {
    moveNo()
}

no.onclick = function() {
    moveNo()
}

function moveNo() {
    let x = Math.random() * (window.innerWidth - 100)
    let y = Math.random() * (window.innerHeight - 50)
    no.style.left = x + "px"
    no.style.top = y + "px"
}

function createHeart() {
    let heart = document.createElement("div")
    heart.classList.add("heart")
    heart.innerHTML = "💖"
    heart.style.left = Math.random() * window.innerWidth + "px"
    heart.style.top = window.innerHeight + "px"
    document.body.appendChild(heart)

    setTimeout(function() {
        heart.remove()
    }, 4000)
}
