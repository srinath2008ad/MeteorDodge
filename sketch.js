const r = require("raylib");
const { config } = require("./config");

const running = () => {
  return !r.WindowShouldClose();
};

const initScreen = (setup) => {
  const { screen, log, fps, title } = setup;

  r.SetTraceLogLevel(log);
  r.InitWindow(screen.width, screen.height, title);
  r.SetTargetFPS(fps);
};

const setup = () => {
  const { setup } = config();
  initScreen(setup);
};

const update = (world) => {};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawRectangle(23, 32, 234, 234, r.RED);

  r.EndDrawing();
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
