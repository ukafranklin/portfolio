// Minimal WebGL renderer for the hero strip: each image is a textured mesh whose
// columns are pushed sideways by a "bend" amount that grows towards the bottom,
// so dragging makes the images sway like hanging fabric.

const VS = `
attribute vec2 a_pos;
uniform vec4 u_rect;   // x, y, w, h in CSS px
uniform vec2 u_res;    // canvas size in CSS px
uniform float u_bend;  // px of sideways sway at the bottom of the canvas
uniform float u_wave;  // ripple strength
uniform float u_time;
uniform vec4 u_uv;     // u0, v0, u1, v1 (cover crop + hover zoom)
varying vec2 v_uv;
void main() {
  vec2 p = u_rect.xy + a_pos * u_rect.zw;
  float t = clamp(p.y / u_res.y, 0.0, 1.0);
  // top follows the pointer, bottom lags behind: quadratic sway + a soft ripple
  p.x += u_bend * t * t + sin(t * 6.2831 + u_time * 3.0 + p.x * 0.004) * u_wave * t;
  vec2 clip = (p / u_res) * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  v_uv = mix(u_uv.xy, u_uv.zw, a_pos);
}`

const FS = `
precision mediump float;
uniform sampler2D u_tex;
varying vec2 v_uv;
void main() { gl_FragColor = texture2D(u_tex, v_uv); }`

const COLS = 6
const ROWS = 36

export function createFabric(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' })
  if (!gl) return null
  // Present complete frames on white, including the first frame after a resize.
  gl.clearColor(1, 1, 1, 1)
  const sh = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
    return s
  }
  let prog
  try {
    prog = gl.createProgram()
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  } catch { return null }
  gl.useProgram(prog)

  // unit grid mesh
  const verts = []
  for (let r = 0; r <= ROWS; r++) for (let c = 0; c <= COLS; c++) verts.push(c / COLS, r / ROWS)
  const idx = []
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const a = r * (COLS + 1) + c, b = a + 1, d = a + COLS + 1, e = d + 1
    idx.push(a, b, d, b, e, d)
  }
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW)
  const aPos = gl.getAttribLocation(prog, 'a_pos')
  gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
  const U = {}
  ;['u_rect', 'u_res', 'u_bend', 'u_wave', 'u_time', 'u_uv', 'u_tex'].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)))
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const textures = []
  function load(srcs) {
    srcs.forEach((src, i) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        const t = gl.createTexture()
        gl.bindTexture(gl.TEXTURE_2D, t)
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        textures[i] = { t, aspect: img.naturalWidth / img.naturalHeight }
      }
      img.src = src
    })
  }

  let W = 1, H = 1
  function resize(w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    W = w; H = h
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
  }

  // items: [{ i (texture index), x, y, w, h, zoom }]
  function draw(items, bend, wave, time) {
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(U.u_res, W, H); gl.uniform1f(U.u_bend, bend); gl.uniform1f(U.u_wave, wave); gl.uniform1f(U.u_time, time)
    gl.uniform1i(U.u_tex, 0); gl.activeTexture(gl.TEXTURE0)
    for (const it of items) {
      const tex = textures[it.i]
      if (!tex) continue
      // object-fit: cover on a square, then zoom around the centre
      let u0 = 0, v0 = 0, u1 = 1, v1 = 1
      if (tex.aspect > 1) { const k = 1 / tex.aspect; u0 = (1 - k) / 2; u1 = 1 - u0 } else { const k = tex.aspect; v0 = (1 - k) / 2; v1 = 1 - v0 }
      const z = 1 / (it.zoom || 1)
      const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, hu = (u1 - u0) / 2 * z, hv = (v1 - v0) / 2 * z
      gl.bindTexture(gl.TEXTURE_2D, tex.t)
      gl.uniform4f(U.u_rect, it.x, it.y, it.w, it.h)
      gl.uniform4f(U.u_uv, cu - hu, cv - hv, cu + hu, cv + hv)
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0)
    }
  }

  return { load, resize, draw }
}
