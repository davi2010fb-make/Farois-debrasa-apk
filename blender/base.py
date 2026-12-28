# utilidades de modelagem no Blender; coordenadas do jogo (y para cima, z para a frente)
import bpy,bmesh,math,random,base64,struct,json
from mathutils import Vector,Matrix,noise
from mathutils.bvhtree import BVHTree
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
def rgb(h): return ((h>>16&255)/255,(h>>8&255)/255,(h&255)/255)
INTEIRO=[False]  # peças do rosto não são simplificadas
def malha(verts,faces,sub=0,solid=0):
    me=bpy.data.meshes.new('m');me.from_pydata([tuple(v) for v in verts],[],faces);me.update()
    ob=bpy.data.objects.new('o',me);bpy.context.collection.objects.link(ob)
    if solid:
        m=ob.modifiers.new('s','SOLIDIFY');m.thickness=solid;m.offset=0
    if sub:
        m=ob.modifiers.new('d','SUBSURF');m.levels=sub
    if len(faces)*(4**sub)>110 and not INTEIRO[0]:
        m=ob.modifiers.new('r','DECIMATE');m.ratio=.5
    dg=bpy.context.evaluated_depsgraph_get();ev=ob.evaluated_get(dg);r=ev.to_mesh()
    r.calc_loop_triangles()
    V=[Vector(v.co) for v in r.vertices];F=[tuple(t.vertices) for t in r.loop_triangles]
    ev.to_mesh_clear();bpy.data.objects.remove(ob);return V,F
class Parte:
    def __init__(s): s.V=[];s.F=[];s.C=[]
    def junta(s,vf,cor,m=None):
        V,F=vf;n=len(s.V)
        for v in V:
            c=cor(v) if callable(cor) else cor
            s.V.append(m@v if m else v);s.C.append(rgb(c))
        s.F+=[(f[0]+n,f[k]+n,f[k+1]+n) for f in F for k in range(1,len(f)-1)];return s
def anel(y,rx,rz,z=0,x=0,n=12,amp=0,k=0):
    return [Vector((x+math.sin(a)*rx*(1+amp*math.sin(a*k)),y,z+math.cos(a)*rz*(1+amp*math.sin(a*k)))) for a in [i*math.tau/n for i in range(n)]]
def loft(aneis,tampa=True,sub=1,solid=0,aberto=False):
    n=len(aneis[0]);V=[v for a in aneis for v in a];F=[]
    for j in range(len(aneis)-1):
        for i in range(n if not aberto else n-1):
            a=j*n+i;b=j*n+(i+1)%n;F.append((a,b,b+n,a+n))
    if tampa:
        F.append(tuple(range(n))[::-1]);F.append(tuple(range((len(aneis)-1)*n,len(aneis)*n)))
    return malha(V,F,sub,solid)
def elips(c,r,n=12,m=8,sub=0):
    a=[anel(c[1]-r[1]*math.cos(math.pi*j/m),r[0]*math.sin(math.pi*j/m),r[2]*math.sin(math.pi*j/m),c[2],c[0],n) for j in range(1,m)]
    return loft(a,True,sub)
def tubo(pts,raios,n=8,achata=1,sub=0):
    a=[];P=[Vector(p) for p in pts]
    for i,p in enumerate(P):
        t=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized()
        u=t.orthogonal().normalized();v=t.cross(u)
        if a:  # evita torção
            u=(ant-t*ant.dot(t)).normalized();v=t.cross(u)
        ant=u
        a.append([p+(u*math.cos(k*math.tau/n)+v*math.sin(k*math.tau/n)*achata)*raios[i] for k in range(n)])
    return loft(a,True,sub)
def toro(c,R,r,n=24,m=6,sz=1,eixo='y'):
    V=[];F=[]
    for i in range(n):
        a=i*math.tau/n
        for j in range(m):
            b=j*math.tau/m;q=R+r*math.cos(b)
            p=(math.sin(a)*q,r*math.sin(b),math.cos(a)*q*sz)
            if eixo=='z': p=(p[0],p[2],p[1])
            V.append(Vector(c)+Vector(p))
    for i in range(n):
        for j in range(m):
            a=i*m+j;b=((i+1)%n)*m+j;d=i*m+(j+1)%m;e=((i+1)%n)*m+(j+1)%m;F.append((a,b,e,d))
    return malha(V,F)
def normais(P):
    N=[Vector() for _ in P.V]
    for f in P.F:
        a,b,c=(P.V[i] for i in f);q=(b-a).cross(c-a)
        for i in f: N[i]+=q
    return [n.normalized() for n in N]
