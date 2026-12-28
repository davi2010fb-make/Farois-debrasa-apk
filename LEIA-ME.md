# Como gerar o APK (use um computador)

1. Crie uma conta em github.com e um repositório novo.
2. Extraia este zip e envie tudo para o repositório (Add file > Upload files).
3. Confira se `.github/workflows/apk.yml` foi junto. A pasta `.github` pode estar oculta. Se faltar, use Add file > Create new file, digite esse caminho e cole o conteúdo.
4. Abra a aba Actions > Gerar APK > Run workflow e espere terminar.
5. Entre na execução e baixe `farois-de-brasa-apk`. Dentro está o `app-debug.apk`.
6. Passe para o celular Android, abra o arquivo e permita instalar de fontes desconhecidas.

Se der erro, copie a mensagem da etapa que falhou.
