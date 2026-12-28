# inimigos novos, equipamento do herói, coletáveis, torres e santuários de cada bioma
import sys;sys.path.insert(0,'blender');from base import *
E={};R=random.Random(77)
def nova(k): E[k]=Parte();return E[k]
def bl(P,c,t,cor,ry=0,rz=0,rx=0,passo=1.6): P.junta(caixa(c,t,ry,rz,rx,passo=passo),cor)
def roc(P,c,r,s,cor,n=11,m=8): P.junta(pedra(c,r,s,n,m),cor)
def tb(P,pts,raios,cor,n=8,a=1,sub=0): P.junta(tubo(pts,raios,n,a,sub),cor)
def el(P,c,r,cor,n=12,m=8): P.junta(elips(c,r,n,m),cor)
def cil(P,x,z,perfil,cor,n=16): P.junta(loft([anel(y,r,r,z,x,n) for y,r in perfil],sub=0),cor)
MAD=0x6b4528;MAD2=0x8a6238;FERRO=0x33303a;OURO=0xe6b04a;OSSO=0xd8cfc0;BRASA=0xff6a20;PEDRA=[0x6b7280,0x7d8494,0x555c6a]
# ---------- besouro de brasa (frente em +z) ----------
b=nova('besouroCorpo')
el(b,(0,.95,-.1),(.82,.62,1.0),0x2e2430,18,12)
for s in(-1,1):
    el(b,(s*.36,1.18,-.2),(.48,.45,.92),0x7a2418,14,10)
    tb(b,[(s*.18,1.6,.3),(s*.4,1.62,-.3),(s*.3,1.38,-1.0)],[.05,.07,.03],0xff8a30,6)
    el(b,(s*.24,1.02,1.02),(.13,.13,.09),0xffd166,9,7)
    tb(b,[(s*.2,1.25,.9),(s*.42,1.7,1.25),(s*.66,1.62,1.55)],[.05,.035,.06],FERRO,6)
    tb(b,[(s*.2,.7,.95),(s*.34,.6,1.35),(s*.08,.55,1.5)],[.11,.08,.006],OSSO,7)
el(b,(0,.9,.82),(.44,.38,.38),0x46343c,12,9)
el(b,(0,1.05,-1.02),(.36,.36,.36),BRASA,12,9)
p=nova('besouroPerna')  # origem no quadril, aponta para +x
tb(p,[(0,0,0),(.45,.22,0),(.78,-.35,.05),(.9,-.72,.1)],[.13,.1,.06,.02],0x2b2430,7)
# ---------- arqueiro de ossos ----------
a=nova('arqCorpo')
cil(a,0,0,((1.25,.3),(1.6,.24),(1.9,.34)),0x4a4038,10)
for i,y in enumerate((1.98,2.16,2.34,2.52)):
    a.junta(toro((0,y,0),.36-.02*i,.055,16,6),OSSO)
tb(a,[(0,1.3,-.16),(0,2.75,-.16)],[.09,.08],OSSO)
el(a,(0,3.06,.02),(.36,.38,.36),0xe8e0d0,14,11);el(a,(0,2.82,.14),(.22,.14,.22),OSSO,10,8)
for s in(-1,1):
    el(a,(s*.14,3.1,.32),(.085,.1,.06),0x18101a,9,7);el(a,(s*.14,3.1,.36),(.035,.04,.025),BRASA,7,5)
    el(a,(s*.46,2.58,0),(.2,.18,.22),0x6b5a48,9,7)
