import sys;sys.path.insert(0,'blender');from base import *
PELE=0xf2c29b;VERM=0xb23a2c;VERM2=0x7e241d;AZUL=0x25345e;OURO=0xe6b04a;COURO=0x5a3a27;COURO2=0x3d2719;CALCA=0x40333c;CAB=0x6a3a1e;CAB2=0x8a5028;CREME=0xe9dfc6;LARANJA=0xe8952f
H={}
# tronco, em coordenadas do personagem
t=H['tronco']=Parte()
def aba(y,rx,rz): return anel(y,rx,rz,n=24,amp=.035,k=12)
t.junta(loft([aba(.86,.50,.39),aba(.98,.47,.36),anel(1.2,.37,.28,n=24),anel(1.42,.33,.25,n=24),anel(1.62,.37,.27,n=24),anel(1.85,.45,.31,.02,n=24),anel(2.04,.46,.29,n=24),anel(2.17,.31,.23,n=24),anel(2.27,.14,.13,n=24)],sub=1),
  lambda v: OURO if v.y<.95 else VERM2 if v.y<1.0 else VERM)
t.junta(loft([anel(1.33,.362,.275,n=20),anel(1.44,.352,.268,n=20),anel(1.5,.362,.275,n=20)],sub=1),COURO)
t.junta(elips((0,1.42,.29),(.105,.095,.035),10,6,1),OURO);t.junta(elips((0,1.42,.32),(.05,.045,.02),8,6),COURO2)
t.junta(tubo([(-.34,2.13,.17),(-.18,1.95,.315),(.05,1.72,.29),(.26,1.5,.27),(.36,1.42,.2)],[.05]*5,8,.4,1),COURO)
t.junta(tubo([(-.34,2.13,.17),(-.3,2.19,-.1),(-.05,1.9,-.31),(.36,1.42,-.2)],[.05]*4,8,.4,1),COURO)
for y,z in((1.62,.29),(1.74,.315),(1.86,.335)):
    t.junta(elips((.02,y,z),(.028,.028,.018),8,5),OURO)
# gola e cachecol
t.junta(toro((0,2.2,.01),.21,.075,20,8,.95),lambda v:LARANJA)
t.junta(toro((0,2.27,0),.16,.055,18,7,.95),0xf0a83c)
t.junta(tubo([(.12,2.2,.2),(.17,2.02,.33),(.19,1.86,.345)],[.075,.06,.035],8,.35,1),LARANJA)
# bolsa, cantil, pergaminho e mochila
t.junta(loft([anel(1.13,.12,.075,.2,.37,10),anel(1.2,.15,.095,.2,.38,10),anel(1.34,.135,.085,.2,.38,10)],sub=1),COURO)
t.junta(loft([anel(1.27,.145,.095,.21,.38,10),anel(1.36,.125,.08,.2,.38,10)],sub=1),COURO2)
t.junta(elips((.38,1.29,.305),(.028,.028,.014),8,5),OURO)
t.junta(elips((-.37,1.22,-.22),(.13,.15,.1),10,8),0x7b8a58);t.junta(tubo([(-.37,1.36,-.22),(-.37,1.45,-.22)],[.04,.035],8),OURO)
t.junta(loft([anel(1.48,.2,.1,-.36,n=14),anel(1.62,.3,.17,-.42,n=14),anel(1.92,.29,.16,-.41,n=14),anel(2.02,.19,.09,-.34,n=14)],sub=1),0x71502f)
t.junta(loft([anel(1.8,.305,.175,-.42,n=14),anel(1.95,.27,.15,-.41,n=14),anel(2.04,.17,.085,-.34,n=14)],sub=1),COURO)
t.junta(tubo([(-.4,2.09,-.45),(.4,2.09,-.45)],[.11,.11],12),0xd8c9a8)
for x in(-.2,.2): t.junta(tubo([(x-.02,2.09,-.45),(x+.02,2.09,-.45)],[.122,.122],12),COURO2)
for x in(-.11,.11): t.junta(elips((x,1.84,-.588),(.028,.04,.012),8,5),OURO)
# ombreiras em camadas
for s in(-1,1):
    for i in range(3):
        c=(s*(.44+i*.055),2.14-i*.075,0)
        t.junta(loft([anel(c[1]-.05,.17-i*.012,.22-i*.015,0,c[0],14),anel(c[1],.15-i*.012,.2-i*.015,0,c[0],14),anel(c[1]+.05,.07,.1,0,c[0]-s*.02,14)],sub=1),
          (lambda y0: (lambda v: OURO if v.y<y0 else (0x8d5c2c if y0>2 else COURO)))(c[1]-.022))
