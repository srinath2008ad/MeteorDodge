const r = require("raylib");
const { config } = require("./config");
const set = require("./utils/setup");
const rs = require("./utils/renderSpace");
const ru = require("./utils/renderUfo");
const { log } = require("node:console");

const setup = () => {
  const { setup } = config();
  set.initScreen(setup);

  const { meteor, ufo, space } = set.getTextures();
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
    width: ufo.width,
    height: ufo.height,
  };
  const obstacles = {
    x: 400,
    y: -100,
    radius: 38,
  };
  return {
    // textures,
    setup,
    camera,
    player,
    obstacles,
    ufo,
    space,
    meteor,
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
const updateMeteor = (meteor, speed = 4) => {
  meteor.y += speed;
};

const checkCollision = (meteors, ufo) => {
  return r.CheckCollisionCircleRec(meteors, meteors.radius, ufo);
};
const gameOver = () => {
  r.DrawRectangle(0, 0, 800, 800, r.ColorAlpha(r.WHITE, 0.5));
};
const update = (world) => {
  const { camera, player, obstacles } = world;

  rs.update(camera);
  movePlayer(player);
  updateMeteor(obstacles);
};

const draw = (world) => {
  const { camera, obstacles ,player} = world;
  const { space, ufo, meteor } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  rs.drawSpace(camera, space); //background
  ru.drawUfo(ufo, world.player); //ufo

  drawMeteor(obstacles, meteor);
  if (checkCollision(obstacles, player)) {
    gameOver();
  }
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

function drawMeteor(obstacles, meteor) {
  r.DrawCircleV(obstacles, obstacles.radius, { r: 35, g: 254, b: 252, a: 250 });

  r.DrawTexture(
    meteor,
    obstacles.x - obstacles.radius,
    obstacles.y - obstacles.radius,
    r.WHITE,
  );
}
