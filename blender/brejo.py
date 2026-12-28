import sys;sys.path.insert(0,'blender');from base import *
M={};R=random.Random(41)
MAD=[0x5a4632,0x67513a,0x4a3a2a,0x735b40];PALHA=[0xa8904e,0x96804a,0xbaa05a,0x86743e];PED=[0x6e756a,0x5f665c,0x7d8478];MUSGO=0x55793a
def nova(k): M[k]=Parte();return M[k]
def mad(v): return MAD[int((noise.noise(v*1.7)+1)*6)%4]
def ped(v): return MUSGO if noise.noise(v*1.3)>.2 else PED[int((noise.noise(v*.6)+1)*5)%3]
def estaca(P,x,z,y0,y1,r=.22): P.junta(tubo([(x,y0,z),(x+R.uniform(-.08,.08),(y0+y1)/2,z+R.uniform(-.08,.08)),(x,y1,z)],[r*1.15,r,r*.9],8),mad)
def tabuado(P,cx,cz,larg,fundo,y):
    n=int(larg/.55)
    for i in range(n):
        x=cx-larg/2+(i+.5)*larg/n;P.junta(caixa((x,y-.1+R.uniform(-.02,.02),cz+R.uniform(-.08,.08)),(larg/n-.05,.18,fundo),R.uniform(-.015,.015),passo=1.4),R.choice(MAD))
# casa sobre estacas: piso a 4 m
a=nova('palafita')
for x in(-3.4,0,3.4):
    for z in(-3,3): estaca(a,x,z,-1.5,4,.3)
for x in(-3.4,3.4): a.junta(tubo([(x,.4,-3),(x,3.6,3)],[.1,.1],6),0x4a3a2a);a.junta(tubo([(x,.4,3),(x,3.6,-3)],[.1,.1],6),0x4a3a2a)
tabuado(a,0,0,8.6,7.8,4.2)
for i in range(11):   # paredes de ripas
    x=-2.75+i*.55
    for z in(-2.6,1.8):
        porta=z>0 and 4<=i<=6
        a.junta(caixa((x,6.9 if porta else 5.9,z),(.5,1.4 if porta else 3.4,.22),passo=1.2),R.choice(MAD))
for i in range(8):
    z=-2.35+i*.55
    for x in(-3,3): a.junta(caixa((x,5.9,z),(.22,3.4,.5),passo=1.2),R.choice(MAD))
a.junta(caixa((0,5.3,1.84),(1.5,2.2,.12),passo=1),0x3a2a1c)
for sx in(-1,1):
    a.junta(caixa((sx*1.95,6.1,1.93),(.9,.9,.08)),0xffd98a)
    for dx,dy,w,h in((0,.52,1.1,.14),(0,-.52,1.1,.14),(0,0,.08,.9),(0,0,.9,.08),(-.5,0,.12,1.1),(.5,0,.12,1.1)): a.junta(caixa((sx*1.95+dx,6.1+dy,2.0),(w,h,.08)),0x4a3a2a)
    for f in range(7):   # telhado de palha em camadas
        t=f/7;x=sx*(4.3-4.2*t);y=7.3+3.1*t
        a.junta(caixa((x,y,-.4),(1.0,.34,6.6+R.uniform(-.2,.2)),rz=-sx*.63,passo=.9),lambda v:PALHA[int((noise.noise(v*3)+1)*7)%4])
        for k in range(14): a.junta(tubo([(x+sx*.4,y-.2,-3.6+k*.48),(x+sx*.7,y-.55-R.random()*.25,-3.6+k*.48+R.uniform(-.1,.1))],[.09,.01],4),PALHA[k%4])
for z in(-3.3,2.5):
    for i in range(10):
        x=-2.7+i*.6;h=max(.1,2.9-abs(x)*.93)
        a.junta(caixa((x,7.6+h/2,z*.9),(.55,h,.16),passo=1.2),R.choice(MAD))
a.junta(tubo([(0,10.55,-3.9),(0,10.5,3.1)],[.22,.22],8),0x4a3a2a)
for x in(-4.1,-2,2,4.1):
    estaca(a,x,3.7,4.2,5.4,.12)
