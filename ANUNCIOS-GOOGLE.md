# Mestre das Tintas — Google Analytics, tag do Google e anúncios

Guia para colocar o site no Google Analytics e rodar anúncios pagos no Google (Google Ads), com o objetivo de trazer pedidos de orçamento pelo WhatsApp.

Este arquivo não vai para o site publicado.

---

## 1. Antes de pagar qualquer anúncio

Anúncio pago manda gente para o site. Se o site ainda tiver dados de exemplo, o dinheiro vai embora. Antes de ligar a campanha:

- [x] **WhatsApp real** no site: (51) 98564-1249, em `js/main.js` (`CONFIG.whatsapp`).
- [x] **Telefone real** nos links de ligação e no rodapé: o mesmo número. E-mail: mestredastintass@gmail.com.
- [ ] Definir a **cidade e a região atendida** (aparece no site e é usada para mirar o anúncio).
- [ ] Trocar os **depoimentos de exemplo** por avaliações reais, ou tirar a seção. O Google pode reprovar anúncio que leva para página com depoimento inventado.
- [x] Site principal escolhido: a versão nova (a anterior fica em `/v1/`).
- [ ] Testar no celular: tocar em "Pedir orçamento" tem que abrir o WhatsApp certo.

## 2. Contas (no nome do dono do Mestre das Tintas)

As contas devem ficar **no nome do dono**, não no seu: o Google Ads cobra no cartão e no CPF ou CNPJ dele. Depois ele adiciona você como administrador para cuidar das campanhas.

1. **Gmail**: criar em accounts.google.com, de preferência no celular do dono (o Google pede número de telefone e código por SMS).
   Sugestões de endereço (ver se estão livres): `mestredastintas.oficial@gmail.com`, `contato.mestredastintas@gmail.com`, `mestredastintas.orcamento@gmail.com`.
2. **Perfil da Empresa no Google** (antigo Google Meu Negócio), em business.google.com. É grátis e coloca o Mestre no Google Maps. Para pintor, é o que mais traz cliente da região.
3. **Google Analytics 4**, em analytics.google.com:
   - Criar conta "Mestre das Tintas" e propriedade "Site Mestre das Tintas", fuso de Brasília, moeda Real.
   - Criar um fluxo de dados da Web com o endereço do site.
   - Copiar o **ID da métrica** (começa com `G-`).
4. **Google Ads**, em ads.google.com:
   - Na primeira tela, escolher **"Mudar para o modo especialista"** e **"Criar uma conta sem uma campanha"**. Assim a campanha é montada com calma, do jeito abaixo.
   - Preencher os dados de pagamento (feito pelo dono).
   - Em Ferramentas > Contas vinculadas, **vincular o Google Analytics**.

## 3. Colocar os códigos no site

O site já está pronto para isso. Abra `js/rastreamento.js` e preencha:

```js
window.RASTREIO = {
  analytics: 'G-XXXXXXXXXX',     // ID da métrica do Google Analytics
  ads: 'AW-XXXXXXXXX',           // ID da conta do Google Ads (tag do Google)
  conversaoWhatsApp: 'XXXXXXXX', // rótulo da conversão "Clique no WhatsApp"
  conversaoLigacao: 'XXXXXXXX'   // rótulo da conversão "Clique para ligar"
};
```

Depois é só publicar (push no GitHub). O arquivo vale para a página principal e para a versão anterior em `/v1/`.

O que o site já mede sozinho:

- Visitas e páginas vistas (Google Analytics).
- Evento **`generate_lead`** em todo clique de WhatsApp (`method: whatsapp`) e de ligação (`method: ligacao`), com o texto do botão e a seção em que foi clicado.

No Google Analytics, em Administrador > Eventos, marque `generate_lead` como **evento principal** (evento-chave).

### Conversões no Google Ads

Em Metas > Conversões > Nova ação de conversão > Site:

1. "Clique no WhatsApp", categoria **Contato**, valor fixo opcional, contagem **Uma**.
2. "Clique para ligar", categoria **Contato**, contagem **Uma**.

Ao final, o Google mostra o ID `AW-...` e um **rótulo** para cada conversão. Copie para o `rastreamento.js`.

(Outra opção: importar o evento `generate_lead` do Google Analytics em vez de criar as duas conversões. Use um jeito ou o outro, não os dois, para não contar em dobro.)

