const prevButton = document.getElementById('prev')
const nextButton = document.getElementById('next')
const items = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.dot')

const numberIndicator = document.querySelector('.numbers')

const list = document.querySelector('.list')

let  active = 0;
const total = items.length
let timer;

function update(direction) {

    document.querySelector('.item.active').classList.remove('active')
    document.querySelector('.dot.active').classList.remove('active')

    if (direction > 0) {
        active++
        if (active === total) active = 0
    } 
    else if (direction < 0) {
        active--
        if (active < 0) active = total - 1
    }

    items[active].classList.add('active')
    dots[active].classList.add('active')

    numberIndicator.textContent = String(active + 1).padStart(2, '0')
}

function startTimer() {
    clearTimeout(timer) //  evita disparos duplos

    timer = setTimeout(() => {
        update(1)
        startTimer() //  reinicia o ciclo
    }, 5000)
}

startTimer()


prevButton.addEventListener('click', () => {
    update(-1)
    startTimer() //  reinicia o tempo
})

nextButton.addEventListener('click', () => {
    update(1)
    startTimer() //  reinicia o tempo
})