for s in(-1,1):
    a.junta(tubo([(s*4.1,5.25,3.7),(s*2,5.2,3.7)],[.09,.09],6),mad);a.junta(tubo([(s*4.1,5.25,3.7),(s*4.1,5.25,-3.4)],[.09,.09],6),mad)
for i in range(9): a.junta(caixa((0,.2+i*.46,6.6-i*.34),(1.9,.16,.5),passo=1),R.choice(MAD))
a.junta(elips((3.55,6.4,2.3),(.24,.32,.24),10,8),0xffc861);a.junta(tubo([(3.0,7.1,1.9),(3.55,6.9,2.3),(3.55,6.7,2.3)],[.05,.05,.05],6),0x33303a)
# passarela 4x4 com estacas (piso em y=0)
p=nova('passarela');tabuado(p,0,0,4.1,4.0,0)
for x in(-1.8,1.8):
    for z in(-1.7,1.7): estaca(p,x,z,-2,.15,.17)
    p.junta(tubo([(x,-.3,-2),(x,-.3,2)],[.12,.12],6),mad)
# poste com lampião
q=nova('lampiaoB');estaca(q,0,0,-.5,3.4,.14);q.junta(tubo([(0,3.2,0),(.5,3.55,0),(.9,3.35,0)],[.09,.07,.05],6),mad)
q.junta(elips((.9,2.9,0),(.22,.3,.22),10,8),0xffc861);q.junta(toro((.9,3.22,0),.2,.05,10,5),0x33303a);q.junta(toro((.9,2.6,0),.14,.05,10,5),0x33303a)
# árvore morta de mangue, com raízes e musgo pendurado
t=nova('mangue')
for i in range(7):
    g=i*.9+.3;d=Vector((math.sin(g),0,math.cos(g)));t.junta(tubo([(0,2.6,0),d*1.3+Vector((0,1.7,0)),d*2.2+Vector((0,.3,0)),d*2.7+Vector((0,-1,0))],[.6,.34,.22,.1],8),mad)
t.junta(tubo([(0,2,0),(.3,4.4,.2),(-.3,7,-.1),(.2,9.4,.1)],[.75,.55,.38,.2],10,1,1),mad)
for i in range(6):
    g=i*1.13;y=4.5+i*.85;d=Vector((math.sin(g),0,math.cos(g)));e=d*3.6+Vector((0,y+1.6,0))
    t.junta(tubo([(0,y,0),d*1.8+Vector((0,y+1.2,0)),e],[.3,.16,.04],7,1,1),mad)
    for k in range(4):
        b=d*(1.2+k*.7)+Vector((0,y+.8+k*.22,0));t.junta(tubo([b,b+Vector((R.uniform(-.2,.2),-1.2-R.random()*1.4,R.uniform(-.2,.2)))],[.08,.01],4),R.choice([0x6f8a4a,0x829c58,0x55703a]))
    t.junta(folhagem(e,(1.3,.6,1.3),i+7,2),R.choice([0x4f6a38,0x5d7a40]))
# juncos e vitória-régia
j=nova('juncos')
for i in range(26):
    x,z=R.gauss(0,.6),R.gauss(0,.6);h=R.uniform(1.2,2.6);dx,dz=R.uniform(-.25,.25),R.uniform(-.25,.25)
    j.junta(tubo([(x,-.6,z),(x+dx*.4,h*.6,z+dz*.4),(x+dx,h,z+dz)],[.05,.035,.008],4),R.choice([0x7a9a44,0x8fae52,0x5f7e36]))
    if i%4==0: j.junta(elips((x+dx*.8,h*.85,z+dz*.8),(.09,.28,.09),7,5),0x6a3f24)
