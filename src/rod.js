
export const ROD=`
float rod(vec3 p){float r=length(p.xz),R0=.026;float body=max(r-R0,max(-p.y+.12,p.y-.80));float k=clamp(p.y/.12,0.,1.);float nose=max(r-R0*sqrt(k*(2.-k)),max(-p.y,p.y-.12))*.7;float d=min(body,nose);
 d=min(d,max(r-R0*1.13,abs(p.y-.55)-.007));d=max(d,-max(abs(p.y-.30)-.002,R0*.94-r));vec2 q=abs(p.xz);if(q.y>q.x)q=q.yx;float y=p.y-.63;float fin=max(max(q.y-.0026,q.x-(.026+.040*clamp(y/.10,0.,1.))),max(-y,y-.155-.25*(q.x-.026)));return min(d,fin*.9);}
vec3 rodCol(vec3 p,vec3 rd,float te0,out vec3 nn){vec2 e=vec2(.0007,0.);vec3 n=normalize(vec3(rod(p+e.xyy)-rod(p-e.xyy),rod(p+e.yxy)-rod(p-e.yxy),rod(p+e.yyx)-rod(p-e.yyx)));float an=atan(p.z,p.x);
 float a=n3(vec3(cos(an)*.11,p.y*2.2,sin(an)*.11)).r,b=n3(vec3(cos(an)*.5,p.y*.55,sin(an)*.5)).b,c=n3(vec3(cos(an)*.06,p.y*.9,sin(an)*.06)+.4).g;
 vec3 t=normalize(vec3(-p.z,0.,p.x)+1e-5);n=normalize(n+t*(b-.4)*.16+vec3(0.,(a-.5)*.09,0.));nn=n;vec3 rf=reflect(rd,n);float fr=pow(1.-max(dot(-rd,n),0.),5.);
 vec3 F=vec3(.60,.585,.57)*(.62+.45*b)*(.75+.35*c);vec3 rc=env(rf)*(F+(1.-F)*fr);float h=max(dot(rf,SUN),0.),nv=max(dot(-rd,n),0.),gz=S(.10,.42,nv);rc=mix(env(rf)*F,rc,gz)*mix(.55,1.,gz);rc+=F*SC*(pow(h,240.)*9.+pow(h,24.)*.9)*gz+F*SC*.10*max(dot(n,SUN),0.);{vec3 sd_=normalize(cross(rd,vec3(0.,1.,0.)));float bk=max(dot(rd,SUN),0.),wr_=pow(1.-nv,1.6);rc+=vec3(1.,.93,.84)*wr_*S(.45,.95,bk)*(.30+.70*max(dot(n,normalize(SUN-rd*dot(rd,SUN))),0.))*1.15;}rc+=vec3(.20,.36,.70)*max(-n.y*.35+.45-.25*nv,0.)*.32;
 float y=p.y,te=te0*(1.02*exp(-y*2.5)+.16*b*exp(-y*4.)+.20*exp(-pow((y-.64)/.08,2.)));rc*=1.-.5*S(900.,2300.,te);rc=min(rc,vec3(3.5));return rc+bb(te)*5.5;}
bool hitRod(vec3 ro,vec3 rd,out float D){vec3 c=vec3(0.,.4,0.);float b=dot(c-ro,rd),h=length(c-ro-rd*b);D=1e5;if(b<-.5||h>.62)return false;float t=max(b-.62,.01);for(int i=0;i<90;i++){float d=rod(ro+rd*t);if(d<max(.00035,.00042*t)){D=t;return true;}t+=d*.85;if(t>b+.7)break;}return false;}

vec3 plasma(vec3 ro,vec3 rd,float D,float H,float tm,float j){if(H<=0.)return vec3(0.);vec2 a=rd.xz;float k=dot(a,a),tc=max(-dot(ro.xz,a)/max(k,1e-4),0.);vec3 em=vec3(0.);float W=.75+.1*tc;
 for(int i=0;i<30;i++){float tt=tc+(float(i)+j-15.)/15.*W;if(tt<.02||tt>D)continue;vec3 p=ro+rd*tt;float y=p.y;if(y<-.10)continue;float q=length(p.xz),yy=max(y,0.);
  vec4 n=n3(vec3(p.x*3.,y*.34-tm*2.9,p.z*3.)),m=n3(vec3(p.x*9.,y*.9-tm*6.1,p.z*9.));float tb=wr(n)*.65+wr(m)*.35;
  float wd=.034+.060*sqrt(yy)+.030*yy;float e=q/wd+(tb-.45)*1.7*S(.0,.5,yy);float core=exp(-e*e*1.5)*exp(-yy*.55);
  float sh=.036+.135*yy/(1.+.10*yy)+.030*sqrt(yy);float shell=exp(-pow((q-sh)/(.006+.024*yy),2.))*exp(-yy*1.15)*S(-.03,.03,y);
  vec3 cc=mix(vec3(1.,.70,.42),vec3(1.,.30,.07),S(.1,2.6,yy+q*4.));em+=cc*core*(.05+7.5*tb*tb*tb*tb+.9*tb*tb)*S(.0,.30,y+.03)*2.2+mix(vec3(.95,.55,.75),vec3(.45,.32,.95),S(0.,1.2,yy))*shell*.62*(.05+3.4*tb*tb*tb);
  float cap=length(vec3(p.x,y-.020,p.z));float fr_=clamp((.020-y)/max(cap,1e-3),0.,1.);em+=vec3(1.,.56,.24)*exp(-pow((cap-.031)/.0050,2.))*fr_*fr_*fr_*9.;}

 vec3 s=vec3(0.);for(int i=0;i<54;i++){float f=float(i),sp=6.+10.*h1(vec2(f,1.)),q0=tm*sp*.17+h1(vec2(f,2.)),ph=fract(q0),cyc=floor(q0);float an=6.283*h1(vec2(f,cyc)),sl=.05+.16*h1(vec2(cyc,f+9.)),y0=ph*3.0+.02;
  vec3 dr=normalize(vec3(cos(an)*sl,1.,sin(an)*sl)),hd=vec3(cos(an),0.,sin(an))*.024+dr*y0;float ln=.02+.10*ph*h1(vec2(f,4.))+.02;vec3 w=ro-hd;float b=dot(rd,dr),d_=dot(rd,w),e_=dot(dr,w),dn=max(1.-b*b,1e-4);float u=clamp((e_-b*d_)/dn,-ln,0.);float tt=dot(hd+dr*u-ro,rd);if(tt<.05||tt>D)continue;vec3 dv=ro+rd*tt-hd-dr*u;
  float w2=2.2e-7*tt*tt+5e-8,fade=1.+u/ln;s+=mix(vec3(1.,.33,.07),vec3(1.,.80,.52),fade*(1.-ph))*exp(-dot(dv,dv)/w2)*fade*fade*(1.-ph)*S(0.,.05,ph)*(8.+22.*pow(h1(vec2(f,cyc+3.)),4.));}
 return em*W*.30*H*H+s*S(.25,.8,H);}
`
