const rm = require("./renderMeteor");

const reset = (world) => {
    world.isGameOver = false;
    world.obstacles.splice(0);
    world.obstacles.push(rm.createMeteor(world.screen));
    world.score = 0;
    world.time = 0;
};

module.exports = {
    reset
}