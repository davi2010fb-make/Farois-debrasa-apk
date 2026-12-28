import sys;sys.path.insert(0,'blender');from base import *
E={};R=random.Random(11);PED=[0x6b7280,0x7d8494,0x555c6a,0x808798];MUSGO=0x5d7a4a;MAD=0x6b4528;FERRO=0x33303a;OURO=0xe6b04a;AZ=0x8fd8ff
def nova(k): E[k]=Parte();return E[k]
def roc(P,c,r,s,cor=None,n=11,m=8): P.junta(pedra(c,r,s,n,m),cor if cor else (lambda c0:(lambda v:c0 if noise.noise(v*2.3)<.22 else MUSGO if v.y>c[1] else 0x4a505d))(R.choice(PED)))
# Cuspidora: planta que cospe brasas (frente em +z)
b=nova('cuspBase')
for i in range(7):
    a=i*.898;d=Vector((math.sin(a),0,math.cos(a)))
    b.junta(tubo([(0,.12,0),d*.8+Vector((0,.45,0)),d*1.5+Vector((0,.28,0)),d*2.0+Vector((0,.04,0))],[.16,.42,.34,.02],10,.18,1),0x4f8a3c if i%2 else 0x6fae3a)
    b.junta(tubo([(0,.2,0),d*.8+Vector((0,.53,0)),d*1.6+Vector((0,.3,0))],[.05,.04,.01],5),0xa4d44a)
b.junta(tubo([(0,0,0),(0,.8,-.15),(0,1.5,-.05)],[.36,.25,.22],10,1,1),0x3f7230)
h=nova('cuspCabeca')  # origem no pescoço
h.junta(elips((0,.65,.05),(.75,.68,.72),16,12),lambda v:0xf5e6c8 if noise.noise(v*4.5)>.34 else 0xc8362c if v.y<.95 else 0xa52a24)
h.junta(toro((0,.62,.72),.36,.11,18,8,1,'z'),0xe8952f);h.junta(elips((0,.62,.7),(.3,.3,.1),12,8),0x2a0d0a)
for i in range(10):
    a=i*.628;p0=Vector((math.sin(a)*.3,.62+math.cos(a)*.3,.78));h.junta(tubo([p0,(math.sin(a)*.18,.62+math.cos(a)*.18,.92)],[.06,.005],6),0xf5efe0)
for s in(-1,1):
    h.junta(elips((s*.36,1.02,.55),(.13,.14,.09),10,8),0xffe08a);h.junta(elips((s*.36,1.0,.63),(.055,.085,.04),8,6),0x1a0d08);h.junta(tubo([(s*.56,1.2,.5),(s*.34,1.19,.66),(s*.17,1.1,.63)],[.02,.055,.02],6),0x6a1c18)
for i in range(6):
    a=i*1.047+.5;h.junta(tubo([(math.sin(a)*.4,.15,math.cos(a)*.4),(math.sin(a)*.85,.3,math.cos(a)*.75),(math.sin(a)*1.05,.62,math.cos(a)*.9)],[.17,.14,.01],8,.25,1),0x6fae3a)
