const r = require("raylib");

const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  const world = {};
  world.screenDimensions = { width: 1000, height: 500, FPS: 60 };
  world.circle = { x: 120, y: 250, r: 100 };
  world.radiusLine = { start: { x: 120, y: 250 }, end: { x: 300, y: 250 } };
  world.sineProjector = {
    start: world.radiusLine.end,
    end: { x: 300, y: 250 },
  };
  world.angle = 0;
  world.wavePoints = [];

  initializeWindow(world.screenDimensions);

  return world;
};

const initializeWindow = (dimensions) => {
  const { width, height, FPS } = dimensions;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "fourier series");
  r.SetTargetFPS(FPS);
};

const createWavePoints = ({ wavePoints, sineProjector, radiusLine }) => {
  const newPoint = { x: sineProjector.end.x + 1, y: radiusLine.end.y };
  wavePoints.push(newPoint);
};

const updateProjectorLine = ({ sineProjector, radiusLine, wavePoints }) => {
  sineProjector.end.x++;
  if (sineProjector.end.x > r.GetScreenWidth()) {
    sineProjector.end.x = 300;
    wavePoints = [];
  }
  sineProjector.end.y = radiusLine.end.y;
};

const updateRadiusLine = ({ radiusLine, circle }, rad) => {
  radiusLine.end.x = circle.x + Math.cos(rad) * circle.r;
  radiusLine.end.y = circle.y + Math.sin(rad) * circle.r;
};

const update = (world) => {
  const rad = world.angle * (Math.PI / 180) - 90;
  world.angle += -2;

  updateRadiusLine(world, rad);
  updateProjectorLine(world);
  createWavePoints(world);
};

const drawWave = (wavePoints) => {
  wavePoints.map((points) => r.DrawCircleV(points, 3, r.BLUE));
};

const drawText = () => {
  r.DrawText("circle", 40, 400, 40, r.BLACK);
  r.DrawText("sinewave", 500, 400, 40, r.BLACK);
};

const draw = (world) => {
  const { circle, radiusLine, sineProjector, wavePoints } = world;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  r.DrawCircleLines(circle.x, circle.y, circle.r, r.BLACK);
  r.DrawLineV(radiusLine.start, radiusLine.end, r.RED);
  r.DrawCircleV(radiusLine.end, 4, r.BLUE);
  r.DrawLineV(sineProjector.start, sineProjector.end, r.RED);
  drawWave(wavePoints);
  drawText();

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

const loop = (world) => {
  while (running()) {
    update(world);
    draw(world);
  }
};
const main = () => {
  const world = setup();
  loop(world);
  teardown();
};
main();
