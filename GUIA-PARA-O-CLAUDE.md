# Guia do projeto gldev.com.br (para o Claude do George)

Este arquivo apresenta o projeto a um assistente de IA (Claude) que vai fazer as
atualizações do site do George Lucas. Coloque-o na raiz do repositório com o nome
`CLAUDE.md` (ou cole o conteúdo no início da conversa) e peça as mudanças em português.

> **Regra de ouro: senhas NÃO ficam neste arquivo nem no repositório.**
> O repositório é público/compartilhável e este arquivo vai para dentro de uma IA.
> Senhas, códigos de verificação e tokens ficam num gerenciador de senhas
> (Bitwarden, 1Password etc.). Abaixo está a lista de **acessos** e **quem é o dono**;
> o George guarda os logins, e o Claude nunca precisa deles (veja a seção 9).

---

## 1. O que é o projeto

Portfólio profissional de **George Lucas da Silva Leite**, Analista e Engenheiro de Dados.
Endereço oficial: **https://gldev.com.br** (o `www` redireciona para o endereço sem www).

- Site estático (sem servidor, sem banco de dados), publicado automaticamente.
- Todo o conteúdo (textos, projetos, habilidades, artigos) fica em arquivos simples,
  pensados para serem editados sem mexer no design.
- Idioma do site e das conversas: **português do Brasil**.

## 2. Tecnologias

React 19, TypeScript, Vite, framer-motion (animações), react-router-dom,
lucide-react (ícones), CSS Modules. Fontes: Inter, Space Grotesk e JetBrains Mono.
Pastas e nomes de variáveis são em português de propósito.

## 3. Mapa do repositório

```
├── docs/            Guias: COMO-EDITAR.md, PUBLICACAO.md, DESIGN.md e imagens do README
├── plugins/         Gera, no build, as páginas com prévia de cada projeto/artigo e o sitemap.xml
├── scripts/         Gerador das imagens de prévia dos links (npm run imagens)
├── public/          Arquivos servidos como estão (imagens, PDF do currículo, og/, robots.txt)
│   ├── projetos/<slug>/   imagens e arquivos de código de cada projeto
│   ├── artigos/<slug>/    imagens de cada artigo (criar a pasta ao publicar o primeiro)
│   ├── og/                imagens de prévia (LinkedIn, WhatsApp…)
│   ├── perfil/            fotos
│   └── documentos/        currículo em PDF
└── src/
    ├── conteudo/    ✏️ TEXTOS DO SITE: onde quase tudo se edita
    ├── tipos/       formato de cada informação
    ├── paginas/     inicial, projeto, artigo, "não encontrada"
    ├── secoes/      blocos da página inicial (Abertura, Sobre, Habilidades, Projetos, Experiência, Formação, Artigos, Contato)
    ├── componentes/ peças reutilizáveis
    ├── ganchos/, utilitarios/, estilos/
    └── App.tsx      rotas
```

Leia **`docs/COMO-EDITAR.md`** antes de qualquer edição de conteúdo: ele explica cada campo.

## 4. O que editar para cada tarefa

| Tarefa | Arquivo |
| --- | --- |
| Nome, cargo, resumo, números, contato, currículo, foto | `src/conteudo/perfil.ts` |
| Endereço, título e descrição para o Google | `src/conteudo/site.ts` |
| Adicionar ou editar projeto | `src/conteudo/projetos.ts` + imagens em `public/projetos/<slug>/` |
| Habilidades | `src/conteudo/habilidades.ts` |
| Experiência profissional | `src/conteudo/experiencias.ts` |
| Formação e certificações (PL-300 em destaque) | `src/conteudo/formacao.ts` |
| **Publicar artigo** | novo arquivo `.md` em `src/conteudo/artigos/` (modelo: `_modelo.md`) + imagens em `public/artigos/<slug>/` |
| Trocar o currículo | substituir `public/documentos/curriculo-george-lucas.pdf` |
| Cores | `src/estilos/tokens.css` |

### Novo projeto (resumo)
Copie um bloco de `projetos.ts`, troque os textos e coloque as imagens em
`public/projetos/<slug>/` (converta para `.webp`). O primeiro da lista aparece primeiro no site.
Formas de visualizar (cada uma vira uma aba): `powerbi`, `site`, `video`, `galeria`, `codigo`,
`simulacao`, `fluxo`. Projetos com aba `powerbi` ou `site` entram sozinhos no filtro
"Painel ao vivo". Em `powerbi`, `urlCelular` define a versão vertical usada em telas pequenas.
Depois de adicionar um projeto, gere a imagem de prévia: `npm run imagens`
(precisa do Chromium do Playwright) e confira se só o arquivo novo mudou.

### Novo artigo (resumo)
```
---
titulo: Título do artigo
data: 2026-12-20
resumo: Duas linhas para a lista.
tags: dbt, Power BI
capa: /artigos/meu-artigo/capa.webp   (opcional)
---
Texto em Markdown...
```
O nome do arquivo vira o endereço (`meu-artigo.md` → `/artigos/meu-artigo`). A lista na
seção Artigos, a página, a prévia e o sitemap se montam sozinhos.

