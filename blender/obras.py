# construções do Deserto, dos Picos, da Terra Queimada e os cinco faróis
import sys;sys.path.insert(0,'blender');from base import *
M={};R=random.Random(131)
def nova(k): M[k]=Parte();return M[k]
def tom(l,f=1.4,s=0): return lambda v: l[int((noise.noise(v*f+Vector((s,0,0)))+1)*len(l)*1.3)%len(l)]
ARE=[0xd9b27a,0xcfa56c,0xe4c08a,0xc29660];OURO=0xe6b04a;AZUL=0x2f7f9a
NEVE=0xf2f6fa;PFRIO=[0x7d8494,0x6b7280,0x8d94a2,0x5c6270];TORA=[0x6a4a32,0x5a3d29,0x7a583c]
BASALTO=[0x2c262b,0x383036,0x221d21,0x443a40];BRASA=0xff6a20;FERRO=[0x33303a,0x46424c,0x2a272f]
def bloco(P,x,y,z,w,h,d,cor,ry=0,rz=0,rx=0,passo=1.6): P.junta(caixa((x,y,z),(w,h,d),ry,rz,rx,passo=passo),cor)
def muro(P,x0,z0,x1,z1,alt,esp,cores,fiada=.8,y0=0,quebra=0):
    L=math.hypot(x1-x0,z1-z0);ry=-math.atan2(z1-z0,x1-x0);n=int(alt/fiada)
    for j in range(n):
        t=(.6 if j%2 else 0)
        while t<L-.05:
            c=min(R.uniform(1.0,1.9),L-t)
            if not(quebra and j>n-3 and R.random()<quebra):
                u=(t+c/2)/L;bloco(P,x0+(x1-x0)*u,y0+(j+.5)*fiada,z0+(z1-z0)*u,c-.06,fiada-.06,esp+R.uniform(-.07,.07),R.choice(cores),ry,passo=2)
            t+=c
def cil(P,x,z,perfil,n,cor,amp=0,k=0): P.junta(loft([anel(y,r,r,z,x,n,amp,k) for y,r in perfil],sub=0),cor)
def torre(P,x,z,y0,y1,r0,r1,cores,fiada=.62,por=18):
    n=int((y1-y0)/fiada)
    for j in range(n):
        y=y0+(j+.5)*fiada;r=r0+(r1-r0)*j/n;w=math.tau*r/por
        for i in range(por):
            a=(i+(j%2)*.5)*math.tau/por;bloco(P,x+math.sin(a)*(r-.2),y,z+math.cos(a)*(r-.2),w-.05,fiada-.05,.5+R.uniform(-.04,.04),R.choice(cores),a,passo=3)
# ====================== faróis ======================
def farol(nome,pedra_,faixa,telhado,madeira,enfeite):
    a=nova(nome)
    cil(a,0,0,((-.6,5.3),(.3,5.0)),24,tom(pedra_,1,2));cil(a,0,0,((.3,4.4),(.95,4.2)),24,tom(pedra_,2,5))
    for k in range(20):
        q=k*math.tau/20;a.junta(pedra((math.sin(q)*4.7,.45,math.cos(q)*4.7),(.55,.5,.5),k,7,5),tom(pedra_,3,k))
    torre(a,0,0,.9,12.2,2.75,1.95,pedra_)
    for y,r in((3.7,2.7),(7.4,2.42),(10.9,2.18)): a.junta(toro((0,y,0),r-.02,.2,30,8),faixa)
    # porta em arco e janelas
    bloco(a,0,1.95,2.62,1.3,2.1,.4,madeira,passo=.5)
    for i in range(9):
        q=math.pi*i/8;bloco(a,math.cos(q)*.82,3.0+math.sin(q)*.82,2.72,.4,.3,.45,faixa,rz=q+1.571)
    for sx in(-1,1): bloco(a,sx*.82,1.95,2.72,.3,2.1,.45,faixa)
    a.junta(elips((.35,1.9,2.88),(.09,.09,.09),8,6),OURO)
    for y,q in((5.2,.0),(8.9,.55),(6.3,3.14),(9.6,3.7)):
        r=2.75-(y-.9)/11.3*.8;d=Vector((math.sin(q),0,math.cos(q)));c=d*(r+.02)
        bloco(a,c.x,y,c.z,.6,.95,.16,0xffd166,q);bloco(a,c.x,y-.58,c.z,.95,.18,.45,faixa,q);bloco(a,c.x,y+.58,c.z,.85,.2,.4,faixa,q);bloco(a,c.x*1.035,y,c.z*1.035,.07,.95,.1,madeira,q)
    # sacada
    for i in range(16):
        q=i*math.tau/16;bloco(a,math.sin(q)*2.25,12.0,math.cos(q)*2.25,.28,.6,.9,faixa,q,rx=0)
    cil(a,0,0,((12.2,2.3),(12.45,3.0),(12.75,3.0),(12.8,1.9)),32,tom(pedra_,2,9))
    for k in range(24):
        q=k*math.tau/24;a.junta(tubo([(math.sin(q)*2.75,12.8,math.cos(q)*2.75),(math.sin(q)*2.75,13.95,math.cos(q)*2.75)],[.055,.055],6),FERRO[0])
    a.junta(toro((0,13.98,0),2.75,.09,40,6),FERRO[1])
    for k in range(8):
        q=k*math.tau/8;a.junta(tubo([(math.sin(q)*1.85,12.7,math.cos(q)*1.85),(math.sin(q)*1.85,15.45,math.cos(q)*1.85)],[.09,.09],7),FERRO[2])
    a.junta(toro((0,15.45,0),1.9,.14,32,8),faixa)
    telhado(a);enfeite(a)
    a.junta(elips((0,17.55,0),(.3,.3,.3),12,9),OURO);a.junta(tubo([(0,17.5,0),(0,18.7,0)],[.07,.02],6),OURO)
