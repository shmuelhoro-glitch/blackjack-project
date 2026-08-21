import { getPlayerById } from "../repositories/players.repo.js";

export async function playerIdentification(req, res, next) {
  const playerId = req.headers["x-player-id"];
  // console.log(playerId)
  if (!playerId) {
    const err = new Error("player not found");
    err.status = 401;
    return next(err);
  }
    req.player = await getPlayerById(playerId);
    if (req.player){
      next()
    }
  }
  


export function middlewareError(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).send(message);
}
