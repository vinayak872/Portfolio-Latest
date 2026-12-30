uniform float uTime;
uniform float uDpr;
uniform vec2 uPointer;
uniform float uSpeed;
attribute float seed;
varying float vBright;
void main(){
  vec3 p = position;
  p.xy += .08*vec2(sin(uTime*.4+seed*44.),cos(uTime*.31+seed*99.));
  vec4 projected = projectionMatrix * modelViewMatrix * vec4(p,1.);
  vec2 delta = projected.xy/projected.w - uPointer;
  float nearMouse = exp(-dot(delta,delta)*9.);
  projected.xy += delta*projected.w*nearMouse*(.12+.4*uSpeed);
  gl_Position = projected;
  float bright = pow(seed,6.);
  gl_PointSize = uDpr*(1.2+3.8*bright)*clamp(10./projected.w,.65,1.55);
  vBright = (.31+1.2*bright+.36*nearMouse)*(.78+.22*sin(seed*570.+uTime*1.5));
  vBright *= smoothstep(.6,2.7,projected.w)*(1.-smoothstep(14.,27.,projected.w));
}
