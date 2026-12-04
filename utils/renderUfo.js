const r = require("raylib");

const drawUfo = (ufo, { x, y }) => {
  r.DrawTextureEx(ufo, { x, y }, 0, 1, r.WHITE);
};
const createUfo = (screen, txUFO) => {
  return {
    x: screen.width / 2 - 75,
    y: screen.height / 2 - 50,
    width: txUFO.width,
    height: txUFO.height,
  };
};

const movePlayer = (player, speed = 4) => {
  if (r.IsKeyDown(r.KEY_UP) || r.IsKeyDown(r.KEY_W)) {
    player.y = Math.max(0, player.y - speed);
  }
  if (r.IsKeyDown(r.KEY_DOWN) || r.IsKeyDown(r.KEY_S)) {
    player.y = Math.min(800 - player.height, player.y + speed);
  }
  if (r.IsKeyDown(r.KEY_RIGHT) || r.IsKeyDown(r.KEY_D)) {
    player.x = Math.min(800 - player.width, player.x + speed);
  }
  if (r.IsKeyDown(r.KEY_LEFT) || r.IsKeyDown(r.KEY_A)) {
    player.x = Math.max(0, player.x - speed);
  }
};
module.exports = {
  drawUfo,
  createUfo,
  movePlayer
};
