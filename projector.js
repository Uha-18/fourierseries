const r = require("raylib");
function projector() {
  const start = { x: 0, y: 0 };
  const end = { x: 0, y: 0 };

  return {
    updateProjectors: function (world) {
      const last = world.orbiters.at(-1);
      start.x = last.x;
      start.y = last.y;

      end.x = world.waveX;
      end.y = last.y;
    },
    drawProjector: function () {
      r.DrawLineV(start, end, r.RED);
    },
  };
}

module.exports = { projector };
