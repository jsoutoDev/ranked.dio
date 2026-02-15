function rankedMatches(wins, loses) {
  let saldoWins = wins - loses;
  let nivel = "";

  if (saldoWins <= 10) {
    nivel = "Ferro";
  } else if (saldoWins >= 11 && saldoWins <= 20) {
    nivel = "Bronze";
  } else if (saldoWins >= 21 && saldoWins <= 50) {
    nivel = "Prata";
  } else if (saldoWins >= 51 && saldoWins <= 80) {
    nivel = "Ouro";
  } else if (saldoWins >= 81 && saldoWins <= 90) {
    nivel = "Diamante";
  } else if (saldoWins >= 91 && saldoWins <= 100) {
    nivel = "Lendário";
  } else if (saldoWins >= 101) {
    nivel = "Imortal";
  }

  return { saldoWins, nivel };
}

const players = [
  { name: "Katarina", wins: 150, loses: 20 },
  { name: "Rute", wins: 75, loses: 12 },
  { name: "Julia", wins: 30, loses: 5 },
  { name: "Rogerio", wins: 8, loses: 2 },
  { name: "Sandra", wins: 6, loses: 1 },
];

for (let i = 0; i < players.length; i++) {
  const player = players[i];

  const resultado = rankedMatches(
    player.wins,
    player.loses,
  );

  console.log(
    `O Herói ${player.name} tem saldo de ${resultado.saldoWins} vitórias e está no nível de ${resultado.nivel}`,
  );
}