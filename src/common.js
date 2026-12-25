
export const COMMON=`#version 300 es
precision highp float;precision highp sampler3D;precision highp int;
uniform vec2 R;uniform float T,F;uniform vec4 J;uniform vec3 cP,cL;uniform float cF,cRoll;uniform sampler3D N;uniform sampler2D RK;uniform vec3 SUN;
out vec4 o;
#define PI 3.14159265
#define S(a,b,x) smoothstep(a,b,x)
vec4 n3(vec3 p){return textureLod(N,p,0.);}
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float wr(vec4 a){return a.g*.6+a.b*.27+a.a*.13;}
float dith(){return fract(h1(gl_FragCoord.xy)+J.z);}
vec3 bb(float t){
 float k=t/1000.;vec3 c=vec3(1.,clamp(.39*log(max(k*10.,1.))-.632,0.,1.),clamp(.543*log(max(k*10.-10.,1.))-1.196,0.,1.));
 c*=c;return c*pow(max(k-.55,0.),3.2)*.55;}
float hg(float c,float g){float g2=g*g;return (1.-g2)/(4.*PI*pow(1.+g2-2.*g*c,1.5));}
void ray(out vec3 ro,out vec3 rd){vec2 u=(gl_FragCoord.xy+J.xy-.5*R)/R.y;vec3 f=normalize(cL-cP),r=normalize(cross(f,vec3(sin(cRoll),cos(cRoll),0.))),v=cross(r,f);ro=cP;rd=normalize(f+(u.x*r+u.y*v)*2.*tan(cF*.5));}
vec3 sky(vec3 d){float s=max(dot(d,SUN),0.),y=max(d.y,0.);
 vec3 c=mix(vec3(.96,.50,.25),vec3(.10,.22,.50),1.-exp(-y*4.6));c=mix(c,vec3(.035,.085,.24),S(.25,1.,y));
 c*=.62+.5*pow(s,3.);c+=vec3(1.,.52,.2)*(.5*pow(s,8.)+1.6*pow(s,60.))*exp(-y*1.2);return c;}
`
