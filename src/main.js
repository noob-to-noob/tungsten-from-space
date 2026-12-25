import {A} from './shotA.js'
import {B} from './shotB.js'
import {C} from './shotC.js'
const Q=new URLSearchParams(location.search),W=+(Q.get('w')||1080),H=+(Q.get('h')||1920)
let NS=+(Q.get('n')||12);window.setN=n=>{NS=n};
const cv=document.getElementById('c');cv.width=W;cv.height=H;const g=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});g.getExtension('EXT_color_buffer_float');g.getExtension('OES_texture_float_linear');g.getExtension('EXT_float_blend')
const {sin,cos,exp,max,min,PI,sqrt,abs}=Math,clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)}
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}

function noise3(n=96){const r=rng(5),d=new Uint8Array(n*n*n*4),lat=f=>{const a=new Float32Array(f*f*f);for(let i=0;i<a.length;i++)a[i]=r();return a},pts=f=>{const a=new Float32Array(f*f*f*3);for(let i=0;i<a.length;i++)a[i]=r();return a}
 const V=[4,8,16,32].map(f=>[f,lat(f)]),C=[4,8,16].map(f=>[f,pts(f)]);const vv=new Float32Array(n*n*n);let lo=9,hi=-9,k=0
 for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++,k++){let s=0,a=.5;for(const[f,L]of V){const X=x/n*f,Y=y/n*f,Z=z/n*f,i=X|0,j=Y|0,l=Z|0;let u=X-i,v=Y-j,w=Z-l;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const q=(a,b,c)=>L[(a%f)+(b%f)*f+(c%f)*f*f];s+=a*mix(mix(mix(q(i,j,l),q(i+1,j,l),u),mix(q(i,j+1,l),q(i+1,j+1,l),u),v),mix(mix(q(i,j,l+1),q(i+1,j,l+1),u),mix(q(i,j+1,l+1),q(i+1,j+1,l+1),u),v),w);a*=.5}vv[k]=s;lo=min(lo,s);hi=max(hi,s)
  for(let c=0;c<3;c++){const[f,P]=C[c],X=x/n*f,Y=y/n*f,Z=z/n*f,i=X|0,j=Y|0,l=Z|0;let m=9;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let e=-1;e<2;e++){const I=(i+a+f)%f,J=(j+b+f)%f,K=(l+e+f)%f,o=(I+J*f+K*f*f)*3,dx=i+a+P[o]-X,dy=j+b+P[o+1]-Y,dz=l+e+P[o+2]-Z,q=dx*dx+dy*dy+dz*dz;if(q<m)m=q}d[k*4+1+c]=255*clamp(1-sqrt(m))}}
 for(let i=0;i<vv.length;i++)d[i*4]=255*(vv[i]-lo)/(hi-lo);const t=g.createTexture();g.bindTexture(g.TEXTURE_3D,t);g.texImage3D(g.TEXTURE_3D,0,g.RGBA8,n,n,n,0,g.RGBA,g.UNSIGNED_BYTE,d);g.texParameteri(g.TEXTURE_3D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_3D,g.TEXTURE_MAG_FILTER,g.LINEAR);return t}