v=nova('vitoria')
v.junta(loft([anel(-.12,1.5,1.5,n=20),anel(.05,1.9,1.9,n=20,amp=.03,k=10),anel(.2,1.85,1.85,n=20),anel(.05,1.6,1.6,n=20),anel(.02,.1,.1,n=20)],tampa=False,sub=0),lambda x:0x3f6a34 if noise.noise(x*2)>0 else 0x4f7c3c)
for i in range(7): g=i*.9;v.junta(tubo([(0,.1,0),(math.sin(g)*.35,.35,math.cos(g)*.35),(math.sin(g)*.45,.6,math.cos(g)*.45)],[.12,.1,.01],6,.5),0xe9c2dc)
# braseiro de pedra
b=nova('braseiro')
b.junta(loft([anel(y,r,r,n=12) for y,r in((-.5,1.0),(.25,.95),(.45,.5),(1.7,.42),(2.0,.95),(2.45,1.05),(2.5,.85),(2.25,.6))],sub=0),ped)
for y in(.3,2.3): b.junta(toro((0,y,0),.98 if y>1 else .9,.08,16,6),0x3a3a34)
for i in range(4): g=i*1.571+.78;b.junta(elips((math.sin(g)*.47,1.1,math.cos(g)*.47),(.1,.16,.06),8,6),0x8fd8ff)
f=nova('chama')
for q_,h,r,c in((0,1.5,.42,0xffa030),(2.1,1.05,.27,0xff7a20),(4.2,.95,.25,0xffd060)):
    ox,oz=(math.sin(q_)*.28,math.cos(q_)*.28) if h<1.4 else(0,0);f.junta(tubo([(ox,0,oz),(ox*1.2,h*.35,oz*1.2),(ox*.7+.08,h*.7,oz*.7),(ox*.3,h,oz*.3)],[r*.55,r,r*.5,.01],8),c)
# poço dos sussurros
w=nova('pocoVelho')
for c_ in range(3):
    for i in range(16):
        g=(i+c_*.5)*math.tau/16
        if not(c_==2 and i%5==0): w.junta(caixa((math.sin(g)*3.2,.35+c_*.66,math.cos(g)*3.2),(1.2,.62,.8),g,passo=.8),ped)
w.junta(loft([anel(.5,2.8,2.8,n=24),anel(.55,.1,.1,n=24)],tampa=False,sub=0),0x14241e)
for sx in(-1,1): estaca(w,sx*3.4,0,0,5,.28)
w.junta(tubo([(-3.8,4.8,0),(3.8,4.8,0)],[.2,.2],8),mad);w.junta(tubo([(0,4.8,0),(0,2.6,0)],[.04,.04],4),0x8a7a5a);w.junta(loft([anel(y,r,r,n=10) for y,r in((1.9,.32),(2.6,.45))],sub=0),0x4a3a2a)
# pedra em pé com runa
s=nova('totem')
s.junta(loft([anel(y,rx,rz,n=9,amp=.12,k=4) for y,rx,rz in((-.3,.9,.6),(1.5,.7,.45),(3.4,.75,.5),(4.2,.3,.25))],sub=0),ped)
for y,h in((2.0,.5),(2.7,.25),(1.3,.3)): s.junta(caixa((0,y,.52),(.1,h,.08),rz=.5 if y<2 else -.2),0xbfff70)
s.junta(toro((0,3.2,.5),.22,.04,12,5,1,'z'),0xbfff70)
# barco afundado
k=nova('barco')
perfil=[(-3.6,.05,.9),(-2.6,.9,.3),(-1,1.35,0),(1,1.35,0),(2.6,1.0,.3),(3.4,.55,.7)]
for lado in(-1,1):
    for n_ in range(4):
        pts=[(lado*w_*(.45+n_*.2),y_+n_*.38,x_) for x_,w_,y_ in perfil]
        k.junta(tubo(pts,[.21]*6,6,.45),R.choice(MAD))
