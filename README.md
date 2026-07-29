# AGV Móveis Industriais — site pronto para GitHub

Site institucional responsivo da AGV Móveis Industriais, com catálogo, galeria,
processo de fabricação, regiões atendidas e formulário que envia o orçamento
diretamente para o WhatsApp.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todo o conteúdo desta pasta, incluindo a pasta `assets`.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main`, pasta `/ (root)` e confirme em **Save**.

O site usa somente caminhos relativos, portanto funciona também quando o
repositório é publicado em `usuario.github.io/nome-do-repositorio`.

## Abrir no computador com Python

Tenha o Python 3 instalado e execute:

```bash
python server.py
```

Depois acesse `http://localhost:8000` no navegador.

Não é necessário instalar bibliotecas: o servidor usa apenas o Python padrão.
