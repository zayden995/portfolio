/**
 * The Projects wheel. Started by initMotion() in motion.ts, so it only ever
 * runs when motion is allowed; without it the section is a plain list.
 *
 * - One flick (or swipe, or arrow key) moves exactly one project. While the
 *   wheel fills the screen it takes the scroll; it lets go after the last
 *   project, and before the first when scrolling up.
 * - The wheel moves on a spring, so a card runs a little past its spot and
 *   pulls back.
 * - Pictures swing along an arc on the left (across the top on narrower
 *   screens). They are drawn in WebGL as soft surfaces, so they bulge like a
 *   bubble while moving and are slightly curved at rest. Without WebGL the
 *   plain pictures move instead, flat.
 * - On wide screens each project's tile tumbles along the opposite arc.
 * - The title rolls letter by letter as the project changes.
 */
import { gsap } from 'gsap';
import type Lenis from 'lenis';

export type WheelHook = (data: { deltaY: number; event: WheelEvent | TouchEvent }) => boolean;

/** Wide: pictures on the left, tiles on the right, text in the middle. */
export const WHEEL_WIDE = '(min-width: 1100px) and (min-height: 600px)';
/** Narrower: the arc across the top, text and tile beneath. */
export const WHEEL_NARROW = '(max-width: 1099px) and (min-height: 700px)';

const STEP_GAP = 140; // ms of wheel silence that ends one flick
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/**
 * Sets the wheel up on `section` and returns the function that takes it
 * down again (gsap.matchMedia calls it when the screen stops qualifying).
 * Returns a no-op, leaving the plain list, if the content will not fit.
 */
