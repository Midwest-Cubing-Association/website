// The two studio softboxes and the blue kicker are fixed in camera space.
// Normals follow each cubie through its local layer turns and the camera orbit.
export const plasticVertex = /* glsl */ `
  attribute vec3 home;
  attribute vec3 face;
  attribute float kernel;
  varying vec3 vNormal, eye, paint;
  varying vec2 square;
  varying float exposed, radius;
  uniform float forming;
  vec3 color(float n) {
    if(n<.5) return vec3(.006,.145,.94);
    if(n<1.5) return vec3(.006,.68,.16);
    if(n<2.5) return vec3(1.,.92,.82);
    if(n<3.5) return vec3(1.,.72,.001);
    if(n<4.5) return vec3(.99,.012,.024);
    return vec3(1.,.18,.002);
  }
  void main(){
    vec4 p = modelViewMatrix*instanceMatrix*vec4(position,1.);
    mat3 m = mat3(modelViewMatrix * instanceMatrix);
    vNormal = m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    eye=-p.xyz;
    radius=length(home);
    float n = abs(face.x)>.5 ? 0. : abs(face.y)>.5 ? 2. : 4.;
    n+=step(.5,-dot(face,vec3(1.)));
    // Different solved orientations use cyclically permuted pairs of opposite faces.
    paint=mix(color(mod(n+instanceColor.x,6.)),color(kernel),forming);
    exposed=mix(step(.9,dot(face,home)),step(.5,face.z),forming);
    square = abs(face.z)>.5 ? position.xy : abs(face.x)>.5 ? position.yz : position.xz;
    gl_Position=projectionMatrix*p;
  }`
export const plasticFragment = /* glsl */ `
  varying vec3 vNormal, eye, paint;
  varying vec2 square;
  varying float exposed, radius;
  uniform float flatness;
  void main(){
    vec3 n=normalize(vNormal), v=normalize(eye);
    vec3 r=reflect(-v,n);
    vec2 p=abs(square)-.355;
    float d=length(max(p,0.))+min(max(p.x,p.y),0.)-.079;
    float aa=clamp(fwidth(d)*.65,.003,.04);
    float sticker=(1.-smoothstep(-aa,aa,d))*exposed;
    float rim=pow(1.-max(0.,dot(n,v)),3.);
    float light=.51+.46*max(0.,dot(n,normalize(vec3(-.5,.78,.64))))+.19*n.y+.09*n.z;
    vec3 plastic=mix(vec3(.002,.005,.011),paint,sticker);
    vec3 c=plastic*light*(1.-.35*smoothstep(.32,.48,max(abs(square.x),abs(square.y))));
    // Broad moving silk reflection across a whole face, not per-sticker paint.
    float band=dot(r,normalize(vec3(.22,.91,.13)));
    float gloss=smoothstep(.52,.55,band)*(1.-smoothstep(.55,.85,band));
    float inner=pow(max(0.,1.-abs(band-.31)*1.65),3.);
    c*=.93+.14*(radius-1.)+.18*r.y;
    c+=vec3(.64,.82,1.)*(gloss*.10+inner*.025)*sticker;
    float sky=pow(max(r.y,0.),6.);
    float panel=smoothstep(.948,.998,dot(r,normalize(vec3(-.72,.55,.3))));
    float strip=pow(max(dot(r,normalize(vec3(.81,.52,-.22))),0.),48.);
    float edge=pow(max(0.,-r.z),4.);
    float ridge=exp(-abs(d+.012)*90.)*sticker;
    c+=vec3(.56,.82,1.)*(.004+.061*sky+.38*rim+.35*edge)*(.55+.45*n.y);
    c+=vec3(.76,.91,1.)*(panel*.75+strip*.91+ridge*.08);
    c+=vec3(.23,.57,1.)*.18*pow(max(0.,-r.y),10.);
    gl_FragColor=vec4(mix(c,plastic,flatness),1.);
    #include <colorspace_fragment>
  }`
export const leafVertex = /* glsl */ `
  varying vec2 leaf;
  varying vec3 vNormal,eye;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    vNormal=normalMatrix*normal;
    eye=-p.xyz;
    leaf=uv;
    gl_Position=projectionMatrix*p;
  }`
export const leafFragment = /* glsl */ `
  varying vec2 leaf;
  varying vec3 vNormal,eye;
  uniform float frontLeaf,flatness;
  void main(){
    vec3 n=normalize(vNormal)*(gl_FrontFacing ? 1. : -1.);
    float x=leaf.x, y=leaf.y;
    float vein=sin(x*137.+sin(y*8.))*.025+sin(x*404.)*.012;
    float mid=pow(max(0.,1.-abs(x-.5)*1.98),38.);
    vec3 base=mix(vec3(.016,.15,.018),vec3(.28,.78,.032),.14+.48*y+.32*frontLeaf+vein+.12*mid);
    float light=.38+.76*max(0.,dot(n,normalize(vec3(-.43,.68,.63))));
    float gloss=pow(max(0.,dot(reflect(-normalize(eye),n),normalize(vec3(-.6,.66,.45)))),12.);
    vec3 c=base*light+vec3(.69,1.,.41)*(.30*gloss+.22*pow(1.-abs(dot(n,normalize(eye))),2.));
    c+=vec3(.12,.25,.07)*smoothstep(.45,.5,abs(x-.5));
    vec3 ink=mix(vec3(.081,.21,.036),vec3(.19,.437,.049),frontLeaf);
    ink*=1.-smoothstep(.455,.49,abs(x-.5));
    gl_FragColor=vec4(mix(c,ink,flatness),1.);
    #include <colorspace_fragment>
  }`