a.junta(loft([anel(y,r,r*.92,-.04,0,14,.04,1) for y,r in((2.95,.44),(3.3,.42),(3.52,.26),(3.62,.03))],tampa=False,sub=1,solid=.05,aberto=False),0x3a2f4a)
tb(a,[(0,2.62,-.3),(0,1.9,-.55),(.05,1.15,-.62)],[.34,.42,.3],0x3a2f4a,10,.18,1)
tb(a,[(.16,1.9,-.42),(.48,3.0,-.5)],[.16,.18],0x6a4a32,8)
for i in range(4): tb(a,[(.4+i*.05,2.9,-.5),(.5+i*.07,3.45,-.52)],[.02,.02],MAD2,5);el(a,(.5+i*.07,3.46,-.52),(.05,.1,.03),0xc8362c,7,5)
br=nova('arqBraco');tb(br,[(0,0,0),(0,-.55,.06),(0,-1.05,.3)],[.09,.07,.06],OSSO);el(br,(0,-1.1,.34),(.1,.1,.1),OSSO,8,6)
ar=nova('arqArco');tb(ar,[(0,-1.0,-.15),(0,-.6,.18),(0,0,.28),(0,.6,.18),(0,1.0,-.15)],[.035,.06,.085,.06,.035],MAD,8);tb(ar,[(0,-1.0,-.15),(0,1.0,-.15)],[.012,.012],0xf0ead8,4)
pc=nova('arqPerna');tb(pc,[(0,0,0),(0,-.62,.06),(0,-1.22,0)],[.11,.08,.07],OSSO);el(pc,(0,-1.27,.12),(.13,.08,.24),OSSO,8,6)
# ---------- colosso ----------
c=nova('colCorpo')
cr=lambda v:0x3c3840 if noise.noise(v*1.9)<.18 else 0x55505c
roc(c,(0,2.9,-.1),(1.5,1.3,1.15),5,cr,16,12);roc(c,(0,1.75,0),(1.0,.55,.85),6,cr);roc(c,(0,4.15,.55),(.55,.5,.52),7,cr,12,9)
for s in(-1,1):
    roc(c,(s*1.55,3.75,-.1),(.85,.75,.8),8+s,cr,13,9);el(c,(s*.2,4.2,1.02),(.12,.07,.06),BRASA,9,6)
    tb(c,[(s*.35,4.5,.55),(s*.9,4.9,.4),(s*1.05,5.45,.75)],[.2,.13,.006],OSSO,9,1,1)
    for i in range(3): tb(c,[(s*(1.2+i*.3),4.2,-.3),(s*(1.35+i*.4),5.0-i*.15,-.55)],[.2,.005],0x2a262e,6)
for pts in(((-.9,3.5,.92),(-.3,3.0,1.12),(-.45,2.4,.95)),((.2,3.6,1.05),(.5,2.9,1.08),(.15,2.3,.92)),((-.3,3.0,1.12),(.5,2.9,1.08))): tb(c,list(pts),[.07]*len(pts),BRASA,6)
cb=nova('colBraco');roc(cb,(0,-.6,0),(.48,.85,.48),12,cr,9,7);cb.junta(toro((0,-1.15,0),.48,.12,16,6),FERRO);roc(cb,(0,-1.95,.1),(.8,.85,.8),13,cr,13,10)
for i in range(5):
    q=i*1.256;tb(cb,[(math.cos(q)*.6,-2.0,math.sin(q)*.6+.1),(math.cos(q)*1.15,-2.1,math.sin(q)*1.15+.1)],[.14,.005],0x2a262e,6)