export function stageProjectWheel(
  section: HTMLElement,
  lenis: Lenis,
  setHook: (hook: WheelHook | null) => void,
  wide: boolean,
): () => void {
  const stage = section.querySelector<HTMLElement>('[data-wheel-stage]');
  if (!stage) return () => {};
  const items = [...stage.querySelectorAll<HTMLElement>('.pw-item')];
  const N = items.length;
  if (!N) return () => {};
  const html = document.documentElement;
  const q = <T extends HTMLElement>(el: HTMLElement, sel: string) => el.querySelector<T>(sel)!;
  const imgs = items.map((it) => q(it, '.pw-img'));
  const infos = items.map((it) => q(it, '.pw-info'));
  const texts = items.map((it) => q(it, '.pw-text'));
  const tiles = items.map((it) => q(it, '.pw-tile'));
  const names = items.map((it) => q(it, '.pw-name'));
  const dots = [...stage.querySelectorAll<HTMLElement>('.pw-dots i')];

  section.classList.add('is-wheel', wide ? 'is-wide' : 'is-narrow');

  /* The pictures' size and the narrow layout's text position depend on the
     stage, so measure before deciding the content fits. */
  const W0 = stage.clientWidth;
  const H0 = stage.clientHeight;
  const cardW = (W: number, H: number) => (wide ? Math.min(W * 0.3, H * 0.9, 600) : Math.min(W * 0.62, 480));
  const narrowCardY = (H: number) => Math.max(H * 0.2, 150);
  const infoTop = (W: number, H: number) => narrowCardY(H) + (cardW(W, H) * 0.625) / 2 + 22;
  if (!wide) section.style.setProperty('--info-top', infoTop(W0, H0) + 'px');
  const tileW = clamp(H0 * 0.32, 250, 300);
  section.style.setProperty('--tile-w', tileW + 'px');

  const fits = wide
    ? texts.every((t) => t.offsetHeight < H0 - 140) && tiles.every((t) => t.offsetHeight < H0 - 100)
    : infos.every((info) => {
        /* The info box is stretched to the stage bottom; what matters is its
           content's height. */
        const kids = [...info.children] as HTMLElement[];
        const content = kids.reduce((h, k) => h + k.offsetHeight, 0) + 16 + 48;
        return infoTop(W0, H0) + content <= H0;
      });
  if (!fits) {
    section.classList.remove('is-wheel', 'is-wide', 'is-narrow');
    section.style.removeProperty('--info-top');
    section.style.removeProperty('--tile-w');
    return () => {};
  }
  html.classList.add('has-wheel');

  /* Each title becomes one span per letter, so it can roll. */
  const original = names.map((n) => n.textContent ?? '');
  const chars = names.map((n, i) => {
    n.setAttribute('aria-label', original[i]);
    n.innerHTML = [...original[i]]
      .map((c) => `<span class="ch" aria-hidden="true">${c === '&' ? '&amp;' : c === '<' ? '&lt;' : c}</span>`)
      .join('');
    return [...n.querySelectorAll<HTMLElement>('.ch')];
  });
  /* What fades as the project changes: the text on wide screens (the tiles
     stay on their arc), the text and tile together on narrow ones. */
  const fadeOf = (i: number) => (wide ? texts[i] : infos[i]);
  const partsOf = (i: number) =>
    [...fadeOf(i).querySelectorAll<HTMLElement>('.pw-n, .pw-chips, .pw-visit, .pw-blurb, .pw-tile')];
  items.forEach((_, i) => gsap.set(fadeOf(i), { autoAlpha: i === 0 ? 1 : 0 }));

  let idx = 0;
  let active = 0;
  let pos = 0;
  let sv = 0;
  let vel = 0;
  let locked = false;
  let lastWheel = 0;
  let wAcc = 0;
  let arriving = false;
  let lastAbs = 0;
  let pending = 0;
  let lastT = 0;
  let bend = 0.07;
  let bendV = 0;
  let wave = 0;
  let waveV = 0;
  dots[0]?.classList.add('on');

  function show(to: number) {
    const from = active;
    if (to === from) return;
    active = to;
    dots.forEach((d, k) => d.classList.toggle('on', k === to));
    gsap.to(chars[from], { yPercent: -110, duration: 0.6, stagger: 0.022, ease: 'cinematic', overwrite: true });
    gsap.to(partsOf(from), { autoAlpha: 0, duration: 0.3, overwrite: true });
    gsap.to(fadeOf(from), { autoAlpha: 0, duration: 0.2, delay: 0.55, overwrite: true });
    gsap.set(fadeOf(to), { autoAlpha: 1, overwrite: true });
    gsap.fromTo(
      chars[to],
      { yPercent: 110 },
      { yPercent: 0, duration: 0.7, stagger: 0.026, ease: 'cinematic', overwrite: true },
    );
    gsap.fromTo(
      partsOf(to),
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.15, ease: 'power2.out', overwrite: true },
    );
  }

  function step(dir: number) {
    const to = clamp(idx + dir, 0, N - 1);
    if (to === idx) return;
    idx = to;
    locked = true;
    show(to);
  }

  const stageTop = () => stage.getBoundingClientRect().top + window.scrollY;

  /** Does a move this way belong to the wheel? Only while it is at, or about
   *  to reach, the top of the screen, and only if a project is left that way. */
  function owns(dir: number, delta: number, y: number, target: number) {
    const top = stageTop();
    const vh = window.innerHeight;
    if (dir > 0) return idx < N - 1 && target + delta >= top - 1 && y < top + 2 && y > top - vh * 1.5;
    return idx > 0 && target + delta <= top + 1 && y > top - 2 && y < top + vh * 1.5;
  }

  /* The mouse wheel and trackpad come through Lenis, which asks this hook
     first: returning false keeps Lenis from scrolling. */
  const hook: WheelHook = ({ deltaY, event }) => {
    if (!(event instanceof WheelEvent) || lenis.isStopped) return true;
    const dir = Math.sign(deltaY);
    if (!dir) return true;
    const now = performance.now();
    const gap = now - lastWheel;
    lastWheel = now;
    /* A new push: after a pause, or another click of a mouse wheel (clicks
       come as equal, large steps). A trackpad keeps sending smaller and
       smaller steps after the fingers lift; those are not new pushes, so one
       flick is one project. */
    const abs = Math.abs(deltaY);
    const fresh = gap > STEP_GAP || (abs >= 50 && Math.abs(abs - lastAbs) < 0.5);
    lastAbs = abs;
    if (!owns(dir, deltaY, lenis.animatedScroll, lenis.targetScroll)) {
      /* On the first or last project, the push that brought it here is spent
         on it: the wheel lets go only once the card has settled and a new
         push comes, so the end project is never skipped past. */
      const atEnd = dir > 0 ? idx === N - 1 : idx === 0;
      const held = atEnd && Math.abs(window.scrollY - stageTop()) <= 2 && (locked || (wAcc === -1 && !fresh));
      if (!held) return true;
      event.preventDefault();
      return false;
    }
    event.preventDefault();
    if (Math.abs(window.scrollY - stageTop()) > 2) {
      /* Arriving: frame() glides the wheel into place. The rest of this push
         is spent; the next one moves a project. */
      arriving = true;
      wAcc = -1;
      return false;
    }
    /* Mid-move, a new push is remembered and played when the move settles,
       so a steadily rolled wheel keeps turning. */
    if (locked) {
      if (fresh) pending = dir;
      else if (pending !== dir) pending = 0;
      return false;
    }
    if (wAcc === -1) {
      if (!fresh) return false;
      wAcc = 0;
    }
    wAcc += abs;
    if (wAcc >= 25) {
      wAcc = -1;
      step(dir);
    }
    return false;
  };
  setHook(hook);

  /* Touch scrolls natively (Lenis leaves it alone), so swipes are read here. */
  let ty: number | null = null;
  let alignedAtStart = false;
  const onTouchStart = (e: TouchEvent) => {
    ty = e.touches[0].clientY;
    alignedAtStart = Math.abs(window.scrollY - stageTop()) <= 2;
  };
  const onTouchMove = (e: TouchEvent) => {
    if (ty === null) return;
    const dy = ty - e.touches[0].clientY;
    const dir = Math.sign(dy);
    if (!dir || !owns(dir, dy, window.scrollY, window.scrollY)) return;
    e.preventDefault();
    if (!alignedAtStart) {
      lenis.scrollTo(stageTop(), { immediate: true, force: true });
      return;
    }
    if (!locked && Math.abs(dy) > 40) {
      step(dir);
      ty = null;
    }
  };
  const onTouchEnd = () => {
    ty = null;
  };
  const onKey = (e: KeyboardEvent) => {
    const dir = ({ ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 } as Record<string, number>)[e.key];
    const t = e.target as HTMLElement | null;
    if (!dir || lenis.isStopped || t?.closest('input, textarea, select, [contenteditable]')) return;
    if (Math.abs(window.scrollY - stageTop()) > 2 || !owns(dir, dir * 40, window.scrollY, window.scrollY)) return;
    e.preventDefault();
    if (!locked) step(dir);
  };
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('keydown', onKey);

  const gl = createGL(stage, items.map((it) => it.dataset.tex ?? ''));
  if (gl) section.classList.add('has-gl');

  function frame() {
    const now = performance.now();
    const W = stage!.clientWidth;
    const H = stage!.clientHeight;

    /* The spring: about 10% overshoot, stepped at 60 a second whatever the
       screen's refresh rate. */
    const before = pos;
    const steps = clamp(Math.round((now - (lastT || now - 16.7)) / 16.7), 1, 4);
    for (let k = 0; k < steps; k++) {
      sv = (sv + (idx - pos) * 0.034) * 0.8;
      pos += sv;
    }
    lastT = now;
    vel = pos - before;
    /* Settling in: our own glide rather than a Lenis scrollTo, which can stall
       while wheel events keep arriving and leave the page stuck. */
    if (arriving) {
      const top = stageTop();
      const y = window.scrollY;
      /* The browser rounds scroll positions to whole pixels, so the last few
         are taken in one go or the glide never quite arrives. */
      const done = Math.abs(top - y) < 4;
      lenis.scrollTo(done ? top : y + (top - y) * 0.2, { immediate: true, force: true });
      if (done) arriving = false;
    }
    /* Unlocked once the card is nearly home; the overshoot finishes on its own. */
    if (locked && Math.abs(idx - pos) < 0.12 && Math.abs(sv) < 0.02) {
      locked = false;
      if (pending) {
        const dir = pending;
        pending = 0;
        step(dir);
      }
    }
    if (!locked && wAcc === -1 && now - lastWheel > STEP_GAP) wAcc = 0;

    const cw = cardW(W, H);
    const ch = cw * 0.625;
    const list: GLCard[] = [];
    items.forEach((_, i) => {
      const d = i - pos;
      const ad = Math.abs(d);
      let x: number;
      let y: number;
      let rot: number;
      let tilt = 0;
      if (wide) {
        const R = H * 0.62;
        const th = d * 0.8;
        x = W * 0.2 - R + R * Math.cos(th);
        y = H / 2 + R * Math.sin(th);
        rot = th * 0.8;
        tilt = ((12 - Math.min(ad, 1) * 6) * Math.PI) / 180;
      } else {
        const R = Math.max(W, H) * 0.9;
        const th = d * ((cw * 1.08) / R);
        const cy = narrowCardY(H) + R;
        x = W / 2 + R * Math.sin(th);
        y = cy - R * Math.cos(th);
        rot = th;
      }
      const s = 1 - Math.min(ad, 2) * 0.12;
      const a = clamp(2.2 - ad, 0, 1);
      const img = imgs[i];
      img.style.width = cw + 'px';
      img.style.height = ch + 'px';
      img.style.visibility = a < 0.02 ? 'hidden' : '';
      if (!gl) img.style.opacity = String(a);
      img.style.transform =
        `translate3d(${x - cw / 2}px,${y - ch / 2}px,0) rotate(${rot}rad) ` +
        `rotateY(${tilt}rad) rotateX(${(-vel * 240).toFixed(2)}deg) scale(${s})`;
      list.push({ i, x, y, w: cw, h: ch, rot, tilt, s, a, ad });

      if (wide) {
        const t = tiles[i];
        const R2 = H * 0.62;
        const th2 = d * 0.8;
        const tx = W * 0.76 + R2 - R2 * Math.cos(th2);
        const tyy = H / 2 + R2 * Math.sin(th2);
        t.style.opacity = String(clamp(2.1 - ad, 0, 1));
        t.style.visibility = ad > 2.1 ? 'hidden' : '';
        t.style.transform =
          `translate3d(${tx - tileW / 2}px,${tyy - t.offsetHeight / 2}px,0) rotate(${-th2 * 0.6}rad) ` +
          `rotateX(${d * 55}deg) rotateY(${-d * 25 - 10}deg) scale(${s})`;
      }
    });

    if (gl) {
      /* The bubble is a spring too: it swells with speed and wobbles as it
         settles. */
      const av = Math.abs(vel);
      bendV += (0.07 + Math.min(av * 18, 0.42) - bend) * 0.16;
      bendV *= 0.8;
      bend += bendV;
      waveV += (clamp(vel * 14, -0.3, 0.3) - wave) * 0.14;
      waveV *= 0.8;
      wave += waveV;
      gl.draw(list, { bend, wave, lens: 0.05 + Math.min(av * 7, 0.3) });
    }
  }
  gsap.ticker.add(frame);

  return () => {
    gsap.ticker.remove(frame);
    setHook(null);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
    window.removeEventListener('keydown', onKey);
    gl?.destroy();
    items.forEach((_, i) => {
      gsap.killTweensOf([fadeOf(i), ...partsOf(i), ...chars[i]]);
      gsap.set([fadeOf(i), ...partsOf(i)], { clearProps: 'all' });
      names[i].textContent = original[i];
      names[i].removeAttribute('aria-label');
      imgs[i].removeAttribute('style');
      tiles[i].removeAttribute('style');
    });
    dots.forEach((d) => d.classList.remove('on'));
    section.classList.remove('is-wheel', 'is-wide', 'is-narrow', 'has-gl');
    section.style.removeProperty('--info-top');
    section.style.removeProperty('--tile-w');
    html.classList.remove('has-wheel');
  };
}