for z in(-1.6,0,1.6): k.junta(caixa((0,.75,z),(2.4,.14,.55),passo=.9),mad)
k.junta(tubo([(0,.2,-.3),(.2,3.0,-.4),(.5,5.2,-.2)],[.18,.14,.09],8),mad);k.junta(tubo([(-1.2,4.0,-.4),(1.6,4.5,-.3)],[.08,.08],6),mad)
for i in range(6): k.junta(tubo([(-1+i*.45,4.1+i*.08,-.38),(-1+i*.45+R.uniform(-.2,.2),2.4+R.random(),-.3)],[.16,.02],4,.2),0x9a9480)
# lanterna do herói
l=nova('lanterna')
l.junta(elips((0,0,0),(.2,.27,.2),12,9),0xffc861)
for y,r in((.3,.2),(-.3,.18)): l.junta(toro((0,y,0),r,.055,14,6),0x6a5a30)
for i in range(4): g=i*1.571+.78;l.junta(tubo([(math.sin(g)*.2,.3,math.cos(g)*.2),(math.sin(g)*.24,0,math.cos(g)*.24),(math.sin(g)*.18,-.3,math.cos(g)*.18)],[.028,.028,.028],5),0x6a5a30)
l.junta(toro((0,.47,0),.13,.03,14,5,1,'z'),0x6a5a30);l.junta(loft([anel(.33,.16,.16,n=10),anel(.44,.03,.03,n=10)],sub=0),0x6a5a30)
# fogo-fátuo (espírito)
o=nova('fatuo')
o.junta(loft([anel(y,r,r,n=14,amp=am,k=5) for y,r,am in((-1.5,.02,0),(-.9,.22,.25),(-.2,.55,.14),(.35,.66,.05),(.85,.45,0),(1.1,.04,0))],sub=1),0xbfff70)
for sx in(-1,1):
    o.junta(elips((sx*.24,.35,.6),(.13,.19,.08),10,8),0x0c1a10)
    o.junta(tubo([(sx*.55,.1,0),(sx*1.0,-.2,.2),(sx*1.15,-.65,.45)],[.16,.09,.01],6),0x8fd060)
# afogado: criatura de lama e junco
g_=nova('lodoCorpo')
g_.junta(loft([anel(y,rx,rz,n=18,amp=am,k=5) for y,rx,rz,am in((0,1.3,1.2,.2),(.7,.85,.75,.1),(1.6,.95,.8,.08),(2.4,.8,.65,.05),(2.8,.3,.3,0))],sub=1),lambda x:0x4a5236 if noise.noise(x*2.2)>0 else 0x3a3f2a)
for i in range(30):
    q_=i*2.4;y=2.4-(i%5)*.3;d=Vector((math.sin(q_),0,math.cos(q_)))
    if d.z<.8 or y<1.6: g_.junta(tubo([d*.8+Vector((0,y,0)),d*1.05+Vector((0,y-.6,0)),d*1.1+Vector((0,y-1.2-R.random()*.5,0))],[.1,.07,.01],4,.4),R.choice([0x5f7e36,0x718f44,0x46602c]))
h_=nova('lodoCabeca')
h_.junta(elips((0,.35,0),(.65,.55,.6),16,12),lambda x:0x56603c if noise.noise(x*3)>0 else 0x454c30)
for sx in(-1,1): h_.junta(elips((sx*.24,.42,.52),(.15,.12,.08),10,8),0x141008);h_.junta(elips((sx*.24,.42,.6),(.07,.06,.04),8,6),0xbfff70)
h_.junta(tubo([(-.3,.08,.52),(0,-.02,.62),(.3,.08,.52)],[.04,.09,.04],6,.6),0x141008)
for i in range(12): q_=i*.52;h_.junta(tubo([(math.sin(q_)*.3,.8,math.cos(q_)*.3),(math.sin(q_)*.75,.55,math.cos(q_)*.75),(math.sin(q_)*.8,-.3-R.random()*.4,math.cos(q_)*.8)],[.09,.06,.01],4,.4),R.choice([0x46602c,0x5f7e36]))
r_=nova('lodoBraco')
r_.junta(tubo([(0,0,0),(.12,-.8,.1),(0,-1.5,.35),(.05,-2.0,.65)],[.34,.24,.2,.16],9,1,1),0x454c30)
for i in(-1,0,1): r_.junta(tubo([(.05,-2,.65),(i*.3,-2.3,.9),(i*.4,-2.5,1.25)],[.12,.08,.01],5),0x2e3322)
# Senhora do Lodo (chefe)
c=nova('senhoraCorpo')
c.junta(loft([anel(y,rx,rz,n=30,amp=am,k=9) for y,rx,rz,am in((0,4.6,4.2,.2),(1.2,3.0,2.7,.16),(2.6,1.7,1.4,.08),(4.2,1.0,.85,.03),(5.6,1.55,1.05,.03),(6.5,1.25,.8,0),(7,.4,.4,0))],sub=1),lambda x:0x2f4a40 if noise.noise(x*.9)>.15 else 0x243830 if x.y<3 else 0x33443c)
for i in range(44):
    q_=i*2.4;d=Vector((math.sin(q_),0,math.cos(q_)));y=1.0+(i%7)*.55;r=3.4-y*.45
    c.junta(tubo([d*r+Vector((0,y+1,0)),d*(r+.9)+Vector((0,y-.1,0)),d*(r+1.3)+Vector((0,max(-.2,y-1.6),0))],[.2,.12,.01],5,.35),R.choice([0x4f7c3c,0x3f6a34,0x68904a]))
