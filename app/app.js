const statusGame = document.querySelector('#statusGame')
const chipsAvailable = document.querySelector('#chipsAvailable')
const currentBet = document.querySelector('#currentBet')


let playerId = localStorage.getItem('playerId')




async function getPlayer(){
    if (!playerId){
    const created = await fetch('http://localhost:3000/start-game', {
        method: "POST",
        headers: {"Content-Type":"application/json"}
    })
    const res = await created.json()
    playerId = res.playerId
    localStorage.setItem('playerId', playerId)
    chipsAvailable.innerHTML = res.chips
    }
    return playerId
}


async function getMyRound(){
    const res = await fetch('http://localhost:3000/my-round', {
        headers: {"x-player-id":playerId}
    })
    const data = await res.json()
    chipsAvailable.innerHTML = data.chips
    if (!data.status){
        showPages('start')
        return
    }
    showPages("round")
    return data
}



function buildLink(card){
    const suit = card.suit[0].toUpperCase()
    console.log()
    if (card.rank == "10"){
        return `https://deckofcardsapi.com/static/img/0${suit}.png`
    }
    return `https://deckofcardsapi.com/static/img/${card.rank}${suit}.png`
}

const visualPlayerCards = document.querySelector('#visualPlayerCards')
const visualDealerCards = document.querySelector('#visualDealerCards')


async function construction(data){
    showPages("round")
    const { playerCards, dealerUpCard, bet, status } = data
    visualPlayerCards.innerHTML=""
    visualDealerCards.innerHTML=""
    currentBet.innerHTML=""
    for (const card of playerCards){
    const p_card = document.createElement('img')
    p_card.src = buildLink(card)
    visualPlayerCards.append(p_card)
    }
    const d_card = document.createElement('img')
    d_card.src = buildLink(dealerUpCard)
    const backCard = document.createElement('img')
    backCard.src = "https://deckofcardsapi.com/static/img/back.png"
    visualDealerCards.append(d_card, backCard)
    statusGame.innerHTML = status
    currentBet.innerHTML = `${bet}`
    return
}


async function loadPage(){
    const player = await getPlayer()
    const round = await getMyRound()
    if(!round){
    showPages("start")
    return
    }
    else {
    await construction(round)
    }
}



const visualBoard = document.querySelector('.visualBoard')
const viewEnter = document.querySelector('.viewEnter')
const viewLoading = document.querySelector('.viewLoading')
const viewRound = document.querySelector('.viewRound')
const viewResults = document.querySelector('.viewResults')

const modeStartControl = document.querySelector('.modeStartControl')
const viewRoundControl = document.querySelector('.viewRoundControl')
const viewResultsControl = document.querySelector('.viewResultsControl')



const PAGES = ["start", "round", "result", "loading"]

function showPages(mode){
    for (const page of PAGES){
        const toHidden = document.querySelectorAll(`.${page}`)
        toHidden.forEach(elem => elem.classList.add('hidden')) 
    }
    const forShow = document.querySelectorAll(`.${mode}`)
    for (const show of forShow){
        // console.log(show.classList)
        show.classList.remove("hidden")
    }
    return
}


const inputForm = document.querySelector('#inputForm')
const inputBet = document.querySelector('#inputBet')
const messageToUser = document.querySelector('#messageToUser')


const hitBtn = document.querySelector('#hitBtn')
const playerTotal_result = document.querySelector('#playerTotal_result')


function updateBoardGame(res){

    const {playerCards, playerTotal, status, chips} = res
    statusGame.textContent = status
    chipsAvailable.textContent = chips
    playerTotal_result.textContent = playerTotal
    visualPlayerCards.innerHTML = ""
    for (const card of playerCards){
        const addCard = document.createElement('img')
        addCard.src = buildLink(card)
        visualPlayerCards.append(addCard)
    }
    if (status == "in_progress"){return}

    showPages("result")
    playerCards.innerHTML = ""
    for (const card of playerCards){
        const addCard = document.createElement('img')
        addCard.src = buildLink(card)
        playerCards.append(addCard)
    }
    playerTotal_result.textContent = playerTotal
    ResultStatus.textContent = status
    DealerCards.innerHTML = "לא נחשף"
    DealerTotal.textContent = "-"

    return
    

}




document.addEventListener('DOMContentLoaded',loadPage)

inputForm.addEventListener('submit', async (e)=>{
    e.preventDefault()

    messageToUser.textContent = ""
    const bet = inputBet.value.trim()
    // console.log(bet)
    if (!bet){
        messageToUser.textContent = "אחי?? מה אתה חושב? לשחק בחינם?"
    }
    const req = await fetch('http://localhost:3000/start-round',{
        method: "POST",
        headers: {"Content-Type":"application/json", "x-player-id": playerId},
        body: JSON.stringify({"bet":bet})
    })
    if (!req.ok){return null}
    const res = await req.json()
    const {playerCards, dealerUpCard, chips} = res
    await construction({playerCards, dealerUpCard, chips, status: "in_progress"})
    
    return
})




hitBtn.addEventListener('click', async ()=>{

    const req = await fetch('http://localhost:3000/hit',{
        method: "POST",
        headers: {"Content-Type":"application/json", "x-player-id": playerId},
    })
    if (!req.ok) {showPages("start")
        return
    }
    const playerTotal = document.querySelector('#playerTotal')
    const res = await req.json()
    playerTotal.textContent = res.playerTotal
    currentBet.textContent = res.bet
    updateBoardGame(res)
   return
})




const reRound = document.querySelector('#reRound')

reRound.addEventListener('click',()=>{
    showPages('start')
    return
})




const standBtn = document.querySelector('#standBtn')
const PlayerCards = document.querySelector('#PlayerCards')
const dealerCards = document.querySelector('#dealerCards')
const DealerTotal = document.querySelector('#dealerTotal')
const PlayerTotal = document.querySelector('#playerTotal')
const ResultStatus = document.querySelector('#resultStatus')

standBtn.addEventListener('click', async ()=>{
    const req = await fetch('http://localhost:3000/stand',{
        method: "POST",
        headers: {"Content-Type":"application/json", "x-player-id": playerId},
    })
    const res = await req.json()
    const {playerCards, dealerCards, playerTotal, dealerTotal, status, chips} = res
    showPages('result')
    PlayerCards.innerHTML = ""
    dealerCards.innerHTML = ""
    DealerTotal.textContent = dealerTotal
    PlayerTotal.textContent = playerTotal
    ResultStatus.textContent = status
    for (const card of playerCards){
        const newCard = document.createElement('img')
        newCard.src = buildLink(card)
        PlayerCards.append(newCard)
    }
    for (const deCard of dealerCards){
        const newCa = document.createElement('img')
        newCa.src = buildLink(deCard)
        dealerCards.append(newCa)
    }
    chipsAvailable.innerHTML = chips
    return
})
