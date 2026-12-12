/*
  What this controls: the slowly scrolling candlestick chart behind the Business page.
  Edit this when: you want faster/slower movement (SPEED) or bigger/smaller candles.
  It reads colors from the theme (emerald, danger, accent), so recoloring the theme recolors this.
*/

const SPEED = 22; // pixels per second

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function startCandles(canvas) {
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = getComputedStyle(document.documentElement);
  const upColor = css.getPropertyValue("--color-emerald").trim() || "#2aa876";
  const downColor = css.getPropertyValue("--color-danger").trim() || "#e85d4c";
  const lineColor = css.getPropertyValue("--color-accent").trim() || "#c9a227";

  let width = 0;
  let height = 0;
  let candleWidth = 12;
  let step = 20;
  let candles = [];
  let offset = 0;
  let lastTime = 0;
  let frameId = null;
  let resizeTimer = null;

  function nextCandle(prevClose) {
    const drift = (0.5 - prevClose) * 0.05;
    const close = clamp(prevClose + drift + (Math.random() - 0.5) * 0.14, 0.12, 0.88);
    const high = Math.max(prevClose, close) + Math.random() * 0.045;
    const low = Math.min(prevClose, close) - Math.random() * 0.045;
    return { open: prevClose, close, high, low };
  }

  function fillCandles() {
    const needed = Math.ceil(width / step) + 3;
    candles = [];
    let prev = 0.5;
    for (let i = 0; i < needed; i++) {
      const candle = nextCandle(prev);
      candles.push(candle);
      prev = candle.close;
    }
  }

  function toY(price) {
    return height * (0.9 - price * 0.8);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    candleWidth = width < 700 ? 8 : 12;
    step = candleWidth + (width < 700 ? 6 : 9);
    offset = 0;
    fillCandles();
    draw();
  }

  function drawGrid() {
    ctx.strokeStyle = lineColor;
    ctx.globalAlpha = 0.07;
    ctx.lineWidth = 1;
    for (let i = 1; i < 7; i++) {
      const y = (height / 7) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    drawGrid();

    candles.forEach((candle, i) => {
      const x = i * step - offset + candleWidth / 2;
      const isUp = candle.close >= candle.open;
      const color = isUp ? upColor : downColor;
      const yOpen = toY(candle.open);
      const yClose = toY(candle.close);

      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1.2;

      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(x, toY(candle.high));
      ctx.lineTo(x, toY(candle.low));
      ctx.stroke();

      ctx.globalAlpha = 0.5;
      ctx.fillRect(x - candleWidth / 2, Math.min(yOpen, yClose), candleWidth, Math.max(2, Math.abs(yOpen - yClose)));
    });

    // moving-average line across the closes
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    const window = 6;
    candles.forEach((_, i) => {
      const from = Math.max(0, i - window + 1);
      const slice = candles.slice(from, i + 1);
      const avg = slice.reduce((sum, c) => sum + c.close, 0) / slice.length;
      const x = i * step - offset + candleWidth / 2;
      if (i === 0) ctx.moveTo(x, toY(avg));
      else ctx.lineTo(x, toY(avg));
    });
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function tick(time) {
    const dt = Math.min((time - lastTime) / 1000 || 0, 0.1);
    lastTime = time;
    offset += SPEED * dt;
    while (offset >= step) {
      offset -= step;
      candles.shift();
      candles.push(nextCandle(candles[candles.length - 1].close));
    }
    draw();
    frameId = requestAnimationFrame(tick);
  }

  function start() {
    if (reduceMotion || frameId) return;
    lastTime = performance.now();
    frameId = requestAnimationFrame(tick);
  }

  function stop() {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = null;
  }

  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  }

  function onVisibility() {
    if (document.hidden) stop();
    else start();
  }

  resize();
  start();
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);

  return function destroy() {
    stop();
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}