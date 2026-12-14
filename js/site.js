const TRADE = "https://stellarterm.com/#exchange/JETUSA-GDNOLLPGDD3SFP652HNI6USZYQYAKUPLE47ADI6ZH6E5ZHMYXUQQ6USA/XLM-native";
document.querySelectorAll("a.trade").forEach((a) => {
  a.href = TRADE;
});

const clockEl = document.getElementById("clock");
const clockFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  weekday: "short",
  month: "short",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
  timeZoneName: "short",
});

function renderClock() {
  const now = new Date();
  clockEl.textContent = clockFmt.format(now).toUpperCase();
  clockEl.dateTime = now.toISOString();
}
renderClock();
setInterval(renderClock, 250);

document.getElementById("copy").addEventListener("click", async () => {
  const text = document.getElementById("issuer").textContent;
  try {
    await navigator.clipboard.writeText(text);
    document.getElementById("copy").textContent = "Copied";
  } catch {
    document.getElementById("copy").textContent = "Select the issuer";
  }
});

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const net = document.getElementById("net");
const nctx = net.getContext("2d");
let nodes = [];

function sizeNet() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  net.width = Math.floor(innerWidth * dpr);
  net.height = Math.floor(innerHeight * dpr);
  nctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(72, Math.floor((innerWidth * innerHeight) / 18000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() < 0.18 ? 4.2 : 1.4,
    coin: Math.random() < 0.18,
  }));
}

function drawNet(t) {
  nctx.clearRect(0, 0, innerWidth, innerHeight);
  const g = nctx.createLinearGradient(0, 0, 0, innerHeight);
  g.addColorStop(0, "#07111f");
  g.addColorStop(1, "#0a1830");
  nctx.fillStyle = g;
  nctx.fillRect(0, 0, innerWidth, innerHeight);

  nctx.strokeStyle = "rgba(225, 6, 0, 0.05)";
  nctx.lineWidth = 1;
  for (let y = 40; y < innerHeight; y += 48) {
    nctx.beginPath();
    nctx.moveTo(0, y);
    nctx.lineTo(innerWidth, y);
    nctx.stroke();
  }

  if (!reduced) {
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > innerWidth) n.vx *= -1;
      if (n.y < 0 || n.y > innerHeight) n.vy *= -1;
    }
  }

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 140) {
        nctx.strokeStyle = `rgba(247, 247, 245, ${0.16 * (1 - dist / 140)})`;
        nctx.beginPath();
        nctx.moveTo(a.x, a.y);
        nctx.lineTo(b.x, b.y);
        nctx.stroke();
      }
    }
  }

  for (const n of nodes) {
    if (n.coin) {
      nctx.save();
      nctx.translate(n.x, n.y);
      nctx.rotate(reduced ? 0.4 : t * 0.0004 + n.r);
      nctx.strokeStyle = "rgba(225, 6, 0, 0.85)";
      nctx.fillStyle = "rgba(247, 247, 245, 0.08)";
      nctx.lineWidth = 1.2;
      nctx.beginPath();
      nctx.moveTo(0, -7);
      nctx.lineTo(5, 0);
      nctx.lineTo(0, 7);
      nctx.lineTo(-5, 0);
      nctx.closePath();
      nctx.fill();
      nctx.stroke();
      nctx.restore();
    } else {
      nctx.fillStyle = "rgba(247, 247, 245, 0.8)";
      nctx.beginPath();
      nctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      nctx.fill();
    }
  }

  const sweep = reduced ? innerHeight * 0.35 : (t * 0.08) % (innerHeight + 80);
  const beam = nctx.createLinearGradient(0, sweep - 40, 0, sweep);
  beam.addColorStop(0, "rgba(225, 6, 0, 0)");
  beam.addColorStop(1, "rgba(225, 6, 0, 0.08)");
  nctx.fillStyle = beam;
  nctx.fillRect(0, sweep - 40, innerWidth, 40);
}

const flag = document.getElementById("flag");
const fctx = flag.getContext("2d");
const COLS = 36;
const ROWS = 18;

