const r = require("raylib");

function drawSpace(camera, space) {
  r.BeginMode2D(camera);
  draw(space, camera.rotation);
  r.EndMode2D();
}

const draw = (space, rotation) => {
  const { width, height } = space;
  r.DrawTexturePro(
    space,
    { x: 0, y: 0, width, height },
    { x: 0, y: 0, width, height },
    { x: width / 2, y: height / 2 },
    rotation,
    r.WHITE,
  );
};

const update = (camera) => {
  camera.rotation += 0.5;
}

module.exports = {
  update,
  draw,
  drawSpace
}
