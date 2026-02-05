const board = document.querySelector('.divS')
const startBtn = document.querySelector('.startBtn')
const startInp = document.querySelector('.startInp')
let template = document.querySelector('#gameTableTemplate')
const gameTableTemplate = document.querySelector('#gameTableTemplate')
const cardTemplate = document.querySelector('#cardTemplate')

let totalTime = 60
let totalFlips = 0
let intervalId = null

const couple = {
    first: null,
    second: null,
    firstClickable: true,
    secondClickable: true
}

function createBoard(columns) {
    board.innerHTML = ''
    
    let template = gameTableTemplate.cloneNode(true).content
    const restartBtn = template.querySelector('.table__button')
    const gameTable = template.querySelector('.table')
    
    gameTable.style.cssText = `
        display: grid;
        grid-template-columns: repeat(${columns}, 1fr);
        grid-template-rows: repeat(${columns}, 1fr);
        gap: 10px;
    `
    
    board.appendChild(gameTable)
    board.appendChild(restartBtn)
    
    const totalCards = columns * columns
    let icons = createIconsArray(totalCards)
    icons.forEach((icon) => {
        const card = createCard(icon)
        gameTable.appendChild(card)
    })
    
    totalTime = 60
    totalFlips = 0
    startTimer()
    
    restartBtn.addEventListener('click', () => {
        location.reload()
    })
}

function createCard(flippedIcon) {
    let templCard = cardTemplate.cloneNode(true).content
    let card = templCard.querySelector('.card')

    const flippedIconElement = card.querySelector('#flippedIcon')
    if (flippedIconElement && flippedIcon) {
        flippedIconElement.classList.add(`fa-${flippedIcon}`)
    }
    
    card.addEventListener('click', () => gameLogic(card))
    return card
}

function createIconsArray(initialCount) {
    let cardsIcons = [
        "compass", "cloud", "play", "bolt", "stop", "cogs", "atom",
        "basketball-ball", "arrows", "angle-left", "bars", "file", 
        "filter", "gear", "folder", "folder-open", "shield", "scissors", "pen-clip"
    ]
    let cards = cardsIcons.slice(0, Math.floor(initialCount / 2))      
    let doubleCards = dublicateElements(cards)
    return shuffleArray(doubleCards) 
}

function dublicateElements(array) {
    let massive = [];
    array.forEach((item) => {
        massive.push(item, item)
    })
    return massive;
}

function shuffleArray(array) {
    let shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
}

function gameLogic(card) {
  if (!couple.firstClickable && !couple.secondClickable || totalTime <= 0) return;

  card.classList.add('flip')
  totalFlips++

  if (couple.first === null) {
    couple.first = card
    couple.firstClickable = false
  } else if (couple.second === null && couple.first !== card) {
    couple.second = card
    couple.secondClickable = false
  }

  if (couple.first === null || couple.second === null) return

  const isEqual = couple.first.firstElementChild.classList[2] === couple.second.firstElementChild.classList[2]

  if (isEqual) {
    setTimeout(() => {
      couple.first.classList.add('successfully')
      couple.second.classList.add('successfully')

      refresh()
      isWin()
    }, 1000)
  } else {
    setTimeout(() => {
      couple.first.classList.remove('flip')
      couple.second.classList.remove('flip')

      refresh()
    }, 1000)
  }

  function refresh() {
    couple.first = null
    couple.second = null
    couple.firstClickable = true
    couple.secondClickable = true
  }
}

function isWin() {
  const gameTable = document.querySelector('.table')
  if (gameTable && Array.from(gameTable.children).every((card) => card.classList.contains('successfully'))) {
    clearInterval(intervalId)
    setTimeout(() => {
      alert("Вы победили раунд!")
    }, 1000)
  }
}

function startTimer() {
    const timeElement = document.querySelector('.time')
    const movesElement = document.querySelector('.steps')
    
    if (!timeElement || !movesElement) return
    
    intervalId = setInterval(() => {
        if (totalTime <= 0) {
            clearInterval(intervalId)
            return
        }
        
        totalTime--
        timeElement.textContent = totalTime
        movesElement.textContent = totalFlips
    }, 1000)
}

startBtn.addEventListener('click', () => {
    let inpVal = parseInt(startInp.value)
    if(inpVal) {
        if(inpVal % 2 === 0) {
            if(inpVal >= 2 && inpVal <= 6) {
                createBoard(inpVal)
            } else {
                alert('Число должно быть от 2 до 6')
            }
        } else {
            alert('Введите четное число')
        }
    } else {
        alert('Введите число')
    }
})

startInp.addEventListener('input', () => {
    let maxVal = 6
    let minVal = 2
    const inputValue = parseInt(startInp.value) || 0
    if(inputValue > maxVal) {startInp.value = maxVal}
    else if(inputValue < minVal && inputValue !== 0) {startInp.value = minVal}
})