def cone_telhas(cores,alto=2.0,raio=2.45):
    def f(a):
        for j in range(8):
            y=15.5+j*alto/8;r=raio*(1-j/8.6);n=max(8,int(math.tau*r/.55))
            for i in range(n):
                q=(i+(j%2)*.5)*math.tau/n;bloco(a,math.sin(q)*r*.93,y+.16,math.cos(q)*r*.93,.52,.1,.55,R.choice(cores),q,rx=.75)
        cil(a,0,0,((15.5,raio*.82),(15.5+alto,.12)),20,cores[0])
    return f
def cupula(cor,listra):
    def f(a):
        a.junta(loft([anel(y,r,r,n=32) for y,r in((15.5,2.05),(16.1,2.0),(16.7,1.55),(17.15,.9),(17.4,.2))],sub=1),lambda v:listra if math.atan2(v.x,v.z)*16/math.tau%2<1 else cor)
    return f
def heras(a):
    for i in range(7):
        q=i*.9+.7;top=R.uniform(4,10);P=[]
        for k in range(6):
            y=.5+top*k/5;r=2.78-(y-.9)/11.3*.8+.06;w=q+math.sin(k*1.7+i)*.18;P.append((math.sin(w)*r,y,math.cos(w)*r))
        a.junta(tubo(P,[.09,.08,.07,.05,.04,.02],5),0x3f5a2a)
        for p in P[1:]:
            for k in range(4): a.junta(elips((p[0]*1.02+R.uniform(-.25,.25),p[1]+R.uniform(-.4,.4),p[2]*1.02+R.uniform(-.25,.25)),(.17,.12,.17),6,4),R.choice([0x4f8a34,0x639c3c,0x3a702a]))
def faixas_deserto(a):
    for y,r in((5.5,2.52),(9.1,2.27)):
        for i in range(22):
            q=i*math.tau/22;bloco(a,math.sin(q)*r,y,math.cos(q)*r,.34,.5 if i%2 else .34,.14,AZUL if i%3 else OURO,q)
def neves(a):
    for i in range(60):
        q=R.uniform(0,6.28);j=R.choice([(3.9,2.75),(7.6,2.48),(11.1,2.22),(12.85,2.9)])
        a.junta(elips((math.sin(q)*j[1],j[0],math.cos(q)*j[1]),(R.uniform(.25,.5),.14,R.uniform(.25,.5)),7,5),NEVE)
    for i in range(30):
        q=R.uniform(0,6.28);h=R.uniform(.3,.9);a.junta(tubo([(math.sin(q)*2.95,12.45,math.cos(q)*2.95),(math.sin(q)*2.95,12.45-h,math.cos(q)*2.95)],[.09,.005],5),0xcfeaff)
def musgos(a):
    for i in range(50):
        q=R.uniform(0,6.28);y=R.uniform(1,11);r=2.8-(y-.9)/11.3*.8
        a.junta(tubo([(math.sin(q)*r,y,math.cos(q)*r),(math.sin(q)*(r+.1),y-R.uniform(.5,1.6),math.cos(q)*(r+.1))],[.12,.01],4,.35),R.choice([0x6f8a4a,0x829c58,0x55703a]))
def espetos(a):
    for i in range(10):
        q=i*.628;a.junta(tubo([(math.sin(q)*2.9,12.7,math.cos(q)*2.9),(math.sin(q)*3.7,13.6,math.cos(q)*3.7),(math.sin(q)*3.6,14.7,math.cos(q)*3.6)],[.18,.11,.005],6),FERRO[i%3])
    for i in range(18):
        q=R.uniform(0,6.28);y=R.uniform(1,10);r=2.78-(y-.9)/11.3*.8
        bloco(a,math.sin(q)*r,y,math.cos(q)*r,.08,R.uniform(.5,1.2),.08,BRASA,q,rz=R.uniform(-.6,.6))