# pernas
def coxa(s):
    p=Parte();p.junta(loft([anel(-.56,.115,.12,n=12),anel(-.42,.125,.13,n=12),anel(-.2,.165,.17,n=12),anel(.02,.2,.2,n=12),anel(.14,.13,.13,n=12)],sub=1),CALCA)
    p.junta(tubo([(s*.165,-.05,.06),(s*.14,-.35,.07)],[.022,.022],6),COURO);return p
def canela(s):
    p=Parte();p.junta(loft([anel(-.2,.105,.11),anel(-.05,.135,.14),anel(.07,.11,.115)],sub=1),CALCA)
    p.junta(loft([anel(-.57,.095,.11,.01),anel(-.45,.115,.125,.01),anel(-.26,.14,.15),anel(-.17,.15,.16),anel(-.13,.165,.175),anel(-.1,.155,.165)],sub=1),
            lambda v: 0x7a5133 if v.y>-.19 else COURO)
    for y in(-.29,-.41): p.junta(toro((0,y,.005),.135 if y>-.35 else .118,.016,18,6,1.07),COURO2);p.junta(elips((s*.02,y,.158 if y>-.35 else .14),(.028,.022,.012),8,5),OURO)
    # bota: cabedal, bico e sola
    p.junta(tubo([(0,-.54,-.075),(0,-.555,.02),(0,-.57,.13),(0,-.59,.225)],[.11,.125,.11,.07],12,.85,1),COURO)
    p.junta(tubo([(0,-.615,-.11),(0,-.615,.03),(0,-.617,.15),(0,-.612,.25)],[.095,.135,.12,.06],12,.33,1),0x241811)
    return p
H['coxaE'],H['coxaD'],H['canelaE'],H['canelaD']=coxa(-1),coxa(1),canela(-1),canela(1)
# braços
def braco(s):
    p=Parte();p.junta(loft([anel(-.5,.095,.095),anel(-.36,.098,.1),anel(-.2,.12,.12),anel(-.02,.14,.14,0,-s*.01),anel(.09,.08,.08,0,-s*.05)],sub=1),VERM)
    p.junta(toro((0,-.27,0),.112,.017,16,6),OURO);return p
def ante(s):
    p=Parte();p.junta(loft([anel(-.1,.098,.1),anel(.03,.1,.105),anel(.07,.075,.08)],sub=1),VERM)
    p.junta(loft([anel(-.4,.07,.075),anel(-.28,.092,.095),anel(-.12,.112,.115),anel(-.08,.118,.122),anel(-.06,.1,.104)],sub=1),lambda v: OURO if v.y>-.1 else COURO)
    for i in range(4): p.junta(toro((0,-.16-i*.06,0),.108-i*.01,.012,16,5),CREME if i%2==0 else COURO2)
    # mão com quatro dedos fechados e polegar, centro em y=-.47
    p.junta(elips((0,-.445,.012),(.075,.085,.07),10,7,1),PELE)
    for i in range(4):
        y=-.415-i*.038
        p.junta(tubo([(s*.06,y,.02),(s*.05,y,.09),(0,y-.004,.115),(-s*.045,y-.006,.09),(-s*.05,y-.006,.045)],[.023,.022,.021,.02,.018],7),PELE)
    p.junta(tubo([(-s*.062,-.415,.01),(-s*.075,-.45,.065),(-s*.035,-.48,.095)],[.032,.027,.02],7,1,1),PELE)
    p.junta(toro((0,-.385,0),.072,.022,14,6),COURO2);return p
