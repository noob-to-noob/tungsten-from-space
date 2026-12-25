import {COMMON} from './common.js'
import {ROD} from './rod.js'

export const A=COMMON+`
uniform float rY,rV;
const vec3 SC=vec3(1.,.70,.45)*6.;
vec3 env(vec3 d){return d.y>0.?sky(d):mix(vec3(.62,.47,.44),vec3(.34,.36,.47),-d.y);}
`+ROD+`
float hole(vec3 p,out float age){age=(p.y-rY-.1)/rV;if(age<-.10)return 0.;float a=max(age,0.);return 8.5*S(-.10,.0,age)+20.*(1.-exp(-a*1.5));}
float cd(vec3 p,int hi){
 float tp=62.*(n3(vec3(p.xz/1500.+.13,.37)).r*2.-1.)+30.*(n3(vec3(p.xz/430.,.71)).r*2.-1.)-6.;tp=mix(tp*.30-4.,tp,S(35.,230.,length(p.xz)));
 float ca=(4.-rY)/rV;if(ca>0.){float q=length(p.xz);float an=atan(p.z,p.x);float sp=n3(vec3(cos(an)*.5,sin(an)*.5,.4)).g;tp+=(26.*sin(min(ca*2.6,3.14))*(.35+1.1*sp)*exp(-pow((q-13.-15.*(1.-exp(-ca*3.)))/(5.+3.*ca),2.))+(7.*exp(-pow((q-12.-70.*ca)/7.,2.))-5.*exp(-pow((q-1.-70.*ca)/9.,2.)))*exp(-ca*1.1));}if(false){}float h=tp-p.y;if(h<-46.)return 0.;
 vec4 a=n3(p/118.);float b=h/40.+(wr(a)-.45)*2.3+(a.r-.5)*.5;
 float d=clamp(b,0.,1.);if(d<=0.)return 0.;
 if(hi>0){vec4 e=n3(p/27.+.31);d-=(1.-wr(e))*.55*(1.-d*.6);if(d<=0.)return 0.;}
 float age,H=hole(p,age);
 if(age>-.10){float q=length(p.xz);vec4 w=n3(vec3(p.x,p.y+age*9.,p.z)/19.),w2=n3(vec3(p.x,p.y+age*5.,p.z)/6.);float e=q+(wr(w)-.45)*H*1.15+(wr(w2)-.45)*H*.35;d*=S(H*.72,H*1.02,e);d+=1.6*d*exp(-pow((e-H*1.1)/(H*.2+.4),2.));}
 if(hi>1){vec4 f=n3(p/6.7);d-=(1.-wr(f))*.34*(1.-d*.5);vec4 g=n3(p/1.9);d-=(1.-g.g)*.07;}
 return max(d,0.)*.13;}
float lit(vec3 p){float s=0.,l=3.;for(int i=0;i<5;i++){s+=cd(p+SUN*l*(.75),i<2?1:0)*l;l*=2.1;}return s;}
void main(){vec3 ro,rd;ray(ro,rd);vec3 col=vec3(0.);float Tr=1.,D=1e5;float mu=dot(rd,SUN);
 vec3 rl=ro-vec3(0.,rY,0.),rc=vec3(0.),nn;if(hitRod(rl,rd,D))rc=rodCol(rl+rd*D,rd,2650.,nn);

 float j=dith(),t=.02,ph=mix(hg(mu,.72),hg(mu,-.18),.42)+.18*hg(mu,.93);vec3 sunC=vec3(1.,.66,.40)*15.;
 float gl=2.+3.*S(60.,-20.,rY);float dMax=min(D,2600.);
 if(ro.y>112.&&rd.y<0.){t=max(t,min((ro.y-112.)/-rd.y,1e4));}
 bool pl=true;
 for(int i=0;i<128;i++){float dt=max(.22,t*.05);vec3 p=ro+rd*(t+dt*j);if(t>dMax||Tr<.015)break;if(rd.y>0.&&p.y>112.)break;
  float d=cd(p,t<70.?2:1);
  if(d>.0006){float s=lit(p);vec3 L=sunC*ph*(exp(-s)+.42*exp(-s*.28)+.12*exp(-s*.07))*(1.-.55*exp(-d*60.));
   L+=mix(vec3(.16,.17,.25),vec3(.36,.42,.60),S(-90.,50.,p.y))*.62;
   vec3 v=p-vec3(0.,clamp(p.y,rY,rY+16.),0.);float q2=dot(v,v);float ql=sqrt(q2);float oc=cd(p-v/ql*min(2.2,ql*.4),0)+cd(p-v/ql*min(6.,ql*.5),0);L+=(vec3(1.,.36,.09)*gl*30./(q2+40.)*exp(-ql*.03)+vec3(1.,.27,.055)*4.6*exp(-q2*0.-length(p.xz)*.055)*exp(-max(p.y-rY,0.)/rV*1.1)*S(-14.,2.,p.y-rY)*step(rY,20.))*exp(-oc*9.);
   float a=1.-exp(-d*dt);vec3 hz=sky(normalize(vec3(rd.x,max(rd.y,.03),rd.z)));L=mix(hz*.8,L,exp(-t*.00055));col+=Tr*a*L;Tr*=1.-a;t+=dt;}
  else t+=dt*(t>12.?1.35:1.);}
 vec3 bg=D<1e4?rc:sky(vec3(rd.x,abs(rd.y),rd.z));col+=Tr*bg;
 col+=Tr*plasma(rl,rd,D,.85,T,j)*S(30.,12.,length(rl));
 {float k=dot(rd.xz,rd.xz),tc=-dot(ro.xz,rd.xz)/k;if(tc>4.&&tc<D+2.){vec3 p=ro+rd*tc;float q=length(p.xz),sg=sign(dot(p.xz,vec2(rd.z,-rd.x)))*q,y=p.y-rY,yy=max(y,0.),dn_=max(-y,0.);
  float n1=n3(vec3(sg*.10+.2,p.y*.021,T*.6)).r,n2=wr(n3(vec3(sg*.30+.3,p.y*.075-T*1.6,T*1.3))),n4=wr(n3(vec3(sg*.75,p.y*.19-T*2.6,.4)));
  float wv=(n1-.5)*.055*yy*S(4.,40.,yy);float qq=abs(sg-wv);float cap=length(vec2(q,dn_*1.2));
  vec3 c=vec3(1.,.82,.55)*(20.*exp(-cap*cap/.05)+2.6*exp(-cap*cap/.9)+.35*exp(-cap*.55))*S(3.2,-.1,y);
  float w=.13+.20*sqrt(yy);c+=mix(vec3(1.,.74,.40),vec3(1.,.38,.12),S(1.,16.,yy))*exp(-qq*qq/(w*w))*S(-.05,.6,y)*exp(-yy*.060)*(2.2+13.*n2*n2);
  float w2=.35+.050*yy+1.6*(n4-.45)*S(5.,40.,yy);w2=max(w2,.16);c+=vec3(1.,.66,.42)*exp(-qq*qq/(w2*w2))*S(1.5,9.,yy)*exp(-yy*.020)*(.10+3.4*n2*n2*(.4+n4));
  col+=mix(Tr,1.,.35)*c*S(4.,12.,tc);}}
 o=vec4(col,1.);}`.replace('*w3(1.)','')