def oclusao(partes,offs,raio=.35,forca=.55,amostras=28,grao=.07):
    """escurece os cantos: lança raios contra o personagem inteiro na pose de repouso"""
    V=[];F=[]
    for k,P in partes.items():
        for o in offs.get(k,[]):
            n=len(V);V+=[v+Vector(o) for v in P.V];F+=[tuple(i+n for i in f) for f in P.F]
    bvh=BVHTree.FromPolygons(V,F)
    dirs=[]
    for i in range(amostras*2):
        z=1-2*(i+.5)/(amostras*2);a=i*2.39996;r=math.sqrt(1-z*z);dirs.append(Vector((r*math.cos(a),r*math.sin(a),z)))
    for k,P in partes.items():
        o=Vector(offs.get(k,[(0,0,0)])[0]);N=normais(P)
        for i,v in enumerate(P.V):
            n=N[i];p=v+o+n*.008;hit=tot=0
            for d in dirs:
                w=d.dot(n)
                if w<=.15: continue
                tot+=w;h=bvh.ray_cast(p,d,raio)
                if h[0] is not None: hit+=w*(1-h[3]/raio*.5)
            a=1-forca*(hit/tot if tot else 0)
            g=1+noise.noise(v*23)*grao   # leve variação de tecido e couro
            P.C[i]=tuple(min(1,c*a*g) for c in P.C[i])
def exporta(partes,nome,arq,esc=4096):
    out={};tot=0
    for k,P in partes.items():
        N=normais(P);tot+=len(P.F);assert len(P.V)<65536,k
        b=lambda fmt,l: base64.b64encode(struct.pack('<%d%s'%(len(l),fmt),*l)).decode()
        out[k]=[b('h',[round(c*esc) for v in P.V for c in v]),b('b',[round(c*127) for n in N for c in n]),
                b('B',[round(c*255) for col in P.C for c in col]),b('H',[i for f in P.F for i in f])]
    open(arq,'w').write(f'const {nome}={json.dumps(out,separators=(",",":"))};\n')
    print(nome,'triângulos:',tot,{k:len(P.F) for k,P in partes.items()})
# --- construções ---
def gira(p,a):  # em torno de y
    c,s=math.cos(a),math.sin(a);return Vector((p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c))
def caixa(c,t,ry=0,rz=0,rx=0,passo=9,fino=0):
    """caixa com arestas vivas; passo = tamanho máximo de cada quadrado; fino = quanto o topo estreita"""
    V=[];F=[];M=Matrix.Rotation(ry,3,'Y')@Matrix.Rotation(rz,3,'Z')@Matrix.Rotation(rx,3,'X')
    for e in range(3):
        for s in(-1,1):
            u,v=(e+1)%3,(e+2)%3;nu=max(1,math.ceil(t[u]/passo));nv=max(1,math.ceil(t[v]/passo));b=len(V)
            for i in range(nu+1):
                for j in range(nv+1):
                    p=[0,0,0];p[e]=s*t[e]/2;p[u]=(i/nu-.5)*t[u];p[v]=(j/nv-.5)*t[v]
                    k=1-fino*(p[1]/t[1]+.5);p[0]*=k;p[2]*=k
                    V.append(M@Vector(p)+Vector(c))
            for i in range(nu):
                for j in range(nv):
                    a=b+i*(nv+1)+j;q=(a,a+nv+1,a+nv+2,a+1);q=q if s>0 else q[::-1];F+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])]
    return V,F
def pedra(c,r,seed=0,n=7,m=5):
    V,F=elips((0,0,0),r,n,m)
    return [Vector((v.x,v.y,v.z))*(1+.28*noise.noise(v*(1.3/max(r))+Vector((seed*3.1,seed,0))))+Vector(c) for v in V],F
def folhagem(c,r,seed,sub=2):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1)
    V=[];
    for v in bm.verts:
        d=v.co.normalized();k=1+.34*noise.noise(d*2.3+Vector((seed*5.7,seed,1)))+.13*noise.noise(d*6+Vector((seed,2,3)))
        V.append(Vector((d.x*r[0]*k,d.y*r[1]*k,d.z*r[2]*k))+Vector(c))
    F=[tuple(v.index for v in f.verts) for f in bm.faces];bm.free();return V,F
def telha(P,p0,u,v,larg,alt,nx,ny,cores,seed=0):
    """fileiras de telhas sobre um plano: p0 canto de baixo, u direção da beirada, v subida"""
    u=Vector(u).normalized();v=Vector(v).normalized();n=v.cross(u).normalized()
    if n.y<0: n=-n
    R=random.Random(seed);tw=larg/nx;th=alt/ny
    for j in range(ny):
        for i in range(-1 if j%2 else 0,nx):
            a=i*tw+(tw/2 if j%2 else 0);b=a+tw*.97;a=max(0,a);b=min(larg,b)
            if b-a<tw*.2: continue
            y0=j*th-.06*th+R.uniform(-.05,.05)*th;y1=(j+1)*th+th*.12;e=.16+R.uniform(0,.05);m=(a+b)/2
            o=lambda s,t,h: Vector(p0)+u*s+v*t+n*h
            VV=[o(a,y0+.1*th,e),o(m,y0,e*1.15),o(b,y0+.1*th,e),o(a,y1,.02),o(b,y1,.02),o(a,y0+.1*th,0),o(m,y0,0),o(b,y0+.1*th,0)]
            P.junta((VV,[(0,1,3),(1,4,3),(1,2,4),(5,6,0),(6,1,0),(6,7,1),(7,2,1)]),R.choice(cores))