farol('farol0',[0x8a8578,0x7a7468,0x969082,0x6c675c],0x5a4634,cone_telhas([0x2f5a44,0x3a6a50,0x274c3a]),0x4a2f22,heras)
farol('farol1',ARE,0xb8884e,cupula(0x2f7f9a,OURO),0x6a4a2a,faixas_deserto)
farol('farol2',PFRIO,0x3f4a63,cone_telhas([NEVE,0xdde6ee,0xe8eef5],2.6),0x3f3028,neves)
farol('farol3',[0x66705c,0x57614e,0x747c66,0x4c5544],0x4a3a28,cone_telhas([0x96804a,0xa8904e,0x7a6a3a],2.2,2.6),0x3a2a1c,musgos)
farol('farol4',BASALTO,0x6a2a1c,cone_telhas(FERRO,2.8,2.3),0x2a1a18,espetos)
# ====================== Deserto ======================
def hiero(P,x,y,z,ry,n,larg):
    d=Vector((math.sin(ry),0,math.cos(ry)));u=Vector((math.cos(ry),0,-math.sin(ry)))
    for i in range(n):
        p=Vector((x,y+i*.7,z))+u*R.uniform(-larg,larg)*.3
        t=R.randrange(3)
        if t==0: bloco(P,p.x,p.y,p.z,.5,.14,.06,0x8a6a3a,ry)
        elif t==1: P.junta(toro((p.x,p.y,p.z),.18,.04,10,4,1,'z'),0x8a6a3a)
        else: bloco(P,p.x,p.y,p.z,.14,.45,.06,AZUL,ry)
o=nova('obelisco')
for j,(w,y) in enumerate(((11,.4),(8.6,1.2),(6.4,2.0))): 
    n=int(w/1.4)
    for i in range(n):
        for k in range(n): 
            bloco(o,-w/2+(i+.5)*w/n,y,-w/2+(k+.5)*w/n,w/n-.06,.78,w/n-.06,R.choice(ARE),passo=2)
o.junta(caixa((0,13.4,0),(3.8,22,3.8),passo=1.8,fino=.42),tom(ARE,.7,3))
o.junta(loft([anel(24.4,1.56,1.56,n=4),anel(26.8,.02,.02,n=4)],sub=0),OURO) if False else None
V4=[Vector(p) for p in((-1.1,24.4,-1.1),(1.1,24.4,-1.1),(1.1,24.4,1.1),(-1.1,24.4,1.1),(0,26.9,0))]
o.junta((V4,[(0,4,1),(1,4,2),(2,4,3),(3,4,0)]),OURO)
for k,ry in enumerate((0,1.571,3.142,4.712)):
    for i in range(22):
        y=4+i*.9;w=1.9-(y-2.4)/22*.8
        hiero(o,math.sin(ry)*(w+.03),y,math.cos(ry)*(w+.03),ry,1,w)
g=nova('esfinge')  # guardião deitado
bloco(g,0,.45,0,3.4,.9,6,ARE[3],passo=1.2)
g.junta(loft([anel(y,rx,rz,-.6,0,16) for y,rx,rz in((.9,1.15,2.2),(1.9,1.0,1.9),(2.5,.7,1.3))],sub=1),tom(ARE,1.2))
for sx in(-1,1):
    g.junta(tubo([(sx*.8,1.2,.4),(sx*.85,1.15,2.0),(sx*.85,1.1,2.8)],[.5,.36,.3],10),tom(ARE,2));g.junta(elips((sx*1.0,1.55,-1.7),(.55,.8,1.0),12,9),tom(ARE,2,4))
g.junta(tubo([(0,2.0,.6),(0,3.2,1.1),(0,3.7,1.2)],[.85,.55,.5],12),tom(ARE,1.5))
g.junta(elips((0,4.0,1.35),(.62,.72,.6),16,12),ARE[2])
for sx in(-1,1):
    bloco(g,sx*.66,3.7,1.15,.4,1.5,.7,OURO,rz=sx*.22);g.junta(elips((sx*.24,4.12,1.9),(.13,.07,.05),8,6),0x241a14)
bloco(g,0,4.7,1.2,1.5,.45,.95,OURO);bloco(g,0,3.9,1.98,.14,.45,.16,ARE[1]);bloco(g,0,3.6,1.9,.4,.08,.08,0x6a4a30)
for i in range(4): bloco(g,-.45+i*.3,4.7,1.7,.14,.45,.08,AZUL)
def coluna(P,x,z,alt,quebrada=False,cores=ARE):
    cil(P,x,z,((0,1.25),(.45,1.2),(.5,.95),(.8,.9)),20,tom(cores,2))
    n=int(alt/1.3)
    for j in range(n): cil(P,x+R.uniform(-.04,.04),z+R.uniform(-.04,.04),((.8+j*1.3,.82-j*.02),(.8+j*1.3+1.26,.8-j*.02)),24,cores[j%len(cores)],.035,12)
    y=.8+n*1.3
    if quebrada: P.junta(pedra((x,y+.1,z),(.75,.4,.75),int(x*3+z),9,6),tom(cores,2))
    else:
        cil(P,x,z,((y,.75),(y+.5,1.15),(y+.75,1.2)),24,OURO);bloco(P,x,y+1.0,z,2.5,.5,2.5,cores[0])
c=nova('coluna');coluna(c,0,0,9)
c=nova('colunaQ');coluna(c,0,0,4,True)
c=nova('colunaCaida')
for i in range(5):
    x=i*1.55-3;c.junta(tubo([(x,.78,R.uniform(-.2,.2)),(x+1.35,.74,R.uniform(-.2,.2))],[.78,.76],18),ARE[i%4])