## 5. Como rodar e testar

Precisa do Node.js 20+.

```bash
npm install
npm run dev        # site local em http://localhost:5173
npm run build      # confere o código (TypeScript) e gera dist/
npm run preview    # mostra a versão final gerada
```

**Antes de publicar, sempre rode `npm run build`.** Se der erro, não publique.
Confira também o site no navegador, no computador e em tela de celular (~390 px).

## 6. Como publicar (fluxo com Pull Request)

A `main` é publicada automaticamente na Vercel. O fluxo seguro é:

1. Criar uma branch (`git checkout -b atualiza-<assunto>`).
2. Fazer as mudanças e rodar `npm run build`.
3. Commit e push da branch.
4. Abrir um **Pull Request** no GitHub. A Vercel cria uma **prévia** do site e comenta no PR com o link.
5. O George abre a prévia, confere e **ele mesmo mescla** (Merge) o PR.
6. Em poucos minutos o site novo está no ar.

O Claude **não deve** mesclar nem enviar direto para a `main` sem o George pedir.

## 7. Infraestrutura (sem senhas)

| Item | Detalhe | Dono / onde ficam os acessos |
| --- | --- | --- |
| Código | GitHub: repositório `offryan/GLdev-portifolio` | Ryan (dono atual). O George (`glucas290`) já é **colaborador** do repositório (repositório público). Opcional: transferir a propriedade para ele |
| Hospedagem | Vercel, projeto `gldev` (conta/time `offryans-projects`), publica a `main` sozinha | Ryan (dono atual). **Pendente:** convidar o George para o time ou transferir o projeto |
| Domínio | `gldev.com.br`, registrado no Registro.br | Conta do Registro.br de quem comprou o domínio |
| DNS | Registros no Registro.br apontando para a Vercel (A do apex; CNAME do `www`) | Registro.br |
| E-mail de contato | g.lucasdsl@gmail.com | George |
| GitHub do George | https://github.com/glucas290 (projetos ligados: `energia-sin-pipeline`, `radar-inflacao`, `GLdev`) | George |
| Painéis | Power BI "Publicar na Web" (KPI Diário; Radar da Inflação) e GitHub Pages (Setor Elétrico) | George |

Detalhes de domínio/DNS/certificado: `docs/PUBLICACAO.md`.

**Passagem de responsabilidade (checklist para o Ryan e o George):**
- [x] George é colaborador do repositório no GitHub (permissão de escrita confirmada) — opcional: transferir a propriedade para ele
- [ ] George entra no time da Vercel (ou o projeto é transferido para a conta dele)
- [x] Domínio `gldev.com.br` na conta do Registro.br do George (ele tem o acesso)
- [ ] George ativa verificação em duas etapas no GitHub, Vercel e Registro.br
- [ ] Confirmar que o **`www.gldev.com.br`** tem certificado HTTPS válido (era um ponto pendente)
- [ ] Opcional: preencher o link público da credencial PL-300 em `formacao.ts` (`link`)

## 8. Cuidados e decisões do projeto

- **Dados de empresas:** os projetos usam bases fictícias/anonimizadas. Nunca publique dados reais de empregadores, clientes, credenciais ou endereços internos.
- **Informações pessoais:** o PDF do currículo contém telefone e e-mail. Só troque o arquivo quando o George mandar uma versão nova.
- **Design:** não mudar o layout nem a identidade visual sem pedido (referência em `docs/DESIGN.md`).
- **Acessibilidade:** manter textos alternativos, foco visível, contraste e navegação por teclado.
- **Qualquer texto novo** deve estar em português do Brasil, com tom profissional.
- **Imagens:** converter para `.webp`, em tamanho razoável; imagem de capa de projeto em 16:9.
- **Não colocar** chaves, tokens ou senhas em nenhum arquivo, nem em mensagens de commit.

## 9. Sobre senhas e acessos (para o Claude)

- O Claude **não precisa** de senhas da Vercel, do Registro.br ou do GitHub para atualizar o site: ele edita arquivos, roda o build e abre o PR; quem mescla é o George.
- Se alguma tarefa exigir um acesso novo (por exemplo, mexer no DNS), o Claude deve **explicar o passo a passo para o George fazer** no painel do serviço, e não pedir a senha.
- Se o George colar uma senha ou token na conversa por engano, o Claude deve avisá-lo para trocá-la.

## 10. Como pedir mudanças (exemplos para o George)

- "Adicione o projeto X. Os arquivos estão aqui (anexos). Siga o `docs/COMO-EDITAR.md`."
- "Publique o artigo em anexo (`.md` e imagens) na seção Artigos."
- "Atualize meu cargo e o resumo do Sobre mim para: …"
- "Troque o currículo pelo PDF em anexo."
- "Adicione a experiência na empresa Y (cargo, período e conquistas)."
- Sempre termine com: "Rode o build, abra o PR e me mande o link da prévia."

