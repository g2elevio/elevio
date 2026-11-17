# Setup e evidências

## Origem e contexto

- Data: 15 de outubro de 2026.
- Toolkit: [Vibe Coding Toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit), revisão `f13bb354363dafef8ce8d8f605856cc9e1cc52cc`, prompt 11 (bootstrap Next.js). Todos os templates vieram dessa revisão.
- Executado por Claude Code em um container de nuvem efêmero (Linux, Node.js 22.22.0, pnpm 10.28.0), não na máquina do desenvolvedor. Por isso, plugins e integrações globais do cliente (Ponytail, Caveman, Superpowers, RTK, Graphify) não puderam ser conferidos onde o projeto será usado; ficam como pendências abaixo.
- Modelo e autenticação: os da sessão, sem delegação a subagentes.

## Decisões e fontes

| Decisão | Motivo e fonte |
|---|---|
| `create-next-app@16.4.2` (canal `latest`) | Versão estável no registry npm em 15/10/2026; flags conferidas com `--help`. Sem React Compiler e Cache Components (não exigidos pelo produto) |
| pnpm | Projeto novo e pnpm disponível, conforme o toolkit |
| `@types/node@22` e `engines.node >=22.12.0` | Vitest 5.0.5 exige Node `^22.12 \|\| ^24 \|\| >=26` e `@types/node ^22 \|\| >=24` (peer dependencies no registry) |
| `@next/env@16.4.2` | Alinhado à versão do Next, como pede o toolkit |
| Drizzle + PostgreSQL mantidos | O produto exige leads em lugar consultável; padrão do toolkit atende com provedor de plano gratuito |
| Schema sem tabelas | O toolkit proíbe tabelas fictícias; a tabela `leads` entra com a captura de leads |
| Perfil ESLint completo (`next-app.config.mjs`) | Há persistência e logger |
| `.gitignore`: `!.env.example` e `graphify-out/` | O scaffold ignorava `.env*`, o que impediria versionar `.env.example` |
| `typecheck` roda `next typegen` antes do `tsc` | Num checkout limpo, `LayoutProps` (tipo gerado pelo Next) não existe e o `tsc` falhava; observado ao validar o clone do repositório |
| `globals.css` usa `--font-sans` | O scaffold carregava Geist mas aplicava Arial no `body` |
| Página inicial trocada por um marcador em pt-BR | Remover conteúdo de exemplo do scaffold sem antecipar seções do MVP |
| `lucide-react@1.58.0` e fonte Manrope | Identidade visual (16/10/2026): ícones pedidos pelo produto, importados por nome (tree-shaking, só os usados entram no bundle); Manrope é a fonte do banner da marca, via `next/font/google`. Animações e luz do cursor feitas com CSS e um componente de cliente próprio, sem biblioteca de animação |
| Context7 em `.mcp.json` (HTTP, sem token) | Sem conexão Context7 verificável neste ambiente; arquivo do template do toolkit |