# --- rosto com proporções humanas (olhos pequenos, maçãs, nariz com dorso, lábios, queixo) ---
def escurece(c,k): return (int((c>>16&255)*k)<<16)|(int((c>>8&255)*k)<<8)|int((c&255)*k)
def rosto_real(h,pele,iris,sob,fechados=False,mulher=False):
    INTEIRO[0]=True
    h.junta(loft([anel(-.1,.125,.125,-.01,n=16),anel(.03,.115,.12,0,n=16),anel(.14,.12,.12,.02,n=16)],sub=1),escurece(pele,.93))
    A=[(.0,.07,.06,.21),(.035,.14,.13,.17),(.1,.215,.23,.1),(.2,.285,.31,.045),(.31,.33,.35,.01),(.42,.335,.36,-.005),(.53,.345,.372,-.015),(.65,.34,.375,-.025),(.75,.28,.31,-.03),(.82,.17,.19,-.03),(.855,.05,.05,-.03)]
    def tom(v):
        d=min((v-Vector((q*.12,.425,.35))).length for q in(-1,1))
        if d<.085: return escurece(pele,.9)
        if not mulher and v.y<.2 and v.z>.12: return escurece(pele,.95)
        m=min((v-Vector((q*.2,.29,.3))).length for q in(-1,1))
        if m<.1: return (pele&0xff0000)|(int((pele>>8&255)*.9)<<8)|int((pele&255)*.9)
        return pele
    h.junta(loft([anel(y,rx,rz,z,n=30) for y,rx,rz,z in A],sub=1),tom)
    # nariz: dorso, ponta e asas
    h.junta(tubo([(0,.47,.335),(0,.39,.366),(0,.31,.398),(0,.285,.392)],[.018,.022,.028,.02],10,.9,1),pele)
    for s in(-1,1): h.junta(elips((s*.03,.284,.372),(.024,.019,.024),8,6),escurece(pele,.95))
    for s in(-1,1):
        x=s*.125
        # olhos grandes e desenhados, para lerem de longe
        if fechados: h.junta(tubo([(x-.065,.422,.356),(x,.432,.381),(x+.065,.422,.354)],[.007,.013,.006],7),0x3b2112)
        else:
            h.junta(elips((x,.42,.338),(.066,.043,.03),14,10),0xf4f0e8)
            h.junta(elips((x-s*.007,.418,.3665),(.035,.038,.008),14,10),iris)
            h.junta(elips((x-s*.007,.418,.3735),(.018,.021,.004),10,8),0x0b0f14)
            h.junta(elips((x+.011,.432,.378),(.009,.009,.003),8,6),0xffffff)
            h.junta(tubo([(x-s*.07,.424,.354),(x-s*.024,.461,.378),(x+s*.028,.46,.377),(x+s*.075,.43,.348)],[.006,.009,.009,.004],7,.8,1),escurece(pele,.86))
            h.junta(tubo([(x-s*.068,.424,.357),(x,.463,.383),(x+s*.076,.428,.352)],[.004,.01,.005],7),0x2a1a10)
            h.junta(tubo([(x-s*.058,.398,.358),(x,.379,.371),(x+s*.06,.4,.354)],[.003,.006,.002],6),escurece(pele,.86))
        h.junta(elips((s*.215,.295,.296),(.052,.028,.012),10,6),(pele&0xff0000)|(int((pele>>8&255)*.82)<<8)|int((pele&255)*.82))
        h.junta(tubo([(x-s*.072,.492,.37),(x+s*.008,.517,.381),(x+s*.092,.492,.336)],[.011,.016 if mulher else .022,.005],7,.6,1),sob)
        # orelhas
        h.junta(elips((s*.34,.36,-.02),(.038,.095,.058),10,8),pele);h.junta(elips((s*.368,.355,-.008),(.012,.055,.032),8,6),escurece(pele,.82))
    lab=0xb4584c if mulher else escurece((pele&0xff0000)|0x6050|((pele&255)//3),.96)
    h.junta(tubo([(-.078,.19,.338),(-.028,.205,.372),(0,.199,.374),(.028,.205,.372),(.078,.19,.338)],[.004,.015,.012,.015,.004],8,.7,1),escurece(lab,.8))
    h.junta(tubo([(-.066,.184,.343),(0,.165,.37),(.066,.184,.343)],[.006,.021,.006],8,.7,1),lab)
    INTEIRO[0]=False
def estica(P,sy=1,sxz=1,y0=0,y1=0,desde=0):
    for i in range(desde,len(P.V)):
        v=P.V[i];P.V[i]=Vector((v.x*sxz,y1+(v.y-y0)*sy,v.z*sxz))