p=nova('pilono')  # fachada de templo
for sx in(-1,1):
    for j in range(11):
        w=8.4-j*.22;h=.95
        n=int(w/1.6)
        for i in range(n): bloco(p,sx*7.2-w/2+(i+.5)*w/n+(.0),(j+.5)*h,0,w/n-.06,h-.06,3.2-j*.09,R.choice(ARE),passo=2)
    bloco(p,sx*7.2,10.75,0,6.8,.55,2.9,OURO);bloco(p,sx*7.2,11.25,0,7.2,.45,3.0,ARE[0])
    for i in range(3):
        for k in range(9): hiero(p,sx*7.2+(i-1)*1.8,1.4+k*.95,1.62-k*.047,0,1,.5)
    for j in range(8): bloco(p,sx*2.7,(j+.5)*1.0,.4,1.1,.94,2.2,R.choice(ARE))
bloco(p,0,8.6,.4,7,1.3,2.6,ARE[2]);bloco(p,0,9.55,.4,7.6,.5,2.9,OURO)
p.junta(elips((0,8.6,1.75),(.75,.75,.2),16,10),OURO)
for sx in(-1,1):
    for i in range(6): bloco(p,sx*(1.0+i*.42),8.75-i*.05,1.74,.36,.3-i*.03,.1,AZUL if i%2 else OURO,rz=sx*.12)
d=nova('pavilhao')  # cúpula sobre oito colunas
for y,r in((.15,8),(.45,7.4),(.75,6.8)): cil(d,0,0,((y-.3,r),(y,r)),32,tom(ARE,1.5,int(r)))
for i in range(8):
    q=(i+.5)*math.tau/8;x,z=math.sin(q)*5.6,math.cos(q)*5.6
    cil(d,x,z,((.7,.6),(1.0,.45),(5.4,.38),(5.7,.6),(6.0,.62)),14,0xe8dcc0,.04,7)
    q2=q+math.tau/8;x2,z2=math.sin(q2)*5.6,math.cos(q2)*5.6
    for k in range(9):
        t=k/8;bloco(d,x+(x2-x)*t,5.6+math.sin(t*math.pi)*.9,z+(z2-z)*t,.55,.45,.6,0xe8dcc0 if k%2 else AZUL,-math.atan2(z2-z,x2-x))
cil(d,0,0,((6.4,6.2),(7.0,6.3),(7.1,5.6)),32,ARE[1])
d.junta(loft([anel(y,r,r,n=40) for y,r in((7.0,5.4),(8.2,5.6),(9.8,4.6),(11.0,2.8),(11.7,1.0),(12.3,.25))],sub=1),lambda v:AZUL if math.atan2(v.x,v.z)*20/math.tau%2<1 else 0x3a94ac)
d.junta(tubo([(0,12.2,0),(0,13.6,0)],[.18,.02],8),OURO);d.junta(elips((0,12.5,0),(.35,.35,.35),10,8),OURO)
def tenda(nome,c1,c2):
    t=nova(nome)
    for i in range(14):
        q0,q1=i*math.tau/14,(i+1)*math.tau/14
        if i in(0,13): continue
        P0=[(math.sin(q0)*3.4,0,math.cos(q0)*3.4),(math.sin(q0)*3.0,2.4,math.cos(q0)*3.0),(math.sin(q0)*1.5,3.6,math.cos(q0)*1.5),(0,4.8,0)]
        P1=[(math.sin(q1)*3.4,0,math.cos(q1)*3.4),(math.sin(q1)*3.0,2.4,math.cos(q1)*3.0),(math.sin(q1)*1.5,3.6,math.cos(q1)*1.5),(0,4.8,0)]
        V=[Vector(p) for p in P0+P1[:3]];t.junta((V,[(0,4,5,1),(1,5,6,2),(2,6,3)]),c1 if i%2 else c2)
    for sx in(-1,1): t.junta(tubo([(sx*1.3,0,4.2),(sx*1.3,2.8,3.6)],[.1,.09],7),0x5a3b28)
    V=[Vector(p) for p in((-1.5,2.85,3.6),(1.5,2.85,3.6),(1.2,2.5,2.9),(-1.2,2.5,2.9))];t.junta((V,[(0,1,2,3)]),c2)
    t.junta(tubo([(0,4.7,0),(0,5.6,0)],[.09,.05],6),0x5a3b28);t.junta((([Vector((0,5.6,0)),Vector((.9,5.4,0)),Vector((0,5.15,0))]),[(0,1,2)]),c1)
tenda('tendaA',0xc2503a,0xefe2c4);tenda('tendaB',0x2f7f9a,0xefe2c4)
j=nova('jarros')
for x,z,s in((0,0,1),(1.3,.4,.75),(.5,1.2,.6)):
    cil(j,x,z,((0,.3*s),(.6*s,.62*s),(1.2*s,.45*s),(1.45*s,.22*s),(1.65*s,.3*s),(1.7*s,.18*s)),16,tom([0xb0663a,0xc2784a,0x9a5630],3,int(s*9)))
    j.junta(toro((x,.75*s,z),.62*s,.03,16,4),AZUL)
