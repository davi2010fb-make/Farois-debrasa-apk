# árvores e pedras realistas de cada bioma; folhas são cartões com textura recortada (UV)
import sys;sys.path.insert(0,'blender');from base import *
OUT={};R=random.Random(97)
BRANCO=(.75,.25);CEL={'folha':(0,.5),'agulha':(.5,.5),'palma':(0,0)}
class Arv:
    def __init__(s): s.V=[];s.N=[];s.C=[];s.U=[];s.F=[]
    def solido(s,vf,cor,liso=True):
        V,F=vf;n=len(s.V);N=[Vector() for _ in V]
        for f in F:
            a,b,c=(V[i] for i in f);q=(b-a).cross(c-a)
            for i in f: N[i]+=q
        for i,v in enumerate(V):
            c=cor(v,N[i].normalized()) if callable(cor) else cor
            s.V.append(v);s.N.append(N[i].normalized());s.C.append(rgb(c));s.U.append(BRANCO)
        s.F+=[tuple(i+n for i in f) for f in F]
    def fita(s,pts,larg,cel,cor,centro,lado=None,sombra=.35):
        """tira de quadros ao longo de pts, recortada pela textura"""
        n=len(s.V);u0,v0=CEL[cel];m=len(pts);base=rgb(cor)
        for k,p in enumerate(pts):
            d=(pts[min(k+1,m-1)]-pts[max(k-1,0)]).normalized()
            l=lado or d.orthogonal().normalized();l=(l-d*l.dot(d)).normalized()*larg/2
            for j,sx in enumerate((-1,1)):
                q=p+l*sx;s.V.append(q);nv=(q-centro).normalized()+Vector((0,.55,0));s.N.append(nv.normalized())
                h=max(0,min(1,(q-centro).normalized().y*.5+.5));f=1-sombra+sombra*1.5*h
                s.C.append(tuple(min(1,c*f) for c in base))
                s.U.append((u0+.008+j*.484,v0+.008+k/(m-1)*.484))
        for k in range(m-1):
            a=n+k*2;s.F+=[(a,a+1,a+3),(a,a+3,a+2)]
    def cartao(s,c,t,cel,cor,centro,dirv=None):
        d=dirv or Vector((R.uniform(-1,1),R.uniform(-.4,1),R.uniform(-1,1))).normalized()
        s.fita([c-d*t/2,c+d*t/2],t,cel,cor,centro,lado=d.orthogonal().normalized() if not dirv else Vector((-d.z,0,d.x)))
    def sai(s,nome,esc=1500):
        b=lambda f,l: base64.b64encode(struct.pack('<%d%s'%(len(l),f),*l)).decode()
        assert len(s.V)<65536
        OUT[nome]=[b('h',[max(-32767,min(32767,round(c*esc))) for v in s.V for c in v]),b('b',[round(c*127) for n in s.N for c in n]),
          b('B',[round(c*255) for col in s.C for c in col]),b('H',[i for f in s.F for i in f]),b('B',[round(c*255) for u in s.U for c in u])]
        print(nome,len(s.F),end='; ')
def casca(tons,f=2.2):
    def cor(v,n):
        k=noise.noise(Vector((v.x*f*2,v.y*f*.35,v.z*f*2)));return tons[int((k+1)*2.6)%len(tons)]
    return cor
def galho(a,pts,raios,tons,n=7): a.solido(tubo(pts,raios,n,1,0),casca(tons))
def V_(*p): return Vector(p)
def raizes(a,r,tons,n=5,q=.9):
    for i in range(n):
        g=i*math.tau/n+R.uniform(-.3,.3);d=V_(math.sin(g),0,math.cos(g))
        galho(a,[V_(0,q,0)+d*r*.5,V_(0,q*.3,0)+d*r*1.5,d*r*2.8+V_(0,-.25,0)],[r*.55,r*.3,r*.06],tons,5)