for x,z in((-.15,-.2),(.2,-.05),(0,-.45)): h.junta(tubo([(x,1.2,z),(x*1.6,1.65,z*1.3),(x*2.2,1.8,z*1.5)],[.07,.04,.01],6),0x5d8a50);h.junta(elips((x*2.2,1.82,z*1.5),(.09,.09,.09),8,6),0xffb347)
# Vespa de pedra
c=nova('vespaCorpo')
roc(c,(0,0,.1),(.5,.45,.55),3,lambda v:0x4a3c2c if int((v.z+2)*4.2)%2 else 0xd9952f)
c.junta(elips((0,.14,.78),(.36,.34,.32),12,9),0x555c6a)
c.junta(tubo([(0,-.02,-.35),(0,-.12,-.75),(0,-.3,-1.15),(0,-.55,-1.4)],[.34,.42,.3,.06],12,1,1),lambda v:0x2b2430 if int((v.z+3)*4.5)%2 else 0xe8a02f)
c.junta(tubo([(0,-.55,-1.4),(0,-.75,-1.55),(0,-.98,-1.62)],[.09,.05,.003],8),0xd8cfc0)
for s in(-1,1):
    c.junta(elips((s*.2,.2,1.0),(.14,.17,.1),10,8),0xff5a3c);c.junta(elips((s*.22,.25,1.09),(.035,.045,.02),6,4),0xfff0d0)
    c.junta(tubo([(s*.14,.42,.85),(s*.3,.75,1.0),(s*.42,.72,1.22)],[.035,.025,.035],6),0x2b2430)
    c.junta(tubo([(s*.14,-.06,1.0),(s*.22,-.18,1.18),(s*.05,-.24,1.24)],[.06,.045,.004],6),0xd8cfc0)
    for i in range(3): c.junta(tubo([(s*.3,-.2,.4-i*.32),(s*.62,-.42,.45-i*.36),(s*.66,-.8,.4-i*.42)],[.06,.045,.015],6),0x2b2430)
a=nova('vespaAsa')  # asa direita, origem na raiz
def asa(comp,larg,z):
    n=12;V=[Vector((0,0,z))]+[Vector((comp*(.5-.5*math.cos(i/n*math.tau)),.02,z+larg*math.sin(i/n*math.tau)*(.6+.4*(.5-.5*math.cos(i/n*math.tau))))) for i in range(n)]
    a.junta((V,[(0,1+i,1+(i+1)%n) for i in range(n)]),lambda v:0x9fd8e8 if v.length>.5 else 0xdff4fa)
    for f in(-.5,0,.5): a.junta(tubo([(0,.04,z),(comp*.55,.045,z+f*larg*.6),(comp*.92,.03,z+f*larg*.5)],[.028,.015,.004],4),0x4a505d)
asa(1.75,.42,.05);asa(1.2,.3,-.45)
# Escudeira: golem baixo com escudo de tronco
t=nova('escCorpo')
roc(t,(0,1.75,0),(.95,.85,.72),21);roc(t,(0,.98,0),(.66,.42,.55),22);roc(t,(0,2.72,.2),(.46,.4,.44),23)
for s in(-1,1):
    roc(t,(s*.92,2.28,-.02),(.55,.45,.52),24+s);t.junta(elips((s*.17,2.76,.62),(.1,.055,.05),8,6),0xffb347)
    t.junta(tubo([(s*.3,3.0,.1),(s*.66,3.3,.1),(s*.66,3.7,.25)],[.14,.09,.004],8,1,1),0xc9bda0)
t.junta(tubo([(-.42,2.9,.52),(0,2.93,.66),(.42,2.9,.52)],[.08,.13,.08],6,.5),0x3f444f)
for i in range(6): t.junta(tubo([(R.uniform(-.6,.6),2.2+R.uniform(-.1,.4),-.6),(R.uniform(-.8,.8),2.7+R.uniform(0,.5),-1.05)],[.14,.004],6),0xd8cfc0)
def perna(k,alt,rq):
    p=nova(k+'Coxa');roc(p,(0,0,0),(rq*1.1,alt*.62,rq*1.1),31,n=9,m=7)
    q=nova(k+'Canela');roc(q,(0,-alt*.35,0),(rq,alt*.62,rq),32,n=9,m=7);roc(q,(0,-alt*.95,.1),(rq*1.35,rq*.75,rq*1.6),33,n=9,m=7)
perna('esc',.85,.27)
br=nova('escBraco');roc(br,(0,-.35,0),(.3,.52,.3),41,n=9,m=7);roc(br,(0,-1.0,.05),(.36,.45,.36),42,n=9,m=7)
e=nova('escEscudo')  # frente em +z, centrado
for i in range(5):
    x=-.86+i*.43;hh=2.5-abs(i-2)*.22
    e.junta(caixa((x,0,.02-abs(i-2)*.07),(.42,hh,.2),ry=(i-2)*.13,passo=.6),MAD if i%2 else 0x7a5434)
