const r = require("raylib");

const config = () => {
  const setup = {
    screen: { width: 600, height: 600 },
    log: r.LOG_NONE,
    fps: 60,
    title: "Meteor Douge",
  };

  return {
    setup,
  };
};

module.exports = {
  config,
};
