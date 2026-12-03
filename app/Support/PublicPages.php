<?php

namespace App\Support;

use App\Services\Seo\SitemapBuilder;
use App\Services\Seo\StructuredData;

/**
 * Catálogo das páginas institucionais do site: a fonte única dos slugs, do SEO
 * (title/description) e das entradas do sitemap. O conteúdo exibido em cada
 * página fica em resources/js/data/site.ts, indexado pelos mesmos slugs.
 */
class PublicPages
{
    /**
     * Páginas de serviço, renderizadas pelo componente `site/servico` (o SEO profissional tem
     * landing page própria, `site/seo`). `catalog` lista as modalidades contratáveis, sem preço.
     *
     * @var array<string, array{title: string, description: string, serviceType: string, catalog?: list<array{name: string, description: string}>}>
     */
    public const SERVICES = [
        'desenvolvimento-de-sistemas' => [
            'title' => 'Desenvolvimento de sistemas sob medida para empresas | ABrasil Sistemas',
            'description' => 'Software sob medida para substituir planilhas, controles manuais e sistemas que não conversam. Do diagnóstico à implantação e evolução.',
            'serviceType' => 'Desenvolvimento de software sob medida',
        ],
        'desenvolvimento-de-sites-para-empresas' => [
            'title' => 'Criação de sites profissionais para empresas | ABrasil Sistemas',
            'description' => 'Sites institucionais e empresariais rápidos, responsivos e com SEO técnico, integrados a formulários, CRM e ferramentas de análise.',
            'serviceType' => 'Criação de sites empresariais',
        ],
        'criacao-de-landing-pages' => [
            'title' => 'Criação de landing pages para campanhas e captação | ABrasil Sistemas',
            'description' => 'Landing pages rápidas e focadas em conversão para lançamentos, campanhas e captação de leads, integradas a CRM, WhatsApp e analytics.',
            'serviceType' => 'Criação de landing pages',
        ],
        'desenvolvimento-de-aplicativos' => [
            'title' => 'Desenvolvimento de aplicativos Android e iOS para empresas | ABrasil Sistemas',
            'description' => 'Aplicativos para clientes, equipes de campo, vendas e operações internas, integrados aos sistemas e dados que a empresa já usa.',
            'serviceType' => 'Desenvolvimento de aplicativos',
        ],
        'automacao-de-processos' => [
            'title' => 'Automação de processos empresariais | ABrasil Sistemas',
            'description' => 'Automação de rotinas, notificações, cobrança, follow-up e movimentação de dados entre sistemas para reduzir trabalho repetitivo e erros.',
            'serviceType' => 'Automação de processos',
        ],
        'integracao-de-sistemas-e-apis' => [
            'title' => 'Integração de sistemas e desenvolvimento de APIs | ABrasil Sistemas',
            'description' => 'Integração entre ERP, CRM, e-commerce, WhatsApp, gateways e sistemas próprios por APIs e webhooks, sem redigitação de dados.',
            'serviceType' => 'Integração de sistemas e APIs',
        ],
        self::SEO_SERVICE => [
            'title' => 'SEO técnico, performance e otimização de sites | ABrasil Sistemas',
            'description' => 'Auditoria, correções técnicas, dados estruturados, performance e acompanhamento orgânico para sites e aplicações web que já estão no ar. Sem promessa de posição.',
            'serviceType' => 'SEO técnico e otimização de sites',
            'catalog' => [
                ['name' => 'SEO Essencial', 'description' => 'Auditoria e implantação técnica para empresas que já possuem um site.'],
                ['name' => 'SEO Profissional', 'description' => 'Auditoria aprofundada, correções técnicas, dados estruturados, performance, otimização editorial e melhorias de indexabilidade.'],
                ['name' => 'SEO Gerenciado', 'description' => 'Acompanhamento recorrente do desempenho orgânico, com recomendações, relatórios e melhorias contínuas.'],
            ],
        ],
    ];

    /** Página do serviço de SEO profissional (landing page própria). */
    public const SEO_SERVICE = 'seo-tecnico-e-otimizacao-de-sites';

