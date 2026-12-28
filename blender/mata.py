import sys;sys.path.insert(0,'blender');from base import *
M={};R=random.Random(23);CAS=[0x5d4028,0x6b4a30,0x4e3521,0x75553a];FOL=[0x2f6b36,0x3f7d45,0x5fa043,0x24542f];PED=[0x7d806f,0x6d7064,0x8b8d7c,0x5f6a50];AZ=0x8fd8ff
def nova(k): M[k]=Parte();return M[k]
def casca(v): return CAS[int((noise.noise(Vector((v.x*1.4,v.y*.18,v.z*1.4)))+1)*5)%4]
def musgo(c): return lambda v: 0x5a8a3a if noise.noise(v*.9)>.22 else c
# Árvore-Mãe: tronco r≈6, galhos com três tablados em alturas 10, 18 e 27
a=nova('arvore')
a.junta(loft([anel(y,r,r,n=40,amp=am,k=9) for y,r,am in((-1,9,.2),(1,7,.16),(4,5.7,.1),(12,5,.07),(22,4.5,.08),(32,4,.09),(40,3,.1))],sub=1),casca)
for i in range(9):
    q=i*.698+.2;d=Vector((math.sin(q),0,math.cos(q)));a.junta(tubo([d*4+Vector((0,4,0)),d*8+Vector((0,1.4,0)),d*11.5+Vector((0,.3,0)),d*14+Vector((0,-.6,0))],[1.7,1.15,.65,.08],9,1,1),casca)
for i,(q,h) in enumerate(((0,10),(2.3,18),(4.4,27))):
    d=Vector((math.sin(q),0,math.cos(q)));c=d*10.5+Vector((0,h,0))
    a.junta(tubo([d*3.5+Vector((0,h-4,0)),d*7+Vector((0,h-1.6,0)),d*11+Vector((0,h-1.3,0)),d*15+Vector((0,h+.5,0))],[1.6,1.15,.8,.2],9,1,1),casca)
    for k in range(9):
        x=-3.6+k*.9;w=math.sqrt(max(1,16-x*x))*2
        a.junta(caixa(c+gira((x,-.2,0),q),(.86,.35,w),q,passo=2.5),0x8a6540 if k%2 else 0x7a5836)
    for k in range(14):
        an=k*.449;p=c+Vector((math.sin(an)*3.9,.45,math.cos(an)*3.9))
        if k%14 not in(6,7,8): a.junta(caixa(p,(.18,1.1,.18),an),0x5a3b22)
for i in range(7):
    q=i*.898+1.1;h=30+(i%3)*4;d=Vector((math.sin(q),0,math.cos(q)))
    a.junta(tubo([d*2+Vector((0,h-3,0)),d*9+Vector((0,h+1,0)),d*17+Vector((0,h+3,0))],[1.5,.8,.25],8,1,1),casca)
    a.junta(folhagem(d*17+Vector((0,h+6,0)),(8.5,5.5,8.5),i+3,3),lambda v:FOL[int((noise.noise(v*.45)+1)*4)%4])
for i,(c,r) in enumerate((((0,46,0),(13,8,13)),((8,42,-6),(9,6,9)),((-9,43,5),(9,6,9)))): a.junta(folhagem(c,r,i+20,3),lambda v:FOL[int((noise.noise(v*.45)+1)*4)%4])
for i in range(36):
    q=R.uniform(0,6.28);r=R.uniform(8,19);top=R.uniform(31,37);L=R.uniform(4,11)
    a.junta(tubo([(math.sin(q)*r,top,math.cos(q)*r),(math.sin(q)*r+R.uniform(-.5,.5),top-L*.6,math.cos(q)*r),(math.sin(q)*r,top-L,math.cos(q)*r)],[.09,.07,.02],4),0x4a7a30)
