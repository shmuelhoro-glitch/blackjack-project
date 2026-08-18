import { getCollection } from "../db/rounds_mongo_db.js";

export async function createRound(playerId, bet, playerCards, dealerCards) {
  const coll = await getCollection();
  const status = "in_progress"
  const createdAt = new Date().toISOString();
  const res = await coll.insertOne({playerId, bet, playerCards, dealerCards, status, createdAt});
  return res.insertedId;
}

// console.log(
//   await createRound(
//     8,
//     100,
//     [
//       { rank: "2", suit: "hearts"},
//       { rank: "5", suit: "diamonds"},
//       { rank: "8", suit: "clubs"},
//     ],
//     [
//       { rank: "A", suit: "hearts"},
//       { rank: "8", suit: "diamonds"},
//     ],
//     "in_progress",
//   ),
// );



export async function getOpenRoundByPlayerId(p_id){
    const coll = await getCollection()
    const res = await coll.findOne({
        playerId: p_id,
        status: "in_progress"
    })
    if (!res) return false
    return res
}

// console.log(await getOpenRoundByPlayerId(8))