    /**
     * Produtos próprios com página em /sistemas/{slug}. Só entram aqui sistemas
     * que existem e estão prontos; o estágio de cada um (disponível, em revisão) fica em
     * resources/js/data/site.ts.
     *
     * @var array<string, array{name: string, title: string, description: string, os: string, category: string}>
     */
    public const PRODUCTS = [
        'vetoros' => [
            'name' => 'VetorOS',
            'title' => 'VetorOS — sistema para assistências técnicas | ABrasil Sistemas',
            'description' => 'Ordens de serviço, orçamentos, clientes, estoque, vendas e financeiro de assistências técnicas em um só sistema web.',
            'os' => 'Web',
            'category' => 'BusinessApplication',
        ],
        'vetorsales' => [
            'name' => 'VetorSales',
            'title' => 'VetorSales — sistema comercial para equipes de vendas | ABrasil Sistemas',
            'description' => 'Sistema comercial para representantes e equipes de vendas, com gestão de clientes, produtos, pedidos, condições comerciais, comissões e indicadores de desempenho.',
            'os' => 'Web, Android',
            'category' => 'BusinessApplication',
        ],
        'vetorleads' => [
            'name' => 'VetorLeads',
            'title' => 'VetorLeads — prospecção e funil de vendas | ABrasil Sistemas',
            'description' => 'Plataforma para organizar a prospecção e as oportunidades comerciais, com gestão de leads, funil de vendas, atendimento e recursos de IA para apoio comercial.',
            'os' => 'Web',
            'category' => 'BusinessApplication',
        ],
        'vetorsmart' => [
            'name' => 'VetorSmart',
            'title' => 'VetorSmart — plataforma para prestadores de serviços | ABrasil Sistemas',
            'description' => 'Site da empresa, atendimento no site, agenda, clientes e solicitações de serviço em uma plataforma. Em revisão antes da liberação comercial.',
            'os' => 'Web',
            'category' => 'BusinessApplication',
        ],
        'vetorflex' => [
            'name' => 'VetorFlex',
            'title' => 'VetorFlex — gestão modular para pequenos negócios | ABrasil Sistemas',
            'description' => 'Vendas, PDV, estoque, compras, financeiro, Pix e documentos fiscais: a empresa escolhe as aplicações que usa. Em revisão antes da liberação comercial.',
            'os' => 'Web',
            'category' => 'BusinessApplication',
        ],
    ];

    /**
     * Fotos dos heroes (public/images/site/heroes/{chave}-*). Aqui ficam só o texto
     * alternativo e o og:image; as variantes responsivas são montadas em
     * resources/js/data/hero-images.ts, e a origem e a licença, em docs/imagens-do-site.md.
     *
     * @var array<string, string>
     */
    public const HERO_IMAGES = [
        'home' => 'Equipe de desenvolvimento conversando ao lado de estações de trabalho com código na tela, em um escritório de tecnologia',
        'sistemas' => 'Pessoa usando um sistema de gestão em um notebook sobre a mesa de trabalho',
        'sistemas-sob-medida' => 'Duas pessoas desenvolvendo software com código-fonte aberto nos monitores, em um escritório claro',
        'automacao' => 'Profissional registrando uma operação no notebook em um depósito com paletes e balança',
        'integracoes' => 'Cabos de rede organizados e conectados a um painel de infraestrutura',
        'aplicativos' => 'Mão segurando um smartphone com um aplicativo de painel de dados, diante de um computador',
        'sites' => 'Pessoas trabalhando juntas no site de uma empresa aberto em um notebook',
        'landing-pages' => 'Notebook exibindo um painel de métricas de acesso e conversão',
        'vetoros' => 'Técnicos consertando equipamentos eletrônicos na bancada de uma assistência técnica',
        'vetorsales' => 'Equipe comercial reunida em torno de um notebook e um tablet, analisando relatórios de vendas sobre a mesa',
        'vetorleads' => 'Profissional sorridente trabalhando em um notebook em um escritório iluminado, com plantas ao fundo',
        'vetorsmart' => 'Símbolo do VetorSmart, uma letra V azul com pontos conectados, sobre fundo azul-escuro',
        'vetorflex' => 'Símbolo do VetorFlex, uma letra V azul com pontos verdes conectados, sobre fundo azul-escuro',
        'sobre' => 'Dois colegas analisando juntos um projeto no notebook, com diagramas no quadro ao fundo',
        'contato' => 'Profissional conversando ao telefone com um cliente em frente ao notebook',
        'seo' => 'Notebook exibindo gráficos de desempenho de um site, com tempo de carregamento e taxa de rejeição',
    ];

