# Mestre das Tintas — site

Site de uma página, feito primeiro para celular, com animações (GSAP) e foco em levar o visitante ao WhatsApp.

## Estrutura

```
index.html            → site principal: todo o conteúdo (textos, seções, fotos)
css/style.css         → visual (cores e fontes no topo do arquivo)
js/main.js            → interações e animações + CONFIG (número do WhatsApp)
js/rastreamento.js    → códigos do Google Analytics e do Google Ads
assets/obras/         → fotos reais dos serviços
assets/brand/         → logo vetorial (mestre-icone.svg), favicon e logo original
site.webmanifest      → ícone/nome quando salvo na tela inicial do celular
v1/                   → versão anterior do site (fundo azul-marinho), guardada em /v1/
v2/                   → só redireciona o endereço antigo /v2/ para a página inicial
.claude/              → só para pré-visualizar no computador (não precisa subir)
```

## Antes de divulgar — o que trocar

Procure por **EDITAR** no `index.html` e no `js/main.js`.

| Onde | O quê |
|---|---|
| `js/main.js` → `CONFIG.whatsapp` | Número do WhatsApp com DDI+DDD, só dígitos (ex.: `5511987654321`). Atualiza todos os botões de uma vez. |
| `index.html` → `tel:+5500000000000` | Telefone para ligação (menu, contato final e barra fixa). |
| `index.html` → rodapé e menu | Instagram, e-mail, CNPJ, `(00) 00000-0000`. |
| `index.html` → contato final e "Dúvidas" | Horário, cidade/região, formas de pagamento. |
| `index.html` → "Depoimentos" | **São exemplos.** Troque por avaliações reais de clientes (Google/WhatsApp). Depoimento inventado é propaganda enganosa. |
| `assets/obras/` | Fotos reais. Cada foto tem `-lg.jpg` (1080 px) e `-sm.jpg` (640 px, para celular). O serviço "Texturas" ainda usa foto do Unsplash, marcada como ilustrativa. |
| `index.html` → `<head>` | O bloco `application/ld+json` (SEO local no Google) e a linha `noindex`, que deve ser apagada quando os dados reais estiverem no site. |
| `css/style.css` → `--accent` | Cor principal do site (hoje o azul da logo, `#007CFF`). |

## Como publicar

O site está no ar em **https://mestre-das-tintas-mu.vercel.app** (Vercel, time Rangel LTDA).

O repositório [github.com/Rangel202/mestre-das-tintas](https://github.com/Rangel202/mestre-das-tintas) está ligado ao Vercel:
**todo commit enviado para a branch `main` publica o site sozinho** em cerca de 1 minuto.

```bash
git add -A
git commit -m "Troca WhatsApp e fotos reais"
git push
```

Para usar um domínio próprio (ex.: `mestredastintas.com.br`): painel do Vercel → projeto `mestre-das-tintas` → Settings → Domains.

Outras opções, se um dia precisar trocar de hospedagem:
- **Netlify:** [app.netlify.com/drop](https://app.netlify.com/drop) → arraste a pasta inteira.
- **Hospedagem comum (Hostinger, HostGator…):** envie `index.html`, `css/`, `js/`, `assets/`, `v1/`, `v2/` e `site.webmanifest` para a pasta `public_html`.

## Recursos do site

- Abertura rápida com o M da logo na cor do site.
- Título com a palavra que troca sozinha (sua casa, seu apê, sua fachada, sua loja, seu prédio), cada uma com uma cor de tinta, e um leque de fotos reais.
- Frase que vai sendo "pintada" conforme a rolagem e faixa de serviços que acelera com a rolagem.
- Antes e depois arrastável.
- Serviços em cartões que se empilham, cada um com mensagem pronta no WhatsApp.
- **Pinte o site:** o visitante escolhe uma cor e a página inteira é repintada a partir do toque; a sala do exemplo muda junto e o botão envia a cor escolhida. O site lembra a escolha.
- Galeria de obras: no celular, arrasta para o lado; no computador, anda para o lado enquanto a pessoa rola. Toque na foto para ver grande.
- Passo a passo com linha que se preenche, depoimentos em faixa, perguntas frequentes, "Bora pintar?" letra por letra.
- Barra fixa de WhatsApp e ligação no celular; no computador, rolagem suave, cursor na cor do site e botões que acompanham o mouse.
- Respeita "reduzir movimento" do sistema e funciona sem as animações se o GSAP não carregar.

## Google Analytics e anúncios

- Os códigos do Google (Analytics e Google Ads) ficam em `js/rastreamento.js`. Vazio, nada do Google é carregado.
- Cada clique em botão de WhatsApp ou de ligação vira o evento `generate_lead` no Google Analytics.
- O passo a passo das contas e da campanha está em `ANUNCIOS-GOOGLE.md`.
