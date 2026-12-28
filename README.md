# Amanda Camargo Nails

Site institucional de Amanda Camargo, nail designer. Em breve em Sorocaba–SP: endereço e data de início ainda não confirmados (ver `docs/SEO-SOROCABA.md`).

Domínio canônico: https://amandacamargonails.com.br

## Executar

Node.js 22.14 ou superior e npm.

```sh
npm ci
npm run dev
```

O site abre em http://localhost:3100.

```sh
npm test
npm run build
npm run start
node scripts/verify-site.mjs
```

## Arquitetura

Next.js App Router, TypeScript estrito e Tailwind CSS. Páginas pré-renderizadas e conteúdo local. Componentes de servidor por padrão; a galeria usa um componente cliente para filtros e dialog nativo com foco contido, Escape e navegação por setas. Sem banco, login, formulário ou API própria.

- `src/app`: rotas, metadados, sitemap e robots.
- `src/content`: dados comerciais, catálogo e portfólio.
- `src/modules`: componentes de apresentação por responsabilidade.
- `src/components`: interface compartilhada.
- `src/lib`: links e geração segura de dados estruturados.
- `src/types`: contratos de conteúdo.
- `src/tests`: regras comerciais e integrações entre dados.

## Atualizar conteúdo

Preços e técnicas: `src/content/services.ts`. Localização, telefone, regras e perguntas: `src/content/business.ts`. Fotografias: `public/images`, com metadados em `src/content/gallery.ts`. Cada mudança deve atualizar também o Instagram e o Perfil da Empresa, quando houver. O agendamento é feito pelo WhatsApp.

Não adicionar depoimentos, certificações ou estatísticas sem fonte e autorização. Não há avaliações publicadas nesta versão.

## Fotografias e marca

As fotos da galeria foram baixadas do Instagram profissional indicado pelo solicitante, mantendo os resultados reais. A origem de cada item está em `src/content/gallery.ts`. O retrato original vem da publicação https://www.instagram.com/amandaa.cah/p/DY2nDzstb4_/.

O retrato editorial foi editado por IA a partir desse retrato; monograma e textura decorativa foram gerados por IA. A galeria não utiliza unhas geradas. As imagens foram convertidas para WebP sem modificar o resultado dos serviços.

A atualização visual acrescenta um segundo retrato editorial claro, flores e esmalte em aquarela com transparência e uma comparação de estilos gerada com IA. A comparação está identificada como ilustração, separada do portfólio real, e pode ser explorada por slider ou pelos botões Antes/Depois. O header flutua sobre a página, sem faixa superior. As animações são discretas e respeitam redução de movimento; não há biblioteca adicional de animação.

Todos os ativos finais necessários estão versionados em `public`; o build não depende de arquivos externos ou de acesso ao Instagram. Para preparar novas fotos: `node scripts/optimize-image.mjs caminho-da-foto nome-da-foto.webp 1200`. O script preserva a proporção e não amplia fotos pequenas.

## Publicação

Conectar este repositório ao projeto `amanda-camargo-nails` da equipe Bythe na Vercel. Framework: Next.js. Comando de build: `npm run build`. Branch de produção: `main`. Não é necessário configurar segredos.

Previews Vercel recebem `noindex` e robots bloqueado através de `VERCEL_ENV`. Produção recebe canônicas para o domínio principal.

Consultar `docs/LAUNCH.md` para DNS, indexação e verificações. O conteúdo não promete posição no Google, durabilidade fixa ou resultados de saúde.


## Checklist técnico antes de alterações públicas

1. Revisar o conteúdo de `src/content/business.ts`, `src/content/services.ts` e `src/content/gallery.ts` e confirmar aprovações do estabelecimento.
2. Executar `npm run typecheck`, `npm test`, `npm run build` e `node scripts/verify-site.mjs`.
3. Conferir links de agendamento, SEO, páginas legais, responsividade e navegação por teclado em uma versão de pré-visualização.
4. Seguir [`docs/LAUNCH.md`](docs/LAUNCH.md) para configuração e validação de publicação, sem presumir que o site já esteja indexado.

## Aspectos de engenharia demonstrados

- Separação de conteúdo e interface com tipos TypeScript.
- Rotas e metadados do Next.js App Router para páginas institucionais e serviços.
- Componentes acessíveis para galeria e navegação, com atenção a movimento reduzido.
- Verificações automatizadas de consistência do conteúdo e fluxo de build.

A documentação não constitui autorização para reproduzir fotografias, depoimentos ou identidade visual do cliente fora deste projeto.