    /** Foto do hero de cada página de serviço. */
    public const SERVICE_HERO_IMAGES = [
        'desenvolvimento-de-sistemas' => 'sistemas-sob-medida',
        'desenvolvimento-de-sites-para-empresas' => 'sites',
        'criacao-de-landing-pages' => 'landing-pages',
        'desenvolvimento-de-aplicativos' => 'aplicativos',
        'automacao-de-processos' => 'automacao',
        'integracao-de-sistemas-e-apis' => 'integracoes',
        self::SEO_SERVICE => 'seo',
    ];

    /**
     * og:image (JPG 1200×630, aceito por todas as redes) e o texto alternativo da foto do hero.
     *
     * @return array{ogImage: string, ogImageAlt: string}
     */
    public static function heroSeo(string $key): array
    {
        return [
            'ogImage' => url("/images/site/heroes/{$key}-og.jpg"),
            'ogImageAlt' => self::HERO_IMAGES[$key],
        ];
    }

    /**
     * Foto do hero da página (para o preload da imagem principal), ou null.
     */
    public static function heroForPath(string $path): ?string
    {
        $path = trim($path, '/');

        if (isset(self::SERVICE_HERO_IMAGES[$path])) {
            return self::SERVICE_HERO_IMAGES[$path];
        }

        if (str_starts_with($path, 'sistemas/')) {
            $slug = substr($path, 9);

            return isset(self::PRODUCTS[$slug]) ? $slug : null;
        }

        foreach (self::PAGES as $page) {
            if (trim($page['path'], '/') === $path) {
                return $page['hero'] ?? null;
            }
        }

        return null;
    }

    /**
     * Demais páginas públicas fixas, com o SEO padrão de cada uma. A chave é a mesma
     * usada pelo SEO por página (seo_metas.subject_id) e pelo PageRegistry.
     *
     * @var array<string, array{path: string, label: string, group: string, title: string, description: string, hero?: string, robots?: string, changefreq: string, priority: string}>
     */
    public const PAGES = [
        'home' => [
            'path' => '/', 'label' => 'Página inicial', 'group' => 'Institucional', 'hero' => 'home',
            'title' => 'ABrasil Sistemas — Sistemas prontos e sob medida para a rotina da sua empresa',
            'description' => 'Sistemas próprios para assistências técnicas, equipes de vendas e prestadores de serviços, e software sob medida para processos específicos. Fale direto com quem desenvolve.',
            'changefreq' => 'weekly', 'priority' => '1.0',
        ],
        'sistemas' => [
            'path' => '/sistemas', 'label' => 'Sistemas (produtos)', 'group' => 'Produtos', 'hero' => 'sistemas',
            'title' => 'Sistemas para empresas: VetorOS, VetorSales, VetorLeads, VetorSmart e VetorFlex | ABrasil',
            'description' => 'VetorOS para assistências técnicas, VetorSales para equipes de vendas e VetorLeads para prospecção. Em revisão: VetorSmart, para prestadores de serviços, e VetorFlex, gestão modular.',
            'changefreq' => 'monthly', 'priority' => '0.9',
        ],
        'servicos' => [
            'path' => '/servicos', 'label' => 'Soluções (serviços)', 'group' => 'Serviços',
            'title' => 'Soluções — sistemas, aplicativos, sites, automação e integrações | ABrasil Sistemas',
            'description' => 'Desenvolvimento de sistemas sob medida, aplicativos, sites, landing pages, automação de processos e integração de sistemas para empresas.',
            'changefreq' => 'monthly', 'priority' => '0.8',
        ],
        'sobre' => [
            'path' => '/sobre', 'label' => 'Sobre', 'group' => 'Institucional', 'hero' => 'sobre',
            'title' => 'Sobre a ABrasil Sistemas — empresa de tecnologia e software',
            'description' => 'Conheça a ABrasil Sistemas: como trabalhamos, o que desenvolvemos e como cuidamos de cada sistema depois que ele entra em operação.',
            'changefreq' => 'monthly', 'priority' => '0.6',
        ],
        'contato' => [
            'path' => '/contato', 'label' => 'Contato', 'group' => 'Institucional', 'hero' => 'contato',
            'title' => 'Fale sobre o seu projeto | ABrasil Sistemas',
            'description' => 'Solicite um orçamento: sistema pronto ou sob medida, site, landing page, aplicativo, automação ou integração. Resposta direta da equipe.',
            'changefreq' => 'monthly', 'priority' => '0.6',
        ],
        'blog' => [
            'path' => '/blog', 'label' => 'Blog', 'group' => 'Blog',
            'title' => 'Blog sobre tecnologia e gestão | ABrasil Sistemas',
            'description' => 'Informação prática para usar a tecnologia a favor da sua empresa.',
            'changefreq' => 'weekly', 'priority' => '0.7',
        ],
        'privacidade' => [
            'path' => '/politica-de-privacidade', 'label' => 'Política de Privacidade', 'group' => 'Legal', 'robots' => 'noindex, follow',
            'title' => 'Política de Privacidade | ABrasil Sistemas',
            'description' => 'Como a ABrasil Sistemas coleta, usa e protege dados pessoais no site e nos formulários de contato.',
            'changefreq' => 'yearly', 'priority' => '0.2',
        ],
        'termos' => [
            'path' => '/termos-de-uso', 'label' => 'Termos de Uso', 'group' => 'Legal', 'robots' => 'noindex, follow',
            'title' => 'Termos de Uso | ABrasil Sistemas',
            'description' => 'Termos de uso do site da ABrasil Sistemas.',
            'changefreq' => 'yearly', 'priority' => '0.2',
        ],
        'cookies' => [
            'path' => '/politica-de-cookies', 'label' => 'Política de Cookies', 'group' => 'Legal', 'robots' => 'noindex, follow',
            'title' => 'Política de Cookies | ABrasil Sistemas',
            'description' => 'Como a ABrasil Sistemas usa cookies no site.',
            'changefreq' => 'yearly', 'priority' => '0.2',
        ],
    ];