def copa(a,centro,raio,n,t,cel,cores):
    for i in range(n):
        while True:
            p=V_(R.uniform(-1,1),R.uniform(-1,1),R.uniform(-1,1))
            if .25<p.length<1: break
        q=centro+V_(p.x*raio[0],p.y*raio[1],p.z*raio[2]);a.cartao(q,t*R.uniform(.8,1.2),cel,R.choice(cores),centro-V_(0,raio[1]*.4,0))
# ---------- folhosas ----------
def folhosa(lod,tronco,folhas,alt,r,larg,galhos,cartas,tc,bloco=1.0,rz=.62):
    a=Arv();topo=V_(.25,alt*.5,-.15)
    galho(a,[V_(0,-.4,0),V_(.05,alt*.18,.05),V_(.2,alt*.34,-.05),topo],[r*1.5,r,r*.85,r*.6],tronco,(10,7,4)[lod])
    if lod==0: raizes(a,r,tronco)
    pontas=[]
    for i in range(galhos):
        g=i*2.4;h=alt*(.62+.22*((i*3)%galhos)/galhos);q=V_(math.sin(g)*larg*.62,h,math.cos(g)*larg*.62)
        if lod<2: galho(a,[topo*.8,(topo+q)/2+V_(0,.35,0),q],[r*.45,r*.22,r*.06],tronco,(6,4)[lod])
        pontas.append(q)
    pontas.append(V_(0,alt*.9,0));galho(a,[topo,V_(0,alt*.82,0)],[r*.6,r*.08],tronco,4)
    nc=cartas[lod];tam=tc*(1,1.55,2.6)[lod]
    for i,q in enumerate(pontas): copa(a,q,(larg*.52*bloco,larg*rz*.62,larg*.52*bloco),max(1,round(nc/len(pontas))),tam,'folha',folhas[i%len(folhas)])
    return a
