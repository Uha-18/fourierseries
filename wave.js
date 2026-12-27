const r = require("raylib");
function wave() {
  return {
    updateWave: function (world) {
      const last = world.orbiters.at(-1);

      world.wavePoints.push({
        x: world.waveX,
        y: last.y,
      });

      world.waveX++;

      if (world.waveX > 1500) {
        world.waveX = 400;
        world.wavePoints = [];
      }
    },

    drawWavePoints: function (wavePoints) {
      wavePoints.map((point) => r.DrawCircleV(point, 3, r.YELLOW));
    },

    drawPath: function (path) {
      for (let i = 1; i < path.length; i++) {
        const prev = path[i - 1];
        const curr = path[i];

        r.DrawLine(
          Math.round(prev.x),
          Math.round(prev.y),
          Math.round(curr.x),
          Math.round(curr.y),
          r.YELLOW,
        );
      }
    },
  };
}
module.exports = { wave };
