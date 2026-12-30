uniform vec2 uCenter;
uniform vec2 uScale;
uniform sampler2D uNoise;
uniform float uTime;
varying vec2 vUv;
float clouds(vec2 p){
  float sum = .0;
  float strength = .52;
  for(int i=0; i<5; i++){
    sum += texture2D(uNoise,p/256.).r*strength;
    p = mat2(1.73,1.1,-1.1,1.73)*p + 25.0;
    strength *= .5;
  }
  return sum;
}
void main(){
  vec2 p = (vUv-uCenter)*uScale;
  float d = length(p);
  vec2 q = mat2(.92,-.39,.39,.92)*p;
  float fog = clouds(q*vec2(3.0,5.0)+uTime*.009);
  float dust = clouds(q*vec2(5.0,15.0) + fog*3.0);
  float band = exp(-abs(q.y+.14+.25*sin(q.x*2.0)+.46*fog)*3.3);
  vec3 base = vec3(.021,.018,.046);
  vec3 purple = mix(vec3(.13,.12,.53),vec3(.39,.115,.49),smoothstep(-.4,.75,q.x));
  base += purple * (.72*fog+.17)*exp(-1.3*d*d);
  base += purple * band * (.19+.95*dust*dust)*exp(-d*.68);
  base += vec3(.19,.14,.41)*exp(-abs(d-.56)*6.0)*dust;
  base += vec3(.048,.022,.10)*smoothstep(.48,.95,length(vUv-.5));
  gl_FragColor = vec4(base*.54 + .008,1.);
}
