import db from "../db/players_supa.js"


export async function addNewPlayer(){
    const {data, error} = await db.insert({}).select()
    if (error) throw error
    const toReturn = {playerId:data[0].id, chips: data[0].chips}
    return toReturn
}

export async function getAllPlayers(){
    const {data, error} = await db.select('*')
    if (error) throw error
    return data
}

export async function getPlayerById(p_id){
    try{
    const {data, error} = await db.select().eq('id',p_id).single()
    if (error) throw error
    return data
    } catch (err){
    console.log(err)
    return null
    }
}


export async function addChips(p_id,amount){
    const player = await getPlayerById(p_id)
    const updatedChips = player.chips + amount
    const {data, error} = await db.update({'chips':updatedChips}).eq('id', p_id).select().single()
    if (error) throw error
    return data
}

export async function subChips(p_id, amount) {
    const player = await getPlayerById(p_id)
    const updatedChips = player.chips - amount
    const {data, error} = await db.update({'chips':updatedChips}).eq('id', p_id).select().single()
    if (error) throw error
    console.log(await data.chips)
    return data.chips
}



// console.log(await getPlayerById(8))