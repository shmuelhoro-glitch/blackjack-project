


export function calculateHand(ranks) {
  let aces = 0;
  let sum = 0;
  for (const rank of ranks) {
    if (["J", "Q", "K"].includes(rank)) {
      sum += 10;
    } else if (rank === "A") {
      aces += 1;
      sum += 11;
    } else {
      const toNum = Number(rank);
      sum += toNum;
    }
  }
  if (sum > 21) {
    while (aces > 0) {
      sum -= 10;
      aces -= 1;
      if (sum <= 21) {
        return sum;
      }
    }
  }
  return sum;
}