cp=nova('colPerna');roc(cp,(0,-.45,0),(.48,.62,.48),14,cr,9,7);roc(cp,(0,-1.2,.12),(.62,.36,.72),15,cr,9,7)
# ---------- equipamento do herói (coordenadas do corpo) ----------
h=nova('eqCostas')  # aljava, arco e bolsa
tb(h,[(-.28,1.72,-.36),(.14,2.6,-.42)],[.12,.14],0x6a4226,10)
h.junta(toro((.14,2.6,-.42),.14,.025,12,5),OURO)
for i in range(4): tb(h,[(.1+i*.035,2.55,-.42),(.2+i*.06,2.94,-.44)],[.012,.012],MAD2,4);el(h,(.2+i*.06,2.96,-.44),(.035,.07,.02),0xc8362c,6,4)
tb(h,[(-.5,1.45,-.42),(-.56,1.95,-.5),(-.3,2.45,-.52),(.12,2.8,-.5),(.5,2.98,-.4)],[.025,.04,.055,.04,.025],MAD,7)
tb(h,[(-.5,1.45,-.42),(.5,2.98,-.4)],[.006,.006],0xf0ead8,4)
bl(h,(.36,1.58,-.14),(.2,.26,.22),0x7a5434,passo=.2);bl(h,(.37,1.7,-.14),(.23,.08,.25),0x5a3a22,passo=.2);el(h,(.47,1.66,-.14),(.025,.035,.035),OURO,6,4)
tb(h,[(-.3,2.55,.2),(.02,2.15,.27),(.3,1.68,.1)],[.035,.035,.035],0x5a3a22,6,.4)
o=nova('eqOmbro')
el(o,(.43,2.54,0),(.21,.14,.23),0x8d94a2,12,9);o.junta(toro((.43,2.5,0),.19,.028,14,5),OURO);el(o,(.43,2.67,0),(.04,.04,.04),OURO,7,5)
am=nova('eqAmuleto');am.junta(toro((0,2.27,.3),.07,.018,12,5,1,'z'),OURO);el(am,(0,2.27,.31),(.05,.065,.03),0x8fd8ff,9,7)
tb(am,[(-.16,2.56,.18),(0,2.33,.3),(.16,2.56,.18)],[.012]*3,OURO,4)
ex=nova('arcoMao');tb(ex,[(0,-.72,-.12),(0,-.42,.12),(0,0,.2),(0,.42,.12),(0,.72,-.12)],[.025,.045,.065,.045,.025],MAD,8);tb(ex,[(0,-.72,-.12),(0,.72,-.12)],[.008,.008],0xf0ead8,4)
bo=nova('bomba');el(bo,(0,0,0),(.34,.34,.34),0x2c262b,14,11);bo.junta(toro((0,0,0),.33,.05,18,6),FERRO);cil(bo,0,0,((.28,.14),(.44,.12)),OURO,10);tb(bo,[(0,.44,0),(.06,.62,0),(.18,.68,0)],[.035,.028,.02],MAD2,6)
f=nova('flecha');tb(f,[(0,0,-.6),(0,0,.5)],[.03,.03],MAD2,6);tb(f,[(0,0,.5),(0,0,.82)],[.09,.003],0xffb347,6)
for s in(-1,1): bl(f,(s*.07,0,-.5),(.12,.015,.22),0xc8362c,passo=.3)
# ---------- coletáveis ----------
fl=nova('colFlor')
for k,(x,z,hh) in enumerate(((0,0,.75),(.35,.2,.55),(-.3,.25,.5))):
    tb(fl,[(x,0,z),(x*1.05,hh,z)],[.03,.02],0x4f8a3c,5)
    for i in range(6):
        q=i*1.047;el(fl,(x+math.cos(q)*.13,hh,z+math.sin(q)*.13),(.1,.04,.1),0xffb347 if k==0 else 0xff8a5a,8,5)
    el(fl,(x,hh+.03,z),(.07,.06,.07),0xfff0a0,8,5)
cg=nova('colCogumelo')
for x,z,e in((0,0,1),(.36,.18,.62),(-.3,.22,.5)):
    tb(cg,[(x,0,z),(x,.42*e,z)],[.11*e,.08*e],0xf0e6d0,8);el(cg,(x,.46*e,z),(.3*e,.17*e,.3*e),0xc8524a,12,8)
    for i in range(5):
        q=i*1.256;el(cg,(x+math.cos(q)*.18*e,.57*e,z+math.sin(q)*.18*e),(.04*e,.025*e,.04*e),0xfff4e0,6,4)
mi=nova('colMinerio');roc(mi,(0,.18,0),(.55,.34,.5),21,0x55505c,9,7)
for x,z,hh,rz in((0,0,.95,0),(.25,.1,.6,-.4),(-.26,-.05,.66,.45),(0,.28,.45,.1)):
    tb(mi,[(x,.2,z),(x-rz*.3,hh,z)],[.13,.005],0x7fd8ff,6)