Documentação oficial consultada: [instalação Next](https://nextjs.org/docs/app/getting-started/installation), [CLI create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app), [Drizzle PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql) e metadados do registry npm. O Context7 não foi consultado (bloqueado pela rede deste ambiente, ver Verificações).

## Componentes

| Componente | Ação e motivo | Escopo | Estado e evidência |
|---|---|---|---|
| Next.js 16.4.2, React 19.3.0, Tailwind 4.3.3, TypeScript 5.9.3, ESLint 9.39.5 | Scaffold oficial | Projeto | Validado: `pnpm check` aprovado |
| drizzle-orm 0.45.4, pg 8.23.1, zod 4.6.7, pino 10.4.0, server-only, clsx, tailwind-merge | Núcleo padrão | Projeto | Validado por testes e build |
| drizzle-kit 0.31.11, vitest 5.0.5, eslint-plugin-drizzle 0.2.3, @types/pg | Núcleo de desenvolvimento | Projeto | Validado |
| `templates/next/` | Copiado sem o sufixo `.example`, `.env.example` preservado | Projeto | Validado: 8 testes passam |
| `eslint-rules/` e `scripts/verify-quality-rules.mjs` | Pasta completa copiada | Projeto | Validado: `pnpm lint:rules` ok nas três regras |
| Skills Vercel (8) + `find-skills` | `skills@1.7.2 add ... --agent codex claude-code`; catálogo conferido com `--list` e igual ao do toolkit | Projeto (`.agents/skills/`, links relativos em `.claude/skills/`, `skills-lock.json`) | Arquivos presentes; descoberta pelo cliente pendente |
| Context7 | `.mcp.json` com o servidor HTTP oficial | Projeto (Claude Code) | Configurado sem execução |
| Graphify | `.graphifyignore` copiado; `graphify-out/` ignorado | Projeto | CLI ausente neste ambiente; grafo pendente |
| Ponytail, Caveman, Superpowers, RTK | Acordos registrados em `AGENTS.md` | Cliente do desenvolvedor | Pendente: conferir na máquina de uso |

Skills instaladas: `vercel-react-best-practices`, `vercel-composition-patterns`, `web-design-guidelines`, `writing-guidelines`, `vercel-react-view-transitions`, `vercel-optimize`, `deploy-to-vercel`, `vercel-cli-with-tokens` (de `vercel-labs/agent-skills`) e `find-skills` (de `vercel-labs/skills`). `vercel-react-native-skills` não foi instalada: o produto é só web.

## Documentação criada

`PRODUCT.md`, `README.md`, `AGENTS.md` (preserva o bloco gerado pelo Next no topo), `CLAUDE.md` (uma linha, `@AGENTS.md`), `docs/architecture.md`, `docs/design.md`, `docs/onboarding.md`, `docs/quality.md` e este arquivo. Não havia documentos anteriores além dos gerados pelo scaffold.

## Verificações

| Item | Estado | Evidência |
|---|---|---|
| `pnpm lint` | Validado | Sem erros |
| `pnpm typecheck` | Validado | Sem erros, também em checkout limpo (`pnpm install --frozen-lockfile` + `pnpm check`) |
| `pnpm lint:rules` | Validado | `max-lines`, `no-direct-console`, `no-direct-data-access`: ok |
| `pnpm test` | Validado | 3 arquivos, 8 testes aprovados (mocks; sem banco real) |
| `pnpm build` | Validado | Rotas `/` e `/_not-found` estáticas |
| `pnpm db:generate` | Validado | "0 tables, nothing to migrate", sem conexão |
| HTTP | Validado | `pnpm start -p 3457`: HTTP 200, `lang="pt-BR"`, título da Elevio; processo encerrado |
| `pnpm audit --prod` | Validado | Nenhuma vulnerabilidade conhecida |
| `pnpm audit` (dev) | Pendente | 2 advisories só em desenvolvimento: `esbuild <=0.24.2` (moderado, via `drizzle-kit > @esbuild-kit`; afeta o servidor de dev do esbuild, que o projeto não usa) e `braces <=3.0.3` (alto, via `eslint-config-next > fast-glob > micromatch`; sem versão corrigida publicada). Nenhum downgrade forçado |
| Banco real e migrations | Pendente | Sem banco autorizado; o schema ainda não tem tabelas |
| Context7 | Configurado sem execução | Chamada ao `mcp.context7.com` bloqueada pelo proxy deste ambiente (HTTP 403) |
| Descoberta das skills pelo cliente | Pendente | Arquivos e links presentes; abrir uma sessão nova do Claude Code ou Codex no projeto para conferir |
| Graphify | Pendente | CLI não instalada neste ambiente; rodar `GRAPHIFY_NO_AUTO_REFRESH=1 graphify extract . --code-only --no-cluster` onde existir |

Recursos temporários: o servidor de validação na porta 3457 foi encerrado. Nenhum banco ou serviço externo foi criado.

## Captura de leads (15/10/2026)

| Item | Estado | Evidência |
|---|---|---|
| Migration `0000_create_leads.sql` | Validado em PostgreSQL 16 local | `pnpm db:migrate` aplicado; `\d leads` mostra as 8 colunas e "row security enabled" |
| Fluxo do formulário | Validado em PostgreSQL 16 local | Playwright a 360 px: envio inválido mostra 4 erros por campo e mantém nome/telefone digitados; envio válido grava 1 linha com telefone `5545912345678` (número fictício de teste), consentimento e horário, e navega para `wa.me/5545988220387?text=Olá! Sou Maria Teste, do segmento Odontologia...` |
| Supabase | Validado | Workflow "Migrar banco" concluído com sucesso em 16/10/2026 (GitHub Actions); conexão da aplicação em produção ainda pendente até a publicação |
| Evento de conversão no analytics | Validado sem GA real (21/10/2026) | Ver seção do Google Analytics; Meta Pixel pendente |

Recursos temporários: o cluster PostgreSQL local e o servidor da porta 3458 foram encerrados.

## Hospedagem na Netlify e consumo de banda (20/10/2026)

Fontes consultadas: [preços da Netlify](https://www.netlify.com/pricing/), [planos por créditos](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [Next.js na Netlify](https://docs.netlify.com/frameworks/next-js/overview/), [Scheduled Functions](https://docs.netlify.com/build/functions/scheduled-functions/), [termos de uso](https://www.netlify.com/legal/terms-of-use/) e [pausa de projetos do Supabase](https://supabase.com/docs/guides/platform/free-project-pausing).

| Decisão | Motivo e fonte |
|---|---|
| Netlify Free em vez de Vercel Hobby | O Hobby da Vercel é só para uso pessoal e não comercial. Os termos da Netlify não restringem o Free a uso pessoal (o texto do Self-Serve Subscription Agreement não foi conferido). O adaptador OpenNext suporta Next.js 13.5 ou superior |
| `prefetch={false}` em todos os `<Link>` | Medido com Playwright a 390 px contra `pnpm start`, rolando a home inteira: 248 KB transferidos antes, 226 KB depois. Os 5 prefetches RSC de `/` e `/privacidade` somavam cerca de 23 KB por visita |
| Pool com `max: 2` | Cada instância de Netlify Function atende uma requisição por vez; o Transaction pooler do Supabase concentra as conexões |
| Keep-alive diário (`@daily`) via Scheduled Function | O Supabase Free pausa o projeto após 7 dias de pouca atividade, e a doc diz que algumas requisições por dia costumam bastar. Disponível no plano Free; o agendamento vai em `netlify.toml`, sem a dependência `@netlify/functions`. Custo estimado: menos de 0,1 crédito por mês |

O restante da visita é o runtime do React e do Next (cerca de 150 KB comprimidos, cacheados como imutáveis), a fonte Manrope (25 KB) e o CSS (12 KB). O código da aplicação no cliente soma cerca de 14 KB. Não há imagens raster na página.

| Item | Estado | Evidência |
|---|---|---|
| `pnpm check` | Validado | 8 arquivos e 33 testes aprovados; todas as rotas continuam estáticas |
| Keep-alive contra PostgreSQL 17 local (Docker) | Validado | Função empacotada com esbuild: 204 com o banco no ar, 500 com o banco fora do ar e 500 sem `DATABASE_URL`. O log traz só o código do erro (`ECONNREFUSED`, `unknown`). Container e bundle removidos |
| Keep-alive no Supabase em produção | Pendente | Depois do primeiro deploy de produção, usar **Run now** em Functions → `supabase-keepalive` e conferir o status 204 no log |
| Deploy na Netlify | Pendente | Conectar o repositório e definir `DATABASE_URL` (Transaction pooler) e `SITE_URL` (domínio próprio) nas variáveis do site |

## Google Analytics 4 com consentimento (21/10/2026)

| Decisão | Motivo e fonte |
|---|---|
| `next/script` + gtag próprio, sem `@next/third-parties` | O componente `GoogleAnalytics` carrega o gtag.js sem esperar consentimento ([guia de bibliotecas de terceiros](https://nextjs.org/docs/app/guides/third-party-libraries)); a LGPD pede aceite antes dos cookies. Nenhuma dependência nova |
| Carregar o gtag.js só depois do aceite | Quem recusa não baixa o script nem recebe cookies; o desempenho de quem não aceita fica igual ao de antes |
| ID em `GA_MEASUREMENT_ID` (sem `NEXT_PUBLIC_`) | Lido por Server Components no build e passado como prop; o ID é público por natureza |
| `<Script id="google-tag">` | Com `id="gtag"`, o navegador expõe o elemento em `window.gtag` (acesso nomeado), e o init era pulado. Achado no teste com navegador |
| Banner opaco, sem a classe `glass` | O `background` da `glass` zera a cor de fundo e deixava o conteúdo aparecer atrás do texto |

| Item | Estado | Evidência |
|---|---|---|
| Fluxo de consentimento | Validado com `GA_MEASUREMENT_ID=G-TEST123`, Playwright a 390 px, Google bloqueado | Aviso na primeira visita sem nenhuma requisição ao Google; Recusar grava `denied` e nada carrega, nem após recarregar; "Preferências de cookies" reabre; Aceitar carrega `gtag/js?id=G-TEST123` e enfileira `consent default`, `js`, `config`; clique no botão de WhatsApp gera `whatsapp_click`; revogar define `ga-disable-G-TEST123` e remove `window.gtag`; sem erros no console |
| `generate_lead` | Validado com PostgreSQL 17 local (Docker) | Envio real gravou 1 lead e enfileirou `["event","generate_lead",{"transport_type":"beacon"}]` antes da navegação para `wa.me`. Container removido |
| Política de privacidade | Validado | Com ID, `/privacidade` mostra o trecho do Google Analytics; sem ID, o texto anterior |
| Dados no GA real | Pendente | Depende do ID da propriedade; conferir em Relatórios → Tempo real depois do deploy |

## Robôs de varredura e 404 na Netlify (12/11/2026)

Nas 24 h até 12/11 às 14h30 (UTC), 198 das 203 chamadas da função do servidor (`___netlify-server-handler`) deram erro: 191 eram 404 de robôs procurando WordPress, PHP e arquivos de segredo (`/wp-admin/install.php`, `/.env*`, `/.git/*`, `/wp-includes/wlwmanifest.xml` etc.). Nenhum usuário real foi afetado, mas cada 404 de rota inexistente passa pela função do Next e gasta créditos do plano Free (equipe compartilhada com o CRM). O adaptador já guarda na CDN os 404 de URLs terminadas em `.php`, por isso `/wp-login.php` não chamava a função; os demais caminhos não eram cacheados.

| Decisão | Motivo e fonte |
|---|---|
| Regras `[[redirects]]` com `status = 404` e `force = true` em `netlify.toml`, apontando para `public/nao-encontrado.html` | A equipe da Netlify recomenda 404 forçado para caminhos explorados por robôs, já que todo 404 do Next passa pela função ([fórum](https://answers.netlify.com/t/next-js-site-404s-are-triggering-a-next-js-ssr-handler-function-invocation/90093)). A página estática sai direto da CDN |
| Lista explícita, sem `*` no meio do segmento | A Netlify só aceita `*` como segmento final; variações de `.env` ficam listadas e `/:dir/.env` cobre subpastas até três níveis |
| `public/apple-touch-icon.png` (180 px) e reescrita de `-precomposed` para ele | Navegadores da Apple pedem esses arquivos na raiz; sem eles, cada pedido virava 404 pela função (3,3 s a frio) |
| Edge Function ou `proxy.ts` descartados | Também executam a cada requisição; as regras estáticas não executam código |

| Item | Estado | Evidência |
|---|---|---|
| `pnpm check` e TOML válido | Validado | 87 regras lidas pelo `tomllib`; todas as rotas continuam estáticas |
| Regras antes da função em produção | Ver abaixo | Conferido com `curl` e pela observabilidade da Netlify depois do deploy |

## Pendências e próxima entrega

- Decisões externas do produto: ver a tabela de pendências em [PRODUCT.md](../PRODUCT.md#hipóteses-e-pendências) (CNPJ, e-mail, revisão jurídica da política de privacidade, IDs de analytics, identidade visual).
- Ferramentas do cliente: conferir Ponytail, Caveman, Superpowers, RTK, Graphify e Context7 na máquina de uso e atualizar a tabela de componentes.
- Próxima entrega: ativar o GA4 e o Meta Pixel (aguardam IDs) e publicação na Netlify (ver [PRODUCT.md](../PRODUCT.md#próxima-entrega)).
- Code review sugerido para a captura de leads: 4 ciclos, por envolver dados pessoais e LGPD. Focos: (1) validação e segurança da Server Action, (2) LGPD e logs, (3) acessibilidade do formulário, (4) integração e checks. Prompt: "Faça 4 ciclos de code review da captura de leads: validação/segurança da Server Action, LGPD e ausência de dados pessoais em logs, acessibilidade do formulário e integração final. Rode `pnpm check` a cada correção."