# cogumelo gigante (quica)
c=nova('cogumelo')
c.junta(loft([anel(0,1.3,1.3,n=16),anel(1,.9,.9,n=16),anel(2.6,.75,.75,n=16),anel(3.4,.9,.9,n=16)],sub=1),lambda v:0xe9dfc6 if noise.noise(v*2)>-.2 else 0xd2c39e)
c.junta(loft([anel(3.0,.8,.8,n=24),anel(3.1,2.9,2.9,n=24,amp=.03,k=12),anel(3.5,3.0,3.0,n=24),anel(4.1,2.4,2.4,n=24),anel(4.55,1.4,1.4,n=24),anel(4.7,.3,.3,n=24)],sub=1),lambda v:0xf0e4c8 if v.y<3.15 else 0x4aa8b8 if v.y<3.45 else 0xc2486a)
for i in range(16):
    q=i*2.4;r=.6+(i%5)*.42;y=4.72-.14*r*r if r<2.3 else 4.0
    c.junta(elips((math.sin(q)*r,y,math.cos(q)*r),(.28,.08,.28),10,5),0xfdf3e0)
# muro das ruínas (8 m), pilar e cristal
w=nova('muro')
for j in range(7):
    x=-4.1+(.6 if j%2 else 0)
    while x<4.0:
        L=R.uniform(1.0,1.8);L=min(L,4.1-x)
        if not(j==6 and R.random()<.4): w.junta(caixa((x+L/2,.5+j*.93,R.uniform(-.1,.1)),(L-.07,.88,1.5+R.uniform(-.1,.15)),R.uniform(-.02,.02),passo=1.2),musgo(R.choice(PED)))
        x+=L
for i in range(8):
    x=R.uniform(-3.8,3.8);top=R.uniform(4,6.4);w.junta(tubo([(x,top,.82),(x+R.uniform(-.4,.4),top*.55,.86),(x+R.uniform(-.7,.7),R.uniform(.3,1.5),.84)],[.09,.07,.02],5),0x3f7030)
p=nova('portao')  # grade que desce
for i in range(8): p.junta(caixa((-3.4+i*.97,3.2,0),(.36,6.6,.36),passo=1.6),0x4a3a26);p.junta(tubo([(-3.4+i*.97,6.5,0),(-3.4+i*.97,7.1,0)],[.18,.004],6),0x8a8578)
for y in(1.2,3.4,5.6): p.junta(caixa((0,y,0),(7.8,.3,.46),passo=1.6),0x33303a)
p.junta(elips((0,3.4,.3),(.7,.7,.2),14,9),0x6a7a50);p.junta(elips((0,3.4,.48),(.28,.38,.1),10,8),AZ)
o=nova('pilar')  # topo a 12 m
o.junta(loft([anel(y,r,r,n=14) for y,r in((0,2.2),(1,1.6),(2,1.35),(10.4,1.2),(11.2,1.9),(12,2.1))],sub=0),musgo(PED[0]))
for y in(3.5,6,8.5): o.junta(toro((0,y,0),1.33,.16,20,6),PED[3])
for i in range(8):
    q=i*.785;o.junta(pedra((math.sin(q)*2.2,.4,math.cos(q)*2.2),(.7,.5,.7),i,8,6),musgo(PED[1]))
x=nova('cristal');x.junta(loft([anel(-.9,.02,.02,n=6),anel(-.3,.45,.45,n=6),anel(.5,.45,.45,n=6),anel(1.2,.02,.02,n=6)],sub=0),0xffffff)
# estátuas e arcos caídos
s=nova('arco')
for sx in(-1,1):
    for j in range(6): s.junta(caixa((sx*3.4,.55+j*1.02,0),(1.5-(j%2)*.1,1,1.5),R.uniform(-.05,.05),passo=1.2),musgo(R.choice(PED)))
for k in range(9):
    q=math.pi*k/8;s.junta(caixa((math.cos(q)*3.4,6.2+math.sin(q)*2.2,0),(1.25,.95,1.4),rz=q+1.571,passo=1.2),musgo(R.choice(PED)))
# Guardião das Raízes
g=nova('raizCorpo')
g.junta(loft([anel(y,rx,rz,n=28,amp=am,k=7) for y,rx,rz,am in((0,4,3.6,.25),(1.4,2.6,2.4,.18),(3.5,2.1,1.9,.1),(5.5,2.7,2.2,.08),(7,2.2,1.8,.1),(8,1.2,1.1,.12))],sub=1),casca)
for i in range(8):
    q=i*.785+.39;d=Vector((math.sin(q),0,math.cos(q)));g.junta(tubo([d*2+Vector((0,2.4,0)),d*4.4+Vector((0,1.1,0)),d*6+Vector((0,.2,0)),d*7.4+Vector((0,-.4,0))],[1.0,.6,.34,.03],8,1,1),casca)
