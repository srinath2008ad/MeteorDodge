const r = require("raylib");

const drawUfo = (ufo, { x, y }) => {
    r.DrawTextureEx(ufo, { x, y }, 0, 1, r.WHITE)
}

module.exports = {
    drawUfo
}