const VS='#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}'
function prog(fs){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,fs]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(p,x)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}return{p,u}}
const rt=(w,h,f=g.RGBA16F)=>{w=max(1,w|0);h=max(1,h|0);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,f,w,h);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const b=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,b);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,b,w,h}}
const P2='#version 300 es\nprecision highp float;uniform sampler2D a,b;uniform vec2 px;uniform float k,s;out vec4 o;'
const cl=prog(P2+'void main(){vec3 c=texelFetch(a,ivec2(gl_FragCoord.xy),0).rgb;if(!(c.r+c.g+c.b<1e6))c=vec3(0.);o=vec4(min(max(c,0.),vec3(60.))*k,1.);}'),
dn=prog(P2+'void main(){vec2 u=gl_FragCoord.xy*px*2.;vec3 c=vec3(0.);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++)c+=texture(a,u+(vec2(x,y)-.5)*px).rgb*((x==0||x==1)?3.:1.)*((y==0||y==1)?3.:1.);o=vec4(c/64.,1.);}'),
up=prog(P2+'void main(){vec2 u=gl_FragCoord.xy*px;vec3 c=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture(a,u+vec2(x,y)*px*1.0).rgb*float((2-abs(x))*(2-abs(y)));o=vec4(texture(b,u).rgb+c/16.*k,1.);}'),
fin=prog(P2+`float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 v){v=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec2 u=gl_FragCoord.xy*px,c=u-.5;float r=dot(c,c);vec2 e=c*r*.006;vec3 x=vec3(texture(a,u+e).r,texture(a,u).g,texture(a,u-e).b);x=mix(x,texture(b,u).rgb/5.,.13);x*=k*(1.-.75*r);float l=dot(x,vec3(.2126,.7152,.0722));x=max(mix(vec3(l),x,1.10),0.);x=aces(x);x=mix(x,x*x*(3.-2.*x),.25);x=pow(x,vec3(1./2.2));x+=(h(gl_FragCoord.xy+s)-.5)*.016;o=vec4(x,1.);}`)
const N=noise3(),one=rt(W,H),acc=rt(W,H,g.RGBA32F),ML=8,Dn=[],Up=[];for(let i=1;i<=ML;i++){Dn.push(rt(W>>i,H>>i));Up.push(rt(W>>i,H>>i))}
g.bindVertexArray(g.createVertexArray())
const pA=prog(A),pB=prog(B),pC=prog(C)
const use=(q,t)=>{g.useProgram(q.p);g.bindFramebuffer(g.FRAMEBUFFER,t?t.b:null);g.viewport(0,0,t?t.w:W,t?t.h:H)},tex=(q,n,i,t,k=g.TEXTURE_2D)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(k,t);g.uniform1i(q.u[n],i)},tri=()=>g.drawArrays(g.TRIANGLES,0,3)
const sunA=[-.52,.30,-.80],sunB=[.70,.27,-.66],nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)}

const RN=96,rk=(()=>{const r=rng(11),a=[];for(let i=0;i<RN;i++){const an=r()*2*PI,fly=i<66;const el=mix(.75,1.42,r()),v=mix(9,31,r()**1.3);const big=r()**5;a.push({fly,an,v:[cos(an)*cos(el)*v,sin(el)*v,sin(an)*cos(el)*v],s:fly?.10+.75*big+.12*r():.09+.42*big,ax:nrm([r()-.5,r()-.5,r()-.5]),w:mix(-9,9,r()),d:mix(7,52,r()**.7),p0:r()*6})}
 a[0].v=[2.2,14.5,21.5];a[0].s=.62;a[0].w=5;a[1].v=[-3.4,17,17];a[1].s=.42;return a})()
const rkT=g.createTexture(),rkD=new Float32Array(RN*8);g.bindTexture(g.TEXTURE_2D,rkT);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA32F,2,RN);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST)
function rocks(E){rk.forEach((o,i)=>{let x,y,z,q=o.w*max(E,0)+o.p0;if(o.fly){let e=max(E,0);const lt=o.v[1]/4.9*.93;if(e>lt){e=lt;q=o.w*lt+o.p0}const dr=(1-exp(-.35*e))/.35;x=o.v[0]*dr;z=o.v[2]*dr;y=o.v[1]*dr-4.9*e*e+.2;if(E<=0)y=-50;const rr=Math.hypot(x,z);if(e>=lt)y=rr<3.6?-50:o.s*.15-.15}else{x=cos(o.an)*o.d;z=sin(o.an)*o.d;y=o.s*.05-.25;q=o.p0}const s=sin(q/2);rkD.set([x,y,z,o.s,o.ax[0]*s,o.ax[1]*s,o.ax[2]*s,cos(q/2)],i*8)});g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_2D,rkT);g.texSubImage2D(g.TEXTURE_2D,0,0,0,2,RN,g.RGBA,g.FLOAT,rkD)}
const sh=(t,f,s)=>sin(t*f+s)*.6+sin(t*f*2.13+s*3.1)*.4


