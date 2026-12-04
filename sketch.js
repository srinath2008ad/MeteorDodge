const r = require("raylib");
const { config } = require("./config");
const set = require("./utils/setup");
const rs = require("./utils/renderSpace");
const ru = require("./utils/renderUfo");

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

  const player = {
    x: screen.width / 2 - 75,
    y: screen.height / 2 - 50,
    width: textures.ufo.width,
    height: textures.ufo.height,
  }

  return {
    textures,
    setup,
    camera,
    player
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
}

const update = (world) => {

  const { camera, player } = world;

  rs.update(camera);
  movePlayer(player)
};

const draw = (world) => {
  const { textures, camera } = world;
  const { space, ufo } = textures;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  rs.drawSpace(camera, space);  //background
  ru.drawUfo(ufo, world.player); //ufo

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

