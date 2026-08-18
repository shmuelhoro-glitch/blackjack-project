import { MongoClient } from "mongodb";
import "dotenv/config"

const client = new MongoClient(process.env.MONGO_URI)

export async function getCollection(){
    await client.connect()
    const db = client.db('blackjack')
    const coll = db.collection('rounds')
    return coll
}

