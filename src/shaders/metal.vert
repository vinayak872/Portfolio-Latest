uniform float uTime;
uniform float uPulse;
uniform float uPhase;
uniform vec2 uPointer;
varying vec3 vNormal;
varying vec3 vEye;
varying vec2 vParam;

const float TAU = 6.28318530718;

float hash(vec3 p) {
  p = fract(p * .1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(
    mix(mix(hash(i), hash(i+vec3(1,0,0)), f.x),
        mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x),
        mix(hash(i+vec3(0,1,1)), hash(i+vec3(1)), f.x), f.y), f.z);
}

// A trefoil centerline with a travelling wave along the overpasses.
vec3 spine(float t) {
  float a = t + .12 * sin(3.0*t + uTime*.46);
  return vec3(.56*(sin(a) + 2.0*sin(2.0*a)),
              .56*(cos(a) - 2.0*cos(2.0*a)),
              .72*sin(3.0*a + .32*sin(uPhase)) + .1*cos(2.0*t+uTime*.5));
}

vec3 surface(vec2 param) {
  float t = param.x, v = param.y;
  vec3 c = spine(t);
  vec3 T = normalize(spine(t+.003) - spine(t-.003));
  vec3 B = normalize(cross(T,vec3(0,0,1)));
  vec3 N = cross(B,T);
  float twist = t*2.0 + .6*sin(3.0*t-uTime*.32) + uTime*.26 + uPhase;
  float wave = cos(3.0*v + twist);
  float r = .457 + .09*cos(3.0*t+uTime*.5) + .062*wave
             + .012*cos(v*6.0+twist*2.0) + .042*sin(2.0*v-3.0*t+uTime*.35);
  vec3 dir = cos(v)*B + sin(v)*N;
  vec3 p = c + dir*r;
  float field = noise3(p*1.32 + vec3(uTime*.24,uTime*.13, uPhase));
  float influence = exp(-1.4*distance(p.xy,uPointer*2.0));
  p += dir*((field-.5)*(.17 + .14*uPulse) + influence*uPulse*.42);
  p.y += .085*sin(p.x*2.0+uTime*.52+uPhase);
  return p;
}

void main() {
  vec2 param = uv * TAU;
  vec3 p = surface(param);
  vec3 du = surface(param+vec2(.0015,0)) - surface(param-vec2(.0015,0));
  vec3 dv = surface(param+vec2(0,.002)) - surface(param-vec2(0,.002));
  vNormal = normalize(normalMatrix * cross(du,dv));
  vec4 mv = modelViewMatrix * vec4(p,1);
  vEye = -mv.xyz;
  vParam = param;
  gl_Position = projectionMatrix * mv;
}
