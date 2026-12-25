import {COMMON} from './common.js'

export const B=COMMON+`
uniform float E,sY,CR;uniform vec3 SD;uniform int NR;
float cr(float r){float g=S(0.,.12,E);float R0=3.4*g+.001;float x=r/R0;return g*(-1.5*exp(-x*x*1.6)+.85*exp(-pow((x-1.25)/.33,2.)));}
float hb(vec2 x){float m=S(150.,900.,length(x*vec2(.8,1.)));vec4 a=n3(vec3(x/310.,.2)),b=n3(vec3(x/61.,.53));float h=(a.r-.5)*5.*S(20.,120.,length(x))+(b.r-.5)*1.3;
 if(m>0.){float r=1.-abs(n3(vec3(x/2300.+.2,.8)).r*2.-1.),r2=1.-abs(n3(vec3(x/700.,.1)).r*2.-1.);float r3=1.-abs(n3(vec3(x/240.,.6)).r*2.-1.),r4=1.-abs(n3(vec3(x/86.,.35)).r*2.-1.);h+=m*(r*r*175.+r2*r*85.+r3*r3*r*34.+r4*r4*r*11.-5.);}return h;}
float ht(vec2 x){float r=length(x);float h=hb(x)+cr(r);{float dq=distance(x,cP.xz);if(dq>18.&&dq<1500.&&r>7.){vec4 u_=n3(vec3(x/47.,.73)),v_=n3(vec3(x/17.,.21));h+=S(18.,62.,dq)*S(1500.,700.,dq)*S(7.,20.,r)*((u_.r-.5)*2.3+(u_.g-.45)*1.1+(v_.r-.5)*.8*S(500.,150.,dq));}}float n=S(170.,20.,distance(x,cP.xz));if(n>0.){vec4 c=n3(vec3(x/9.,.27)),d=n3(vec3(x/2.1,.61));h+=n*((c.r-.5)*.34+(c.a-.5)*.03+(d.r-.5)*.07+(d.a-.5)*.008+.02*sin((x.x*.7+x.y*1.3+c.r*9.)*1.7)*c.r);}return h;}

bool LQ=false;
float dust(vec3 p,out float fire){fire=0.;if(E<=0.)return 0.;if(CR>0.){float y=p.y+1.2;if(y<0.||y>16.)return 0.;vec2 c=vec2(.35*sin(y*.55+T*.5)+.10*y,.25*cos(y*.6+T*.4));float r=length(p.xz-c);vec4 a=n3(vec3(p.x,p.y-T*1.1,p.z)/5.),b=n3(vec3(p.x,p.y-T*1.5,p.z)/1.7);float d=1.-r/(.55+.20*y)+(wr(a)-.45)*2.2+(wr(b)-.45)*.9;return max(d,0.)*.42*exp(-y*.13)*S(0.,1.,y);}float r=length(p.xz),y=p.y-hb(vec2(0.));if(y>62.||r>75.)return 0.;float e=E,d=0.;

 float R0=.8+8.6*(1.-exp(-e*5.5))+1.9*e,cy=R0*.62+9.5*(1.-exp(-e*.75));vec3 q=vec3(p.x+e*.7,y-cy,p.z);float up=S(-1.,1.,q.y/R0);vec3 u=q/R0;u.y*=.92;float l0=length(u);
 if(l0<1.9){float tw=e*.16;vec3 U=u;u=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*u+SD;vec4 w1=n3(u*.165+vec3(.13,-tw*.35,.41)),w2=n3(u*.41+vec3(.5,-tw*.7,.2)+w1.r*.05),w3=LQ?vec4(.4):n3(u*1.05+vec3(.1,-tw*1.2,.7)+w2.r*.04),w4=LQ?vec4(.4):n3(u*2.6+vec3(.3,-tw*2.,.1));
  float B1=w1.g*.55+w2.g*.45,B2=w3.g*.6+w3.b*.4,B3=w4.g;float sf=.70+.62*(B1-.35)+.27*(B2-.40)+(.10+.10*S(.5,2.,e))*(B3-.4)+S(.4,2.2,e)*.16*(LQ||e<.4?0.:n3(u*5.9+vec3(.2,-tw*3.,.6)).g-.4)-.16*(1.-up)*S(.3,1.5,e);float k=sf-l0;float a=S(.0,mix(.085,.24,S(.5,2.4,e)),k);
  float seam=S(.30,.62,B1*.55+B2*.45+B3*.08);d+=a*mix(2.6,1.3,S(.6,2.5,e));
  float cool=exp(-max(e-.06,0.)*1.28);fire=a*clamp((seam*1.25+S(.05,.42,k)*.55-.28)*cool*1.18+.45*exp(-e*11.),0.,1.);}

 {float hs=cy;float rs=(1.7+.45*e+.035*y*y/(1.+.4*e))*(1.+.25*S(4.,0.,y));vec4 a=n3(vec3(p.x,y-e*7.,p.z)/9.),b=n3(vec3(p.x,y-e*9.,p.z)/3.1);float k=1.-r/rs+(wr(a)-.45)*1.7+(wr(b)-.45)*.7;d+=S(.0,.5,k)*1.2*S(hs,hs*.6,y)*S(.12,.5,e)*S(-.8,.6,y);}

 {vec3 v=vec3(p.x,y+.9,p.z);float L=length(v);vec3 n=v/max(L,1e-3);if(!LQ&&n.y>.02&&L<26.){vec4 a=n3(n*1.30+vec3(.31,.27,.62)),b=n3(n*3.3+vec3(.9,.2,.4));float jt=a.g*.55+b.g*.45;float el=S(.03,.30,n.y)*(1.-.45*S(.55,1.,n.y));float g=max(jt-.34,0.)*1.9;float Lm=(2.5+17.*g*g+11.*g)*el*(1.-exp(-e*2.6))-.95*e*e;
   vec4 c=n3(vec3(p.x,y,p.z)/3.4-n*e*1.9),f=n3(vec3(p.x,y,p.z)/1.25-n*e*2.6);float k=1.-L/max(Lm,.01);float cr_=S(.36,.58,jt+(wr(c)-.45)*.50*S(2.,14.,L)+(wr(f)-.45)*.20);d+=S(.0,.35,k+(wr(c)-.45)*.7+(wr(f)-.45)*.35)*cr_*exp(-e*.85)*1.35*S(-.8,.4,y);}}

 {float rs=22.*(1.-exp(-e*1.3))+1.,hs=.5+1.7*(1.-exp(-e*1.1));vec4 a=n3(vec3(p.x,y*1.4,p.z)/8.5-vec3(0.,e*.12,0.)),b=n3(vec3(p.x,y*1.4,p.z)/2.7);float W=(wr(a)-.45)*1.9+(wr(b)-.45)*.8;vec2 k=vec2(max(r-rs*.55,0.)/(rs*.55),max(y-.2*hs,0.)/hs);float su=1.-length(k);d+=max(su*1.1+W*1.15-.15,0.)*S(-.4,.5,su)*.50*exp(-e*.30);}
 d*=S(-.5,.3,p.y-hb(p.xz)+.4);return min(d,2.8);}
float dl(vec3 p){float f,s=0.,l=1.3;LQ=E>0.&&CR<1.;for(int i=0;i<4;i++){s+=dust(p+SUN*l*.7,f)*l;l*=2.1;}LQ=false;return s;}
vec4 rq(int i,int k){return texelFetch(RK,ivec2(k,i),0);}
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}

float rock(vec3 ro,vec3 rd,int i,out vec3 n){vec4 a=rq(i,0),q=rq(i,1);vec3 oc=ro-a.xyz;float b=dot(oc,rd),c=dot(oc,oc)-a.w*a.w;if(b*b-c<0.||(b>0.&&c>0.))return 1e5;
 vec4 qi=vec4(-q.xyz,q.w);vec3 O=qr(qi,oc)/a.w,D=qr(qi,rd)/a.w;float t0=-1e5,t1=1e5;vec3 N0=vec3(0.);
 for(int k=0;k<19;k++){float f=float(k)+.5;float z=1.-2.*f/19.,s=sqrt(1.-z*z),an=f*2.39996+float(i);vec3 m=normalize(vec3(cos(an)*s,z,sin(an)*s)+.35*(vec3(h1(vec2(i,k)),h1(vec2(k,i)+7.),h1(vec2(i+k,3)))-.5));float w=.64+.20*h1(vec2(k*3,i*5));
  float dn=dot(D,m),dd=w-dot(O,m);if(abs(dn)<1e-6){if(dd<0.)return 1e5;continue;}float t=dd/dn;if(dn<0.){if(t>t0){t0=t;N0=m;}}else t1=min(t1,t);if(t0>t1)return 1e5;}
 if(t0<.02)return 1e5;n=qr(q,N0);return t0;}

uniform vec4 BN;
mat3 bM(){vec3 f=normalize(vec3(cos(BN.w),0.,sin(BN.w))),r=normalize(cross(vec3(0.,1.,0.),f));vec3 u=normalize(vec3(0.,1.,0.)*.80-f*.60),w=cross(r,u);float c=cos(.35),s=sin(.35);return mat3(r*c+u*s,u*c-r*s,w);}
float bsd(vec3 p,out float k){const float R=.30,A=.86;p.y-=R-.055;float a=atan(p.x,-p.y);float ac=clamp(a,-A,A);k=ac/A;vec3 c=vec3(sin(ac)*R,-cos(ac)*R,0.);float e=abs(k);float w=.056*(1.-.62*S(.55,1.,e))*mix(1.,.55,S(.86,1.,k));vec3 q=p-c;float th=atan(q.z,dot(q,normalize(vec3(c.xy,0.))));return (length(q)-w*(1.+.035*cos(th*5.)))*.8;}
float bhit(vec3 ro,vec3 rd,float mx,out vec3 n,out float k){k=0.;n=vec3(0.);vec3 P=vec3(BN.x,BN.y+ht(BN.xz),BN.z);vec3 oc=ro-P-vec3(0.,.12,0.);float b=dot(oc,rd),c=dot(oc,oc)-.16;float h=b*b-c;if(h<0.)return 1e5;h=sqrt(h);if(-b+h<0.)return 1e5;mat3 M=bM();vec3 O=(ro-P)*M,D=rd*M;float t=max(-b-h,.0);for(int i=0;i<48;i++){float d=bsd(O+D*t,k);if(d<.0006){vec3 q=O+D*t;float z;vec2 e=vec2(.002,0.);n=normalize(vec3(bsd(q+e.xyy,z)-bsd(q-e.xyy,z),bsd(q+e.yxy,z)-bsd(q-e.yxy,z),bsd(q+e.yyx,z)-bsd(q-e.yyx,z)));n=M*n;bsd(q,k);return t;}t+=d;if(t>-b+h||t>mx)break;}return 1e5;}
float cloudDeck(vec2 x){float r=length(x+vec2(0.,0.));vec4 a=n3(vec3(x/2600.,.45)),b=n3(vec3(x/760.,.12)),c=n3(vec3(x/210.,.8));float d=S(.38,.78,wr(a)*.55+a.r*.35+wr(b)*.32-(1.-wr(c))*.16);return d*S(26.,75.,r+(wr(c)-.5)*60.);}
vec3 bgs(vec3 rd){vec3 c=sky(rd);if(rd.y>.015){float t=620./rd.y;vec2 x=cP.xz+rd.xz*t;float d=cloudDeck(x);float l=cloudDeck(x+SUN.xz*110.)*.7+cloudDeck(x+SUN.xz*260.)*.5;vec3 k=mix(vec3(.24,.21,.29),vec3(1.5,.86,.52),exp(-l*2.3-d*.7));k+=vec3(1.4,.7,.35)*pow(max(dot(rd,SUN),0.),6.)*exp(-d*2.);c=mix(c,k,d*.94*exp(-t*.00011));}return c;}
void main(){vec3 ro,rd;ray(ro,rd);float j=dith();vec3 col=vec3(0.),fl=vec3(1.,.52,.20);float FI=E>0.?1300.*exp(-E*5.5)+260.*exp(-E*1.9):0.;
 vec3 c0=vec3(0.,hb(vec2(0.)),0.),fp=c0+vec3(0.,3.+7.*(1.-exp(-max(E,0.)*1.2)),0.);

 if(E>0.){float Rw=5.+105.*E;vec3 oc=ro-c0;float b=dot(oc,rd),c=dot(oc,oc)-Rw*Rw,h=b*b-c;if(h>0.&&c>0.){float g=exp(-sqrt(h)/(.10*Rw))*exp(-E*1.6);vec3 p=ro+rd*(-b-sqrt(h));if(p.y>-2.)rd=normalize(rd+normalize(p-c0)*g*.05);}}

 float t=.1,D=1e5;bool hit=false;{float th=(ro.y-(-7.))/max(-rd.y,1e-4);for(int i=0;i<260;i++){vec3 p=ro+rd*t;float h=p.y-ht(p.xz);if(h<.0016*t){hit=true;break;}t+=max(h*(t>160.?.30:.5),.0022*t);if(t>5200.||p.y>330.)break;}if(!hit&&t<5200.&&ro.y+rd.y*t<330.&&rd.y<.02)hit=true;if(hit)D=t;}
 vec3 n;int ri=-1;vec3 rn;for(int i=0;i<NR;i++){vec3 m;float x=rock(ro,rd,i,m);if(x<D){D=x;ri=i;rn=m;}}
 bool ban=false;float bk=0.;if(CR>0.){vec3 m;float x=bhit(ro,rd,D,m,bk);if(x<D){D=x;ri=-1;rn=m;ban=true;}}
 vec3 bg;
 if(D<1e4){vec3 p=ro+rd*D;vec3 al,em=vec3(0.);
  if(ban){n=rn;vec4 v=n3(p*1.9);al=mix(vec3(.86,.60,.055),vec3(.93,.70,.10),v.r);al=mix(al,vec3(.16,.09,.03),max(S(.80,.97,abs(bk)),S(.72,.80,n3(p*4.7).b)*.55));}
  else if(ri>=0){n=rn;vec4 q=rq(ri,1);vec3 l=qr(vec4(-q.xyz,q.w),p-rq(ri,0).xyz);vec4 v=n3(l/rq(ri,0).w*.33+float(ri)*.17);{vec4 v2=n3(l/rq(ri,0).w*1.1+float(ri)*.31);n=normalize(n+(vec3(v.g,v.b,v.a)-.5)*.75+(vec3(v2.g,v2.b,v2.r)-.5)*.55);}al=mix(vec3(.20,.125,.085),vec3(.42,.28,.18),v.r)*(.7+.5*v.g);}
  else{float e=max(.012,D*.0016);vec2 x=p.xz;float a=ht(x);n=normalize(vec3(a-ht(x+vec2(e,0.)),e,a-ht(x+vec2(0.,e))));vec4 v=n3(vec3(x/14.,.4)),w=n3(vec3(x/1.1,.9)),u=n3(vec3(x/170.,.6));
   al=mix(vec3(.46,.27,.155),vec3(.60,.40,.24),v.r*.6+u.r*.4);al*=.72+.5*w.g;{vec4 z_=n3(vec3(x/63.,.15)),y_=n3(vec3(x/23.,.55));al*=mix(1.,.62+.55*z_.r+.35*y_.g,S(40.,140.,D));}al=mix(al,vec3(.20,.13,.10),S(.80,.93,w.b)*S(120.,20.,D)*.7);al=mix(al,vec3(.30,.17,.12),S(.75,.45,n.y));
   float r=length(x);al*=1.-.72*S(9.+6.*v.g,2.,r)*S(0.,.1,E);if(CR>0.){vec4 z=n3(vec3(x/2.3,.35));float g=S(1.25,.0,r+(z.r-.5)*1.5)*(.62+.5*z.r+.22*w.r);em=bb(1500.*g)*1.5*(.85+.15*sin(T*2.3+z.r*9.));}}
  float sh=1.;{vec3 s=p+n*(.02+D*.002);float tt=.3;for(int i=0;i<26&&D<900.;i++){vec3 q=s+SUN*tt;float h=q.y-ht(q.xz);sh=min(sh,9.*h/tt);if(sh<.01||tt>160.)break;tt+=max(h*.8,.35);}sh=clamp(sh,0.,1.);
   if(D<170.)for(int i=0;i<NR;i++){if(i==ri)continue;vec4 a=rq(i,0);vec3 oc=s-a.xyz;float b=dot(oc,SUN);if(b<0.){float h=length(oc-SUN*b);sh*=S(a.w*.72,a.w*1.02+.02*-b,h);}}
   if(CR>0.&&!ban&&distance(p.xz,BN.xz)<2.5){vec3 m;float z;if(bhit(s,SUN,9.,m,z)<8.)sh*=.08;}
   if(E>0.&&D<220.)sh*=exp(-dl(p+SUN*.5+vec3(0,.3,0))*.9);
   sh*=.55+.45*S(.2,.8,n3(vec3((p.xz+SUN.xz*400.)/900.,.33)).r+.15);}
  float nl=max(dot(n,SUN),0.);vec3 L=vec3(1.,.60,.33)*5.2*nl*sh+vec3(.26,.31,.46)*(.55+.45*n.y)*.95+vec3(.42,.22,.12)*max(-n.y*.5+.5,0.)*.5;
  vec3 v=fp-p;float q2=dot(v,v);L+=fl*FI*max(dot(n,normalize(v)),0.)/(q2+14.)*2.;
  if(sY<900.){vec3 w=vec3(0.,max(sY,p.y+.5),0.)-p;L+=fl*60.*max(dot(n,normalize(w)),0.)/(dot(w,w)*.25+6.)*step(E,0.);}
  bg=al*L+em;

  if(E>0.&&ri<0){float r=length(p.xz),Rw=5.+105.*E;bg+=vec3(.9,.62,.40)*exp(-pow((r-Rw+3.)/3.,2.))*.55*exp(-E*1.3);}
  vec3 fg=sky(normalize(vec3(rd.x,.05,rd.z)));fg=mix(fg*.62,vec3(.34,.30,.40),.45);bg=mix(fg,bg,exp(-max(D-60.,0.)*.00100));}
 else bg=bgs(rd);

 float Tr=1.;float mu=dot(rd,SUN);if(E>0.){vec3 oc=ro-c0;float b=dot(oc,rd),c=dot(oc,oc)-80.*80.,h=b*b-c;if(h>0.){h=sqrt(h);float a=max(-b-h,.2),z=min(-b+h,D);float ph=mix(hg(mu,.55),hg(mu,-.25),.45)*4.2;t=a;
  for(int i=0;i<110;i++){if(t>z||Tr<.012)break;float dt=.24+.012*t;vec3 p=ro+rd*(t+dt*j);if(p.y>c0.y+62.&&rd.y>0.)break;float f;float d=dust(p,f);if(d>.004){float s=dl(p);float bR=.8+8.6*(1.-exp(-E*5.5))+1.9*E;vec3 bc=c0+vec3(-E*.7,bR*.62+9.5*(1.-exp(-E*.75)),0.);vec3 sd=CR>0.?vec3(.50,.31,.185):mix(vec3(.46,.29,.175),vec3(.115,.085,.072),S(1.45,.95,length(p-bc)/bR)*S(2.8,.4,E)*.92);
    float ao_=1.;if(CR<1.){float g_;LQ=true;ao_=mix(.30,1.10,exp(-(dust(p+vec3(-.5,1.1,1.5),g_)+.6*dust(p+vec3(-1.2,2.8,3.4),g_))*.75));LQ=false;}
    vec3 L=sd*(vec3(1.,.60,.33)*5.2*ph*(exp(-s)+.35*exp(-s*.25))+vec3(.30,.35,.50)*(.6+.5*S(0.,26.,p.y))*1.25*(CR>0.?1.:ao_));
    vec3 v=fp-p;L+=sd*fl*FI/(dot(v,v)+16.)*.42*exp(-max(length(v)-3.,0.)*.12);
    L+=(vec3(1.,.11,.010)*S(.05,.32,f)*1.25*exp(-E*.55)+vec3(1.,.36,.045)*S(.24,.66,f)*4.2+vec3(1.,.70,.26)*S(.60,.99,f)*7.5)*(CR>0.?0.:1.);
    float aa=1.-exp(-d*dt*1.5);col+=Tr*aa*L;Tr*=1.-aa;t+=dt;}else t+=dt*1.7;}}}
 col+=Tr*bg;
 if(E>0.&&CR<1.){vec3 s_=vec3(0.);for(int i=0;i<46;i++){float f=float(i),an=6.283*h1(vec2(f,3.)),el=mix(.25,1.35,h1(vec2(f,5.))),v0=mix(16.,46.,pow(h1(vec2(f,7.)),1.4)),lf=.35+1.5*h1(vec2(f,11.));if(E>lf)continue;vec3 V=vec3(cos(an)*cos(el),sin(el),sin(an)*cos(el))*v0;float dg=(1.-exp(-1.1*E))/1.1,vk=exp(-1.1*E);vec3 P=c0+V*dg-vec3(0.,4.9*E*E,0.),vv=V*vk-vec3(0.,9.8*E,0.);float ln=min(length(vv)*.055,3.2);vec3 dr=normalize(vv),w=ro-P;float b=dot(rd,dr),d_=dot(rd,w),e_=dot(dr,w),dn=max(1.-b*b,1e-4),u=clamp((e_-b*d_)/dn,-ln,0.),tt=dot(P+dr*u-ro,rd);if(tt<.1||tt>D)continue;vec3 dv=ro+rd*tt-P-dr*u;float fd=1.+u/ln;s_+=mix(vec3(1.,.30,.05),vec3(1.,.78,.45),fd)*exp(-dot(dv,dv)/(.0016+3.4e-7*tt*tt))*fd*fd*S(lf,lf*.4,E);}col+=s_*mix(Tr,1.,.35)*9.;}

 {float k=dot(rd.xz,rd.xz),tc=-dot(ro.xz,rd.xz)/k;if(tc>0.&&tc<D+1.){vec3 p=ro+rd*tc;float q=length(p.xz),sg=sign(dot(p.xz,vec2(rd.z,-rd.x)))*q;
  if(E<=0.){float y=p.y-sY,yy=max(y,0.),dn_=max(-y,0.);
   float n1=n3(vec3(sg*.22,p.y*.045,T*1.7)).r,n2=wr(n3(vec3(sg*.55+.3,p.y*.16-T*3.,T*2.3)));
   float sh=.13*S(0.,.16,y+.02)+.0;float body=S(.085,.045,q-.0)*S(-.10,.03,y-q*1.1)*S(1.86,1.78,y);
   vec3 c=mix(vec3(1.,.93,.78)*46.,vec3(1.,.42,.12)*15.,S(.1,1.5,y))*body;
   float cap=length(vec2(q,dn_*1.15+max(.12-y,0.)*0.));c+=vec3(1.,.80,.52)*(26.*exp(-cap*cap/.030)+4.2*exp(-cap*cap/.42)+.55*exp(-cap*1.05))*S(2.4,-.1,y);
   float w=.10+.17*sqrt(yy)*S(0.,1.2,yy);c+=mix(vec3(1.,.72,.38),vec3(1.,.36,.10),S(.5,9.,yy))*exp(-q*q/(w*w))*S(-.05,.5,y)*exp(-yy*.105)*(4.+13.*n2*n2)*(1.-.6*body);
   float w2=.26+.052*yy+.9*(n1-.5)*S(4.,30.,yy);w2=max(w2,.12);c+=vec3(.92,.58,.36)*exp(-q*q/(w2*w2))*S(1.,6.,yy)*exp(-yy*.022)*(.25+2.2*n2*n2);
   col+=Tr*c;}
  else{float y=p.y-c0.y,yy=max(y,0.);float wv=(n3(vec3(.2,p.y*.018,.4)).r-.5)*3.2*S(3.,30.,yy)*S(0.,1.2,E);float qq=abs(sg-wv);float n2=wr(n3(vec3(sg*.16/(1.+E),p.y*.085-E*.25,.6+E*.22))),n3_=wr(n3(vec3(sg*.42/(1.+E),p.y*.23,.1+E*.3)));
   float w=(.24+.030*yy)*(1.+.8*E)+.9*E;float br=S(.30+.16*E,.62+.10*E,n2*.65+n3_*.45);float a=exp(-qq*qq/(w*w))*br*exp(-E*.95)*S(-.5,2.,y);
   col+=Tr*vec3(1.,.60,.32)*exp(-qq*qq/(w*w*.30))*exp(-E*6.5)*7.*(.35+n2)*S(-.5,1.,y);col=mix(col,vec3(.86,.56,.40)*(.8+.5*n3_),a*.62*Tr);}}}

 if(E>0.){float q=length(cross(fp-c0*0.-ro-vec3(0.,1.5,0.),rd));col+=vec3(1.,.74,.45)*(70.*exp(-q*q/(2.5+30.*E))*exp(-E*26.)+.8*exp(-q*.12)*exp(-E*8.));}
 o=vec4(col,1.);}`
