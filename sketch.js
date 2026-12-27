const r = require("raylib");
const w = require("./wave");
const o = require("./orbiters");
const p = require("./projector");

const running = () => {
  return !r.WindowShouldClose();
};

const createWorld = () => {
  const world = {};
  world.screenDimensions = { width: 1500, height: 1000, FPS: 60 };
  world.center = { x: 200, y: 500 };
  world.waveX = 400;
  world.wavePoints = [];

  world.orbitConfig = {
    count: 1000,
    initialRadius: (4 * 130) / Math.PI,
    initialSpeed: 1,
  };

  world.projector = p.projector();
  world.orbiters = o.createOrbiters(world);
  world.wave = w.wave();

  initializeWindow(world.screenDimensions);
  return world;
};

const setup = () => {
  return createWorld();
};

const initializeWindow = (dimensions) => {
  const { width, height, FPS } = dimensions;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "fourier epicycles");
  r.SetTargetFPS(FPS);
};

const update = (world) => {
  const { projector, wave } = world;
  if (!r.IsKeyDown(r.KEY_SPACE)) {
    const dt = r.GetFrameTime();

    o.updateOrbiters(world, dt);
    projector.updateProjectors(world);
    wave.updateWave(world);
  }
};

const draw = (world) => {
  const { orbiters, wavePoints, projector, wave } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  o.drawOrbiters(orbiters);
  projector.drawProjector(world);
  // w.drawWavePoints(wavePoints);
  wave.drawPath(wavePoints);

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
