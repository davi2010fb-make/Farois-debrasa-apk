import sys;sys.path.insert(0,'blender');from base import *
MAD=0x6b4528;MAD2=0x4a2f1b;MAD3=0x8d6238;PED=[0x8f897e,0x7c766d,0xa09a8d,0x6f6a66];CAL=0xeadcbc;TEL=[0xb5472c,0xa23c26,0xc4563a,0x93331f,0xbb5030];AMB=0xffd98a;FERRO=0x33303a
V={}
def base_pedra(P,w,d,seed):
    R=random.Random(seed)
    for (x0,z0,x1,z1) in((-w/2,d/2,w/2,d/2),(-w/2,-d/2,w/2,-d/2),(-w/2,-d/2,-w/2,d/2),(w/2,-d/2,w/2,d/2)):
        L=math.hypot(x1-x0,z1-z0);n=int(L/.95)
        for i in range(n+1):
            t=i/n;P.junta(pedra((x0+(x1-x0)*t,.28+R.uniform(-.05,.1),z0+(z1-z0)*t),(.55,.45,.42),R.random()*9),R.choice(PED))
def janela(P,x,y,z,ry=0,flor=None,w=1.25,h=1.5):
    m=lambda dx,dy,dz: gira((dx,dy,dz),ry)+Vector((x,y,z))
    P.junta(caixa(m(0,0,.02),(w,h,.1),ry),AMB)
    for s in(-1,1): P.junta(caixa(m(s*w/2,0,.08),(.16,h+.25,.2),ry),MAD2);P.junta(caixa(m(0,s*h/2,.08),(w+.3,.16,.2),ry),MAD2)
    P.junta(caixa(m(0,0,.08),(.08,h,.12),ry),MAD2);P.junta(caixa(m(0,.1,.08),(w,.08,.12),ry),MAD2)
    for s in(-1,1):
        for k in range(3): P.junta(caixa(m(s*(w/2+.22+k*.19),0,.09),(.17,h+.05,.08),ry),0x3f7a72 if k%2 else 0x468a80)
        for q in(-.45,.45): P.junta(caixa(m(s*(w/2+.41),q,.14),(.6,.1,.05),ry),MAD2)
    if flor:
        P.junta(caixa(m(0,-h/2-.28,.32),(w+.3,.36,.42),ry),MAD3)
        for i in range(7):
            q=m(-w/2+i*w/6,-h/2+.02+.06*(i%2),.34+.06*(i%3));P.junta(elips(q,(.17,.15,.17),6,4),0x5b8f3c);P.junta(elips(q+Vector((0,.13,.04)),(.1,.08,.1),6,4),flor[i%len(flor)])
def porta(P,x,z,h=3.3,w=1.9):
    for i in range(5): P.junta(caixa((x-w/2+w/10+i*w/5,h/2+.15,z+.05),(w/5-.02,h,.14)),MAD if i%2 else 0x75502f)
    for y in(.8,2.5): P.junta(caixa((x,y,z+.15),(w-.1,.18,.06)),FERRO)
    for s in(-1,1):
        for k in range(5): P.junta(pedra((x+s*(w/2+.2),.4+k*.68,z+.1),(.3,.37,.26),k+s*4),PED[k%4])
    for k in range(7):
        a=math.pi*k/6;P.junta(pedra((x+math.cos(a)*(w/2+.18),h+.12+math.sin(a)*.62,z+.1),(.29,.3,.27),k),PED[(k+1)%4])
    P.junta(elips((x+w/2-.3,1.7,z+.2),(.09,.09,.09),8,5),0xe6b04a)
    P.junta(caixa((x,.12,z+.75),(w+.9,.24,1.3)),0x8a8478)
def lampiao(P,p):
    x,y,z=p;P.junta(caixa((x,y+.3,z-.15),(.07,.07,.55)),FERRO);P.junta(elips((x,y-.02,z+.1),(.13,.18,.13),7,5),0xffc861)
    P.junta(loft([anel(y+.17,.2,.2,z+.1,x,6),anel(y+.33,.03,.03,z+.1,x,6)],sub=0),FERRO)
    P.junta(caixa((x,y-.23,z+.1),(.3,.06,.3)),FERRO)
