import express, { urlencoded } from "express"
import { startGame } from "./controller.js"
import { startRound } from "./controller.js"


const app = express()

app.use(express.json())

// app.use()


app.post('/start-game', startGame)

app.post('/start-round', startRound)



app.listen(3000, ()=>{
    console.log('listening...')
})