# ---------- coníferas ----------
def pinheiro(lod,tronco,verdes,alt,r,larg,andares,neve=None,base=.16):
    a=Arv()
    galho(a,[V_(0,-.4,0),V_(.05,alt*.3,0),V_(0,alt*.7,.04),V_(0,alt*.98,0)],[r*1.4,r*.9,r*.5,.02],tronco,(9,6,3)[lod])
    if lod==0: raizes(a,r,tronco,5,.7)
    na=(andares,andares//2+1,4)[lod];por=(7,5,3)[lod]
    for i in range(na):
        t=i/max(1,na-1);y=alt*(base+(1-base)*.9*t);comp=larg*(1-t*.82)*R.uniform(.9,1.1)
        for j in range(por):
            g=j*math.tau/por+i*1.9+R.uniform(-.25,.25);d=V_(math.sin(g),0,math.cos(g))
            p0=V_(0,y+.25,0);p1=p0+d*comp*.55+V_(0,-.05,0);p2=p0+d*comp+V_(0,-comp*.34,0)
            cor=verdes[(i+j)%len(verdes)]
            if neve and (i+j)%2==0: cor=neve
            a.fita([p0,p1,p2] if lod==0 else [p0,p2],comp*(.78,1.15,1.7)[lod],'agulha',cor,V_(0,y-1.2,0),lado=V_(-d.z,0,d.x))
            if neve and lod==0 and (i+j)%2==1: a.fita([p0+V_(0,.16,0),p1+V_(0,.2,0),p2*.9+p0*.1+V_(0,.14,0)],comp*.5,'agulha',neve,V_(0,y-1,0),lado=V_(-d.z,0,d.x),sombra=.1)
    topo=neve or verdes[-1]
    for g in(0,1.57): a.fita([V_(0,alt*.84,0),V_(0,alt*1.06,0)],larg*.34,'agulha',topo,V_(0,alt*.8,0),lado=V_(math.cos(g),0,math.sin(g)))
    return a
# ---------- palmeira ----------
def palmeira(lod):
    a=Arv();T=[0x8a6a48,0x74573a,0x9c7c56,0x66492f];pts=[V_(math.sin(i/6*1.3)*1.0,i-.4,0) for i in range(7)];top=pts[-1]
    if lod==0:
        for i in range(12):
            u=i/12*6;k=int(u);p=pts[k].lerp(pts[k+1],u-k);q=pts[k].lerp(pts[k+1],min(1,u-k+.5))
            galho(a,[p,q],[.3-u*.018,.24-u*.018],T,8)
    else: galho(a,pts[::2],[.3,.24,.18,.14][:len(pts[::2])],T,5 if lod==1 else 3)
    for i in range((13,9,6)[lod]):
        g=i*2.4;d=V_(math.sin(g),0,math.cos(g));sobe=.9 if i%3==0 else .45 if i%3==1 else .05
        P=[top+d*(3.6*u)+V_(0,sobe*2.4*u-2.6*u*u,0) for u in((0,.2,.42,.66,.86,1) if lod==0 else (0,.5,1))]
        a.fita(P,(1.5,1.9,2.4)[lod],'palma',[0x5f8a34,0x769a3a,0x8aa044,0x4f7a30][i%4],top-V_(0,1,0),lado=V_(-d.z,0,d.x),sombra=.2)
    if lod==0:
        for i in range(7): a.solido(elips(tuple(top+V_(math.sin(i)*.32,-.35-(i%3)*.12,math.cos(i)*.32)),(.17,.21,.17),8,6),0xb0701e)
    return a
def seca(lod,tons,alt,r,copas=None,brasa=False):
    a=Arv()
    def ramo(p,d,c,rr,n):
        q=p+d*c*.55+V_(R.uniform(-.2,.2),R.uniform(0,.3),R.uniform(-.2,.2));f=p+d*c
        galho(a,[p,q,f],[rr,rr*.7,rr*.34 if n>0 else .015],tons,max(3,(8,5,3)[lod]))
        if n>0:
            for k in range(2 if lod else 3):
                g=R.uniform(0,6.28);nd=(d+V_(math.sin(g),R.uniform(.1,.9),math.cos(g))*.85).normalized();ramo(q.lerp(f,k*.5),nd,c*.62,rr*(.45 if k<2 else .3),n-1)
        elif copas and lod<2: copa(a,f,(1,.4,1),(5,2)[lod],(.9,1.5)[lod],'folha',[copas])
        if brasa and n==0 and lod==0 and R.random()<.35: a.solido(elips(tuple(f),(.07,.1,.07),6,4),0xff6a20)
    ramo(V_(0,-.4,0),V_(.05,1,0).normalized(),alt*.6,r,(2,1,1)[lod])
    if lod==0: raizes(a,r*.8,tons)
    return a
CAS=[0x5b4330,0x6a4f38,0x4c3627,0x776048];BET=[0xd8d2c4,0xc9c2b2,0xe4dfd2,0x55504a,0xd0c9ba];CIN=[0x241c1c,0x30242a,0x1a1416,0x3a2c28]
for lod in range(3):
    s=str(lod)
    folhosa(lod,CAS,[[0x55802f,0x6c9636],[0x7ba43c,0x5f8a30],[0x8fae42,0x6c9636]],8,.34,3.3,6,(150,48,12),1.15).sai('carvalho'+s)
    folhosa(lod,BET,[[0x9cbc48,0xb4c850],[0x86aa3c,0xa8c24c]],8.4,.19,2.1,5,(90,30,9),.82,rz=.95).sai('betula'+s)
    pinheiro(lod,[0x4a3426,0x57402e,0x3d2a1f],[0x23492f,0x2e5a38,0x1c3c2a,0x37663c],11,.34,3.1,15).sai('abeto'+s)
    folhosa(lod,[0x5a4636,0x4a3a2c,0x66523e],[[0x2f5a2c,0x3f6e34],[0x497a38,0x2f5a2c]],10.5,.55,4.2,7,(160,52,13),1.35).sai('gigante'+s)
    palmeira(lod).sai('palmeira'+s)
    seca(lod,[0x8a6e54,0x9c8064,0x6e5640],6,.3,0x9a9a4a).sai('acacia'+s)
    pinheiro(lod,[0x4c3b32,0x5c4a3e],[0x3b5c50,0x4a6e62,0x2e4a42],7.6,.26,2.5,12,neve=0xf2f6fa,base=.14).sai('nevado'+s)
    seca(lod,[0x6a5c54,0x7a6c62,0xdfe6ee],6,.24).sai('secoNeve'+s)
    c=folhosa(lod,[0x54483a,0x645646,0x453a2e],[[0x6a7a3a,0x7a8a44],[0x586a34,0x6a7a3a]],8,.42,2.7,5,(90,30,9),1.1,rz=.42)
    raizes(c,.5,[0x54483a,0x453a2e],7,1.6) if lod<2 else None
    for i in range((34,10,3)[lod]):
        g=R.uniform(0,6.28);rr=R.uniform(.6,2.7);y=R.uniform(4.6,6.6);p=V_(math.sin(g)*rr,y,math.cos(g)*rr)
        c.fita([p-V_(0,R.uniform(1.2,2.6),0),p],(.45,.7,1.2)[lod],'agulha',R.choice([0x8a9c5a,0x74884a,0x9aa866]),p+V_(0,1,0),lado=V_(math.cos(g),0,-math.sin(g)))
    c.sai('cipreste'+s)
    seca(lod,[0x4e463a,0x5e5446,0x3c352c],6.4,.36,0x6a7a40).sai('mangueSeco'+s)
    seca(lod,CIN,6.5,.34,brasa=True).sai('carbonizada'+s)
    seca(lod,CIN,4,.55,brasa=True).sai('toco'+s)
# ---------- pedras por bioma ----------
def rocha(seed,tons,topo=None,camadas=0,ang=False):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=3,radius=1);V=[]
    for v in bm.verts:
        d=v.co.normalized();k=1+.38*noise.noise(d*1.4+V_(seed*7.1,seed,0))+.16*noise.noise(d*3.7+V_(seed,3,1))+.06*noise.noise(d*9)
        if ang: k=round(k*6)/6
        p=d*k;y=p.y*(.72 if not ang else 1.0)
        if camadas: e=1+.09*(1 if int((y+2)*camadas)%2 else -1);p.x*=e;p.z*=e
        V.append(V_(p.x*1.15,max(-.35,y),p.z))
    F=[tuple(v.index for v in f.verts) for f in bm.faces];bm.free();a=Arv()
    def cor(v,n):
        if topo and n.y>.55+.25*noise.noise(v*3): return topo
        k=int((v.y+2)*camadas) if camadas else int((noise.noise(v*2.3+V_(seed,0,0))+1)*3)
        base=tons[k%len(tons)];f=.72+.28*min(1,max(0,v.y+.55))
        r,g,b=(int(((base>>q)&255)*f) for q in(16,8,0));return r<<16|g<<8|b
    a.solido((V,F),cor);return a
rocha(1,[0x8a8a84,0x7a7a72,0x989890],0x6e8a3a).sai('pedra0',4000)
rocha(2,[0x6a6e62,0x5c6054,0x767a6c],0x45682c).sai('pedra1',4000)
rocha(3,[0xc98f58,0xd9a86c,0xb67a46,0xe4bc80],camadas=5).sai('pedra2',4000)
rocha(4,[0x8a94a4,0x768092,0x9aa4b2],0xf4f8fc,ang=True).sai('pedra3',4000)
rocha(5,[0x58624c,0x4a5240,0x626a52],0x5a7234).sai('pedra4',4000)
rocha(6,[0x2e282c,0x3a3236,0x221e22,0x46383a],ang=True).sai('pedra5',4000)
open('src/04h-flora-dados.js','w').write('const FLORAD='+json.dumps(OUT,separators=(',',':'))+';\n')