export const TA=23.6,TB=25.7,TI=26.2,TC=30.5,END=35.9,LET=10.55
const sunC=[-.78,.17,-.60]
const alt=t=>t<11.8?400:t<16.7?mix(396,112,ss(11.8,16.7,t)*.35+.65*(t-11.8)/4.9):t<20?mix(112,48,(t-16.7)/3.3):mix(48,9,ss(20,24.2,t)*.4+.6*(t-20)/3.6);window.alt=t=>t<TA?alt(t):t<TB?mix(6.5,2.2,(t-TA)/2.1):t<TI?mix(2.2,0,(t-TB)/(TI-TB)):0
function shot(t){const K=(q)=>({q:pC,sun:sunC,roll:0,ex:1.0,...q,u:{AL:alt(t),HT:0,OP:-1,PY:0,DR:t*7,...q.u}})
 if(t<3.3){const k=t/3.3,a=mix(2.50,1.95,k);return K({cam:[cos(a)*.40,mix(.36,.62,k),sin(a)*.40],la:[.02,mix(.07,.27,k),0],fov:.95,roll:.24-.10*k,u:{OP:0}})}
 if(t<6.8){const k=(t-3.3)/3.5,a=mix(.62,.88,k),d=mix(3.4,2.7,k);return K({cam:[cos(a)*d,1.25,sin(a)*d],la:[0,.62,0],fov:.95,roll:-.10+.05*k,u:{OP:0}})}
 if(t<11.8){const k=(t-6.8)/5,e=max(t-LET,0),op=ss(LET-.35,LET-.02,t),dy=e<=0?0:1.1*e*e+5.5*e*e*e*e,a=mix(2.55,2.25,k),d=mix(1.5,1.9,k),s=.004*exp(-e*4)*(e>0);
  return K({cam:[cos(a)*d+sh(t,60,1)*s,mix(1.55,1.95,k)+dy+sh(t,55,2)*s,sin(a)*d],la:[0,mix(.55,.42,k)-ss(0,1.2,e)*1.2+dy*.0+0,0],fov:1.12,roll:.05,u:{OP:op,PY:dy}})}
 if(t<16.7){const k=(t-11.8)/4.9,a=mix(2.3,3.25,k),d=mix(1.5,1.15,k);return K({cam:[cos(a)*d,mix(1.05,.95,k),sin(a)*d],la:[0,mix(.42,.30,k),0],fov:1.10,roll:.16*sin(t*.9),u:{HT:0,DR:t*7+(t-11.8)*14}})}
 if(t<20){const k=(t-16.7)/3.3,H=.95*ss(.02,.95,k),a=mix(.55,.95,k),d=mix(1.75,1.45,k),s=.005*H;return K({cam:[cos(a)*d+sh(t,47,1)*s,.30+sh(t,53,2)*s,sin(a)*d+sh(t,43,3)*s],la:[sh(t,39,4)*s,.55+sh(t,41,5)*s,0],fov:1.12,roll:-.22+.10*k,u:{HT:H,DR:240+t*26}})}
 if(t<TA){const k=(t-20)/3.6,a=mix(2.2,1.35,k),d=mix(.62,1.25,k*k),s=.003+.005*k;return K({cam:[cos(a)*d+sh(t,47,1)*s,mix(-.16,.75,k)+sh(t,53,2)*s,sin(a)*d+sh(t,43,3)*s],la:[sh(t,39,4)*s,mix(.16,.38,k)+sh(t,41,5)*s,0],fov:1.08,roll:.20-.25*k,u:{HT:.95+.05*k,DR:240+t*26}})}
 if(t<TB){const u=t-TA,v=82,y=66-v*u,k=ss(.26,.98,u),a=.65+.30*u+.25*k,rr=mix(1.75,74,k*k),s=.012+.03*ss(.3,.7,u)+.5*ss(.78,.84,u)*exp(-(max(u,.84)-.84)*3.2);const fy=y+.62+.5*ss(.1,.6,u);const d=ss(.35,1.0,u);
  return{q:pA,sun:sunA,cam:[cos(a)*rr+sh(t,41,1)*s,mix(fy,54-4*(u-1),k)+sh(t,37,2)*s,sin(a)*rr+sh(t,43,3)*s],la:[sh(t,33,6)*s*.4,mix(y+.36-.45*ss(.1,.5,u),2,d*d)+sh(t,31,5)*s*.6,0],fov:mix(1.02,1.12,k),roll:.08*sin(u*1.7)+.02*sh(t,29,4),u:{rY:y,rV:v},ex:1.0}}
 if(t<TC){const E0=t-TI,E=E0<=0?-1:E0*.86,sY=E0<0?-E0*150+.2:1e4,k=max(E0,0),q=E0>.16?exp(-(E0-.16)*3.4)*.20:0;
  return{q:pB,sun:sunB,cam:[-3.5+.8*(t-TB)+sh(t,34,1)*q,1.75+sh(t,39,2)*q+.25*k,43-1.6*(t-TB)],la:[sh(t,30,7)*q*1.5,mix(15.5,13,ss(0,1.6,k))+sh(t,36,8)*q*1.5,0],fov:.98,roll:.012*sh(t,27,3)*q*3,u:{E,sY,CR:0},E,ex:.92}}
 const k=(t-TC)/(END-TC),z=ss(0,1,k),a=mix(1.12,1.36,z),d=mix(15.2,18.0,z);
 return{q:pB,sun:sunB,cam:[cos(a)*d,mix(6.3,7.9,z),sin(a)*d],la:[0,mix(.9,1.5,z),0],fov:1.0,roll:0,u:{E:9,sY:1e4,CR:1,BN:[500,0,500,0]},E:9,ex:1.12}}
