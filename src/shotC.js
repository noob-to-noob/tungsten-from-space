import {COMMON} from './common.js'
import {ROD} from './rod.js'

export const C=COMMON+`
uniform float AL,HT,OP,PY,DR;
#define RE 6371.
const vec3 SC=vec3(1.,.93,.84)*9.;
vec2 sph(vec3 o_,vec3 d,float r){float b=dot(o_,d),c=dot(o_,o_)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
vec2 dens(float h){return exp(-max(h,0.)/vec2(8.2,1.3));}
vec3 sunT(vec3 p){vec2 s=sph(p,SUN,RE);if(s.x>0.&&s.x<1e8)return vec3(0.);float L=min(sph(p,SUN,RE+75.).y,1400.);vec2 d=vec2(0.);float a=0.;for(int i=0;i<6;i++){float b=L*pow(float(i+1)/6.,1.8);d+=dens(length(p+SUN*(a+b)*.5)-RE)*(b-a);a=b;}return exp(-(vec3(5.8e-3,13.5e-3,33.1e-3)*d.x+vec3(5e-3)*d.y));}
float cov(vec3 n){vec3 w=n*2.1+vec3(.21,.4,.1);vec4 a=n3(w),b=n3(n*6.7+a.rgb*.13),c=n3(n*25.+b.rgb*.12),d=n3(n*83.+c.rgb*.10),e=n3(n*290.+d.rgb*.08),g=n3(n*900.);float f=.34*a.r+.27*wr(b)+.21*wr(c)+.15*wr(d)+.10*wr(e)+.05*wr(g);float big=S(.30,.62,n3(n*1.3+.7).r*.6+a.g*.4);return S(.555,.685,f+.12*big-.045);}
float hL(vec3 n){vec4 a=n3(n*1.7+vec3(.62,.1,.33)),b=n3(n*7.),c=n3(n*31.),d=n3(n*140.),e=n3(n*520.);return a.r*.56+b.r*.25+c.r*.12+d.r*.06+e.r*.035;}
float rdg(vec3 n){float a=1.-abs(n3(n*46.).r*2.-1.),b=1.-abs(n3(n*150.).r*2.-1.),c=1.-abs(n3(n*480.).r*2.-1.);return a*a*.55+b*b*.30+c*c*.16;}
vec3 land(vec3 n,vec3 Su,out float sea){float h=hL(n);sea=S(.522,.517,h);vec4 b=n3(n*7.),c=n3(n*31.),d=n3(n*140.),e=n3(n*520.);vec3 tS=normalize(Su-n*dot(Su,n));float r0=rdg(n),r1=rdg(normalize(n+tS*.00055));float sl=clamp(1.+(r0-r1)*5.5*S(.52,.60,h),.35,1.9);
 vec3 l=mix(vec3(.34,.235,.125),vec3(.055,.095,.030),S(.42,.60,b.r+(c.g-.5)*.35+(d.g-.5)*.18));l=mix(l,vec3(.40,.33,.24),S(.62,.74,h+(r0-.5)*.08));l=mix(l,vec3(.80,.82,.86),S(.72,.80,h+(r0-.5)*.12));l*=(.62+.42*d.r+.42*(e.g-.35))*sl;
 vec3 w=mix(vec3(.004,.016,.045),vec3(.018,.085,.105),S(.495,.519,h));return mix(l,w,sea);}
vec3 space(vec3 rd){vec3 o_=vec3(0.,RE+AL,0.);vec2 g=sph(o_,rd,RE),at=sph(o_,rd,RE+75.);bool hit=g.x>0.&&g.x<1e8;vec3 c=vec3(0.);
 if(!hit){vec3 q=rd*190.;vec3 id=floor(q);float r=h1(id.xy+id.z*17.3);if(r>.9935){float d=length(fract(q)-.5);c+=mix(vec3(.7,.8,1.),vec3(1.,.85,.7),h1(id.yz))*exp(-d*d*26.)*(r-.9935)*190.*exp(-HT*4.)*S(70.,150.,AL);}
  float s=max(dot(rd,SUN),0.);{vec3 sx=normalize(cross(SUN,vec3(.2,1.,.1))),sy=cross(sx,SUN);float X=abs(dot(rd,sx)),Y=abs(dot(rd,sy)),A=abs(X+Y)*.707,B_=abs(X-Y)*.707;float st=exp(-Y*620.)*exp(-X*17.)+exp(-X*620.)*exp(-Y*17.)+.45*(exp(-B_*760.)*exp(-A*30.));c+=vec3(1.,.95,.88)*(S(.999955,.999975,s)*700.+pow(s,16000.)*14.+pow(s,1500.)*.75+pow(s,140.)*.075+step(0.,dot(rd,SUN))*st*1.5);}}
 float D=hit?g.x:min(at.y,4500.);if(hit){vec3 p=o_+rd*D,n=p/RE;mat2 m=mat2(cos(DR/RE),-sin(DR/RE),sin(DR/RE),cos(DR/RE));vec3 u=n;u.xy=m*u.xy;vec3 Su=SUN;Su.xy=m*Su.xy;float nl=dot(n,SUN);vec3 st=sunT(p+n*2.)*SC;float sea;vec3 al=land(u,Su,sea);
  float cl=cov(u),cs=cov(normalize(u+(Su-u*dot(Su,u))*.0016));float c2=cov(normalize(u+(Su-u*dot(Su,u))*.0011));vec3 amb=vec3(.10,.17,.32)*S(-.10,.25,nl)*.9;
  vec3 g_=al*(st*max(nl,0.)*(1.-.75*cs)+amb);vec3 hv=normalize(SUN-rd);g_+=sea*st*(pow(max(dot(n,hv),0.),420.)*2.2+pow(max(dot(n,hv),0.),40.)*.07)*(1.-cl);
  float edge=clamp(.80+(cl-c2)*3.4,.10,1.9);vec3 cc=vec3(.60)*(st*max(nl+.05,0.)*edge+amb*1.6);c=mix(g_,cc,cl*.95);
  vec4 ct=n3(u*60.);c+=vec3(1.,.62,.26)*S(.62,.80,ct.a)*S(.55,.7,n3(u*9.).r)*(1.-sea)*(1.-cl)*S(.03,-.12,nl)*.5;}
 if(at.y>0.&&at.x<1e8){float a=max(at.x,0.),L=D-a;float mu=dot(rd,SUN),pr=.0597*(1.+mu*mu),pm=hg(mu,.76);vec3 sc=vec3(0.);vec2 od=vec2(0.);float j=dith();const int K=18;for(int i=0;i<K;i++){float dt=L/float(K);vec3 p=o_+rd*(a+dt*(float(i)+j));vec2 d=dens(length(p)-RE)*dt;od+=d;vec3 T_=exp(-(vec3(5.8e-3,13.5e-3,33.1e-3)*od.x+vec3(5e-3)*od.y));sc+=T_*sunT(p)*(vec3(5.8e-3,13.5e-3,33.1e-3)*d.x*(pr+.018)+vec3(4e-3)*d.y*pm);}
  c=c*exp(-(vec3(5.8e-3,13.5e-3,33.1e-3)*od.x+vec3(5e-3)*od.y))+sc*SC*2.4;}
 return c;}
vec3 env(vec3 d){float a=S(-.52,-.18,d.y);vec3 e=mix(vec3(.20,.30,.50)*(.45+.55*S(-1.,-.3,d.y)),vec3(.006,.008,.014),a);e+=vec3(.35,.6,1.)*exp(-pow((d.y+.33)/.07,2.))*.9*(.35+.65*max(dot(normalize(d.xz+1e-4),normalize(SUN.xz)),0.));e+=vec3(1.,.36,.10)*HT*HT*S(.3,-1.,d.y)*.75;return e;}
`+ROD+`

float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cy(vec3 p,float r,float h,float k){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+k;return min(max(d.x,d.y),0.)+length(max(d,0.))-k;}
float cat(vec3 p,out float id){p.y-=PY;float d=1e5;id=0.;float m=cy(p-vec3(0.,1.95,0.),.043,.86,.004);float yr=p.y-1.42;float rg=cy(vec3(p.x,yr-.34*clamp(floor(yr/.34+.5),0.,3.),p.z),.053,.016,.004);d=min(m,rg);{float a=6.2832/6.,an=mod(atan(p.z,p.x)+a*.5,a)-a*.5;vec2 q=length(p.xz)*vec2(cos(an),sin(an));d=min(d,bx(vec3(q.x-.047,p.y-1.95,q.y),vec3(.005,.80,.0035),.0015));}
 float rb=cy(p-vec3(0.,1.24,0.),.0565,.020,.004);if(rb<d){d=rb;id=6.;}
 float b=min(cy(p-vec3(0.,1.085,0.),.098,.052,.012),cy(p-vec3(0.,1.168,0.),.070,.030,.008));b=max(b,-(max(abs(p.y-1.085)-.004,.092-length(p.xz))));if(b<d){d=b;id=1.;}
 {float a=6.2832/3.,an=mod(atan(p.z,p.x)+a*.5,a)-a*.5;float r=length(p.xz);vec3 q=vec3(r*cos(an)-.082,p.y-1.035,r*sin(an));float g=OP*.85;q.xy=mat2(cos(g),-sin(g),sin(g),cos(g))*q.xy;
  float f=length(vec2(length(q.xy),max(abs(q.z)-.016,0.)))-.017;vec3 q1=q-vec3(.006,-.085,0.);f=min(f,bx(q1,vec3(.0085,.085,.013*(1.-.25*clamp(-q.y/.17,0.,1.))),.004));vec3 q2=q-vec3(-.022,-.212,0.);float c_=-.50;q2.xy=mat2(cos(c_),-sin(c_),sin(c_),cos(c_))*q2.xy;f=min(f,bx(q2,vec3(.0085,.056,.0115),.004));if(f<d){d=f;id=2.;}}
 float c=max(length(p.xz)-.030,abs(p.y-.93)-.07);if(c<d){d=c;id=3.;}vec3 w=vec3(p.x,p.y-2.95,p.z);float h=bx(w,vec3(.42,.32,.42),.03);if(h<d){d=h;id=4.;}float sp=bx(w-vec3(sign(p.x)*1.75,.05,0.),vec3(1.25,.36,.008),.004);if(sp<d){d=sp;id=5.;}return d;}
void main(){vec3 ro,rd;ray(ro,rd);float D,j=dith();vec3 col,n;bool R_=hitRod(ro,rd,D);if(R_)col=rodCol(ro+rd*D,rd,HT*2650.,n);
 if(OP>=0.){float t=.02,id;for(int i=0;i<110;i++){float d=cat(ro+rd*t,id);if(d<.0006*max(t,.6)){if(t<D){D=t;R_=true;vec3 p=ro+rd*t;vec2 e=vec2(.0012,0.);float z;n=normalize(vec3(cat(p+e.xyy,z)-cat(p-e.xyy,z),cat(p+e.yxy,z)-cat(p-e.yxy,z),cat(p+e.yyx,z)-cat(p-e.yyx,z)));vec4 v=n3(p*.9),v2=n3(p*3.1);vec3 al=vec3(.30,.31,.33),F=vec3(.05);float gl=30.;
    if(id==4.){n=normalize(n+(vec3(v.g,v.b,v2.g)-.45)*.75);al=vec3(.75,.47,.13);F=vec3(.95,.66,.25);gl=60.;}else if(id==5.){al=mix(vec3(.012,.018,.05),vec3(.4),step(.94,max(fract(p.x*5.),fract((p.y-PY)*5.))));F=vec3(.10);gl=300.;}else if(id==1.){al=vec3(.62,.62,.60)*(.8+.3*v.r);}else if(id==2.){al=vec3(.70,.30,.04)*(.7+.5*v.g);}else if(id==3.){al=vec3(.06);F=vec3(.4);}else if(id==6.){al=vec3(.62,.03,.02);}else if(id==0.){al=vec3(.66,.67,.68)*(.82+.25*v.r);}
    float sh=1.,s=.02,zz;for(int k=0;k<28;k++){float h=min(cat(p+n*.003+SUN*s,zz),rod(p+n*.003+SUN*s));sh=min(sh,14.*h/s);s+=clamp(h,.008,.2);if(sh<.01||s>4.)break;}sh=clamp(sh,0.,1.);vec3 rf=reflect(rd,n);
    col=al*(SC*max(dot(n,SUN),0.)*sh*.32+vec3(.20,.34,.62)*max(-n.y*.6+.4,0.)*.75)+F*(env(rf)+SC*pow(max(dot(rf,SUN),0.),gl)*sh*gl*.012);}break;}t+=d*.85;if(t>9.)break;}}
 if(!R_)col=space(rd);
 col+=plasma(ro,rd,D,HT,T,j);
 if(HT>0.){float k=dot(rd.xz,rd.xz),tc=max(-dot(ro.xz,rd.xz)/max(k,1e-4),0.);vec3 p=ro+rd*tc;float y=max(-p.y,0.),yy=max(p.y,0.);float q=length(p.xz);col+=vec3(1.,.42,.14)*HT*HT*(.05*exp(-q*2.4)+.16*exp(-q*9.))*exp(-y*y*30.)*exp(-yy*.45);}
 o=vec4(col,1.);}`
