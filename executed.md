# Execução de `correio.md`: finalizar os ajustes comerciais e fazer push

Data: 03/12/2026. O `correio.md` é diferente do anterior (ajustes comerciais antes da divulgação nas redes sociais) e foi executado.

**Situação: entregue, com push verificado.** O trabalho foi feito localmente, sem containers e sem deploy na VPS.

| Item | Valor |
|---|---|
| Branch | `site/vetorsales-vetorleads` (remoto `origin`, github.com/brasilgb/abrasilsistemas) |
| Commit da entrega | `962f3b3de5f9deec1676be1516c271820ccf03b2`: `feat(site): selo "Em revisão", VetorFlex no catálogo e acompanhamento na proposta` |
| Push | `979910c..962f3b3`, sem `--force`. SHA remoto = SHA local (conferido com `git fetch` e `git rev-parse`) |
| Relatório | `correio.md` e este `executed.md` vão num commit separado, logo depois, na mesma branch |

O commit inclui também os ajustes locais da etapa anterior, que ainda não tinham commit: primeira dobra da home, página de contato com demonstração ou sob medida, rodapé e SEO da home. O `public/build/` regenerado também entrou. Não havia alterações alheias ao escopo no repositório.

## 1. VetorSmart e VetorFlex: "Em revisão"

- O status `demo` ("Em demonstração") foi substituído por **`review`, com o selo "Em revisão"** e a descrição "Pronto e em revisão antes da liberação comercial; a equipe apresenta o sistema em demonstração." O selo aparece na home, em `/sistemas`, na página do produto, no carrossel e no texto "Situação".
- **VetorSmart:** o texto de implantação, o FAQ ("já pode ser contratado?") e as descrições de SEO deixaram de falar em "demonstração" como estágio.
- **VetorFlex:** não estava no catálogo e foi incluído. As informações vêm do projeto `vetorflex`: catálogo de aplicações do `PlatformModuleSeeder`, página comercial, `docs/COMMERCIAL.md` e `docs/POS.md`.
  - Segmento "Pequenos negócios"; gestão modular com clientes, produtos, compras, vendas, PDV, estoque, financeiro, Pix e documentos fiscais.
  - **Veja funcionando:** escolher as aplicações e registrar uma venda no PDV, com a baixa no estoque e o lançamento no financeiro. O fluxo está confirmado em `docs/POS.md`.
  - Captura real do painel (`painel.webp` do ambiente de demonstração) e logotipo oficial.
  - Hero e og:image gerados por PHP GD a partir do símbolo oficial, no mesmo padrão do VetorSmart. A origem está registrada em `docs/imagens-do-site.md`.
  - Página `/sistemas/vetorflex` com título, descrição e JSON-LD próprios, e entrada no sitemap.
  - Tipo de contato `vetorflex` ("Demonstração — VetorFlex"), também nas palavras-chave do SEO.
  - **Sem domínio público confirmado** (o `APP_URL` do projeto é um placeholder). Por isso `externalUrl` passou a ser opcional e a página do VetorFlex não mostra o botão de site externo nem teste grátis.
- "Solicitar demonstração" continua nos dois produtos: botão do hero, formulário da página e `/contato?tipo=vetorsmart|vetorflex`.

## 2. Acompanhamento

- O item "Condições por escrito" da seção Acompanhamento usa exatamente o texto pedido: **"As condições de suporte e as revisões após a implantação ficam definidas na proposta."**
- Removidos: "Acompanhamos as primeiras semanas de operação" e o item "Suporte com quem desenvolveu" ("atendidas pela própria equipe que construiu o sistema"). A "Revisão do uso" agora diz: "Conferimos com quem usa o sistema se as telas ajudam na rotina e ajustamos o que atrapalha."
- O exemplo da assistência técnica foi mantido.
- Outros textos com a mesma promessa foram alinhados à proposta:
  - diferencial "Contato com quem desenvolve" (agora "do diagnóstico à implantação");
  - "Evolução depois da entrega";
  - etapa "Evolução" do processo;
  - etapa e FAQ de suporte da página Desenvolvimento de sistemas;
  - "Relacionamento de longo prazo" em Sobre;
  - descrição de SEO de `/sobre`.

## 3. Validação

| Verificação | Resultado |
|---|---|
| `npx tsc --noEmit` | sem erros |
| `eslint` e `prettier --check` (arquivos alterados) / `pint --test` | ok |
| `npm run build` | ok, **21** páginas pré-renderizadas (antes 20; entrou `/sistemas/vetorflex`) |
| `php artisan test` (PublicSite, Seo, SeoService, CommercialCapture, SiteRequest, Prerender, InstitutionalChatWidget) | **157 testes, 1.737 asserções, todos passaram**. Novos: status "Em revisão" e página, sitemap e contato dos dois produtos; texto de acompanhamento sem as promessas antigas |
| HTML pré-renderizado | home e `/sistemas` com o selo "Em revisão" e 0 ocorrências de "Em demonstração". Texto de acompanhamento presente 1 vez na home e "primeiras semanas" ausente. Os CTAs levam a `/sistemas/{produto}` e `/contato?tipo={produto}#formulario`, e o botão do hero do produto a `#orcamento` (âncora presente). O link `vetorsmart.com.br` aparece só na página do VetorSmart |
| Servidor local (`php artisan serve`) | `/`, `/sistemas`, as duas páginas de produto, `/contato?tipo=vetorflex` e `vetorsmart`, hero e imagens respondem 200. O título e o og:image do VetorFlex conferem. `selectedType = vetorflex`. Sitemap com a URL nova |
| Navegador | **não executado**: o Chrome DevTools MCP não encontrou o Chrome no WSL. Validação feita pelo HTML gerado |

## 4. Pendências

1. **Conferência visual** da primeira dobra em desktop e celular (home e `/sistemas/vetorflex`). A home agora tem 5 cards de produto numa grade de 2 colunas, e o último fica sozinho na linha.
2. **Ponteiro no `infra-abrasil`:** não foi atualizado. Ele só avança nos commits de deploy, e esta entrega não teve deploy. Além disso, o repositório principal tem alterações de outras frentes no índice (rename de `executed.md` staged e outros submódulos modificados). Atualizar quando a publicação for feita.
3. **Produção:** a branch não foi publicada na VPS nem integrada ao `main`. Depois do deploy, conferir se Painel → SEO tem título ou descrição salvos que prevaleçam sobre os novos padrões. O `default_description` gravado no banco não cita o VetorFlex.
4. **Termos de uso** (`legal/termos.tsx`): ainda listam os produtos sem o VetorFlex. Não alterei, porque é texto jurídico.
5. **VetorFlex:** confirmar o domínio público quando existir, para reativar o botão do site externo e, se houver, o teste grátis.