def casa(w,d,h,sobe,seed,andar=False):
    P=Parte();R=random.Random(seed)
    P.junta(caixa((0,h/2,0),(w,h,d),passo=1.1),lambda v: CAL if noise.noise(v*.6+Vector((seed,0,0)))>-.28 else 0xd9c69e)
    base_pedra(P,w,d,seed)
    for s in(-1,1):  # empenas
        z=s*d/2;q=[Vector((-w/2,h,z)),Vector((w/2,h,z)),Vector((0,h+sobe,z)),Vector((-w/4,h+sobe/2,z)),Vector((w/4,h+sobe/2,z)),Vector((0,h,z))]
        P.junta((q,[(0,5,3),(5,1,4),(5,4,3),(3,4,2)]),CAL)
    cantos=[(sx*w/2,sz*d/2) for sx in(-1,1) for sz in(-1,1)]
    for x,z in cantos: P.junta(caixa((x,h/2+.3,z),(.42,h-.6,.42),passo=1.6),MAD)
    for sz in(-1,1):
        z=sz*(d/2+.06)
        P.junta(caixa((0,h-.12,z),(w+.5,.36,.3),passo=1.6),MAD);P.junta(caixa((0,h+sobe*.45,z),(w*.55,.26,.24)),MAD)
        P.junta(caixa((0,h+sobe*.42,z),(.28,sobe*.85,.22)),MAD)
        for s in(-1,1): P.junta(caixa((s*w*.36,h*.62,z),(.24,h*.62,.2),rz=s*.5),MAD2)
        ang=math.atan2(sobe,w/2);L=math.hypot(sobe,w/2)
        for s in(-1,1): P.junta(caixa((s*(w/4+.18),h+sobe/2-.02,sz*(d/2+.62)),(L+1.1,.32,.22),rz=-s*ang),MAD2)
    for sx in(-1,1): P.junta(caixa((sx*(w/2+.06),h-.12,0),(.3,.36,d+.4),passo=1.6),MAD)
    # telhado
    L=math.hypot(sobe,w/2);b=.75;r=(L+b)
    for s in(-1,1):
        dirv=Vector((-s*w/2,sobe,0)).normalized();p0=Vector((s*w/2,h,0))-dirv*b;p0.z=-d/2-.75
        P.junta(([p0,p0+Vector((0,0,d+1.5)),p0+dirv*r+Vector((0,0,d+1.5)),p0+dirv*r],[(0,1,2),(0,2,3)]),MAD2)
        telha(P,p0,(0,0,1),dirv,d+1.5,r,10,8,TEL,seed*7+s)
    for i in range(9): P.junta(caixa((0,h+sobe+.16,-d/2-.6+i*(d+1.2)/8),(.62,.26,(d+1.2)/8+.05),rx=.06),TEL[i%5])
    # chaminé de pedra
    cx,cz=w*.27,-d*.2;hy=h+sobe*.5
    for j in range(8):
        for i in range(4):
            a=i*1.571+j*.785;P.junta(pedra((cx+math.cos(a)*.42,hy-.6+j*.42,cz+math.sin(a)*.42),(.46,.3,.46),j*4+i,6,4),PED[(i+j)%4])
    P.junta(loft([anel(hy+2.65,.8,.8,cz,cx,8),anel(hy+2.95,.72,.72,cz,cx,8)],sub=0),PED[1]);P.junta(elips((cx,hy+2.97,cz),(.45,.05,.45),8,4),0x1c1718)
    z=d/2+.02;px=-w*.22 if seed%2 else w*.2
    porta(P,px,z);janela(P,-px*1.15 if abs(px)>1 else 2,2.7,z,0,[0xff7a9a,0xffd23f] if seed%2 else [0x8fb8ff,0xffffff])
    for sx in(-1,1): janela(P,sx*w/2,2.8,.3,sx*math.pi/2,[0xff7a9a,0xffffff] if sx>0 else None)
    janela(P,0,h+sobe*.24,z+.05,0,None,.95,1.05)
    lampiao(P,(px+1.65,3.35,z+.35))
    # barril, lenha e degrau
    bx=-w/2+.6 if px>0 else w/2-.6
    P.junta(loft([anel(.05,.42,.42,z+.9,bx,10),anel(.65,.53,.53,z+.9,bx,10),anel(1.25,.42,.42,z+.9,bx,10)],sub=0),MAD3)
    for y in(.28,1.0): P.junta(toro((bx,y,z+.9),.49,.04,12,4),FERRO)
    for i in range(6): P.junta(tubo([(-w/2-.55,.2+.34*(i//3),-1.6+(i%3)*.36+.17*(i//3)),(-w/2-.5,.2+.34*(i//3),-1.6+(i%3)*.36+.17*(i//3)+.01),(-w/2-1.7,.2+.34*(i//3),-1.6+(i%3)*.36+.17*(i//3))],[.17,.17,.17],6),lambda v:0xc79a63 if v.x<-w/2-1.65 else MAD)
    return P
V['casaA']=casa(8.6,7.6,5,4.2,3);V['casaB']=casa(10,7.2,5.6,4.6,8)
# moinho: frente em +z
m=V['moinho']=Parte()
def tr(y): return 4.6-y*.075
m.junta(loft([anel(y,tr(y),tr(y),n=20) for y in(0,1.5,3,4.5,6,7.5,9,10.5,12,13.5)],sub=0),lambda v: CAL if noise.noise(v*.45)>-.25 else 0xd6c49c)
R=random.Random(5)
for j in range(3):
    for i in range(22):
        a=(i+.5*(j%2))*math.tau/22;m.junta(pedra((math.sin(a)*4.55,.35+j*.62,math.cos(a)*4.55),(.68,.38,.4),i+j*30,6,4),R.choice(PED))
for i in range(26):  # pedras aparentes no reboco
    a=R.uniform(0,6.28);y=R.uniform(2.6,12.5);r=tr(y)-.05;m.junta(pedra((math.sin(a)*r,y,math.cos(a)*r),(.4,.24,.4),i,6,4),R.choice(PED))
for y in(6.1,12.9): m.junta(toro((0,y,0),tr(y)+.05,.2,24,5),MAD)
porta(m,0,4.45);
for a,y in((1.3,4),(-1.3,4),(2.6,8),(-2.6,8),(0,8.3)): janela(m,math.sin(a)*tr(y),y,math.cos(a)*tr(y),a,[0xff7a9a,0xffd23f] if y<5 else None,1.1,1.3)
for i in range(20):  # sacada
    a=i*math.tau/20;m.junta(caixa((math.sin(a)*4.7,6.3,math.cos(a)*4.7),(1.55,.14,1.3),a),MAD3 if i%2 else MAD);m.junta(caixa((math.sin(a)*5.25,6.85,math.cos(a)*5.25),(.12,1.05,.12),a),MAD2)
    if i%2==0: m.junta(caixa((math.sin(a)*4.6,5.8,math.cos(a)*4.6),(.18,.18,1.5),a,0,.7),MAD2)
m.junta(toro((0,7.4,0),5.25,.08,28,5),MAD2)
capa=[anel(13.4,4.3,4.3,n=20),anel(14.1,3.95,3.95,n=20),anel(15.2,2.9,2.9,n=20),anel(16.1,1.7,1.7,n=20),anel(16.5,1.2,1.2,n=20)]
m.junta(loft(capa,sub=0),lambda v:TEL[int(abs(noise.noise(v*3))*20)%5])
for j,(y,r) in enumerate(((13.35,4.3),(14.05,3.95),(14.7,3.4),(15.3,2.75),(15.85,2.0))):
    n=max(12,int(r*7))
    for i in range(n):
        a=(i+.5*(j%2))*math.tau/n;m.junta(caixa((math.sin(a)*r,y+.18,math.cos(a)*r),(r*6.28/n*.94,.12,.95),a,0,.62),R.choice(TEL))
m.junta(loft([anel(16.45,1.35,1.35,n=14),anel(16.7,1.35,1.35,n=14)],sub=0),MAD);m.junta(tubo([(0,12.1,2.6),(0,12.1,5.5)],[.45,.38],10),MAD2)
# pás: giram em torno de z, origem no eixo
p=V['pas']=Parte();p.junta(elips((0,0,.1),(.62,.62,.4),12,7),MAD2);p.junta(elips((0,0,.5),(.24,.24,.16),10,6),0xe6b04a)
for k in range(4):
    M=Matrix.Rotation(k*math.pi/2,4,'Z');q=lambda vf,c:p.junta(vf,c,M)
    q(caixa((0,4.4,0),(.26,8.2,.2),passo=2),MAD)
    for i in range(8): q(caixa((.85,1.7+i*.92,.02),(1.75,.1,.08)),MAD2)
    q(caixa((1.7,4.9,.02),(.1,6.7,.08)),MAD2)
    pano=[];n=7
    for i in range(n+1):
        y=1.7+i*6.45/n
        for j in range(4): pano.append(Vector((.12+j*.52,y,-.06-.22*math.sin(j/3*math.pi)*(.6+.4*math.sin(i*1.1)))))
    q((pano,[t for i in range(n) for j in range(3) for t in((i*4+j,i*4+j+1,i*4+j+5),(i*4+j,i*4+j+5,i*4+j+4))]),lambda v:0xc4493a if int((v.length-1.7)/1.62)%2 else 0xf3e8cf)
# poço
w=V['poco']=Parte()
for j in range(3):
    for i in range(12):
        a=(i+.5*(j%2))*math.tau/12;w.junta(pedra((math.sin(a)*1.75,.25+j*.42,math.cos(a)*1.75),(.52,.3,.4),i+j*12,7,5),PED[(i*7+j)%4])
w.junta(loft([anel(.9,1.5,1.5,n=16),anel(.95,1.5,1.5,n=16)],sub=0),0x3a9fb0)
for s in(-1,1): w.junta(caixa((s*1.75,2.3,0),(.28,3.6,.28),rz=s*.03),MAD);w.junta(caixa((s*1.35,3.6,0),(.16,1.1,.16),rz=s*.75),MAD2)
w.junta(tubo([(-2.1,3.3,0),(2.3,3.3,0)],[.14,.14],8),MAD2);w.junta(tubo([(-.5,3.3,0),(.5,3.3,0)],[.24,.24],10),0xcbb287);w.junta(tubo([(2.3,3.3,0),(2.3,2.9,.35),(2.65,2.9,.35)],[.05,.05,.05],5),FERRO)
w.junta(tubo([(.2,3.1,.2),(.2,1.95,.2)],[.035,.035],5),0xcbb287);w.junta(loft([anel(1.4,.24,.24,.2,.2,9),anel(1.85,.32,.32,.2,.2,9)],sub=0),MAD3);w.junta(toro((.2,1.7,.2),.31,.03,12,4),FERRO)
for s in(-1,1):
    dv=Vector((0,1.35,-s*1.75)).normalized();telha(w,Vector((-2.4,3.95,s*2.0)),(1,0,0),dv,4.8,2.45,8,4,TEL,40+s)
w.junta(caixa((0,5.62,0),(5,.22,.4)),TEL[1])
# barraca da feira
b=V['barraca']=Parte()
for x in(-2.4,2.4):
    for z in(-1.3,1.3): b.junta(caixa((x,2.05 if z>0 else 2.35,z),(.2,4.1 if z>0 else 4.7,.2)),MAD)
n=10
for i in range(n):
    x0=-2.8+i*5.6/n;x1=x0+5.6/n;cor=0xf3e8cf if i%2 else 0xd08a2c;A=[(4.75,-1.6),(4.62,-.5),(4.35,.7),(4.02,1.7),(3.62,1.78)]
    VV=[Vector((x,y,z)) for y,z in A for x in(x0,x1)]+[Vector(((x0+x1)/2,3.45,1.78))]
    b.junta((VV,[t for j in range(4) for t in((j*2,j*2+1,j*2+3),(j*2,j*2+3,j*2+2))]+[(8,9,10)]),cor)
b.junta(caixa((0,1.25,.9),(5,.18,1.5)),MAD3);b.junta(caixa((0,.65,1.45),(4.8,1.1,.12)),MAD)
frutas=[(0xd9452f,.15),(0xf0a83c,.17),(0x7fae4a,.16),(0x8a4a8a,.13)]
for k,(cor,r) in enumerate(frutas):
    x=-1.85+k*1.23;b.junta(caixa((x,1.5,.95),(1.05,.34,1.1)),MAD2)
    for i in range(12): b.junta(elips((x-.34+(i%4)*.23,1.72+(.12 if 3<i<8 else 0),.62+(i//4)*.3),(r,r,r),6,4),cor)
for i in range(5): b.junta(tubo([(-2+i,4.15,-1.2),(-2+i,3.45,-1.2)],[.02,.1],6),0xc98a4a if i%2 else 0xe6dcc0)
# poste, cerca, placa, feno
q=V['poste']=Parte();q.junta(caixa((0,2,0),(.24,4,.24),fino=.2),MAD);q.junta(caixa((.35,3.85,0),(.9,.14,.14)),MAD2);q.junta(caixa((.25,3.5,0),(.1,.75,.1),rz=.8),MAD2)
q.junta(elips((.7,3.35,0),(.17,.23,.17),8,6),0xffd070);q.junta(loft([anel(3.52,.28,.28,0,.7,6),anel(3.75,.04,.04,0,.7,6)],sub=0),FERRO);q.junta(caixa((.7,3.1,0),(.36,.07,.36)),FERRO)
for i in range(5): a=i*1.257;q.junta(pedra((math.cos(a)*.3,.12,math.sin(a)*.3),(.26,.2,.26),i,6,4),PED[i%4])
c=V['cerca']=Parte()
for x in(-2.2,0): c.junta(caixa((x,.75,0),(.26,1.75,.26),rz=.04*(1 if x else -1),fino=.25),MAD)
for y,t in((.65,.02),(1.2,-.015)): c.junta(caixa((-.02,y,.12),(4.7,.2,.12),rz=t),MAD3)
f=V['feno']=Parte();f.junta(loft([anel(0,1.7,1.7,n=14,amp=.05,k=5),anel(1.1,1.75,1.75,n=14,amp=.06,k=7),anel(2.2,1.05,1.05,n=14,amp=.08,k=5),anel(2.9,.2,.2,n=14)],sub=1),lambda v:0xe2bd58 if noise.noise(v*4)>0 else 0xc79c3c)
f.junta(tubo([(1.5,0,.9),(1.05,3.1,.2)],[.05,.05],6),MAD);
# macieira e maçãs
t=V['macieira']=Parte();t.junta(tubo([(0,-.3,0),(.12,1.2,.05),(-.05,2.5,0),(.1,3.6,.1)],[.55,.36,.3,.2],8,1,1),lambda v:MAD if noise.noise(v*3)>0 else MAD2)
for a,h in((.5,2.4),(2.4,2.2),(4.5,2.6)): t.junta(tubo([(0,h-.2,0),(math.sin(a)*.8,h+.6,math.cos(a)*.8),(math.sin(a)*1.5,h+1.3,math.cos(a)*1.5)],[.2,.13,.07],6),MAD)
for i,(cc,r) in enumerate((((0,4.7,0),(2.2,1.6,2.2)),((1.4,4,.7),(1.4,1.1,1.4)),((-1.3,4.1,.8),(1.4,1.1,1.3)),((.1,3.95,-1.4),(1.5,1.1,1.3)))): t.junta(folhagem(cc,r,i+2),lambda v:0x86bd42 if v.y>4.9 else 0x5f9a38 if v.y>3.9 else 0x3f7230)
z=V['macas']=Parte()
for i in range(9):
    a=i*2.4;r=2.1+.25*(i%3);yy=3.35+(i%4)*.42;z.junta(elips((math.sin(a)*r,yy,math.cos(a)*r),(.2,.19,.2),8,6),0xd4382a);z.junta(tubo([(math.sin(a)*r,yy+.15,math.cos(a)*r),(math.sin(a)*r+.03,yy+.33,math.cos(a)*r)],[.025,.02],4),MAD2)
# galinha
g=V['galinha']=Parte();g.junta(tubo([(0,.62,-.42),(0,.5,-.1),(0,.52,.2),(0,.85,.38),(0,1.02,.42)],[.1,.3,.29,.15,.13],10,1,1),0xf7efe0);g.junta(elips((0,1.03,.43),(.14,.15,.15),8,6),0xf7efe0)
for i in range(3): g.junta(elips((0,1.2-abs(i-1)*.03,.36+i*.08),(.035,.09,.06),6,4),0xd9352a);g.junta(tubo([(0,.62,-.35),(-.08+i*.08,.95,-.55),(-.12+i*.12,1.05,-.72)],[.07,.07,.02],5,.4),0xd9b98a if i==1 else 0xf0e2c8)
g.junta(tubo([(0,1.02,.55),(0,.99,.7)],[.05,.008],6),0xf0a030);g.junta(elips((0,.91,.55),(.035,.07,.03),6,4),0xd9352a)
for s in(-1,1):
    g.junta(elips((s*.125,1.07,.5),(.022,.03,.03),6,4),0x15100c);g.junta(elips((s*.27,.56,.02),(.07,.19,.28),8,6),0xe6d8bc);g.junta(tubo([(s*.11,.3,.05),(s*.11,.03,.05),(s*.11,.02,.2)],[.03,.025,.02],5),0xf0a030)
# torre do mirante (escalável) e bandeira
o=V['torre']=Parte();R=random.Random(9)
o.junta(loft([anel(y,3.35-y*.03,3.35-y*.03,n=16) for y in(0,2,4,6,8,10,12,13.4)],sub=0),0x77716a)
for j in range(17):
    for i in range(13):
        if R.random()<.12 and j>2: continue
        a=(i+.5*(j%2)+R.uniform(-.1,.1))*math.tau/13;r=3.3-j*.024;o.junta(pedra((math.sin(a)*r,.4+j*.79,math.cos(a)*r),(.82,.42,.38),i*17+j,6,4),(lambda c0:(lambda v:c0))(R.choice(PED+[0x6f7a58] if j<6 else PED)))
for i in range(12):
    a=i*math.tau/12
    if i in(4,5,9): continue
    o.junta(pedra((math.sin(a)*3.1,14.1,math.cos(a)*3.1),(.62,.75,.5),i,7,5),PED[i%4])
o.junta(caixa((0,13.45,0),(5.2,.2,5.2)),MAD3);o.junta(tubo([(0,13.4,-1.6),(0,20.5,-1.6)],[.12,.07],7),MAD2)
for i in range(9):
    a=1.2+i*.45;o.junta(folhagem((math.sin(a)*3.3,2+i*1.05,math.cos(a)*3.3),(.7,.55,.5),i,1),0x5f9a38 if i%2 else 0x477a30)
porta(o,0,3.3)
b=V['bandeira']=Parte();n=8;pano=[Vector((0.02+i*.42,-j*.8-(i*.06),math.sin(i*.9)*.12)) for i in range(n+1) for j in range(3)]
b.junta((pano,[t for i in range(n) for j in range(2) for t in((i*3+j,i*3+j+1,i*3+j+4),(i*3+j,i*3+j+4,i*3+j+3))]),lambda v:0xe6b04a if v.x>2.9 else 0x25345e)
for k,(raio,f) in {'casaA':(1.6,.55),'casaB':(1.6,.55),'moinho':(1.8,.5),'pas':(.8,.4),'poco':(1.2,.6),'barraca':(1.1,.5),'poste':(.6,.4),'cerca':(.6,.4),'feno':(1.2,.5),'macieira':(1.6,.6),'macas':(.2,.3),'galinha':(.3,.4),'torre':(1.2,.6),'bandeira':(.3,.2)}.items():
    oclusao({k:V[k]},{},raio,f,14)
exporta(V,'VILA','src/04c-vila-dados.js',1500)