# ---------- torres de vigia e santuários, um jeito para cada bioma ----------
#            madeira/pedra, telhado, destaque
EST=[(0x7a5434,0xc0503a,0xffd166),(0x5a4630,0x3f6a34,0xa4d44a),(0xcfa56c,0x2f7f9a,0xe6b04a),(0x8d94a2,0xf2f6fa,0x8fd8ff),(0x54503c,0x6a7a44,0xbfff70),(0x383036,0x7a2418,0xff6a20)]
for i,(base,tel,luz) in enumerate(EST):
    t=nova('torre%d'%i)
    for sx in(-1,1):
        for sz in(-1,1):
            tb(t,[(sx*2.1,-.6,sz*2.1),(sx*1.55,7.2,sz*1.55)],[.24,.18],base,8)
            for y in(.35,):el(t,(sx*2.02,y,sz*2.02),(.45,.35,.45),PEDRA[1],9,7)
    for y in(2.4,4.8):
        w=2.1-.55*(y/7.2)
        for s in(-1,1):
            tb(t,[(-w,y,s*w),(w,y,s*w)],[.09,.09],base,6);tb(t,[(s*w,y,-w),(s*w,y,w)],[.09,.09],base,6)
            tb(t,[(-w,y-2.2,s*w*1.03),(w,y,s*w)],[.07,.07],base,5)
    for j in range(10): bl(t,(-2.0+j*.445,7.3,0),(.42,.18,4.2),base if j%2 else tel if i==5 else 0x6a4a32 if i not in(2,3) else base,passo=.9)
    for s in(-1,1):
        for q in range(-4,5):
            tb(t,[(q*.48,7.35,s*2.02),(q*.48,8.35,s*2.02)],[.055,.055],base,5);tb(t,[(s*2.02,7.35,q*.48),(s*2.02,8.35,q*.48)],[.055,.055],base,5)
        tb(t,[(-2.05,8.4,s*2.05),(2.05,8.4,s*2.05)],[.1,.1],base,6);tb(t,[(s*2.05,8.4,-2.05),(s*2.05,8.4,2.05)],[.1,.1],base,6)
    for sx in(-1,1):
        for sz in(-1,1): tb(t,[(sx*1.7,7.3,sz*1.7),(sx*1.7,10.2,sz*1.7)],[.12,.11],base,7)
    if i==2:
        t.junta(loft([anel(y,r,r,n=24) for y,r in((10.1,2.5),(10.8,2.3),(11.5,1.5),(11.9,.3))],sub=1),lambda v:tel if math.atan2(v.x,v.z)*12/math.tau%2<1 else 0xf5e6c8)
    else:
        for j in range(7):
            y=10.15+j*.34;r=2.75*(1-j/7.4)
            cil(t,0,0,((y,r),(y+.3,r*.82),(y+.34,.05)),tel if j%2==0 or i==3 else escurece(tel,.8),8)
    el(t,(0,12.6,0),(.22,.22,.22),OURO,9,7)
    el(t,(0,9.3,0),(.32,.4,.32),luz,10,8);tb(t,[(0,9.7,0),(0,10.3,0)],[.03,.03],FERRO,5)
    # bandeira
    tb(t,[(0,12.6,0),(0,14.0,0)],[.05,.035],base,5);bl(t,(.55,13.6,0),(1.1,.6,.05),tel if i!=3 else 0x2f5f9a,passo=.4)
    s=nova('santuario%d'%i)
    pedraS=[0x8a857c,0x5d6a50,0xd4a96a,0xaebfd4,0x6a6a54,0x2c262b][i]
    for k,(r,y) in enumerate(((5.2,.15),(4.3,.45),(3.4,.75))): cil(s,0,0,((y-.7,r),(y,r),(y+.02,0)),escurece(pedraS,1-k*.06),28)
    for sx in(-1,1):
        for sz in(-1,1):
            cil(s,sx*2.3,sz*2.3,((.6,.52),(.95,.42),(4.6,.34),(4.9,.5),(5.1,.5),(5.12,0)),pedraS,10)
            s.junta(toro((sx*2.3,2.8,sz*2.3),.4,.07,14,5),luz)
    for sz in(-1,1): bl(s,(0,5.35,sz*2.3),(5.6,.45,.7),pedraS,passo=1);bl(s,(sz*2.3,5.35,0),(.7,.45,4.0),pedraS,passo=1)
    cil(s,0,0,((5.55,3.5),(6.5,2.2),(7.5,1.0),(8.3,.02)),tel,4 if i!=2 else 20)
    el(s,(0,8.55,0),(.3,.42,.3),OURO,9,7)
    cil(s,0,0,((.75,.9),(1.0,.7),(1.7,.5),(1.85,.75),(2.0,.75),(2.02,0)),pedraS,12)
    tb(s,[(0,2.5,0),(0,3.6,0)],[.02,.02],OURO,4)
    s.junta(loft([anel(y,r,r,n=6) for y,r in((2.45,.02),(2.95,.42),(3.5,.02))],tampa=False,sub=0),luz)
    s.junta(toro((0,2.97,0),.75,.04,24,5),OURO)
ro=nova('rochaRachada')
roc(ro,(0,1.2,0),(1.6,1.45,1.45),31,lambda v:0x8a7a68 if noise.noise(v*2)<.2 else 0x6f6458,16,12)
for pts in(((-.5,2.3,.9),(0,1.6,1.55),(-.4,.9,1.5),(.1,.2,1.45)),((0,1.6,1.55),(.8,1.45,1.3),(1.1,.7,1.15)),((-1.4,1.6,.4),(-1.62,.9,.1))):
    tb(ro,list(pts),[.07]*len(pts),0xffb347,6)
for k in E: oclusao({k:E[k]},{},.45,.45,12)
exporta(E,'NOVOSD','src/04j-novos-dados.js',500)
