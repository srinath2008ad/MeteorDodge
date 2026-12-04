const r = require("raylib");
const g = require("../geometry");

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

function shoot(bullets, obstacles) {
  bullets.forEach((element, index) => {
    element.y -= 10;
    const collid = g.isCollided(obstacles, element);
    if (collid.collision) {
      obstacles.splice(collid.index, 1);
      bullets.splice(index, 1);
    }
    if (element.y + element.height < 0) {
      bullets.shift();
    }
  });
}
const createBullet = (x, y) => {
  return {
    x,
    y,
    width: 3,
    height: 10,
  };
};

const  updateBullets=(player, bullets) =>{
  const x = player.x + player.width / 2;
  const y = player.y + player.height / 5;
  bullets.push(createBullet(x, y));
}

module.exports = {
  drawUfo,
  createUfo,
  movePlayer,
  shoot,
  updateBullets
};
