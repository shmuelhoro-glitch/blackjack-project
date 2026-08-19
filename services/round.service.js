import { getOpenRoundByPlayerId, updateRoundStatus } from "../repositories/round.repo.js";
import { calculateHand } from "../logic/hand.js"


export async function getOpenGame(p_id){
    const round = await getOpenRoundByPlayerId(p_id)
    if (!round) return false
    return round
}


// export function isPlayerBust(handCards){
//     const sumPoints = calculateHand(handCards)
//     if (sumPoints >= 22){
//         return true
//     }
//     return false
// }


// export async function playerBust(p_id, round){
//     const updatedStatus = await updateRoundStatus(p_id, )
// }