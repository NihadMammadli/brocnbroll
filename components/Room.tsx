'use client';

import { useEffect, useRef } from 'react';
import type { Picture } from '@/content';
import { Photo } from './Photo';

const VERT = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;

/**
 * The photograph of the dining room, walked into. A depth map says how far away
 * each pixel is, so near tables slide past while the flower wall stays put.
 */
const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D tex, dep; uniform vec2 res, img, ptr; uniform float push, light, time;
vec2 cover(vec2 uv){
  float s = res.x/res.y, i = img.x/img.y;
  vec2 k = s > i ? vec2(1., i/s) : vec2(s/i, 1.);
  return vec2(.5, s > i ? .515 : .5) + (uv-.5)*k;
}
float depth(vec2 q){ return texture(dep, vec2(q.x, 1.-q.y)).r; }
void main(){
  vec2 base = cover(v), eye = vec2(.47,.53), q = base;
  for(int n=0;n<12;n++){
    float d = depth(q);
    vec2 s = eye + (base-eye)/(1. + push*(.10+.85*d));
    q = mix(q, s - ptr*(d-.25)*.022, .5);
  }
  q = clamp(q, .002, .998);
  vec3 c = texture(tex, vec2(q.x, 1.-q.y)).rgb;
  float lum = dot(c, vec3(.3,.59,.11));
  float lamp = smoothstep(.5,.95,lum)*smoothstep(0.,.25,c.r-c.b);
  c = mix(c*vec3(.30,.15,.17), c, light);
  c += lamp*vec3(1.,.62,.22)*light*(.10+.03*sin(time*2.1+q.x*9.)+.02*sin(time*5.3));
  vec2 m = v-.5; c *= 1. - dot(m,m)*.9;
  o = vec4(c,1.);
}`;

export function Room({ picture, depth }: { picture: Picture | null; depth: Picture | null }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !picture || !depth || !document.documentElement.classList.contains('motion')) return;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['tex', 'dep', 'res', 'img', 'ptr', 'push', 'light', 'time'].map((n) => [n, gl.getUniformLocation(prog, n)]));

    let dead = false;
    let raf = 0;
    let seen = true;
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const load = (p: Picture, unit: number) =>
      new Promise<HTMLImageElement>((ok, no) => {
        const im = new Image();
        im.crossOrigin = 'anonymous';
        if (p.srcSet) {
          im.sizes = window.innerWidth < 760 ? '450px' : '1800px';
          im.srcset = p.srcSet;
        }
        im.onload = () => {
          if (dead) return;
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
          for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
          ok(im);
        };
        im.onerror = no;
        im.src = p.src;
      });

    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(canvas.clientWidth * d);
      canvas.height = Math.round(canvas.clientHeight * d);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      ptr.tx = e.clientX / window.innerWidth - 0.5;
      ptr.ty = 0.5 - e.clientY / window.innerHeight;
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !raf) raf = requestAnimationFrame(draw);
    });
    function draw(ms: number) {
      raf = 0;
      if (dead || !seen) return;
      ptr.x += (ptr.tx - ptr.x) * 0.05;
      ptr.y += (ptr.ty - ptr.y) * 0.05;
      const s = canvas!.dataset;
      gl!.uniform2f(u.res, canvas!.width, canvas!.height);
      gl!.uniform2f(u.ptr, ptr.x, ptr.y);
      gl!.uniform1f(u.push, Number(s.push ?? 0));
      gl!.uniform1f(u.light, Number(s.light ?? 1));
      gl!.uniform1f(u.time, ms / 1000);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    }
    Promise.all([load(picture, 0), load(depth, 1)])
      .then(([im]) => {
        if (dead) return;
        gl.uniform1i(u.tex, 0);
        gl.uniform1i(u.dep, 1);
        gl.uniform2f(u.img, im.naturalWidth, im.naturalHeight);
        size();
        window.addEventListener('resize', size);
        window.addEventListener('pointermove', move, { passive: true });
        io.observe(canvas);
        canvas.classList.add('is-live');
      })
      .catch(() => {}); /* the photograph underneath is already there */

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
    };
  }, [picture, depth]);

  return (
    <div className="room" aria-hidden>
      <Photo picture={picture} sizes="(max-width: 760px) 450px, 1800px" className="room__photo" decorative />
      <canvas ref={ref} className="room__gl" data-room-gl />
    </div>
  );
}
