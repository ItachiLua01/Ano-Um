# Ano Um: Apocalipse RPG (Ficha + Compêndio Android APK)

Aplicação mobile (Android) e web contendo a **Ficha Interativa v0.9.2** e o **Livro de Regras v0.8** do sistema *Ano Um: Apocalipse* (criado por Mob Kenobi).

## Como gerar o APK pelo GitHub Actions

1. Crie um repositório no GitHub (recomendado deixar como **Privado**, pois o livro proíbe distribuição comercial).
2. Extraia todos os arquivos deste ZIP na raiz do repositório (certifique-se de que a pasta oculta `.github/workflows/build-apk.yml` foi enviada junto) e faça o `git push` para a branch `main`.
3. No GitHub, acesse a aba **Actions**, clique na execução **Build Android APK** e aguarde a conclusão (~3 minutos).
4. Role até o final da página na seção **Artifacts** e baixe o arquivo `AnoUm-Apocalipse-APK.zip`. Extraia e instale o `app-debug.apk` no seu Android.