---

## 11. Migração: o George assume o site (fork + Vercel dele, sem custo)

Objetivo: o site passa a rodar na **conta gratuita (Hobby) da Vercel do George**, ligada ao
**fork** dele do repositório. O projeto antigo na Vercel do Ryan é desligado. Nada disso custa.

**Sobre "chaves":** este site **não usa nenhuma chave, token ou variável de ambiente**
(é estático: não há `.env`, nem API própria). Não existe segredo para copiar. O que se
reconfigura são apenas a ligação Vercel ↔ GitHub e o domínio/DNS, descritos abaixo. As
únicas informações que parecem "chaves" são os registros de DNS, que não são secretos.

### Dados que o Claude precisa (todos públicos)

| Item | Valor |
| --- | --- |
| Repositório original | `offryan/GLdev-portifolio` (público) |
| Domínio principal | `gldev.com.br` (sem www) |
| Domínio secundário | `www.gldev.com.br` → redireciona para `gldev.com.br` |
| Build command | `npm run build` (a Vercel detecta o Vite sozinha) |
| Pasta de saída | `dist` |
| Node.js | 20 ou mais recente |
| Variáveis de ambiente | nenhuma |
| DNS do apex | registro **A** `gldev.com.br` → `216.198.79.1` |
| DNS do www | registro **CNAME** `www` → `cname.vercel-dns.com` (ou o valor que a Vercel mostrar na tela de Domains) |
| Verificação | registro **TXT** `_vercel` com o valor que a Vercel gerar **no projeto novo** (os valores do projeto antigo não servem) |

### Como executar: o Claude faz os passos no navegador

Se o Claude do George tiver navegador (o navegador integrado do app desktop ou a extensão
**Claude in Chrome**), ele deve **executar os passos abaixo sozinho nos painéis**, em vez de
só explicar. Divisão de trabalho:

- **O George** abre o navegador, **faz o login** (GitHub, Vercel, Registro.br, com senha e
  verificação em duas etapas) e resolve captchas. A senha é digitada por ele, nunca passada ao Claude.
- **O Claude** faz o resto: fork, importar o projeto, adicionar domínios, criar registros DNS, conferir os resultados.
- **Antes de ações que não se desfazem** (remover domínio, apagar projeto, trocar DNS, transferir repositório),
  o Claude descreve o que vai fazer e **espera o OK do George**.
- A parte do Ryan (remover o domínio e apagar o projeto antigo na Vercel dele) só ele pode fazer, logado na conta dele.
- Se o navegador não estiver disponível, o Claude guia o George passo a passo, como na lista abaixo.

### Passo a passo

1. **Fork:** no GitHub, abrir `offryan/GLdev-portifolio` → **Fork** → criar na conta `glucas290`.
   Clonar o fork. Daqui em diante, o fork é o repositório "de verdade" (branches e PRs dentro dele).
2. **Vercel nova:** entrar em vercel.com com o GitHub `glucas290` (plano Hobby). **Add New → Project**,
   escolher o fork, **Deploy**. Conferir o site no endereço `*.vercel.app`.
3. **Domínio (parte sensível, fazer em horário calmo):**
   1. Ryan remove `gldev.com.br` e `www.gldev.com.br` em **Settings → Domains** do projeto antigo.
   2. George adiciona os dois domínios no projeto novo (**Settings → Domains**); deixar o `www`
      redirecionando para `gldev.com.br`.
   3. Se a Vercel pedir um registro TXT `_vercel`, o George o cria no **Registro.br** (Painel → domínio → DNS).
      Os registros A e CNAME já existem e não mudam.
   4. Esperar o certificado HTTPS (alguns minutos, às vezes mais para o `www`).
4. **Conferir:** `https://gldev.com.br` e `https://www.gldev.com.br` abrem com cadeado; `/projetos/radar-inflacao`
   carrega o painel; recarregar uma página interna (ex.: `/projetos/...`) não dá 404.
5. **Desligar o antigo:** só depois do passo 4, o Ryan apaga o projeto `gldev` da Vercel dele.
6. **Atualizar este guia:** trocar `offryan/GLdev-portifolio` pelo fork em todas as seções
   (itens "Código", "Hospedagem" e este passo a passo) e marcar o checklist da seção 7.

### Cuidados

- Um domínio só pode estar em **um** projeto da Vercel: por isso o Ryan remove antes de o George adicionar.
- Não apague o projeto antigo antes de o novo estar funcionando com o domínio.
- O fork é uma cópia separada: mudanças futuras do Ryan no original **não** chegam sozinhas.
  O Ryan deve parar de editar o original, ou o George deve puxá-las explicitamente se for o caso.
- O Claude do George **não precisa de senha** de Vercel, GitHub ou Registro.br: o George faz o login
  no navegador e o Claude executa os passos com a sessão já logada (ou orienta, se não houver navegador).
