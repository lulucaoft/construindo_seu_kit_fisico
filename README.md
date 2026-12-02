# Construindo seu Kit Físico

Extensão do projeto Construindo seu Projeto, usando a mesma direção visual:
- papel `#F3F0E8`, tinta `#11110F`, papel escuro `#E4DFD2`
- vermelho `#B23A2C`, azul `#2C4AA8`, amarelo `#C9A227`
- Inter + Fira Code
- textura de papel, header com Cacá, marquee, faixa tricolor, numeração editorial e navegação fixa

## Publicar no GitHub Pages
Envie `index.html`, `style.css` e `script.js` para a raiz de um novo repositório. Em Settings → Pages, selecione a branch `main` e a pasta `/root`.

A mascote e o favicon são carregados do repositório original via URL raw do GitHub. Para deixar o projeto totalmente independente, copie também `Caca.png` e `Caca.ico` para a pasta e ajuste os caminhos no HTML.

## Privacidade
O formulário não usa backend, não envia dados automaticamente e não grava respostas em localStorage. As respostas permanecem em memória enquanto a página está aberta. Ao clicar em abrir WhatsApp, os dados são colocados numa mensagem pré-preenchida; a pessoa ainda precisa confirmar o envio no WhatsApp. Não prometa segurança absoluta: o tratamento da mensagem depois de aberta depende do WhatsApp e das configurações do usuário.
