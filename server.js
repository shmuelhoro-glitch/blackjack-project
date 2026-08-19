import express, { urlencoded } from "express"
import { startGame, startRound, addHit, standController } from "./controllers/game.controller.js"
import { middlewareError,playerIdentification } from "./middleware/middleware.error.js"

const app = express()

app.use(express.json())

app.use(playerIdentification)

app.post('/start-game', startGame)

app.post('/start-round', startRound)

app.post('/hit', addHit)

app.post('/stand', standController)

app.use(middlewareError)

app.listen(3000, ()=>{
    console.log('listening...')
})