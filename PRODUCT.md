# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Clientes de serviço de pintura que chegam pelo celular, querem confiar no pintor e pedir orçamento rápido pelo WhatsApp:

- Moradores de casas e apartamentos que vão pintar, reformar ou preparar o imóvel para mudança.
- Comércios e empresas: lojas, escritórios e galpões.
- Obras novas: construtoras e donos de casa em construção.
- Condomínios e prédios: fachadas, áreas comuns e garagens.

## Product Purpose

Site de uma página do Mestre das Tintas, empresa de pintura residencial e comercial. Existe para transformar a visita em pedido de orçamento pelo WhatsApp. Sucesso é a mensagem de orçamento chegando no WhatsApp do Mestre.

## Positioning

O cliente escolhe o Mestre por quatro motivos confirmados pelo dono: capricho no acabamento, obra limpa e organizada (móveis e piso protegidos, ambiente entregue limpo), prazo cumprido e preço justo com orçamento claro. Nenhum mecanismo exclusivo além desses foi confirmado.

## Operating Context

- O site foi feito por um desenvolvedor e vendido ao dono do Mestre das Tintas.
- O visitante usa principalmente o celular, muitas vezes com uma mão só.
- O contato acontece pelo WhatsApp (mensagens prontas) e por ligação.

## Capabilities and Constraints

- Página única estática (HTML, CSS e JavaScript, com GSAP 3.12.5 via cdnjs), feita primeiro para celular.
- Publicada na Vercel (time Rangel LTDA). Cada push na branch `main` do GitHub `Rangel202/mestre-das-tintas` publica sozinho.
- Todos os botões de WhatsApp saem de `CONFIG.whatsapp` em `js/main.js`, com mensagem pronta por contexto (serviço escolhido, cor do simulador).
- Seções atuais: abertura com o M da logo, hero com rolo pintando a foto, antes e depois arrastável, serviços em carrossel, simulador de cores, por que o Mestre, como funciona, galeria de obras em pilha, depoimentos, perguntas frequentes e contato, mais a barra fixa de WhatsApp e ligação.
- Serviços no site: pintura residencial, fachadas e áreas externas, texturas, massa corrida e reparos, pintura comercial e predial, madeira e verniz.
- A calculadora de tinta foi removida a pedido do cliente em outubro de 2026. Não reintroduzir.
- O site tem `noindex` enquanto houver dados de exemplo.
- Ainda indefinido: cidade e região atendidas, horário de atendimento, telefone, Instagram, e-mail, CNPJ, formas de pagamento, prazo da garantia, anos de experiência e número de obras.

## Brand Commitments

- Nome: Mestre das Tintas.
- Logo: "M" com rolo de pintura. Vetor em `assets/brand/mestre-icone.svg`, original em `assets/brand/logo-original.webp`.
- Cores da logo: azul `#007CFF`, navy `#011C30` e branco.
- Idioma: português do Brasil, tom direto e próximo ("a gente").
- O visual atual do site foi aprovado. Em outubro de 2026 um redesenho foi testado e recusado pelo usuário ("tava melhor antes"). Refinamentos preservam o visual atual.

## Evidence on Hand

- Fotos reais de serviços em `assets/obras/`, cada uma em `-lg.jpg` (1080 px) e `-sm.jpg` (640 px): fachada de tijolinho com pintor na escada, fachada com andaime, garagem coberta, peitoril envernizado, galpão comercial, sala de apartamento, corredor, quarto, sacada, teto de banheiro, casa em obra com escada e parede com massa.
- Par antes e depois de um teto com mofo (`teto-antes`, `teto-depois`), confirmado como o mesmo serviço.
- Existem, mas ainda não foram enviados para o site: o número real de WhatsApp e avaliações reais de clientes.
- Não inventar nem apresentar como real:
  - Os depoimentos atuais do site são exemplos e estão marcados como "Depoimentos de exemplo".
  - Os números "+500 obras" e "10+ anos" são exemplos.
  - Telefone `(00) 00000-0000`, WhatsApp `5500000000000`, CNPJ e região são provisórios.
  - O card "Texturas" usa foto de banco de imagem (Unsplash), não é obra própria.

## Product Principles

1. Toda seção leva ao orçamento pelo WhatsApp, com a mensagem já pronta.
2. Prova antes de promessa: fotos reais valem mais que frases, e nada é inventado como depoimento, número ou obra.
3. Celular primeiro: a decisão acontece no telefone.
4. Mostrar os quatro motivos de escolha: acabamento caprichado, obra limpa, prazo cumprido e preço justo.