m=nova('mausoleu')
for j_,(w,y) in enumerate(((12,.3),(11,.9))): bloco(m,0,y,0,w,.6,w*.75,ARE[j_+1],passo=1.5)
for sx in(-1,1): muro(m,sx*4.8,-3.4,sx*4.8,3.2,5.6,.9,ARE,y0=1.2)
muro(m,-4.8,-3.4,4.8,-3.4,5.6,.9,ARE,y0=1.2)
for x in(-3.6,-1.5,1.5,3.6): cil(m,x,3.4,((1.2,.55),(1.6,.42),(5.8,.36),(6.2,.55)),18,ARE[2],.05,9)
bloco(m,0,6.75,0,11,.8,8,ARE[0]);bloco(m,0,7.35,0,11.6,.4,8.6,OURO)
for i in range(4): bloco(m,0,7.8+i*.55,0,8.5-i*2.1,.55,6-i*1.45,R.choice(ARE))
bloco(m,0,2.0,-1,1.8,1.4,3.6,0x9a7a52);bloco(m,0,2.85,-1,2.0,.35,3.8,OURO);m.junta(elips((0,3.15,.2),(.45,.3,.45),12,8),OURO)
# ====================== Picos ======================
def capa_neve(P,x,y,z,rx,rz,s=0): P.junta(pedra((x,y,z),(rx,.28,rz),s,11,6),NEVE)
a=nova('menirGelo')
a.junta(loft([anel(y,rx,rz,n=10,amp=am,k=3) for y,rx,rz,am in((-.4,1.1,.75,.1),(2,.95,.62,.16),(4.4,.85,.55,.12),(5.6,.45,.3,.2))],sub=1),tom(PFRIO,1.1))
capa_neve(a,0,5.55,0,.6,.42,3)
for y,h in((2.2,1.0),(3.6,.5),(1.3,.5)): bloco(a,0,y,.68,.11,h,.1,0x8fd8ff,rz=.5 if y<2 else -.3)
a.junta(toro((0,4.3,.55),.28,.05,14,5,1,'z'),0x8fd8ff);capa_neve(a,.2,.1,.6,1.2,.8,7)
def cristais(P,x,z,h,n,s):
    for i in range(n):
        q=i*2.4+s;r=0 if i==0 else h*.16+R.random()*h*.1;hh=h if i==0 else h*R.uniform(.3,.65);w=hh*.11
        px,pz=x+math.sin(q)*r,z+math.cos(q)*r;ix,iz=(0,0) if i==0 else (math.sin(q)*hh*.22,math.cos(q)*hh*.22)
        P.junta(tubo([(px,-.4,pz),(px+ix*.6,hh*.72,pz+iz*.6),(px+ix,hh,pz+iz)],[w,w*.8,.01],6),R.choice([0xbfeaff,0x9fd8f8,0xdaf4ff]))
a=nova('altarGelo')
for y,r in((.2,6),(.6,5)): cil(a,0,0,((y-.4,r),(y,r)),16,tom(PFRIO,1.3,int(r)))
for i in range(24):
    q=i*math.tau/24;bloco(a,math.sin(q)*3.8,.66,math.cos(q)*3.8,.7,.1,.25,0x8fd8ff,q)
cristais(a,0,0,9,11,1)
a=nova('agulha');cristais(a,0,0,13,9,4);a.junta(pedra((0,0,0),(3,1.4,3),9,12,8),tom(PFRIO,.8))
for i in range(5): capa_neve(a,math.sin(i*1.3)*2.4,.5,math.cos(i*1.3)*2.4,1.3,1.3,i)
def toras(P,x0,z0,x1,z1,n,r,y0=0):
    for j in range(n):
        y=y0+r+j*r*1.8;d=Vector((x1-x0,0,z1-z0)).normalized()*.45
        P.junta(tubo([(x0-d.x,y,z0-d.z),(x1+d.x,y,z1+d.z)],[r,r*.96],10),TORA[j%3])
c=nova('cabana')
bloco(c,0,.25,0,8.4,.5,6.8,PFRIO[1],passo=1.5)
toras(c,-4,-3.2,4,-3.2,10,.22,.5);toras(c,-4,-3.2,-4,3.2,10,.22,.72);toras(c,4,-3.2,4,3.2,10,.22,.72)
toras(c,-4,3.2,-1.1,3.2,10,.22,.5);toras(c,1.1,3.2,4,3.2,10,.22,.5);toras(c,-1.1,3.2,1.1,3.2,2,.22,3.7)
bloco(c,0,2.1,3.12,1.9,3.2,.14,0x4a2f22,passo=.45);c.junta(elips((.55,2,3.26),(.1,.1,.08),8,6),OURO)
for sx in(-1,1):
    bloco(c,sx*2.55,2.6,3.4,1.1,1.0,.12,0xffd98a)
    for dx,dy,w,h in((0,.58,1.35,.16),(0,-.58,1.35,.16),(0,0,.09,1.0),(0,0,1.1,.09),(-.62,0,.14,1.2),(.62,0,.14,1.2)): bloco(c,sx*2.55+dx,2.6+dy,3.5,w,h,.1,TORA[1])
    for f in range(8):
        t=f/8;x=sx*(5.0-4.9*t);y=4.3+3.2*t
        bloco(c,x,y,0,1.0,.22,7.6,0x4a3426,rz=-sx*.576)
        bloco(c,x,y+.24,R.uniform(-.1,.1),1.0,.24+R.uniform(-.04,.08),7.7,NEVE,rz=-sx*.576,passo=.9)
    for i in range(9):
        z=-3.6+i*.9;c.junta(tubo([(sx*5.35,4.2,z),(sx*5.35,4.2-R.uniform(.3,.9),z)],[.09,.005],5),0xcfeaff)