g.junta(toro((0,4.7,2.05),.85,.3,24,8,1,'z'),CAS[2])
h=nova('raizCoracao');h.junta(elips((0,0,0),(.75,.9,.5),14,10),0xff7a5a);h.junta(elips((0,0,.35),(.3,.42,.2),10,8),0xffd9a0)
k=nova('raizCabeca')  # origem no pescoço
k.junta(loft([anel(0,1.2,1.1,n=18),anel(1,1.9,1.6,n=18,amp=.08,k=5),anel(2.2,1.7,1.45,n=18,amp=.1,k=7),anel(3,1,.9,n=18)],sub=1),casca)
for sx in(-1,1):
    k.junta(elips((sx*.65,1.55,1.45),(.42,.3,.2),12,8),0x141008);k.junta(elips((sx*.65,1.55,1.6),(.24,.15,.1),10,7),AZ)
    k.junta(tubo([(sx*1.15,2.0,1.3),(sx*.6,2.02,1.66),(sx*.15,1.8,1.6)],[.1,.24,.14],8,.7,1),CAS[2])
    k.junta(tubo([(sx*.9,2.7,0),(sx*2.2,3.8,.1),(sx*2.4,5.1,.5),(sx*1.9,5.9,.9)],[.55,.34,.18,.01],9,1,1),casca)
    k.junta(tubo([(sx*2.2,3.8,.1),(sx*3.4,4.3,-.2),(sx*3.9,5.3,-.1)],[.26,.14,.01],7,1,1),casca)
    for cx,cy in((2.0,5.9),(3.8,5.4)): k.junta(folhagem((sx*cx,cy,.2),(1,.7,1),int(cx*3)+sx,2),FOL[1])
for i in range(7): x0=-.9+i*.3;k.junta(tubo([(x0,.75,1.45),(x0*1.1,.1,1.8),(x0*1.2,-.9-.25*(i%3),1.65)],[.17,.1,.01],6,1,1),0x5a8a3a if i%2 else CAS[3])
k.junta(tubo([(-.85,.9,1.4),(0,.7,1.75),(.85,.9,1.4)],[.06,.2,.06],8,.6,1),0x141008)
for i in range(6): k.junta(folhagem((math.sin(i)*1.2,3.1+math.cos(i*2)*.3,math.cos(i)*.8-.3),(1,.75,1),i+40,2),FOL[i%3])
v=nova('raizBraco')
v.junta(tubo([(0,0,0),(.25,-1.6,.2),(-.15,-3.2,.5),(.1,-4.6,1.0)],[.8,.55,.42,.3],10,1,1),casca)
for i in(-1,0,1): v.junta(tubo([(.1,-4.5,1.0),(i*.6,-5.2,1.4),(i*.85,-5.6,2.1)],[.24,.16,.01],7,1,1),CAS[2])
for i in range(5): v.junta(folhagem((.3 if i%2 else -.3,-.6-i*.8,.3),(.5,.35,.5),i+60,1),FOL[2])
e=nova('espinho')
for q,h,r in((0,3.6,.55),(2.1,2.4,.4),(4.2,2.0,.35)):
    dx,dz=(math.sin(q)*.55,math.cos(q)*.55) if h<3 else(0,0);e.junta(tubo([(dx,-.4,dz),(dx*1.3+.15,h*.55,dz*1.3),(dx*1.6-.1,h,dz*1.6)],[r,r*.6,.01],8,1,1),casca)
for n,P in M.items():
    oclusao({n:P},{},3 if n=='arvore' else .7,.45,12)
    P.C=[rgb(AZ) if c[2]>.55 and c[2]/max(c[0],.001)>1.55 and .78<c[1]/c[2]<.9 else c for c in P.C]
exporta(M,'MATAD','src/04f-mata-dados.js',500)
