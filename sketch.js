const r = require("raylib");
const { config } = require("./config");
const set = require("./utils/setup");
const rs = require("./utils/renderSpace");
const ru = require("./utils/renderUfo");
const rm = require("./utils/renderMeteor");
const g = require("./geometry")
const score = require("./utils/score")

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
    score:0
  };
};



const gameOver = () => {
  r.DrawRectangle(0, 0, 800, 800, r.ColorAlpha(r.WHITE, 0.5));
};

const update = (world) => {
  const dt = r.GetFrameTime();
  world.time += dt;
  world.score += dt;

  const { camera, player, obstacles } = world;

  //create obts
  //
  if (world.time > 2) {
    obstacles.push(rm.createMeteor(world.screen));
    world.time = 0;
  }

  rs.update(camera);
  ru.movePlayer(player);
  rm.updateMeteor(obstacles);
};

const draw = (world) => {
  const { camera, obstacles, player } = world;
  const { space, ufo, meteor } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  rs.drawSpace(camera, space); //background
  ru.drawUfo(ufo, world.player); //ufo

  
  rm.drawMeteor(obstacles, meteor);


  //change this
  if (g.isCollided(obstacles, player)) {
    gameOver();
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