c.junta(toro((0,6.25,0),1.0,.14,20,6,.7),0x8a7a5a)
for i in range(9): q_=(i-4)*.34;c.junta(elips((math.sin(q_)*1.05,6.05-.3*math.cos(q_*1.5),math.cos(q_)*.78),(.13,.17,.09),8,6),0xbfff70)
d_=nova('senhoraCabeca')
d_.junta(elips((0,.85,0),(.85,1.0,.8),20,16),0x9fb8a0)
for sx in(-1,1):
    d_.junta(elips((sx*.32,.95,.68),(.22,.15,.14),12,9),0x101810);d_.junta(elips((sx*.32,.95,.8),(.11,.06,.05),10,7),0xbfff70)
    d_.junta(tubo([(sx*.6,1.2,.6),(sx*.3,1.18,.82),(sx*.08,1.08,.78)],[.04,.08,.05],6),0x4a6a50)
    d_.junta(tubo([(sx*.5,1.6,0),(sx*1.2,2.4,0),(sx*1.0,3.2,.3)],[.2,.12,.01],7,1,1),0x6a5a3a);d_.junta(tubo([(sx*1.2,2.4,0),(sx*1.9,2.8,0)],[.09,.01],6),0x6a5a3a)
d_.junta(tubo([(-.3,.4,.72),(0,.33,.82),(.3,.4,.72)],[.03,.07,.03],6,.6),0x3a5a48)
for i in range(30):
    q_=.75+i*(math.tau-1.5)/29;x,z=math.sin(q_),math.cos(q_)
    d_.junta(tubo([(x*.3,1.85,z*.3),(x*.95,1.4,z*.9),(x*1.15,.1,z*1.05),(x*(1.2+R.random()*.3),-1.4-R.random(),z*1.1)],[.2,.17,.11,.01],6,.45,1),R.choice([0x2f5a34,0x3f6a34,0x254a2c]))
for i in range(5): d_.junta(elips(((i-2)*.3,1.78-abs(i-2)*.08,.55),(.12,.12,.09),8,6),0xe9c2dc)
e=nova('senhoraBraco')
e.junta(tubo([(0,0,0),(.2,-1.4,.3),(0,-2.7,.8),(.1,-3.7,1.5)],[.5,.32,.26,.2],10,1,1),0x33443c)
for i in(-2,-1,0,1,2): e.junta(tubo([(.1,-3.7,1.5),(i*.3,-4.2,2.0),(i*.42,-4.4,2.7)],[.12,.08,.01],5),0x9fb8a0)
for i in range(6): e.junta(tubo([(0,-.6-i*.4,.2+i*.18),(.3 if i%2 else -.3,-1.9-i*.4,.3+i*.18)],[.1,.01],4,.35),0x4f7c3c)
for n,P in M.items():
    if n not in('chama','fatuo'): oclusao({n:P},{},1.2 if n in('palafita','senhoraCorpo','mangue') else .5,.45,10)
exporta(M,'BREJOD','src/04g-brejo-dados.js',500)
