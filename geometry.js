const r = require("raylib");

const isCollided = (meteors, ufo) => {
  for (const meteor of meteors) {
    const index = meteors.indexOf(meteor);
    if (r.CheckCollisionCircleRec(meteor, meteor.radius, ufo)) {
      return { collision: true, index: meteors.indexOf(meteor) };
    }
  }
  return { collision: false, index: meteors.length-1 };
};

module.exports = {
  isCollided,
};