const CUTS=[0,3.3,6.8,11.8,16.7,20,TA,TB,TC,END],seg=t=>CUTS.findIndex((c,i)=>t<(CUTS[i+1]??1e9))
const HV=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r}
window.frame=(t,i=0,fps=30,shutter=.55)=>{if(t>23.6&&t<24.6)shutter*=.28;const base=seg(t);g.bindFramebuffer(g.FRAMEBUFFER,acc.b);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);let ex=1
 for(let k=0;k<NS;k++){let tt=t+((k+HV(k+1,5))/NS-.5)*shutter/fps;if(tt<0||seg(tt)!=base)tt=t;const s=shot(tt),q=s.q;ex=s.ex;if(s.E!==undefined)rocks(s.E);use(q,one);tex(q,'N',4,N,g.TEXTURE_3D);if(q.u.RK){tex(q,'RK',5,rkT);g.uniform1i(q.u.NR,RN)}
  g.uniform2f(q.u.R,W,H);g.uniform1f(q.u.T,tt);g.uniform4f(q.u.J,HV(k+1,2)-.5,HV(k+1,3)-.5,((k+.5)/NS+i*.618)%1,0);g.uniform3f(q.u.cP,...s.cam);g.uniform3f(q.u.cL,...s.la);g.uniform1f(q.u.cF,s.fov);g.uniform1f(q.u.cRoll,s.roll);g.uniform3f(q.u.SUN,...nrm(s.sun));if(q.u.SD)g.uniform3f(q.u.SD,...(new URLSearchParams(location.search).get('sd')||'2.2,3.3,2.9').split(',').map(Number));for(const n in s.u)Array.isArray(s.u[n])?g.uniform4fv(q.u[n],s.u[n]):g.uniform1f(q.u[n],s.u[n])
  g.disable(g.BLEND);g.enable(g.SCISSOR_TEST);const m=q===pB?(W>800?40:12):6;for(let b=0;b<m;b++){g.scissor(0,H*b/m|0,W,(H*(b+1)/m|0)-(H*b/m|0));tri();if(q===pB&&b%5==4)g.finish();else g.flush()}g.disable(g.SCISSOR_TEST);if(g.isContextLost())throw Error('context lost')
  use(cl,acc);tex(cl,'a',0,one.t);g.uniform1f(cl.u.k,1/NS);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);tri();g.disable(g.BLEND)}
 let src=acc;for(let l=0;l<ML;l++){use(dn,Dn[l]);tex(dn,'a',0,src.t);g.uniform2f(dn.u.px,1/src.w,1/src.h);tri();src=Dn[l]}
 for(let l=ML-2;l>=0;l--){use(up,Up[l]);tex(up,'a',0,src.t);tex(up,'b',1,Dn[l].t);g.uniform2f(up.u.px,1/Up[l].w,1/Up[l].h);g.uniform1f(up.u.k,.9);tri();src=Up[l]}
 use(fin,null);tex(fin,'a',0,acc.t);tex(fin,'b',1,src.t);g.uniform2f(fin.u.px,1/W,1/H);g.uniform1f(fin.u.k,ex);g.uniform1f(fin.u.s,i%97);tri();g.finish();return true}
window.ready=true