## 4. A campanha

**Tipo:** Rede de Pesquisa (o anúncio aparece quando a pessoa procura no Google).

**Configurações:**

- **Redes:** só Pesquisa Google. Desmarcar "Parceiros de pesquisa" e "Rede de Display".
- **Locais:** a cidade do Mestre e um raio de alguns km. Em "Opções de local", escolher **"Presença: pessoas que estão ou costumam estar nos seus locais"**.
- **Idioma:** português.
- **Horário:** dias e horas em que alguém responde o WhatsApp (o site diz seg a sáb, 7h às 18h).
- **Orçamento:** valor diário que o dono quiser gastar. A decisão é dele. Começar baixo nas primeiras semanas e aumentar só se os contatos chegarem.
- **Lances:** começar com "Maximizar cliques" e um limite de custo por clique. Depois de umas 15 a 30 conversões, trocar para "Maximizar conversões".

### Grupos de anúncios e palavras-chave

Use correspondência de frase (entre aspas) e exata [entre colchetes]. Troque `[cidade]` pelo nome da cidade.

**Pintura residencial**
- "pintor residencial"
- "pintor de apartamento"
- "pintor de casa"
- "pintor perto de mim"
- "contratar pintor"
- "orçamento de pintura"
- "pintor em [cidade]"
- [pintor [cidade]]

**Fachadas e áreas externas**
- "pintura de fachada"
- "pintor de fachada"
- "pintura de muro"
- "pintura externa de casa"

**Comercial e predial**
- "pintura de condomínio"
- "pintura predial"
- "pintura comercial"
- "pintura de galpão"
- "pintor para loja"

**Texturas e reparos**
- "aplicação de textura"
- "pintor de grafiato"
- "massa corrida e pintura"
- "pintor de textura"

### Palavras-chave negativas (para não pagar clique inútil)

curso, cursos, vaga, vagas, emprego, trabalhe conosco, salário, como pintar, tutorial, passo a passo, faça você mesmo, loja de tintas, comprar tinta, tinta spray, automotiva, carro, moto, unha, quadro, tela, desenho, pintura facial, pintura artística, pdf, download, imagem, png

### Anúncio (anúncio responsivo de pesquisa)

**Títulos** (até 30 caracteres cada):

1. Pintor Residencial e Comercial
2. Orçamento Grátis no WhatsApp
3. Mestre das Tintas
4. Obra Limpa e Prazo Cumprido
5. Acabamento Caprichado
6. Pintura de Apartamento
7. Pintura de Casas e Fachadas
8. Preço Justo e Sem Surpresa
9. Móveis e Piso Protegidos
10. Pintor em [Cidade]
11. Pintura Comercial e Predial
12. Texturas e Massa Corrida
13. Peça Seu Orçamento Agora
14. Veja Fotos de Obras Reais
15. Chame no WhatsApp

**Descrições** (até 90 caracteres cada):

1. Pintura residencial e comercial com obra limpa, prazo cumprido e preço justo. Chame já!
2. Protegemos móveis e piso, preparamos a parede e entregamos o ambiente limpo.
3. Orçamento grátis e sem compromisso. Mande fotos pelo WhatsApp e receba a proposta.
4. Casas, apartamentos, fachadas, lojas e condomínios. Veja nossas obras no site.

**URL final:** o endereço do site.

**Recursos do anúncio (extensões):**

- **Sitelinks:** Antes e depois (`#antes-depois`), Serviços (`#servicos`), Obras (`#obras`), Dúvidas (`#duvidas`).
- **Frases de destaque:** Orçamento Grátis · Obra Limpa · Prazo Cumprido · Preço Justo.
- **Chamada:** (51) 98564-1249.
- **Mensagem (WhatsApp):** (51) 98564-1249, se a conta oferecer essa opção.
- **Local:** vincular o Perfil da Empresa no Google.

## 5. O que acompanhar

- Primeiros dias: se o anúncio foi aprovado e se está aparecendo (impressões).
- Toda semana: termos de pesquisa (o que as pessoas digitaram). O que não tem a ver vira palavra negativa.
- Conversões (cliques no WhatsApp e na ligação) e quanto custou cada uma.
- No WhatsApp: quantas conversas viraram orçamento e obra fechada. Esse é o número que diz se vale a pena.
