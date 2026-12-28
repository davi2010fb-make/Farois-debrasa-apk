# junta src/ em um único jogo.html (serve para o navegador e para o APK)
import glob,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
js=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('src/*.js')))
html=open('src/pagina.html',encoding='utf-8').read().replace('/*JOGO*/',js)
open('jogo.html','w',encoding='utf-8').write(html)
print('jogo.html montado:',len(html),'caracteres')
