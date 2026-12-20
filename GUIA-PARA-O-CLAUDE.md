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
- [x] George é colaborador do repositório no GitHub (confirmar que a permissão é de escrita) — opcional: transferir a propriedade para ele
- [ ] George entra no time da Vercel (ou o projeto é transferido para a conta dele)
- [ ] Conferir que o domínio `gldev.com.br` está na conta do Registro.br do George (ou trocar o titular/contato)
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
