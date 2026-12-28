# SEO na transição para Sorocaba

Atualizado em 28/12/2026.

## Situação confirmada

- Amanda Camargo vai se mudar para Sorocaba–SP com o negócio.
- Não há endereço, bairro, data de início, dias ou horários confirmados.
- A agenda online anterior responde "perfil desativado ou não está mais disponível" (verificado em 28/12/2026). Os botões levam ao WhatsApp.

## Decisões

| Decisão | Motivo |
| --- | --- |
| "Em breve em Sorocaba" em títulos, descrições, hero, rodapé, FAQ e Open Graph | Capta intenção local sem afirmar atendimento ativo |
| `Organization`, `Person`, `WebSite`, `Service` e breadcrumbs; sem `LocalBusiness`/`NailSalon` | O Google exige `address` físico para negócio local |
| Sem `areaServed`, coordenadas, horários, avaliações ou preços no JSON-LD | Nada disso está confirmado para Sorocaba |
| Preços visíveis mantidos, com aviso para confirmar | Tabela atual, ainda não confirmada para a nova cidade |
| `llms.txt` incluído | Apenas contexto para ferramentas; a Busca do Google o ignora e ele não melhora posição |
| Produção indexável; preview com `noindex` (meta e cabeçalho) e robots bloqueado | Evitar indexar ambientes de teste |

## Termos trabalhados

"nail designer em Sorocaba", "alongamento de unhas em gel", "molde F1", "banho de gel", "manicure em gel" e "pedicure". Não há dados de volume de busca: Search Console e ferramentas de palavras-chave não foram consultados.

## Concorrência

Uma busca na web em 28/12/2026 mostrou várias profissionais e estúdios de unhas em Sorocaba, principalmente em páginas de diretório (por exemplo, Fresha), com alongamento em gel entre os serviços mais listados. Os perfis não foram verificados um a um; por isso não há comparação de preços, posições ou avaliações.

## Fontes oficiais

- https://developers.google.com/search/docs/appearance/structured-data/local-business
- https://developers.google.com/search/docs/appearance/structured-data/organization
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://support.google.com/business/answer/3038177

## Quando a data for confirmada (antes da abertura)

1. Ajustar o texto para "a partir de <mês/ano>" em `src/content/business.ts`, hero, contato, rodapé, FAQ, Open Graph e `public/llms.txt`.
2. Havendo endereço, avaliar criar o Perfil da Empresa no Google informando a data de abertura futura (até um ano à frente) antes da verificação: https://support.google.com/business/answer/9174409

## Quando o endereço for confirmado

1. Definir se o endereço é público ou se o atendimento é por área (sem endereço visível).
2. Endereço público: preencher `location` e trocar `Organization` por `NailSalon` em `src/lib/seo.ts`, com `PostalAddress` real; adicionar rota do Maps e horários confirmados.
3. Atualizar os testes em `src/tests/seo.test.ts`, que hoje impedem endereço no schema.
4. Manter nome, telefone e endereço idênticos no site, Instagram e Perfil da Empresa.

## Quando começar a atender

1. Trocar "Em breve em Sorocaba" por "em Sorocaba" e revisar títulos, descrições e `llms.txt`.
2. Confirmar preços, horários e regras; atualizar `lastModified` em `src/app/sitemap.ts`.

## Após publicar (dependem do titular)

- Liberar a hospedagem: o domínio respondia HTTP 402 em 28/12/2026.
- Verificar o domínio no Search Console, enviar `/sitemap.xml` e solicitar nova indexação da página inicial para substituir os trechos antigos.
- Atualizar o endereço anterior em Instagram, Perfil da Empresa e diretórios, se existirem.
