import { getPlayerById } from "../repositories/players.repo.js"


export async function playerIdentification(req, res, next) {
    const playerId = req.headers['x-player-id']
    if (playerId){
        req.player = await getPlayerById(playerId)
        if (req.player){
        return next()
    }
}
    const err = new Error('player not found')
    err.status = 401
    return next(err)    
}
    





export function middlewareError(err, req, res, next){
    const status = err.status || 500
    const message = err.message || 'Internal Server Error'
    res.status(status).send(message)
}