function sizeFlag() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = flag.getBoundingClientRect();
  flag.width = Math.max(2, Math.floor(rect.width * dpr));
  flag.height = Math.max(2, Math.floor(rect.height * dpr));
  fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function flagPoint(u, v, time, w, h) {
  const fly = u * u;
  const primary = Math.sin(time * 2.4 + u * 10.5 + v * 1.6);
  const ripple = Math.sin(time * 4.1 + u * 16.0 - v * 2.2) * 0.28;
  const gust = Math.sin(time * 0.7) * 0.35 + 0.65;
  return {
    x: u * w + Math.sin(time * 1.5 + v * 4) * fly * w * 0.02,
    y: v * h + (primary + ripple) * gust * fly * h * 0.16,
  };
}

function drawFlag(time) {
  const rect = flag.getBoundingClientRect();
  const w = rect.width;
  const h = rect.height;
  fctx.clearRect(0, 0, w, h);
  const pts = [];
  for (let y = 0; y <= ROWS; y++) {
    const row = [];
    for (let x = 0; x <= COLS; x++) {
      row.push(flagPoint(x / COLS, y / ROWS, time, w, h));
    }
    pts.push(row);
  }

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const p00 = pts[y][x];
      const p10 = pts[y][x + 1];
      const p11 = pts[y + 1][x + 1];
      const p01 = pts[y + 1][x];
      const v = (y + 0.5) / ROWS;
      const u = (x + 0.5) / COLS;
      const stripe = Math.floor(v * 13);
      const canton = u < 0.4 && v < 7 / 13;
      fctx.beginPath();
      fctx.moveTo(p00.x, p00.y);
      fctx.lineTo(p10.x, p10.y);
      fctx.lineTo(p11.x, p11.y);
      fctx.lineTo(p01.x, p01.y);
      fctx.closePath();
      if (canton) fctx.fillStyle = "#1d3f8b";
      else fctx.fillStyle = stripe % 2 === 0 ? "#b22234" : "#f7f7f5";
      fctx.fill();
    }
  }

  fctx.fillStyle = "#f7f7f5";
  const stars = [
    [0.05, 0.045], [0.11, 0.045], [0.17, 0.045], [0.23, 0.045], [0.29, 0.045], [0.35, 0.045],
    [0.08, 0.095], [0.14, 0.095], [0.20, 0.095], [0.26, 0.095], [0.32, 0.095],
    [0.05, 0.145], [0.11, 0.145], [0.17, 0.145], [0.23, 0.145], [0.29, 0.145], [0.35, 0.145],
    [0.08, 0.195], [0.14, 0.195], [0.20, 0.195], [0.26, 0.195], [0.32, 0.195],
    [0.05, 0.245], [0.11, 0.245], [0.17, 0.245], [0.23, 0.245], [0.29, 0.245], [0.35, 0.245],
    [0.08, 0.295], [0.14, 0.295], [0.20, 0.295], [0.26, 0.295], [0.32, 0.295],
    [0.05, 0.345], [0.11, 0.345], [0.17, 0.345], [0.23, 0.345], [0.29, 0.345], [0.35, 0.345],
    [0.08, 0.395], [0.14, 0.395], [0.20, 0.395], [0.26, 0.395], [0.32, 0.395],
    [0.05, 0.445], [0.11, 0.445], [0.17, 0.445], [0.23, 0.445], [0.29, 0.445], [0.35, 0.445],
  ];
  for (const [u, v] of stars) {
    const p = flagPoint(u, v, time, w, h);
    fctx.beginPath();
    fctx.arc(p.x, p.y, Math.max(0.7, w * 0.006), 0, Math.PI * 2);
    fctx.fill();
  }
}

let started = 0;
function frame(ts) {
  if (!started) started = ts;
  const t = reduced ? 1.2 : (ts - started) / 1000;
  drawNet(ts);
  drawFlag(t);
  requestAnimationFrame(frame);
}

sizeNet();
sizeFlag();
addEventListener("resize", () => {
  sizeNet();
  sizeFlag();
});
requestAnimationFrame(frame);
