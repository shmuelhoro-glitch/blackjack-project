import { drawCard } from "../logic/deck.js";
import { addNewPlayer, subChips } from "../repositories/players.repo.js";
import { createRound, saveRound } from "../repositories/round.repo.js";
import { getOpenGame } from "../services/round.service.js";
// import { getPlayerById } from "../repositories/players.repo.js";
import { calculateHand } from "../logic/hand.js";



export async function startGame(req, res){
    const result = await addNewPlayer()
    res.status(201).send(result)
}


export async function startRound(req, res){
    const playerId = req.player.id
    const { bet } = req.body
    if (!bet || bet <= 0){
        return res.status(400).send('Invalid bet')
    }
    if (bet > req.player.chips){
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
    return res.status(201).send({newRound, playerCards, dealerCard: [dealerCards[0]], chips:req.player.chips})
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

