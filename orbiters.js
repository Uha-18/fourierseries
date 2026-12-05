const r = require("raylib");

function createOrbiters(world) {
  const { orbitConfig } = world;
  const orbiters = [];

  for (let i = 0; i < orbitConfig.count; i++) {
    const harmonic = 2 * i + 1;

    orbiters.push({
      r: orbitConfig.initialRadius / harmonic,
      speed: orbitConfig.initialSpeed * harmonic,
      angle: 0,
      centerX: 0,
      centerY: 0,
      x: 0,
      y: 0,
    });
  }

  return orbiters;
}

function updateNextOrbit(orbiter, parentX, parentY, dt) {
  orbiter.angle += orbiter.speed * dt;

  orbiter.centerX = parentX;
  orbiter.centerY = parentY;

  orbiter.x = parentX + Math.cos(orbiter.angle) * orbiter.r;
  orbiter.y = parentY + Math.sin(orbiter.angle) * orbiter.r;
}

function updateOrbiters(world, dt) {
  let parentX = world.center.x;
  let parentY = world.center.y;

  world.orbiters.map((orbit) => {
    updateNextOrbit(orbit, parentX, parentY, dt);
    parentX = orbit.x;
    parentY = orbit.y;
  });
}

function drawOrbiters(orbiters) {
  orbiters.map((orbit) => {
    r.DrawCircleLines(orbit.centerX, orbit.centerY, orbit.r, r.WHITE);
    r.DrawLine(orbit.centerX, orbit.centerY, orbit.x, orbit.y, r.WHITE);
    r.DrawCircleV({ x: orbit.x, y: orbit.y }, 3, r.RED);
  });
}

module.exports = {
  createOrbiters,
  updateNextOrbit,
  updateOrbiters,
  drawOrbiters,
};
