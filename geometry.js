const r=require("raylib")

const isCollided = (meteors, ufo) => {
  for (const meteor of meteors) {
    if (r.CheckCollisionCircleRec(meteor, meteor.radius, ufo)) {
      return true;
    }
  }
  return false;
};


module.exports = {
  isCollided,
  
};
