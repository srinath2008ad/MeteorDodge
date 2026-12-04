const r = require("raylib");

const config = () => {
  const setup = {
    screen: { width: 800, height: 800 },
    log: r.LOG_NONE,
    fps: 60,
    title: "Meteor Dodge",
  };
  const player = {
    speed: 4,
  }

  return {
    setup,
  };
};

module.exports = {
  config,
};
