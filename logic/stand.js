import { addChips, getPlayerById, subChips } from "../repositories/players.repo.js";
import { drawCard } from "./deck.js";
import { calculateHand } from "./hand.js";


export function resultStand(playerTotal, dealerTotal){
    let status;
    if (dealerTotal > 21){
        status = "dealer_bust" 
    }
    else if (playerTotal == dealerTotal){
        status = "push"
    }
    else if (playerTotal > dealerTotal){
        status = "player_win"
    }
    else if (playerTotal < dealerTotal){
        status = "dealer_win"
    }
    else {
        throw new Error('Error in calculating the result')
    }
    return status
}


export async function updateChipsByStatus(round){
    const status = round.status
    const bet = round.bet
    const playerId = round.playerId
    if (status == "player_bust" || status == "dealer_win"){
        const player = await getPlayerById(playerId)
        return player.chips
    }
    if (status == "dealer_bust" || status == "player_win"){
        const double = bet * 2
        return(await addChips(playerId, double))
    }
    if (status == "push"){
        return(await addChips(playerId, bet))
    }
    return
}








export function playDealerTurn(round){
    const dealerCards = round.dealerCards
    let dealerRanks = dealerCards.map(card => card.rank)
    let dealerTotal = calculateHand(dealerRanks)
    while (dealerTotal < 17){
        dealerCards.push(drawCard())
        dealerRanks = dealerCards.map(card => card.rank)
        dealerTotal = calculateHand(dealerRanks)
    }
    const playerRanks = round.playerCards.map(card => card.rank)
    const playerTotal = calculateHand(playerRanks)
    const status = resultStand(playerTotal, dealerTotal)
    return {dealerCards, dealerTotal, status}
}
    
