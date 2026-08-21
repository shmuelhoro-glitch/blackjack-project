import express from "express"
import { startGame, startRound, addHit, standController, getMyOpenGame } from "./controllers/game.controller.js"
import { middlewareError,playerIdentification } from "./middleware/middleware.error.js"
import cors from "cors"

const app = express()

app.use(cors())

app.use(express.json())

app.post('/start-game', startGame)

app.use(playerIdentification)

app.post('/start-round', startRound)

app.post('/hit', addHit)

app.post('/stand', standController)

app.get('/my-round', getMyOpenGame)

app.use(middlewareError)

// app.get('/', async (req, res)=>{
//     req.headers.x-player-id
// })

app.listen(3000, ()=>{
    console.log('listening...')
})