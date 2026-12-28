import sys;sys.path.insert(0,'blender');from base import *
OUT={}
def pessoa(n,pele,cabelo,roupa,roupa2,calca,sexo='h',chapeu=None,barba=None,idade=0,avental=None,xale=None):
    def pe(k): OUT[n+k]=Parte();return OUT[n+k]
    t=pe('corpo')
    if sexo=='m': t.junta(loft([anel(.35,.52,.45,n=18,amp=.05,k=9),anel(.7,.45,.38,n=18,amp=.04,k=9),anel(1.1,.33,.27,n=18),anel(1.42,.28,.22,n=18),anel(1.75,.38,.27,n=18),anel(2.02,.37,.25,n=18),anel(2.2,.14,.13,n=18)],sub=1),lambda v:roupa2 if v.y<.5 else roupa)
    else: t.junta(loft([anel(.98,.4,.32,n=18),anel(1.25,.35,.27,n=18),anel(1.5,.36,.27,n=18),anel(1.82,.45,.3,n=18),anel(2.04,.44,.27,n=18),anel(2.2,.14,.13,n=18)],sub=1),lambda v:roupa2 if v.y<1.08 else roupa)
    t.junta(loft([anel(1.36,.355 if sexo=='h' else .295,.28 if sexo=='h' else .235,n=18),anel(1.47,.355 if sexo=='h' else .295,.28 if sexo=='h' else .235,n=18)],sub=0),0x5a3a27)
    t.junta(toro((0,2.19,0),.15,.045,16,6),roupa2)
    if avental: t.junta(loft([[Vector((math.sin(a)*r,y,math.cos(a)*r*.86+.04)) for a in [-.85+i*.17 for i in range(11)]] for y,r in((.6,.52),(1.0,.45),(1.4,.33),(1.62,.34))],False,1,.02,True),avental)
    if xale: t.junta(loft([anel(1.72,.5,.34,n=18,amp=.05,k=7),anel(2.0,.44,.3,n=18),anel(2.2,.17,.15,n=18)],False,1),xale)
    if sexo=='h':
        for y in(1.62,1.8,1.98): t.junta(elips((0,y,.31),(.026,.026,.016),6,4),0xe6b04a)
    for s,l in((-1,'E'),(1,'D')):
        p=pe('perna'+l);p.junta(loft([anel(-.98,.1,.11),anel(-.6,.11,.12),anel(-.2,.14,.15),anel(.04,.17,.17)],sub=1),calca if sexo=='h' else pele)
        p.junta(tubo([(0,-1.04,-.09),(0,-1.04,.04),(0,-1.07,.2)],[.11,.13,.08],10,.65,1),0x3d2719)
        b=pe('braco'+l);b.junta(loft([anel(-.55,.085,.085),anel(-.3,.1,.1),anel(-.02,.125,.125,0,-s*.02),anel(.08,.07,.07,0,-s*.05)],sub=1),roupa)
        b.junta(loft([anel(-.88,.06,.065),anel(-.72,.075,.08),anel(-.52,.085,.085)],sub=1),pele);b.junta(toro((0,-.54,0),.09,.028,12,5),roupa2)
        b.junta(elips((0,-.96,.01),(.075,.1,.075),8,6,1),pele);b.junta(elips((-s*.05,-.93,.07),(.03,.055,.03),6,4),pele)
    h=pe('cabeca')
    rosto_real(h,pele,0x4a3020,cabelo,idade>1,sexo=='m')
    inicio=len(h.V)
    INTEIRO[0]=True
    h.junta(loft([anel(.34,.385,.26,-.16,n=16),anel(.52,.41,.34,-.09,n=16),anel(.7,.39,.39,-.05,n=16),anel(.825,.25,.27,-.035,n=16),anel(.885,.07,.07,-.03,n=16)],sub=1),cabelo)
    INTEIRO[0]=False
    for i in range(6):
        x=-.25+i*.1;h.junta(tubo([(x*.6,.8,.08),(x,.72,.3),(x*1.15,.6+.03*abs(i-2.5),.345)],[.075,.055,.005],6,.5,1),cabelo)
    if sexo=='m':
        if idade<0:
            for s in(-1,1): h.junta(tubo([(s*.33,.5,-.15),(s*.48,.3,-.18),(s*.5,.02,-.12)],[.11,.1,.02],8,1,1),cabelo);h.junta(toro((s*.44,.38,-.17),.075,.03,10,5),0xd9452f)
        else: h.junta(elips((0,.72,-.34),(.2,.19,.18),12,8),cabelo);h.junta(toro((0,.72,-.3),.17,.035,14,5,1,'z'),roupa2)
    if barba:
        h.junta(loft([anel(-.12,.05,.04,.27,n=14),anel(.02,.19,.12,.22,n=14),anel(.15,.27,.17,.17,n=14),anel(.24,.3,.14,.09,n=14)],sub=1),barba)
        for s in(-1,1): h.junta(tubo([(0,.25,.39),(s*.11,.23,.385),(s*.2,.27,.32)],[.035,.045,.006],6),barba)
    if chapeu=='palha':
        h.junta(loft([anel(.66,.68,.68,n=20,amp=.03,k=10),anel(.7,.4,.4,n=20),anel(.9,.33,.33,n=20),anel(.98,.18,.18,n=20)],sub=1),0xd9b65a);h.junta(toro((0,.75,0),.385,.04,20,5),0xa8432f)
    if chapeu=='gorro':
        h.junta(loft([anel(.64,.42,.42,-.02,n=18),anel(.82,.38,.38,-.05,n=18),anel(1.0,.23,.23,-.14,n=18),anel(1.1,.08,.08,-.24,n=18)],sub=1),0xe9dfc6);h.junta(toro((0,.66,-.02),.41,.05,20,6),0xbfae8c)
    estica(h,1.07,1.0,.36,.36,desde=inicio)
    estica(OUT[n+'corpo'],1.02,.92,1.1,1.44)
    for l in 'ED': estica(OUT[n+'perna'+l],1.3,.9);estica(OUT[n+'braco'+l],1.15,.86)
    offs={n+'corpo':[(0,0,0)],n+'pernaE':[(-.18,1.44,0)],n+'pernaD':[(.18,1.44,0)],n+'bracoE':[(-.48,2.35,0)],n+'bracoD':[(.48,2.35,0)]}
    oclusao({k:OUT[k] for k in offs},offs,.3,.5,12);oclusao({'c':OUT[n+'cabeca']},{},.12,.22,12,grao=0)
P1=0xf2c29b;P2=0xc98d66;P3=0x8d5a3c
pessoa('nilda',P2,0x2b1a12,0x2f7a6a,0xe6b04a,0x40333c,'m',avental=0xf0e2c4)
pessoa('bento',P1,0xd8d4cc,0x8a6a4a,0x5a3a27,0x3f4658,'h','gorro',0xe4e0d8,avental=0xe9dfc6)
pessoa('lia',P3,0x1c1210,0xe8952f,0xf5efe0,0x40333c,'m',idade=-1)
pessoa('tome',P1,0x8a4a22,0x4f7a3c,0xc9b27a,0x5a4030,'h','palha')
pessoa('cida',P2,0xbcb6ae,0x6a3f72,0xd9cbb0,0x40333c,'m',idade=2,xale=0x9a3a30)
exporta(OUT,'MORADORES','src/04d-moradores-dados.js',4096)
