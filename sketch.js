const r = require("raylib");
const { config } = require("./config");
const set = require("./utils/setup");
const rs = require("./utils/renderSpace");
const ru = require("./utils/renderUfo");
const rm = require("./utils/renderMeteor");
const g = require("./geometry");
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

  const bullets = [];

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
    hasGameStarted,
    bullets,
    complexity: 2,
  };
};

const drawGameOver = () => {
  r.DrawRectangle(0, 0, 800, 800, { r: 41, g: 56, b: 101, a: 125 });
  r.DrawText("GAME OVER", 270, 300, 40, { r: 251, g: 253, b: 216, a: 255 });
  r.DrawText("Press R to reset", 280, 350, 25, {
    r: 251,
    g: 253,
    b: 216,
    a: 255,
  });
};

const update = (world) => {
  const dt = r.GetFrameTime();

  const { camera, player, obstacles, bullets } = world;

  if (world.score > 5 && world.score < 20) {
    world.complexity = 1.5;
  }
  if (world.score > 20 && world.score < 30) {
    world.complexity = 1;
  }
  if (world.score > 30) {
    world.complexity = 0.7;
  }

  if (g.isCollided(obstacles, player).collision) {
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

    if (world.time > world.complexity) {
      obstacles.push(rm.createMeteor(world.screen));
      world.time = 0;
    }
    if (r.IsKeyPressed(r.KEY_SPACE)) {
      ru.updateBullets(player, bullets);
    }

    ru.shoot(bullets, obstacles);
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
  world.bullets.forEach((element) => {
    r.DrawRectangleRec(element, r.ORANGE);
  });

  if (isGameOver) {
    drawGameOver();
  }

  if (!hasGameStarted) {
    r.DrawRectangle(0, 0, 800, 800, { r: 41, g: 56, b: 101, a: 125 });
    r.DrawText("Press Enter to start", 280, 350, 25, {
      r: 251,
      g: 253,
      b: 216,
      a: 255,
    });
  }

  score.drawScoreBoard(world.score);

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
// function updateBullets(player, bullets) {
//   const x = player.x + player.width / 2;
//   const y = player.y + player.height / 5;
//   bullets.push(createBullet(x, y));
// }
