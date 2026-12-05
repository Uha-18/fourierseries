const r = require("raylib");
const w = require("./wave");
const o = require("./orbiters");
const p = require("./projector");

function running() {
  return !r.WindowShouldClose();
}

function createWorld() {
  const world = {};
  world.screenDimensions = { width: 1500, height: 1000, FPS: 60 };
  world.center = { x: 200, y: 500 };
  world.waveX = 400;
  world.wavePoints = [];

  world.orbitConfig = {
    count: 10000,
    initialRadius: (4 * 130) / Math.PI,
    initialSpeed: 1,
  };
  world.horizontalProjector = {
    start: { x: 0, y: 0 },
    end: { x: 0, y: 0 },
  };

  world.orbiters = o.createOrbiters(world);

  initializeWindow(world.screenDimensions);
  return world;
}

function setup() {
  return createWorld();
}

function initializeWindow(dimensions) {
  const { width, height, FPS } = dimensions;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "fourier epicycles");
  r.SetTargetFPS(FPS);
}

function update(world) {
  if (!r.IsKeyDown(r.KEY_SPACE)) {
    const dt = r.GetFrameTime();

    o.updateOrbiters(world, dt);
    p.updateProjectors(world);
    w.updateWave(world);
  }
}

function draw(world) {
  const { orbiters, wavePoints } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  o.drawOrbiters(orbiters);
  p.drawProjector(world);
  w.drawWavePoints(wavePoints);
  w.drawPath(wavePoints);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
