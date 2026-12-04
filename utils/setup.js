const r = require("raylib");
const path = require("path");

const initScreen = (setup) => {
  const { screen, log, fps, title } = setup;

  r.SetTraceLogLevel(log);
  r.InitWindow(screen.width, screen.height, title);
  r.SetTargetFPS(fps);
};

const getTextures = () => {
  const assetsPath = path.join(__dirname, "../assets");

  const space = r.LoadTexture(path.join(assetsPath, "space.png"));

  const ufo = r.LoadTexture(path.join(assetsPath, "ufo.png"));

  const meteor = r.LoadTexture(path.join(assetsPath, "meteor.png"));
  ufo.width = 157;
  ufo.height = 100;

  meteor.width = 75;
  meteor.height = 75;
  return {
    space,
    ufo,
    meteor,
  };
};

const unloadTextures = (textures) => {
  r.UnloadTexture(textures.space);
  r.UnloadTexture(textures.ufo);
  r.UnloadTexture(textures.meteor);
};

module.exports = {
  initScreen,
  getTextures,
  unloadTextures,
};