for z in(-3.2,3.2):
    for j in range(6):
        w=7.4-j*1.3;bloco(c,0,4.65+j*.42,z,w,.4,.3,TORA[j%3],passo=1.5)
c.junta(tubo([(0,7.75,-3.9),(0,7.75,3.9)],[.3,.3],10),NEVE)
muro(c,2.0,-2.4,3.4,-2.4,8.6,.9,PFRIO,.45);capa_neve(c,2.7,8.75,-2.4,.95,.7,2)
a=nova('tendaNeve')
for sx in(-1,1):
    V=[Vector(p) for p in((sx*2.4,0,-2.4),(sx*2.4,0,2.4),(0,3.1,2.2),(0,3.1,-2.2))];a.junta((V,[(0,1,2,3)]),0x8a6a4a)
    V=[Vector(p) for p in((sx*1.2,1.58,-2.32),(sx*1.2,1.58,2.32),(0,3.16,2.22),(0,3.16,-2.22))];a.junta((V,[(0,1,2,3)]),NEVE)
a.junta((([Vector((-2.4,0,-2.4)),Vector((2.4,0,-2.4)),Vector((0,3.1,-2.2))]),[(0,1,2)]),0x6a4a32)
for z in(-2.5,2.5):
    a.junta(tubo([(-2.6,0,z),(.3,3.6,z*.92)],[.09,.07],6),TORA[0]);a.junta(tubo([(2.6,0,z),(-.3,3.6,z*.92)],[.09,.07],6),TORA[0])
a=nova('fogueira')
for i in range(10):
    q=i*.628;a.junta(pedra((math.sin(q)*1.3,.15,math.cos(q)*1.3),(.36,.28,.36),i,7,5),tom(PFRIO,3,i))
for i in range(5):
    q=i*1.256;a.junta(tubo([(math.sin(q)*1.0,.1,math.cos(q)*1.0),(math.sin(q+3.14)*.25,1.0,math.cos(q+3.14)*.25)],[.17,.13],8),0x3a2418)
for x,h,r,cor in((0,1.6,.42,0xff8a20),(.25,1.1,.26,0xffc040),(-.22,.9,.25,0xff5a20)): a.junta(tubo([(x,.2,0),(x*1.2,h*.5,.05),(x*.5,h,0)],[r*.7,r,.01],8),cor)
a=nova('lenha')
for j in range(4):
    for i in range(7-j): a.junta(tubo([(-1.8+i*.55+j*.27,.26+j*.45,-.9),(-1.8+i*.55+j*.27,.26+j*.45,.9)],[.25,.24],9),TORA[(i+j)%3]);a.junta(elips((-1.8+i*.55+j*.27,.26+j*.45,.91),(.2,.2,.04),9,6),0xc9a878)
a=nova('mosteiro')  # torre de pedra com telhados escalonados
bloco(a,0,.6,0,13,1.2,11,PFRIO[3],passo=2)
for andar,(w,d,y,h) in enumerate(((11,9,1.2,6),(8,6.6,8.4,4.8),(5.2,4.6,14.4,3.8))):
    for z in(d/2,-d/2): muro(a,-w/2,z,w/2,z,h,.8,PFRIO,.6,y)
    for x in(w/2,-w/2): muro(a,x,-d/2,x,d/2,h,.8,PFRIO,.6,y)
    ty=y+h
    for sz in(-1,1):
        for f in range(4):
            t=f/4;bloco(a,0,ty+.2+t*1.7,sz*(d/2+1.0-t*(d/2+.8)),w+2.2-t*2,.28,d/6+.75,0x3f4a63,rx=sz*.6,passo=1.5);bloco(a,0,ty+.46+t*1.7,sz*(d/2+1.0-t*(d/2+.8)),w+2.0-t*2,.18,d/6+.6,NEVE,rx=sz*.6,passo=1.5)
    for sx in(-1,1):
        bloco(a,sx*w*.28,y+h*.55,d/2+.42,1.0,1.6,.18,0xffd98a);bloco(a,sx*w*.28,y+h*.55+1.0,d/2+.5,1.5,.3,.45,PFRIO[2]);bloco(a,sx*w*.28,y+h*.55-1.0,d/2+.5,1.5,.3,.45,PFRIO[2])
    for k in range(int(w)): bloco(a,-w/2+.5+k,ty+.05,d/2+.45,.5,.45,.5,0xa8432f)
bloco(a,0,3.3,4.55,2.6,4.2,.3,0x4a2f22,passo=.5)
for i in range(9):
    q=math.pi*i/8;bloco(a,math.cos(q)*1.55,5.4+math.sin(q)*1.55,4.75,.7,.55,.55,PFRIO[2],rz=q+1.571)
a.junta(tubo([(0,19.6,0),(0,22.4,0)],[.18,.05],8),OURO);a.junta(elips((0,20.4,0),(.45,.6,.45),10,8),OURO)
a=nova('portico')
for sx in(-1,1):
    cil(a,sx*4,0,((0,.95),(.8,.7),(6.2,.55)),14,0xa8432f);cil(a,sx*4,0,((0,1.2),(.7,1.1)),14,tom(PFRIO,2))
    for y in(1.4,5.4): a.junta(toro((sx*4,y,0),.68,.09,18,6),OURO)