/* ---------------------------------------------------------------------------
   WebGL pictures

   Each picture is a finely divided surface rather than a flat box, so it can
   bulge: the vertex shader pushes its middle towards the viewer by `bend`
   (plus a ripple, `wave`, in the direction of travel), and the fragment shader
   magnifies the centre like a lens and rounds the corners. Plain WebGL, no
   library. Returns null when WebGL is unavailable or fails to compile.
   --------------------------------------------------------------------------- */
type GLCard = {
  i: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  tilt: number;
  s: number;
  a: number;
  ad: number;
};

const VS = `attribute vec2 aPos;
uniform vec2 uRes,uC,uSize;uniform float uRot,uTilt,uBend,uWave,uScale;
varying vec2 vUv;varying float vZ;
void main(){
  vec2 p=aPos;
  float dome=cos(p.x*3.14159)*cos(p.y*3.14159);
  float z=uBend*dome+uWave*sin(p.y*3.14159)*cos(p.x*1.6);
  vec3 q=vec3(p*uSize*uScale,z*uSize.x*uScale);
  float cy=cos(uTilt),sy=sin(uTilt);
  q=vec3(q.x*cy+q.z*sy,q.y,-q.x*sy+q.z*cy);
  float c=cos(uRot),s=sin(uRot);
  q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c);
  float k=1100.0/(1100.0-q.z);
  vec2 cl=(uC+q.xy*k)/uRes*2.0-1.0;cl.y=-cl.y;
  gl_Position=vec4(cl,0.0,1.0);
  vUv=p+0.5;vZ=z;
}`;