H['bracoE'],H['bracoD'],H['anteE'],H['anteD']=braco(-1),braco(1),ante(-1),ante(1)
# cabeça (o grupo da cabeça no jogo tem escala 1,28; centro em y=.38)
h=H['cabeca']=Parte()
h.junta(loft([anel(-.08,.12,.12,n=14),anel(.1,.115,.11,.01,n=14)],sub=1),PELE)
def rosto(y,rx,rz,z): return anel(y,rx,rz,z,n=24)
cab=loft([rosto(.04,.09,.08,.17),rosto(.085,.19,.19,.1),rosto(.17,.3,.31,.055),rosto(.29,.375,.385,.02),rosto(.43,.405,.405,0),rosto(.57,.395,.4,-.015),rosto(.71,.33,.34,-.03),rosto(.8,.19,.2,-.03),rosto(.835,.06,.06,-.03)],sub=1)
def blush(v):
    d=min((v-Vector((s*.22,.25,.34))).length for s in(-1,1))
    return 0xee9f83 if d<.085 else 0xf0b28c if d<.14 else PELE
h.junta(cab,blush)
h.junta(tubo([(0,.385,.385),(0,.31,.41),(0,.278,.43),(0,.26,.41)],[.022,.034,.047,.025],9,1,1),0xeeb08a)
for s in(-1,1):
    x=s*.155
    h.junta(elips((x,.385,.344),(.092,.1,.045),14,10),0xfdfbf5)
    h.junta(elips((x-s*.008,.378,0.383),(.055,.07,.016),12,8),0x2f7f70)
    h.junta(elips((x-s*.008,.378,0.396),(.031,.043,.01),10,7),0x0d1420)
    h.junta(elips((x+.014,.41,0.405),(.017,.019,.006),8,6),0xffffff)
    h.junta(tubo([(x-s*.095,.455,.365),(x,.492,.405),(x+s*.098,.45,.355)],[.01,.019,.01],6,1,1),0x3b2112)
    h.junta(tubo([(x-s*.1,.53,.385),(x,.578,.41),(x+s*.11,.548,.36)],[.012,.027,.01],7,.6,1),CAB)
    # orelhas
    h.junta(elips((s*.405,.335,-.005),(.05,.105,.072),10,8),PELE);h.junta(elips((s*.443,.33,.01),(.016,.062,.042),8,6),0xd9957a)
h.junta(tubo([(-.075,.178,.372),(-.03,.158,.392),(.03,.158,.392),(.075,.182,.37)],[.007,.015,.015,.007],6,.7,1),0x9c4a3c)
for i in range(16):
    s=-1 if i<8 else 1;h.junta(elips((s*(.17+(i%4)*.033),.3-(i%3)*.022,.372-(i%4)*.014),(.0075,.0075,.005),5,4),0xc07a55)
# cabelo: calota e mechas pontudas
h.junta(loft([anel(.5,.425,.33,-.14,n=18),anel(.66,.39,.37,-.085,n=18),anel(.79,.27,.3,-.06,n=18),anel(.875,.08,.1,-.05,n=18)],sub=1),CAB)
h.junta(loft([anel(.16,.27,.19,-.2,n=18),anel(.3,.405,.29,-.165,n=18),anel(.46,.43,.32,-.145,n=18),anel(.6,.405,.34,-.11,n=18),anel(.72,.33,.31,-.075,n=18)],sub=1),CAB)
def mecha(raiz,meio,ponta,r,c): h.junta(tubo([raiz,meio,ponta],[r,r*.72,.004],7,.5,1),c)
for i,(x0,x1,y1) in enumerate([(-.02,-.18,.63),(.04,-.07,.59),(.1,.06,.625),(.14,.19,.58),(.17,.31,.60),(-.06,-.3,.55),(.19,.385,.49),(-.1,-.39,.47)]):
    mecha((x0,.83,.1),((x0+x1)/2,.75,.41),(x1,y1,.405 if abs(x1)<.25 else .33),.085,CAB2 if i%3==0 else CAB)
