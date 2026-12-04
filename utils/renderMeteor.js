const r = require("raylib");

const createMeteor = (screen) => {
  // console.log(screen);

  return {
    x: r.GetRandomValue(38, screen.width - 38),
    y: -100,
    radius: 38,
  };
};

const updateMeteor = (obstacles, speed = 4) => {
  let life = 0;
  obstacles.forEach((element, index) => {
    element.y += speed;

    if (element.y - element.radius > 800) {
      obstacles.splice(index, 1);
      life = -1;
    }
  });
  return life;
};

function drawMeteor(obstacles, meteor) {
  obstacles.forEach((element) => {
    r.DrawCircleV(element, element.radius, {
      r: 35,
      g: 254,
      b: 252,
      a: 250,
    });
    r.DrawTexture(
      meteor,
      element.x - element.radius,
      element.y - element.radius,
      r.WHITE,
    );
  });
}
module.exports = {
  createMeteor,
  updateMeteor,
  drawMeteor,
};