/* highp: uSize is shared with the vertex shader, and a uniform used in both
   must have the same precision or the program will not link. */
const FS = `precision highp float;
uniform sampler2D uTex;uniform vec2 uSize;uniform float uAlpha,uRad,uLens;
varying vec2 vUv;varying float vZ;
void main(){
  vec2 d=vUv-0.5;
  vec2 uv=0.5+d*(1.0-uLens*(1.0-dot(d,d)*2.0));
  vec3 col=texture2D(uTex,uv).rgb*(0.93+vZ*0.9);
  vec2 qq=abs((vUv-0.5)*uSize)-(uSize*0.5-uRad);
  float sd=length(max(qq,0.0))+min(max(qq.x,qq.y),0.0)-uRad;
  float a=clamp(0.5-sd,0.0,1.0)*uAlpha;
  gl_FragColor=vec4(col*a,a);
}`;

function createGL(stage: HTMLElement, urls: string[]) {
  const cv = document.createElement('canvas');
  cv.className = 'pw-gl';
  cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: true, alpha: true });
  if (!gl) return null;

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  const prog = gl.createProgram()!;
  try {
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'link');
  } catch (err) {
    console.warn('Projects wheel: WebGL off,', err);
    return null;
  }
  gl.useProgram(prog);
  stage.insertBefore(cv, stage.firstChild);

  /* A 28 × 28 grid: fine enough for a smooth bulge. */
  const G = 28;
  const pts: number[] = [];
  const idx: number[] = [];
  for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) pts.push(i / G - 0.5, j / G - 0.5);
  for (let j = 0; j < G; j++)
    for (let i = 0; i < G; i++) {
      const a = j * (G + 1) + i;
      idx.push(a, a + 1, a + G + 1, a + 1, a + G + 2, a + G + 1);
    }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(
    ['uRes', 'uC', 'uSize', 'uRot', 'uTilt', 'uBend', 'uWave', 'uScale', 'uTex', 'uAlpha', 'uRad', 'uLens'].map((n) => [
      n,
      gl.getUniformLocation(prog, n),
    ]),
  ) as Record<string, WebGLUniformLocation | null>;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const tex = urls.map((url) => {
    const t = { id: gl.createTexture(), ok: false };
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, t.id);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      t.ok = true;
    };
    im.src = url;
    return t;
  });

  /* Drawing only while the stage is on screen saves the GPU elsewhere. */
  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(stage);

  return {
    draw(list: GLCard[], fx: { bend: number; wave: number; lens: number }) {
      if (!visible) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
      }
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.uRes, W, H);
      list
        .filter((c) => c.a > 0.01 && tex[c.i].ok)
        .sort((a, b) => b.ad - a.ad)
        .forEach((c) => {
          gl.bindTexture(gl.TEXTURE_2D, tex[c.i].id);
          gl.uniform2f(U.uC, c.x, c.y);
          gl.uniform2f(U.uSize, c.w, c.h);
          gl.uniform1f(U.uRot, c.rot);
          gl.uniform1f(U.uTilt, c.tilt);
          gl.uniform1f(U.uScale, c.s);
          gl.uniform1f(U.uBend, fx.bend * (1 - Math.min(c.ad, 1) * 0.35));
          gl.uniform1f(U.uWave, fx.wave);
          gl.uniform1f(U.uLens, fx.lens);
          gl.uniform1f(U.uAlpha, c.a);
          gl.uniform1f(U.uRad, 16);
          gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
        });
    },
    destroy() {
      io.disconnect();
      cv.remove();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
