varying float vBright;
void main(){
  float r = length(gl_PointCoord-.5);
  float shape = exp(-r*r*17.);
  gl_FragColor = vec4(.84,.75,1.,shape*vBright);
}