    /**
     * Dados da organização para schema.org, usados em todas as páginas públicas. Vêm das
     * configurações de SEO (painel → SEO → Configurações), só com dados reais da empresa.
     *
     * @return array<string, mixed>
     */
    public static function organization(): array
    {
        return app(StructuredData::class)->organization();
    }

    /**
     * @return array<string, mixed>
     */
    public static function serviceJsonLd(string $slug): array
    {
        $service = self::SERVICES[$slug];

        return [
            '@context' => 'https://schema.org',
            '@graph' => [
                self::organization(),
                [
                    '@type' => 'Service',
                    'name' => $service['serviceType'],
                    'serviceType' => $service['serviceType'],
                    'description' => $service['description'],
                    'url' => StructuredData::url('/'.$slug),
                    'areaServed' => app(StructuredData::class)->areaServed(),
                    'provider' => ['@id' => StructuredData::organizationId()],
                    ...isset($service['catalog']) ? ['hasOfferCatalog' => [
                        '@type' => 'OfferCatalog',
                        'name' => $service['serviceType'],
                        'itemListElement' => array_map(fn (array $item) => [
                            '@type' => 'Offer',
                            'itemOffered' => ['@type' => 'Service', ...$item],
                        ], $service['catalog']),
                    ]] : [],
                ],
                StructuredData::breadcrumbs([['Soluções', '/servicos'], [$service['serviceType'], '/'.$slug]]),
            ],
        ];
    }

    /**
     * SoftwareApplication só com o que é verificável: nome, categoria, sistema operacional e
     * descrição. Sem preço, oferta ou avaliação (não há dados reais publicados para isso).
     *
     * @return array<string, mixed>
     */
    public static function productJsonLd(string $slug): array
    {
        $product = self::PRODUCTS[$slug];

        return [
            '@context' => 'https://schema.org',
            '@graph' => [
                self::organization(),
                self::productNode($slug),
                StructuredData::breadcrumbs([['Sistemas', '/sistemas'], [$product['name'], '/sistemas/'.$slug]]),
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function productNode(string $slug): array
    {
        $product = self::PRODUCTS[$slug];

        return [
            '@type' => 'SoftwareApplication',
            'name' => $product['name'],
            'applicationCategory' => $product['category'],
            'operatingSystem' => $product['os'],
            'description' => $product['description'],
            'url' => StructuredData::url('/sistemas/'.$slug),
            'publisher' => ['@id' => StructuredData::organizationId()],
        ];
    }

    /**
     * URLs institucionais do sitemap: só as páginas canônicas e indexáveis (o blog é
     * acrescentado pelo SitemapBuilder).
     *
     * @return list<array{loc: string, changefreq: string, priority: string}>
     */
    public static function sitemapUrls(): array
    {
        return app(SitemapBuilder::class)->pageUrls();
    }
}
