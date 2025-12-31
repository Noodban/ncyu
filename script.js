const player = document.getElementById("player");
const game = document.getElementById("game");

let x = 280;
let y = 180;
const speed = 6;

const keys = {};

document.addEventListener("keydown", e => {
  keys[e.key.toLowerCase()] = true;
});

document.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

function update() {
  if (keys["a"] || keys["arrowleft"]) x -= speed; // 左
  if (keys["d"] || keys["arrowright"]) x += speed; // 右
  if (keys["w"] || keys["arrowup"]) y -= speed; // 上
  if (keys["s"] || keys["arrowdown"]) y += speed; // 下

  // 邊界限制
  x = Math.max(0, Math.min(x, game.clientWidth - player.clientWidth));
  y = Math.max(0, Math.min(y, game.clientHeight - player.clientHeight));

  // 更新位置
  player.style.left = x + "px";
  player.style.top = y + "px";

  requestAnimationFrame(update);
}

update();