bloco(a,0,6.3,0,10.2,.7,1.0,0xa8432f,passo=1.4);bloco(a,0,5.2,0,8.6,.45,.6,0x7a2e20,passo=1.4)
for i in range(13): bloco(a,-6+i,7.0+abs(i-6)**2*.028,0,1.06,.34,2.1,0x3f4a63,rz=(i-6)*.05);bloco(a,-6+i,7.3+abs(i-6)**2*.028,0,1.06,.28,1.9,NEVE,rz=(i-6)*.05)
for i in range(7): a.junta((([Vector((-2.4+i*.8,4.9,0)),Vector((-1.8+i*.8,4.9,0)),Vector((-2.1+i*.8,3.9+(i%2)*.2,0))]),[(0,1,2)]),[0xc2503a,0x2f7f9a,0xe8c04a][i%3])
# ====================== Terra Queimada ======================
def basalto(P,x,z,h,r,s,quente=True):
    for i in range(5):
        q=i*2.4+s;d=0 if i==0 else r*.95;hh=h if i==0 else h*R.uniform(.35,.75);px,pz=x+math.sin(q)*d,z+math.cos(q)*d;rr=r*(.8 if i==0 else .5)
        P.junta(loft([anel(-.5,rr*1.1,rr*1.1,pz,px,6),anel(hh*.8,rr,rr,pz,px,6),anel(hh,rr*.55,rr*.55,pz+R.uniform(-.2,.2),px+R.uniform(-.2,.2),6)],sub=0),BASALTO[(i+s)%4])
        if quente and i==0:
            for k in range(3): bloco(P,px+math.sin(k*2+s)*rr*.95,hh*R.uniform(.15,.6),pz+math.cos(k*2+s)*rr*.95,.09,R.uniform(.7,1.6),.09,BRASA,k*2+s,rz=R.uniform(-.5,.5))
a=nova('muralha')  # trecho de 8 m com pontas
muro(a,-4,0,4,0,4.8,1.8,BASALTO,.8)
for i,h in enumerate((9.5,7,8.2)): basalto(a,-2.7+i*2.7,0,h,.9,i+1,i!=1)
a=nova('trono')
for j in range(5): cil(a,0,0,((j*.55,9-j*1.2),((j+1)*.55,9-j*1.2)),24,BASALTO[j%4])
for i in range(32):
    q=i*math.tau/32;bloco(a,math.sin(q)*5.7,2.24,math.cos(q)*5.7,.5,.08,.2,BRASA,q)
bloco(a,0,3.6,-1.4,4,1.7,2.4,BASALTO[1],passo=.8);bloco(a,0,6.4,-2.3,4.4,5.6,.8,BASALTO[0],passo=.8)
for sx in(-1,1): bloco(a,sx*2.3,4.6,-1.2,.8,1.6,2.6,BASALTO[3],passo=.8)
for i in range(7):
    x=(i-3)*.72;h=2.4-abs(i-3)*.42;a.junta(tubo([(x,9.0,-2.3),(x*1.25,9.0+h,-2.3)],[.3,.005],6),OURO)
a.junta(elips((0,7.6,-1.85),(.5,.65,.22),12,8),BRASA)
a=nova('piraCinza')
cil(a,0,0,((0,1.3),(.5,1.1),(.7,.45),(3.2,.4),(3.5,1.3),(4.2,1.5),(4.25,1.2),(3.8,.8)),10,tom(BASALTO,1.5))
for i in range(5):
    q=i*1.256;x,z=math.sin(q)*.6,math.cos(q)*.6;a.junta(tubo([(x,3.9,z),(x*1.2,4.9,z*1.2),(x*.4,5.8+(i%2)*.4,z*.4)],[.4,.3,.01],7),[0xff6a20,0xff9a30,0xff4a10][i%3])
a=nova('forja')
bloco(a,0,.3,0,15,.6,11,BASALTO[2],passo=1.6)
muro(a,-7,-5,7,-5,6,1,BASALTO,.6,.6);muro(a,-7,-5,-7,3,4.2,1,BASALTO,.6,.6,.3);muro(a,7,-5,7,3,4.2,1,BASALTO,.6,.6,.3)
for x in(-6.6,-2.4,2.4,6.6): a.junta(tubo([(x,.6,4.6),(x,6.2,4.6)],[.36,.3],9),0x3a2620)
for f in range(7):
    t=f/7;bloco(a,0,6.5+t*3.0,5.4-t*6.6,15.6-t*.6,.26,1.3,FERRO[f%3],rx=.42,passo=1.3)
