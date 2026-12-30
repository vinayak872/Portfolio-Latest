varying vec3 vNormal;
varying vec3 vEye;
varying vec2 vParam;
uniform float uTime;
uniform float uPhase;

float strip(float t, float width, float blur) {
  return 1.0-smoothstep(width, width+blur, abs(t));
}

// The softboxes are evaluated in reflection space, keeping the highlights
// anchored to the studio while the surface and camera move.
vec3 studio(vec3 r, float sweep) {
  float y = r.y + .23*r.x + .18*sin(4.0*r.x+r.z*2.0+sweep);
  float x = r.x - .44*r.z + .14*sin(r.y*5.0-sweep);
  vec3 ice = vec3(.57,.79,1.0);
  vec3 lilac = vec3(.73,.48,1.0);
  vec3 rose = vec3(1.0,.46,.71);
  vec3 color = vec3(.025,.016,.068);
  color += vec3(.17,.065,.39)*smoothstep(-.68,.86,y);
  color += mix(lilac,ice,smoothstep(-.6,.95,r.z))*.71*strip(y-.75,.05,.34);
  color += vec3(1.0,.92,1.0)*.67*strip(y-.69,.026,.09);
  color += lilac*.55*strip(y-.27,.01,.19);
  color += ice*.89*strip(y-.22,.009,.036);
  color += mix(rose,lilac,smoothstep(-.9,.5,r.x))*.95*strip(y+.54,.07,.26);
  color += vec3(1.0,.88,.78)*strip(y+.58,.008,.044);
  color += vec3(.34,.18,.82)*strip(y+1.0,.02,.25);
  color += vec3(.38,.46,1.0)*strip(x+.78,.016,.18);
  color += vec3(.88,.86,1.0)*strip(x+.83,.008,.036);
  color += mix(ice,rose,smoothstep(-.25,.34,r.y))*.85*strip(x-.78,.018,.12);
  color += vec3(1.0,.86,.95)*.76*strip(x-.76,.01,.021);
  return color;
}

void main() {
  vec3 e = normalize(vEye);
  vec3 n = normalize(vNormal);
  if (dot(n,e)<0.0) n=-n;
  float facing = clamp(dot(n,e),0.0,1.0);
  float rim = pow(1.0-facing,2.3);
  float t = vParam.x, v = vParam.y;
  float flow = v + .28*sin(t*3.0+v+uTime*.27)+.52*sin(2.0*t-uTime*.2);
  vec3 r = reflect(-e,n);
  float turn = .45*sin(t*3.0+uTime*.27)+uPhase;
  vec3 color = studio(r,turn);
  vec3 film = .54+.46*cos(vec3(0.1,2.1,4.1) + facing*6.4 + r.x*1.5 + turn);
  color *= .8 + .36*film;
  color += rim*(.61*film+vec3(.27,.15,.51));
  float line = flow*92.0 + 3.0*sin(flow*7.0+t*3.0);
  float fine = pow(.5+.5*sin(line), 7.0) * (1.0-smoothstep(.5,2.8,fwidth(line)));
  color += vec3(.39,.28,.64)*fine*(.52+.45*sin(flow*9.0+turn));
  color += vec3(.68,.52,1.0)*strip(sin(flow*6.0+turn),.003,.022)*.25;
  color *= mix(.7,1.06,(1.-smoothstep(6.75,8.5,vEye.z)));
  color += vec3(.62,.58,.85)*pow(1.0-facing,9.0);
  gl_FragColor = vec4(pow(mix(color,vec3(dot(color,vec3(.24,.59,.17))),.21) * .73,vec3(1.3)),1.0);
}