for y in(-.75,.75):
    e.junta(tubo([(-1.08,y,-.04),(-.5,y,.2),(0,y,.24),(.5,y,.2),(1.08,y,-.04)],[.09]*5,6,1),FERRO)
    for x in(-.86,0,.86): e.junta(elips((x,y,.24 if x==0 else .14),(.09,.09,.09),8,6),OURO)
e.junta(toro((0,0,.22),.42,.07,22,8,1,'z'),FERRO);e.junta(elips((0,0,.2),(.3,.3,.18),14,9),OURO)
# Sentinela Anciã
A=nova('anciaCorpo')
roc(A,(0,3.0,-.05),(1.6,1.35,1.15),51,None,16,12);roc(A,(0,1.75,0),(1.05,.6,.85),52);roc(A,(0,4.55,.45),(.72,.66,.66),53,None,14,10)
for s in(-1,1):
    roc(A,(s*1.72,3.85,0),(.95,.8,.9),54+s,None,13,9)
    roc(A,(s*.55,3.45,.85),(.68,.6,.4),56+s)
    A.junta(elips((s*.27,4.64,1.07),(.15,.075,.07),10,7),AZ)
    A.junta(tubo([(s*.45,4.95,.35),(s*1.15,5.4,.2),(s*1.35,6.15,.45),(s*1.1,6.55,.8)],[.24,.18,.1,.006],10,1,1),0xc9bda0)
    for i in range(4): A.junta(elips((s*(1.3+i*.22),4.55-i*.1,.3-.2*i),(.34,.13,.34),10,6),MUSGO)
A.junta(tubo([(-.62,4.88,.9),(0,4.93,1.12),(.62,4.88,.9)],[.12,.2,.12],8,.5),0x3f444f)
for i in range(9):  # barba de musgo
    x=-.48+i*.12;A.junta(tubo([(x,4.25,.95),(x*1.15,3.75,1.3),(x*1.2,3.15+abs(x)*.6,1.3)],[.11,.09,.006],6,.6,1),MUSGO if i%2 else 0x7fae4a)
for x,y,z,h in((-.8,4.1,-.8,1.5),(.1,4.35,-1.0,2.0),(.85,3.9,-.85,1.25),(-.3,3.2,-1.15,.9),(.5,3.0,-1.1,.7)):
    A.junta(tubo([(x,y,z),(x*1.1,y+h*.75,z-.35),(x*1.15,y+h,z-.48)],[.27,.2,.005],6),lambda v:AZ)
A.junta(toro((0,3.05,1.15),.52,.07,26,8,1,'z'),AZ);A.junta(elips((0,3.05,1.12),(.3,.4,.14),12,9),AZ)
for i in range(8):
    a=i*.785;A.junta(caixa((math.sin(a)*.82,3.05+math.cos(a)*.82,1.02),(.09,.26,.08),rz=-a),AZ)
perna('ancia',1.3,.46)
br=nova('anciaBraco');roc(br,(0,-.55,0),(.48,.8,.48),61);br.junta(toro((0,-1.1,0),.46,.11,18,6),OURO);roc(br,(0,-1.85,.1),(.72,.82,.74),62,None,13,10)
for x in(-.38,0,.38): roc(br,(x,-2.55,.38),(.2,.3,.24),int(x*9)+70,n=8,m=6)
m=nova('menir');roc(m,(0,2.1,0),(.85,2.4,.6),81,lambda v:0x8a857c if noise.noise(v*1.7)<.15 else 0x6f7a58,12,11)
for i,(x,y) in enumerate(((0,3.0),(-.2,2.3),(.22,2.3),(0,1.6))): m.junta(caixa((x,y,.62-abs(y-2.1)*.05),(.09,.5,.08),rz=(i-1.5)*.5),AZ)
for k in E:
    oclusao({k:E[k]},{},.55,.5,14)
for P in E.values():  # o brilho não escurece
    P.C=[rgb(AZ) if abs(c[0]/max(c[2],.001)-0x8f/255)<.03 and c[2]>.55 and c[1]/max(c[2],.001)>.8 else c for c in P.C]
exporta(E,'BICHOS','src/04e-bichos-dados.js',4096)