muro(a,-6,-4.4,-1.6,-4.4,13,1.4,BASALTO,.6,.6);cil(a,-3.8,-4.4,((13.6,2.0),(14.4,1.7),(14.5,1.0)),8,BASALTO[3])
bloco(a,-3.8,2.0,-3.6,2.8,2.4,.3,0x120c0a)
for i in range(9): a.junta(tubo([(-4.9+i*.28,.9,-3.4),(-4.9+i*.28+R.uniform(-.1,.1),1.9+R.random(),-3.45)],[.2,.01],6),[0xff6a20,0xffb040,0xff4a10][i%3])
a.junta(tubo([(1.2,.6,0),(1.2,1.5,0)],[.55,.4],10),0x4a2f22);bloco(a,1.2,1.75,0,1.7,.45,.7,FERRO[1]);a.junta(tubo([(2.0,1.8,0),(2.7,1.85,0)],[.2,.02],8),FERRO[1])
bloco(a,4.4,1.1,-2.4,3.2,1.0,1.6,BASALTO[0],passo=.7);bloco(a,4.4,1.62,-2.4,2.7,.1,1.1,0xff7a20,passo=.5)
for i in range(6): a.junta(tubo([(-6.3,4.4,-2+i*.8),(-6.3,2.6,-2+i*.8)],[.07,.07],6),0x8a8578);bloco(a,-6.3,2.5,-2+i*.8,.2,.45,.4,FERRO[i%3])
for i in range(40): a.junta(pedra((5.2+R.gauss(0,.7),.8+R.random()*.5,2.2+R.gauss(0,.6)),(.28,.22,.28),i,6,4),0x17131a)
a=nova('canal')  # calha de lava de 6 m
for sx in(-1,1):
    for i in range(6): bloco(a,sx*1.1,.25,-2.5+i,.55,.6,.96,R.choice(BASALTO))
bloco(a,0,.12,0,1.65,.1,6,0xff6a20,passo=.5)
for i in range(16): a.junta(elips((R.uniform(-.6,.6),.18,R.uniform(-2.8,2.8)),(.18,.06,.25),7,4),R.choice([0xffc040,0x8a2a10]))
a=nova('estrepe')  # cavalete de pontas de ferro
a.junta(tubo([(-3,.9,0),(3,.9,0)],[.24,.24],8),0x3a2620)
for i in range(7):
    x=-2.7+i*.9
    for s in(-1,1): a.junta(tubo([(x,0,-s*.9),(x,.9,0),(x+R.uniform(-.15,.15),2.5+R.uniform(-.3,.4),s*1.3)],[.14,.12,.005],6),FERRO[i%3])
a=nova('vigia')
for sx in(-1,1):
    for sz in(-1,1): a.junta(tubo([(sx*2.6,-.4,sz*2.6),(sx*1.7,10,sz*1.7)],[.34,.26],8),0x2a1c18)
for y in(3,6.4):
    w=2.6-y/10*.9
    for s in(-1,1): a.junta(tubo([(-w,y,s*w),(w,y+2.2,s*w)],[.12,.12],6),0x3a2620);a.junta(tubo([(s*w,y,-w),(s*w,y+2.2,w)],[.12,.12],6),0x3a2620)
bloco(a,0,10.1,0,5,.35,5,0x3a2620,passo=.9)
for i in range(16):
    t=-2.3+i%4*1.53;s=i//4
    x,z=[(t,2.4),(t,-2.4),(2.4,t),(-2.4,t)][s];bloco(a,x,10.9,z,.22,1.4,.22,0x2a1c18)
for i in range(6): t=i/6;bloco(a,0,13.0+t*2.4,0,5.6-t*5,.45,5.6-t*5,FERRO[i%3],passo=1.2)
for sx in(-1,1):
    for sz in(-1,1): a.junta(tubo([(sx*2.2,10.2,sz*2.2),(sx*2.2,13,sz*2.2)],[.14,.14],6),0x2a1c18)
a.junta((([Vector((2.5,9.9,2.6)),Vector((2.5,6.4,2.7)),Vector((1.3,7.4,2.75)),Vector((.3,6.9,2.7)),Vector((.3,9.9,2.6))]),[(0,1,2),(0,2,4),(2,3,4)]),0x8a2a20)
# baú
a=nova('bauBase')
for i in range(6): bloco(a,-.85+i*.34,.55,0,.31,1.0,1.36,TORA[i%3],passo=.5)
for x in(-.95,0,.95): bloco(a,x,.55,0,.16,1.08,1.46,FERRO[1],passo=.4)
bloco(a,0,.06,0,2.14,.14,1.5,FERRO[0]);bloco(a,0,.85,.76,.34,.42,.08,OURO)
a=nova('bauTampa')   # origem na dobradiça de trás
for i in range(7):
    q=math.pi*(i+.5)/7;bloco(a,0,math.sin(q)*.48,.7-math.cos(q)*.66,2.05,.12,.34,TORA[i%3],rx=-(math.pi/2-q) if True else 0,passo=.5)
    for x in(-.95,0,.95): bloco(a,x,math.sin(q)*.54,.7-math.cos(q)*.72,.17,.09,.36,FERRO[1],rx=-(math.pi/2-q))
for x in(-1.0,1.0):
    for i in range(4): bloco(a,x,.08+i*.1,.7,.08,.12,1.28-i*.3,TORA[1])
bloco(a,0,.14,1.4,.3,.26,.08,OURO)
for n,P in M.items():
    oclusao({n:P},{},1.4 if len(P.F)>1500 else .5,.45,8)
exporta(M,'OBRAD','src/04i-obras-dados.js',500)
