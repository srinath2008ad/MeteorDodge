const r = require("raylib");
const { config } = require("./config");
const set = require("./utils/setup");
const rs = require("./utils/renderSpace");
const ru = require("./utils/renderUfo");
const rm = require("./utils/renderMeteor");
const g = require("./geometry")
const score = require("./utils/score");
const { reset } = require("./utils/gameState");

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

  const player = ru.createUfo(screen, ufo);
  const obstacles = [rm.createMeteor(screen)];
  const isGameOver = false;
  const hasGameStarted = false;

  return {
    setup,
    camera,
    player,
    obstacles,
    ufo,
    space,
    meteor,
    time: 0,
    screen,
    score: 0,
    isGameOver,
    hasGameStarted
  };
};

const drawGameOver = () => {
  r.DrawRectangle(0, 0, 800, 800, { r: 41, g: 56, b: 101, a: 125 });
  r.DrawText("GAME OVER", 270, 300, 40, { r: 251, g: 253, b: 216, a: 255 })
  r.DrawText("Press R to reset", 280, 350, 25, { r: 251, g: 253, b: 216, a: 255 })
};

const update = (world) => {
  const dt = r.GetFrameTime();

  const { camera, player, obstacles } = world;

  if (g.isCollided(obstacles, player)) {
    world.isGameOver = true;
  }

  if (!world.hasGameStarted && r.IsKeyPressed(r.KEY_ENTER)) {
    world.hasGameStarted = true;
  }

  if (r.IsKeyPressed(r.KEY_R) && world.isGameOver) {
    reset(world);
  }

  if (!world.isGameOver && world.hasGameStarted) {
    world.time += dt;
    world.score += dt;

    if (world.time > 2) {
      obstacles.push(rm.createMeteor(world.screen));
      world.time = 0;
    }

    rs.update(camera);
    ru.movePlayer(player);
    rm.updateMeteor(obstacles);
  }
};


const draw = (world) => {
  const { camera, obstacles, isGameOver, hasGameStarted } = world;
  const { space, ufo, meteor } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  rs.drawSpace(camera, space); //background
  ru.drawUfo(ufo, world.player); //ufo


  rm.drawMeteor(obstacles, meteor);

  if (isGameOver) {
    drawGameOver();
  }

  if (!hasGameStarted) {
    r.DrawRectangle(0, 0, 800, 800, { r: 41, g: 56, b: 101, a: 125 });
    r.DrawText("Press Enter to start", 280, 350, 25, { r: 251, g: 253, b: 216, a: 255 })
  }

  score.drawScoreBoard(world.score)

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


