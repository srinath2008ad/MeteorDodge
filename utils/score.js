const r = require("raylib");


const drawScoreBoard = (score) => {
  r.DrawText(`Score ${score.toFixed(2)} `, 320, 20, 30, { r: 251, g: 253, b: 216, a: 255 });
}

const updateScore = (score, time) => {

}
module.exports = {

  drawScoreBoard,
}