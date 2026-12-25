# 10 kg of tungsten dropped from 400 km, starting at zero speed. Air: US Standard Atmosphere 1976 (kg/m3), log interpolation. Cd is a rough guess.
import numpy as np,json
RE=6371e3;m=10.;rho_w=19250;L=.73;A=m/rho_w/L;Cd=.12
H=np.array([0,5,10,15,20,25,30,40,50,60,70,80,90,100,120,150,200,300,400])*1e3
D=np.array([1.225,.7364,.4135,.1948,.08891,.04008,.01841,.003996,.001027,3.097e-4,8.283e-5,1.846e-5,3.416e-6,5.604e-7,2.222e-8,2.076e-9,2.541e-10,1.916e-11,2.803e-12])
h=400e3;v=0;t=0;dt=.002;out=[]
k=0
while h>0:
    r=np.exp(np.interp(h,H,np.log(D)));a=9.80665*(RE/(RE+h))**2-.5*r*v*v*Cd*A/m;v+=a*dt;h-=v*dt;t+=dt
    if k%100==0:out.append((round(t,2),round(max(h,0)),round(v,1)))
    k+=1
o=np.array(out);json.dump(out,open('fall.json','w'))
print(f'fall time {t:.0f} s, impact {v*3.6:.0f} km/h, top speed {o[:,2].max()*3.6:.0f} km/h at {o[o[:,2].argmax(),1]:.0f} m, energy {.5*m*v*v/1e6:.1f} MJ')
