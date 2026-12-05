const s = require("./sketch");

function loop(world) {
  while (s.running()) {
    s.update(world);
    s.draw(world);
  }
}
function main() {
  const world = s.setup();
  loop(world);
  s.teardown();
}
main();