for s in(-1,1):
    mecha((s*.3,.72,.12),(s*.43,.5,.19),(s*.39,.21,.23),.075,CAB)
    mecha((s*.32,.68,-.08),(s*.47,.45,-.08),(s*.45,.19,-.1),.095,CAB2)
    mecha((s*.22,.66,-.3),(s*.33,.4,-.4),(s*.34,.14,-.34),.11,CAB)
for i in range(5):
    x=-.24+i*.12;mecha((x,.62,-.36),(x*1.15,.38,-.45),(x*1.3,.12+.03*(i%2),-.37),.1,CAB2 if i%2 else CAB)
mecha((0,.84,-.05),(.06,1.0,.0),(.19,1.01,.12),.06,CAB2)
# capuz caído nas costas
h.junta(loft([anel(.02,.27,.15,-.3,n=16),anel(.17,.36,.2,-.37,n=16),anel(.3,.3,.14,-.45,n=16),anel(.34,.1,.06,-.5,n=16)],sub=1),lambda v: 0x1b2747 if v.y>.26 else AZUL)
h.junta(toro((0,.07,-.11),.25,.055,22,7,1.0),AZUL)
# fita com pena presa no cabelo
h.junta(tubo([(.36,.62,-.02),(.47,.82,-.1),(.5,1.0,-.24)],[.009]*3,6),CREME)
for i in range(8):
    f=i/7;c=(.38+f*.13,.68+f*.33,-.03-f*.22)
    h.junta(elips(c,(.02,.07-.03*f,.075-.035*f),7,5),0xd9452f if i>4 else 0xf5efe0)
# pálpebras (piscar)
pl=H['palpebra']=Parte()
for s in(-1,1): pl.junta(elips((s*.155,-.095,.368),(.099,.1,.048),12,8),PELE);pl.junta(tubo([(s*.06,-.185,.38),(s*.155,-.19,.418),(s*.25,-.18,.37)],[.008,.012,.008],6),0x3b2112)
# capa (origem no ombro) e ponta do cachecol
c=H['capa']=Parte()
def meia(y,r,z,amp):
    return [Vector((math.sin(a)*r*(1+amp*math.sin(a*14)),y+(.06*math.sin(a*9) if y<-1.5 else 0),z+math.cos(a)*r*.72*(1+amp*math.sin(a*14)))) for a in [2.05+i*(2.2/20) for i in range(21)]]
c.junta(loft([meia(-1.62,.78,.3,.06),meia(-1.5,.76,.3,.055),meia(-1.47,.755,.298,.054),meia(-1.44,.75,.296,.053),meia(-1.1,.68,.28,.045),meia(-.7,.6,.26,.03),meia(-.32,.5,.22,.015),meia(.02,.36,.19,0)],False,1,.028,True),
  lambda v: OURO if v.y<-1.485 else AZUL)
e=H['estrela']=Parte()
for i in range(8):
    a=i*math.tau/8;r=.16 if i%2==0 else .08
    e.junta(tubo([(0,-.62,-.215),(math.sin(a)*r,-.62+math.cos(a)*r,-.217)],[.03,.003],5,.3),OURO)
for k,v in e.__dict__.items(): pass
n=len(c.V);c.V+=e.V;c.C+=e.C;c.F+=[tuple(i+n for i in f) for f in e.F];del H['estrela']
ce=H['cachecol']=Parte();ce.junta(loft([anel(-.22,.085,.018,n=8),anel(-.12,.1,.022,n=8),anel(.02,.085,.025,n=8)],sub=1),lambda v: 0xc9722a if v.y<-.18 else LARANJA)
offs={'tronco':[(0,0,0)],'coxaE':[(-.25,1.15,0)],'coxaD':[(.25,1.15,0)],'canelaE':[(-.25,.625,0)],'canelaD':[(.25,.625,0)],
 'bracoE':[(-.56,2.02,0)],'bracoD':[(.56,2.02,0)],'anteE':[(-.56,1.545,0)],'anteD':[(.56,1.545,0)],'capa':[(0,2.14,-.33)]}
oclusao({k:H[k] for k in offs},offs)
oclusao({'cabeca':H['cabeca']},{'cabeca':[(0,0,0)]},.22,.4)
exporta(H,'HEROI','src/04b-heroi-dados.js')
