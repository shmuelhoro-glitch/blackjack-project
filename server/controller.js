import { drawCard } from "../logic/deck.js";
import { addNewPlayer, subChips } from "../repositories/players.repo.js";
import { createRound } from "../repositories/round.repo.js";
import { getOpenGame } from "../services/round.service.js";
import { getPlayerById } from "../repositories/players.repo.js";

export async function startGame(req, res){
    const result = await addNewPlayer()
    res.status(201).send(result)
}


export async function startRound(req, res){
    const playerId = req.headers['x-player-id']
    req.player = await getPlayerById(playerId)
    const { bet } = req.body
    if (bet <= 0){
        return res.status(400).send('Invalid bet')
    }
    if (bet > req.player.chips){
        return res.status(400).send("Not enough chips")
    }
    const isInProgress = await getOpenGame(playerId)
    if(isInProgress){
        return res.status(409).send('There is an open round.')
    }
    const updatedChips = await subChips(playerId, bet)
    const playerCards = [drawCard(), drawCard()]
    const dealerCards = [drawCard(), drawCard()]
    const newRound = await createRound(playerId, bet, playerCards, dealerCards)
    return res.status(201).send({newRound, playerCards, dealerCard: [dealerCards[0]], updatedChips})
}


