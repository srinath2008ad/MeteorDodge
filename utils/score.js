const r = require("raylib");


const drawScoreBoard = (score) => {
  r.DrawText(`Score ${score.toFixed(2)} `, 300, 20, 30, r.RED);
}

const updateScore = (score,time) => {
  
}
module.exports = {

  drawScoreBoard,
}