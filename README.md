# QR Code Scanner to export

📱 **Demo:** https://marrudalab.github.io/QR-Code-Scanner-to-export/

Um scanner de QR Code que roda direto no navegador (sem app, sem instalação). Leia os códigos pela câmera do celular ou do computador, acompanhe as capturas em tempo real e baixe tudo em `.txt` ou `.csv`.

## Funcionalidades

- Leitura de QR Code pela câmera, com alternância entre câmera **frontal** e **traseira**
- Lista das capturas em tempo real, numeradas
- Exportação em **TXT** (uma leitura por linha) ou **CSV** (índice + código)
- Interface mobile-first, pensada para uso com uma mão no celular

## Tecnologias

- HTML, CSS e JavaScript puros (sem build, sem framework)
- [`html5-qrcode`](https://github.com/mebjas/html5-qrcode) para acesso à câmera e decodificação do QR Code
- Fontes IBM Plex Sans / IBM Plex Mono (Google Fonts)

## Como rodar localmente

A câmera só funciona em **HTTPS** ou em `localhost` (restrição do próprio navegador), então não abra o `index.html` direto com duplo clique — sirva por um servidor local:

```bash
# Python
python3 -m http.server 8080

# ou Node
npx serve .
```

Depois acesse `http://localhost:8080` e permita o acesso à câmera quando o navegador pedir.

## Deploy

O projeto já está publicado via **GitHub Pages** em https://marrudalab.github.io/QR-Code-Scanner-to-export/, que serve em HTTPS automaticamente — a câmera funciona sem configuração extra.

## Histórico

- O projeto usava originalmente a biblioteca `Instascan`, carregada via `rawgit.com` — serviço desativado desde 2019, o que fazia a câmera nunca aparecer. Foi substituído pela `html5-qrcode`, ativa e servida via jsDelivr.
- A interface foi redesenhada para um layout minimalista mobile-first: visor de câmera com cantos de mira, lista de capturas em estilo "log" monoespaçado, e barra de download fixa na parte inferior da tela.
