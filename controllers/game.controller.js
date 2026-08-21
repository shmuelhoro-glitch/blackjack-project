import { drawCard } from "../logic/deck.js";
import { addNewPlayer, subChips } from "../repositories/players.repo.js";
import { createRound, getOpenRoundByPlayerId, saveRound } from "../repositories/round.repo.js";
import { getOpenGame } from "../services/round.service.js";
// import { getPlayerById } from "../repositories/players.repo.js";
import { calculateHand } from "../logic/hand.js";
import { playDealerTurn } from "../logic/stand.js";
import { updateChipsByStatus } from "../logic/stand.js";


export async function startGame(req, res){
    const result = await addNewPlayer()
    res.status(201).send(result)
}


export async function startRound(req, res){
    // console.log(req.player)
    const playerId = req.player.id
    const chips = req.player.chips
    const { bet } = req.body
    if (!bet || bet <= 0){
        return res.status(400).send('Invalid bet')
    }
    if (bet > chips){
        return res.status(400).send("Not enough chips")
    }
    const isInProgress = await getOpenGame(playerId)
    if(isInProgress){
        return res.status(409).send('There is an open round.')
    }
    req.player.chips = await subChips(playerId, bet)
    
    const playerCards = [drawCard(), drawCard()]
    const dealerCards = [drawCard(), drawCard()]
    const newRound = await createRound(playerId, bet, playerCards, dealerCards)
    return res.status(201).send({newRound, playerCards, dealerUpCard: dealerCards[0], chips})
}



export async function addHit(req, res, next){
    const player = req.player
    const round = await getOpenGame(player.id)
    if (!round){
        const error = new Error('game not found')
        error.status = 404
        return next(error)
    }
    const newCard = drawCard()
    round.playerCards.push(newCard)
    const ranks = round.playerCards.map(card => card.rank)
    // console.log({"ranks":ranks})
    const playerTotal = calculateHand(ranks)
    if(playerTotal >= 22){
        round.status = "player_bust"
        // const updateEndGame = await updateRoundStatus(player.id, "player_bust")
    }
    const updatedRound = await saveRound(round)
    res.status(200).send({playerCards:updatedRound.playerCards, playerTotal, status:updatedRound.status, chips:player.chips})
}




export async function standController(req, res, next){
    try{
    const playerId = req.player.id
    const round = await getOpenGame(playerId)
    if (!round){
        const error = new Error('game not found')
        error.status = 404
        return next(error)
    }
    const result = playDealerTurn(round)
    round.dealerCards = result.dealerCards
    round.dealerTotal = result.dealerTotal
    round.status = result.status
    const updatedChips = await updateChipsByStatus(round)
    await saveRound(round)
    const playerRanks = round.playerCards.map(card => card.rank)
    const playerTotal = calculateHand(playerRanks)
    res.send({playerCards: round.playerCards, dealerCards: result.dealerCards, playerTotal , dealerTotal: round.dealerTotal, status: round.status, chips: updatedChips})
    }
    catch (err) {
        console.log(err)
        throw err
    }
}


export async function getMyOpenGame(req, res){
    const playerId = req.player.id
    const gameOpen = await getOpenRoundByPlayerId(playerId)
    const chips = req.player.chips
    if (!gameOpen) return res.send({round: null, chips})
    const { roundId, playerCards, dealerCards, bet, status } = gameOpen
    return res.send({ roundId, playerCards, dealerUpCard: dealerCards[0], bet, status, chips})
}