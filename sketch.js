const r = require("raylib");
const { config } = require("./config");
const set = require("./utils/setup");
const rs = require("./utils/renderSpace");

const setup = () => {
  const { setup } = config();
  set.initScreen(setup);

  const textures = set.getTextures();
  const { screen } = setup;
  const camera = {
    offset: { x: screen.width / 2, y: screen.height / 2 },
    target: { x: 0, y: 0 },
    rotation: 0,
    zoom: 1,
  };

  return {
    textures,
    setup,
    camera,
  };
};

const update = (world) => {
  rs.update(world.camera);
};

const draw = (world) => {
  const { textures, camera } = world;
  const { space } = textures;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  rs.drawSpace(camera, space);  //background

  r.DrawRectangle(3,3,345,345,r.RED)

  r.EndDrawing();
};

const running = () => {
  return !r.WindowShouldClose();
};
const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
function drawSpace(world, space) {
  r.BeginMode2D(world.camera);
  rs.draw(space, world.camera.rotation);
  r.EndMode2D();
}

