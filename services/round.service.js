import { getOpenRoundByPlayerId } from "../repositories/round.repo.js";



export async function getOpenGame(p_id){
    const round = await getOpenRoundByPlayerId(p_id)
    if (!round) return false
    return round
}