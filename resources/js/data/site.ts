/**
 * Conteúdo institucional do site público (abrasilsistemas.com.br).
 *
 * Fonte única de serviços, produtos, processo e tecnologias. Para adicionar um
 * serviço ou produto: inclua a entrada aqui e o slug/SEO correspondente em
 * app/Support/PublicPages.php (rota e sitemap saem de lá).
 *
 * Regra editorial: nada de números, clientes ou resultados inventados. Primeiro o
 * problema e o resultado para a empresa; depois a tecnologia.
 */

import type { HeroImageKey } from '@/data/hero-images';

export type VisualKind =
    | 'system'
    | 'site'
    | 'landing'
    | 'app'
    | 'automation'
    | 'integration'
    | 'seo';

export type Service = {
    slug: string;
    /** Rótulo curto em menus e cards. */
    label: string;
    /** Uma frase para cards da home e da página de soluções. */
    summary: string;
    /** Valor gravado em `leads.product` quando o visitante vem desta página. */
    contactType: string;
    visual: VisualKind;
    /** Foto do hero (ver data/hero-images.ts). */
    heroImage: HeroImageKey;
    hero: { eyebrow: string; title: string; lead: string };
    /** Situações em que o serviço faz sentido — a dor da empresa. */
    problems: { title: string; items: string[] };
    /** O que entregamos, em linguagem de resultado. */
    offerings: { title: string; description: string }[];
    /** O que muda para a empresa. */
    outcomes: string[];
    /** Fluxos práticos exibidos como diagrama. */
    flows?: { title: string; steps: string[] }[];
    /** Etapas específicas do serviço (quando diferem do processo geral). */
    steps?: { title: string; description: string }[];
    faq: { question: string; answer: string }[];
    related: string[];
    /** Orientação do campo de mensagem no formulário da página. */
    formPlaceholder: string;
    /** Projeto web público: a página mostra o bloco "SEO técnico incluído". */
    seoIncluded?: boolean;
};

/** Estágio real do produto (conferido em 2026-12 nos projetos e nos sites publicados). */
export type ProductStatus = 'available' | 'review' | 'development';

export const productStatuses: Record<
    ProductStatus,
    { label: string; description: string }
> = {
    available: {
        label: 'Disponível',
        description: 'Em operação, com cadastro online aberto.',
    },
    review: {
        label: 'Em revisão',
        description:
            'Pronto e em revisão antes da liberação comercial; a equipe apresenta o sistema em demonstração.',
    },
    development: {
        label: 'Em desenvolvimento',
        description: 'Ainda não disponível para uso.',
    },
};

export type Product = {
    slug: string;
    status: ProductStatus;
    /** Recursos ainda não disponíveis, mostrados à parte para não serem confundidos com os atuais. */
    inDevelopment?: string[];
    /** Só quando o teste gratuito está publicado no site do produto. */
    freeTrial?: boolean;
    name: string;
    segment: string;
    tagline: string;
    logo: string;
    logoClass: string;
    /** Cor de destaque do produto (apenas detalhes; o site mantém a paleta institucional). */
    accent: string;
    problem: string;
    pains: string[];
    features: { title: string; description: string }[];
    outcomes: string[];
    platforms: string[];
    deployment: string;
    integrations: string[];
    screenshot?: { src: string; alt: string; width: number; height: number };
    /** Uma tarefa que o visitante vê funcionando na demonstração (só fluxos que existem no produto). */
    showcase: { title: string; description: string };
    /** Foto do segmento no hero (ver data/hero-images.ts). */
    heroImage: HeroImageKey;
    /** Site do produto. Sem domínio público confirmado, o botão secundário não aparece. */
    externalUrl?: string;
    /** Página de cadastro do teste gratuito, quando diferente da página do produto. */
    signupUrl?: string;
    /** Rótulo do botão secundário (padrão: "Criar conta e testar grátis"), quando o produto não tem teste gratuito. */
    secondaryCtaLabel?: string;
    contactType: string;
    faq: { question: string; answer: string }[];
};

/** Formato previsto para cases: Problema → Solução → Tecnologia → Resultado. */
export type CaseStudy = {
    slug: string;
    title: string;
    segment: string;
    problem: string;
    solution: string;
    technology: string[];
    /** Só resultados verificáveis e autorizados pelo cliente. */
    result: string;
    image?: string;
};

export const services: Service[] = [
    {
        slug: 'desenvolvimento-de-sistemas',
        label: 'Sistemas sob medida',
        summary:
            'Software construído em cima do processo real da empresa, quando uma ferramenta pronta não atende.',
        contactType: 'sistema_sob_medida',
        formPlaceholder:
            'Que processo o sistema precisa organizar, como ele funciona hoje e quem vai usar.',
        visual: 'system',
        heroImage: 'sistemas-sob-medida',
        hero: {
            eyebrow: 'Desenvolvimento de sistemas sob medida',
            title: 'O sistema certo para o jeito que a sua empresa trabalha.',
            lead: 'Quando a operação depende de planilhas, controles paralelos ou de um software que não acompanha o negócio, desenvolvemos um sistema que organiza o processo de ponta a ponta — e evolui junto com a empresa.',
        },
        problems: {
            title: 'Quando faz sentido desenvolver um sistema',
            items: [
                'A operação depende de planilhas que só uma pessoa entende',
                'Processos manuais consomem horas da equipe toda semana',
                'Informações ficam espalhadas entre e-mail, WhatsApp e cadernos',
                'O software atual não atende e as adaptações viraram gambiarras',
                'Os sistemas da empresa não conversam entre si',
                'Falta visão consolidada para decidir com segurança',
            ],
        },
        offerings: [
            {
                title: 'Sistemas administrativos e operacionais',
                description:
                    'Cadastros, fluxos de aprovação, ordens, agendas e controles que hoje estão em planilhas.',
            },
            {
                title: 'ERP e CRM específicos',
                description:
                    'Gestão comercial, atendimento e retaguarda moldados ao processo da empresa, sem módulos que ninguém usa.',
            },
            {
                title: 'Portais internos e de clientes',
                description:
                    'Áreas restritas para equipe, parceiros ou clientes acompanharem pedidos, documentos e status.',
            },
            {
                title: 'Dashboards operacionais',
                description:
                    'Indicadores calculados a partir dos dados reais da operação, atualizados sem montar relatório à mão.',
            },
            {
                title: 'Plataformas SaaS',
                description:
                    'Produtos digitais multiempresa, com assinatura, permissões e isolamento de dados — como os nossos próprios sistemas.',
            },
            {
                title: 'Modernização de sistemas legados',
                description:
                    'Substituição gradual de sistemas antigos, preservando dados e sem parar a operação.',
            },
        ],
        outcomes: [
            'Processo único, com responsáveis e histórico registrados',
            'Menos retrabalho e menos erros de digitação',
            'Informação disponível para quem precisa, na hora certa',
            'Base pronta para integrar, automatizar e crescer',
        ],
        steps: [
            {
                title: 'Diagnóstico',
                description:
                    'Mapeamos o processo atual, as pessoas envolvidas e onde estão as perdas.',
            },
            {
                title: 'Planejamento',
                description:
                    'Definimos escopo, prioridades e a arquitetura da solução antes de escrever código.',
            },
            {
                title: 'Interface',
                description:
                    'Desenhamos as telas com quem vai usar o sistema no dia a dia.',
            },
            {
                title: 'Desenvolvimento',
                description:
                    'Construímos em entregas curtas, com validação a cada etapa.',
            },
            {
                title: 'Integração',
                description:
                    'Conectamos o sistema às ferramentas e dados que a empresa já usa.',
            },
            {
                title: 'Implantação',
                description:
                    'Migramos dados, treinamos a equipe e colocamos em produção.',
            },
            {
                title: 'Evolução',
                description:
                    'Correções e evolução conforme as condições definidas na proposta.',
            },
        ],
        faq: [
            {
                question: 'Quanto custa desenvolver um sistema sob medida?',
                answer: 'Depende do escopo, das integrações e do número de perfis de usuário. Começamos por um diagnóstico do processo; com ele, apresentamos uma proposta com etapas, prioridades e prazos definidos.',
            },
            {
                question: 'Preciso ter tudo definido antes de começar?',
                answer: 'Não. O diagnóstico existe justamente para transformar a necessidade em escopo. Muitas vezes começamos pelo módulo que resolve a maior dor e evoluímos a partir dele.',
            },
            {
                question: 'O sistema fica sendo da minha empresa?',
                answer: 'As condições de propriedade, hospedagem e manutenção ficam definidas em contrato antes do início do projeto.',
            },
            {
                question: 'Vocês dão suporte depois da implantação?',
                answer: 'Sim. As condições de suporte e as revisões após a implantação ficam definidas na proposta, incluindo correções e evolução conforme a operação muda.',
            },
        ],
        related: [
            'integracao-de-sistemas-e-apis',
            'automacao-de-processos',
            'desenvolvimento-de-aplicativos',
        ],
        seoIncluded: true,
    },
    {
        slug: 'automacao-de-processos',
        label: 'Automação de processos',
        summary:
            'Rotinas repetitivas executadas sozinhas: notificações, cobranças, follow-ups, documentos e movimentação de dados.',
        contactType: 'automacao',
        formPlaceholder:
            'Qual rotina é repetitiva hoje, com que frequência acontece e quais sistemas participam.',
        visual: 'automation',
        heroImage: 'automacao',
        hero: {
            eyebrow: 'Automação de processos empresariais',
            title: 'Sua equipe cuida do que importa. O repetitivo acontece sozinho.',
            lead: 'Automatizamos as rotinas que hoje dependem de alguém lembrar, copiar e colar: avisos, cobranças, follow-ups, documentos, relatórios e a passagem de informação entre áreas e sistemas.',
        },
        problems: {
            title: 'Sinais de que um processo pode ser automatizado',
            items: [
                'Alguém copia dados de um sistema para outro todos os dias',
                'Clientes deixam de receber retorno porque ninguém lembrou',
                'Cobranças e lembretes são enviados um a um, manualmente',
                'Relatórios semanais tomam horas para ficar prontos',
                'Erros de digitação geram retrabalho e prejuízo',
                'Um departamento espera o outro para seguir o processo',
            ],
        },
        offerings: [
            {
                title: 'Notificações automáticas',
                description:
                    'Avisos por e-mail ou WhatsApp disparados por eventos: pedido aprovado, prazo vencendo, status alterado.',
            },
            {
                title: 'Cobrança e follow-up',
                description:
                    'Lembretes de pagamento, retorno de orçamentos e acompanhamento de leads no momento certo.',
            },
            {
                title: 'Atendimento',
                description:
                    'Registro de mensagens recebidas, distribuição para a equipe e acompanhamento do tempo de resposta.',
            },
            {
                title: 'Documentos e relatórios',
                description:
                    'Geração de documentos, recibos e relatórios a partir dos dados do sistema, sem montagem manual.',
            },
            {
                title: 'Movimentação de dados',
                description:
                    'Informações que fluem entre sistemas, planilhas e departamentos sem redigitação.',
            },
            {
                title: 'IA aplicada ao processo',
                description:
                    'Quando agrega: classificação de mensagens, leitura de documentos e apoio à triagem — sempre conectada ao fluxo e com revisão humana onde é necessária.',
            },
        ],
        outcomes: [
            'Menos trabalho repetitivo e menos erros',
            'Prazos e retornos avisados pelo sistema, sem depender de memória',
            'Departamentos integrados pelo mesmo fluxo de informação',
            'Equipe dedicada a atender, vender e decidir',
        ],
        flows: [
            {
                title: 'Captação comercial',
                steps: [
                    'Formulário do site',
                    'CRM',
                    'Notificação à equipe',
                    'Follow-up programado',
                    'Vendedor',
                ],
            },
            {
                title: 'Cobrança',
                steps: [
                    'Vencimento',
                    'Lembrete automático',
                    'Confirmação de pagamento',
                    'Baixa no financeiro',
                ],
            },
        ],
        faq: [
            {
                question: 'Automação é o mesmo que um robô de WhatsApp?',
                answer: 'Não. Mensagens automáticas são só uma parte. Automatizar é fazer a informação percorrer o processo sozinha — entre sistemas, pessoas e departamentos — com regras claras e registro do que aconteceu.',
            },
            {
                question: 'Que ferramentas vocês usam?',
                answer: 'Workflows, APIs, webhooks, filas e rotinas agendadas, escolhidos conforme o caso. Na nossa própria operação usamos n8n e integração com WhatsApp conectados ao CRM.',
            },
            {
                question:
                    'Dá para automatizar sem trocar os sistemas que já uso?',
                answer: 'Na maioria dos casos, sim. Quando o sistema atual oferece API, webhooks ou exportação de dados, a automação se conecta a ele.',
            },
            {
                question: 'E se a automação falhar?',
                answer: 'Os fluxos registram cada execução e falha, para que a equipe saiba o que aconteceu e nada se perca em silêncio.',
            },
        ],
        related: [
            'integracao-de-sistemas-e-apis',
            'desenvolvimento-de-sistemas',
            'criacao-de-landing-pages',
        ],
    },
    {
        slug: 'integracao-de-sistemas-e-apis',
        label: 'Integrações e APIs',
        summary:
            'Sistemas, plataformas e aplicativos trocando dados entre si, sem redigitação e sem planilha no meio.',
        contactType: 'integracao',
        formPlaceholder:
            'Quais sistemas precisam trocar dados, que informação deve circular e em que direção.',
        visual: 'integration',
        heroImage: 'integracoes',
        hero: {
            eyebrow: 'Integração de sistemas e APIs',
            title: 'Seus sistemas trabalhando como um só.',
            lead: 'ERP, CRM, loja virtual, financeiro, WhatsApp e aplicativos: conectamos as ferramentas da empresa para que a informação seja registrada uma vez e chegue a todos os lugares onde precisa estar.',
        },
        problems: {
            title: 'Quando a integração resolve',
            items: [
                'Pedidos da loja virtual são digitados de novo no ERP',
                'O financeiro não enxerga o que o comercial vendeu',
                'Dados de clientes divergem entre sistemas',
                'A equipe usa cinco ferramentas que não se falam',
                'Um parceiro precisa receber ou enviar dados automaticamente',
                'O aplicativo precisa consultar o sistema principal em tempo real',
            ],
        },
        offerings: [
            {
                title: 'ERP, CRM e e-commerce',
                description:
                    'Pedidos, clientes, estoque e preços sincronizados entre as plataformas.',
            },
            {
                title: 'Gateways de pagamento',
                description:
                    'Confirmação de pagamento recebida automaticamente por webhook e refletida no sistema.',
            },
            {
                title: 'WhatsApp',
                description:
                    'Envio e recebimento de mensagens integrados ao sistema, com status de entrega e histórico por cliente.',
            },
            {
                title: 'APIs para aplicativos e parceiros',
                description:
                    'Criação de APIs seguras para que aplicativos, parceiros e outros sistemas consumam seus dados.',
            },
            {
                title: 'Bancos de dados e sistemas próprios',
                description:
                    'Leitura e escrita em bases existentes, inclusive de sistemas legados.',
            },
            {
                title: 'Serviços de terceiros',
                description:
                    'Consumo de APIs externas — pagamentos, comunicação, logística — com tratamento de falhas e registro.',
            },
        ],
        outcomes: [
            'Informação registrada uma única vez',
            'Menos redigitação entre sistemas',
            'Dados consistentes em todas as áreas',
            'Base pronta para novos canais e aplicativos',
        ],
        flows: [
            {
                title: 'Operação conectada',
                steps: [
                    'ERP',
                    'Sistema',
                    'Aplicativo',
                    'WhatsApp',
                    'Financeiro',
                ],
            },
            {
                title: 'Do site à venda',
                steps: ['Site', 'Lead', 'CRM', 'Automação', 'Vendedor'],
            },
        ],
        faq: [
            {
                question: 'Meu sistema atual pode ser integrado?',
                answer: 'Se ele tiver API, webhooks, acesso ao banco de dados ou exportação de arquivos, quase sempre sim. Avaliamos isso no diagnóstico, antes de qualquer proposta.',
            },
            {
                question: 'Vocês também criam APIs?',
                answer: 'Sim. Desenvolvemos APIs REST autenticadas para aplicativos, parceiros e integrações entre sistemas próprios.',
            },
            {
                question: 'Integração é segura?',
                answer: 'Usamos autenticação por token, comunicação por HTTPS, validação dos dados recebidos e registro das chamadas. Credenciais ficam somente no servidor.',
            },
        ],
        related: [
            'automacao-de-processos',
            'desenvolvimento-de-sistemas',
            'desenvolvimento-de-aplicativos',
        ],
    },
    {
        slug: 'desenvolvimento-de-aplicativos',
        label: 'Aplicativos',
        summary:
            'Aplicativos Android e iOS para clientes, equipes de campo e operações internas, integrados aos seus sistemas.',
        contactType: 'aplicativo',
        formPlaceholder:
            'Quem vai usar o aplicativo, o que precisa fazer nele e com qual sistema ele deve conversar.',
        visual: 'app',
        heroImage: 'aplicativos',
        hero: {
            eyebrow: 'Desenvolvimento de aplicativos',
            title: 'A operação da empresa no bolso de quem precisa dela.',
            lead: 'Aplicativos para vendedores, técnicos, equipes externas e clientes — conectados ao sistema principal, para que o que acontece na rua chegue ao escritório na mesma hora.',
        },
        problems: {
            title: 'Para quem um aplicativo faz diferença',
            items: [
                'Equipes externas que anotam no papel e digitam depois',
                'Vendedores sem histórico do cliente durante a visita',
                'Técnicos que precisam registrar atendimento em campo',
                'Clientes que querem acompanhar pedidos e serviços',
                'Programas de relacionamento e fidelização',
                'Rotinas internas que precisam de mobilidade',
            ],
        },
        offerings: [
            {
                title: 'Aplicativos para equipes',
                description:
                    'Vendas, visitas, atendimento técnico e serviços externos com dados do sistema central.',
            },
            {
                title: 'Aplicativos para clientes',
                description:
                    'Portal do cliente, acompanhamento de pedidos e serviços, agendamentos e fidelização.',
            },
            {
                title: 'Android e iOS',
                description:
                    'Uma base de código para as duas plataformas, com publicação nas lojas.',
            },
            {
                title: 'Integração com o que já existe',
                description:
                    'O aplicativo conversa com o sistema web, o ERP ou o banco de dados por meio de APIs.',
            },
        ],
        outcomes: [
            'Informação de campo registrada na hora',
            'Equipe externa com os dados de que precisa',
            'Clientes acompanhando sem precisar ligar',
            'Uma única fonte de dados para web e mobile',
        ],
        flows: [
            {
                title: 'Venda em campo',
                steps: [
                    'Visita',
                    'Pedido no aplicativo',
                    'API',
                    'Sistema central',
                    'Faturamento',
                ],
            },
        ],
        faq: [
            {
                question: 'Vocês desenvolvem para Android e iOS?',
                answer: 'Sim. Usamos tecnologia multiplataforma, o que permite publicar nas duas lojas a partir de uma base de código.',
            },
            {
                question: 'O aplicativo funciona integrado ao meu sistema?',
                answer: 'Esse é o caso mais comum. Quando o sistema ainda não tem API, ela faz parte do projeto.',
            },
            {
                question: 'Vocês já têm aplicativos em uso?',
                answer: 'Sim. O VetorSales, nosso sistema comercial para equipes de vendas, tem aplicativo Android usado pelos vendedores em campo.',
            },
        ],
        related: [
            'integracao-de-sistemas-e-apis',
            'desenvolvimento-de-sistemas',
            'automacao-de-processos',
        ],
    },
    {
        slug: 'desenvolvimento-de-sites-para-empresas',
        label: 'Sites empresariais',
        summary:
            'Sites institucionais rápidos, encontráveis no Google e preparados para gerar contatos comerciais.',
        contactType: 'site',
        formPlaceholder:
            'O que a empresa faz, se já existe um site (informe o endereço) e o que ele precisa gerar.',
        visual: 'site',
        heroImage: 'sites',
        hero: {
            eyebrow: 'Criação de sites profissionais',
            title: 'Um site que trabalha pela sua empresa.',
            lead: 'O site é muitas vezes o primeiro contato de um cliente com a empresa. Desenvolvemos sites rápidos, bem estruturados e encontráveis, que apresentam com clareza o que a empresa faz e levam o visitante ao contato.',
        },
        problems: {
            title: 'Quando é hora de refazer o site',
            items: [
                'O site atual não gera nenhum contato',
                'Ele é lento ou quebra no celular',
                'A empresa não aparece no Google',
                'O conteúdo não reflete mais o que a empresa faz',
                'Atualizar qualquer texto depende de terceiros',
                'Não há como saber quantos visitantes viraram contatos',
            ],
        },
        offerings: [
            {
                title: 'Sites institucionais e empresariais',
                description:
                    'Estrutura de páginas e textos pensada para explicar a empresa e conduzir ao contato.',
            },
            {
                title: 'Portais',
                description:
                    'Sites com áreas restritas, conteúdo dinâmico e integração com sistemas.',
            },
            {
                title: 'SEO técnico e performance',
                description:
                    'Estrutura semântica, metadados, sitemap, dados estruturados e carregamento rápido.',
            },
            {
                title: 'Formulários e integrações',
                description:
                    'Contatos enviados direto para o CRM, e-mail ou WhatsApp da equipe.',
            },
            {
                title: 'Gerenciamento de conteúdo',
                description:
                    'Painel para editar blog, portfólio e depoimentos, quando a empresa precisa atualizar com frequência.',
            },
            {
                title: 'Infraestrutura e manutenção',
                description:
                    'Domínio, hospedagem, certificado HTTPS, publicação, monitoramento e atualizações.',
            },
        ],
        outcomes: [
            'Presença profissional coerente com o tamanho da empresa',
            'Contatos chegando organizados para a equipe comercial',
            'Base técnica preparada para buscadores',
            'Dados de acesso e conversão para decidir investimentos',
        ],
        flows: [
            {
                title: 'Do visitante ao contato',
                steps: [
                    'Busca no Google',
                    'Site',
                    'Formulário',
                    'CRM',
                    'Retorno da equipe',
                ],
            },
        ],
        faq: [
            {
                question: 'Quanto custa um site profissional?',
                answer: 'Depende do número de páginas, das integrações e da necessidade de painel de conteúdo. Depois de uma conversa breve, enviamos uma proposta com escopo e prazo definidos.',
            },
            {
                question: 'O site vai aparecer no Google?',
                answer: 'Todo projeto nasce com SEO técnico, conteúdo estruturado e boa performance. O posicionamento também depende da concorrência e da produção contínua de conteúdo.',
            },
            {
                question: 'Vocês cuidam de domínio e hospedagem?',
                answer: 'Sim. Orientamos e configuramos domínio, hospedagem, certificado de segurança e publicação.',
            },
            {
                question: 'Consigo atualizar o site sozinho?',
                answer: 'Quando faz sentido, o site inclui painel para editar blog, portfólio e outros conteúdos. Para mudanças estruturais, a manutenção fica com a nossa equipe.',
            },
        ],
        related: [
            'criacao-de-landing-pages',
            'seo-tecnico-e-otimizacao-de-sites',
            'integracao-de-sistemas-e-apis',
        ],
        seoIncluded: true,
    },
    {
        slug: 'criacao-de-landing-pages',
        label: 'Landing Pages',
        summary:
            'Páginas focadas em um objetivo — campanha, lançamento ou captação — com contato direto no CRM.',
        contactType: 'landing_page',
        formPlaceholder:
            'Qual oferta ou campanha, para quem e até quando a página precisa estar no ar.',
        visual: 'landing',
        heroImage: 'landing-pages',
        hero: {
            eyebrow: 'Criação de landing pages',
            title: 'Uma página, um objetivo, resultado mensurável.',
            lead: 'Para lançar um produto, divulgar um serviço, sustentar uma campanha ou validar uma ideia: landing pages rápidas, objetivas e conectadas ao processo comercial, com cada contato rastreado da origem ao atendimento.',
        },
        problems: {
            title: 'Quando usar uma landing page',
            items: [
                'Lançamento de produto ou serviço',
                'Campanhas de anúncios pagos',
                'Captação de leads para a equipe comercial',
                'Inscrições em eventos e treinamentos',
                'Validação de uma ideia antes de investir mais',
                'Apresentação de uma oferta específica',
            ],
        },
        offerings: [
            {
                title: 'Velocidade',
                description:
                    'Páginas leves, que carregam rápido no celular — onde a maior parte do tráfego de anúncios chega.',
            },
            {
                title: 'Foco em conversão',
                description:
                    'Mensagem clara, prova e chamada para ação, sem distrações.',
            },
            {
                title: 'Formulários integrados',
                description:
                    'Leads enviados direto para o CRM, com origem da campanha registrada.',
            },
            {
                title: 'WhatsApp',
                description:
                    'Contato imediato pelo WhatsApp, com mensagem já preenchida conforme a oferta.',
            },
            {
                title: 'Analytics e pixels',
                description:
                    'Configuração de ferramentas de análise e de pixels de anúncios para medir cada campanha.',
            },
            {
                title: 'SEO quando aplicável',
                description:
                    'Para páginas que também devem ser encontradas em buscas orgânicas.',
            },
        ],
        outcomes: [
            'Página da campanha independente do site principal',
            'Leads organizados e com origem identificada',
            'Custo por contato mensurável',
            'Decisões de investimento baseadas em dados',
        ],
        flows: [
            {
                title: 'Campanha conectada',
                steps: [
                    'Anúncio',
                    'Landing page',
                    'Formulário ou WhatsApp',
                    'CRM',
                    'Follow-up',
                ],
            },
        ],
        faq: [
            {
                question: 'Qual a diferença entre site e landing page?',
                answer: 'O site apresenta a empresa como um todo. A landing page tem um único objetivo — uma oferta, uma campanha, uma inscrição — e é desenhada para converter.',
            },
            {
                question: 'Os contatos chegam aonde?',
                answer: 'No destino que fizer sentido: CRM, e-mail ou WhatsApp da equipe, com a origem da campanha registrada.',
            },
            {
                question: 'Vocês configuram os pixels de anúncios?',
                answer: 'Sim. Instalamos as ferramentas de análise e os pixels das plataformas de anúncio, respeitando o consentimento de cookies do visitante.',
            },
        ],
        related: [
            'desenvolvimento-de-sites-para-empresas',
            'seo-tecnico-e-otimizacao-de-sites',
            'integracao-de-sistemas-e-apis',
        ],
        seoIncluded: true,
    },
    {
        slug: 'seo-tecnico-e-otimizacao-de-sites',
        label: 'SEO e performance',
        summary:
            'Auditoria, correções técnicas e acompanhamento para sites e aplicações que já estão no ar serem encontrados nas buscas.',
        contactType: 'seo',
        formPlaceholder:
            'Endereço do site, o que você espera da busca orgânica e, se houver, quem cuida do site hoje.',
        visual: 'seo',
        heroImage: 'seo',
        hero: {
            eyebrow: 'SEO técnico, performance e otimização digital',
            title: 'Seu site encontrado por quem já procura o que a sua empresa faz.',
            lead: 'Auditamos, corrigimos e acompanhamos sites e aplicações web que já estão no ar: estrutura técnica, velocidade, dados estruturados e conteúdo, para que os buscadores entendam a empresa e o visitante encontre o caminho até o contato.',
        },
        problems: {
            title: 'Sinais de que o site precisa de SEO',
            items: [
                'A empresa não aparece quando alguém pesquisa o próprio serviço',
                'O site é lento, principalmente no celular',
                'Páginas importantes não aparecem no Google',
                'Títulos e descrições repetidos ou gerados automaticamente',
                'Mudanças de endereço deixaram links quebrados',
                'Não há dados para saber de onde vêm as visitas',
            ],
        },
        offerings: [
            {
                title: 'Auditoria técnica',
                description:
                    'Indexação, canonical, sitemap, robots.txt, redirecionamentos, links quebrados e metadados de cada página.',
            },
            {
                title: 'Performance',
                description:
                    'Carregamento no celular, imagens, scripts e os indicadores de experiência que o Google mede.',
            },
            {
                title: 'Dados estruturados',
                description:
                    'Marcação schema.org pertinente à empresa, aos serviços e aos artigos, só com dados reais.',
            },
            {
                title: 'Conteúdo e estrutura',
                description:
                    'Hierarquia de títulos, links internos, intenção de busca e pautas para o blog.',
            },
            {
                title: 'Search Console e Analytics',
                description:
                    'Configuração e leitura dos dados oficiais de busca e de visitas, respeitando o consentimento de cookies.',
            },
            {
                title: 'Acompanhamento',
                description:
                    'Relatórios periódicos, recomendações e correções conforme o site e a concorrência mudam.',
            },
        ],
        outcomes: [
            'Páginas certas indexadas, áreas privadas fora do índice',
            'Site mais rápido para o visitante e para o buscador',
            'Decisões baseadas nos dados do Search Console',
            'Mais chances de aparecer para quem procura o serviço',
        ],
        faq: [],
        related: [
            'desenvolvimento-de-sistemas',
            'desenvolvimento-de-sites-para-empresas',
            'integracao-de-sistemas-e-apis',
        ],
    },
];

/**
 * SEO técnico que acompanha todo projeto web público da ABrasil (sites, landing pages,
 * portais e sistemas com páginas públicas). Não inclui conteúdo contínuo, monitoramento
 * nem consultoria: isso é o serviço de SEO profissional.
 */
export const includedSeo = {
    title: 'SEO técnico incluído em todos os nossos projetos web.',
    description:
        'Sites, landing pages, portais e sistemas com páginas públicas já saem preparados para os mecanismos de busca, sem custo à parte.',
    items: [
        'Estrutura HTML semântica',
        'Metadados individualizados por página',
        'Sitemap XML',
        'URLs amigáveis',
        'Canonical',
        'Dados estruturados pertinentes',
        'Otimização técnica de carregamento',
        'Configuração de indexabilidade',
        'Compatibilidade com mecanismos de busca',
    ],
    privacy:
        'Nos sistemas web, só as páginas públicas relevantes são indexadas. Painéis, áreas autenticadas, dados de clientes e informações comerciais privadas ficam fora dos buscadores.',
    notIncluded:
        'Produção contínua de conteúdo, monitoramento de posições e consultoria fazem parte do serviço de SEO profissional, contratado à parte.',
};

/** Landing page do serviço de SEO profissional (/seo-tecnico-e-otimizacao-de-sites). */
export const seoOffer = {
    benefits: [
        {
            title: 'Visitas de quem já tem a necessidade',
            description:
                'A busca orgânica traz pessoas que procuram exatamente o que a empresa oferece, no momento em que estão decidindo.',
        },
        {
            title: 'Um canal que não para quando a verba acaba',
            description:
                'Diferente do anúncio, a página bem posicionada continua recebendo visitas sem custo por clique.',
        },
        {
            title: 'Site mais rápido e confiável',
            description:
                'As correções técnicas melhoram a experiência de quem visita, não só a leitura dos buscadores.',
        },
        {
            title: 'Decisão com dados oficiais',
            description:
                'Search Console e Analytics mostram o que as pessoas pesquisam, quais páginas recebem visitas e o que precisa de atenção.',
        },
    ],
    modalities: [
        {
            name: 'SEO Essencial',
            audience:
                'Para empresas que já têm site e querem a base técnica correta.',
            description:
                'Auditoria e implantação técnica do que impede o site de ser bem lido pelos buscadores.',
            items: [
                'Auditoria técnica completa',
                'Metadados, canonical e indexabilidade',
                'Sitemap XML e robots.txt',
                'Redirecionamentos e links quebrados',
                'Configuração do Search Console',
            ],
        },
        {
            name: 'SEO Profissional',
            audience:
                'Para sites e aplicações em que a busca orgânica é canal de vendas.',
            description:
                'Auditoria aprofundada e correções técnicas, de performance e editoriais.',
            items: [
                'Tudo do SEO Essencial',
                'Performance e Core Web Vitals',
                'Dados estruturados (schema.org)',
                'Estrutura de conteúdo e links internos',
                'Plano de palavras-chave por intenção',
            ],
            highlight: true,
        },
        {
            name: 'SEO Gerenciado',
            audience: 'Para quem quer acompanhamento contínuo.',
            description:
                'Acompanhamento recorrente do desempenho orgânico, com melhorias contínuas.',
            items: [
                'Relatórios periódicos com dados oficiais',
                'Recomendações e correções contínuas',
                'Pautas e revisão de conteúdo',
                'Monitoramento de indexação e erros',
                'Acompanhamento após mudanças no site',
            ],
        },
    ],
    steps: [
        {
            title: 'Solicitação',
            description:
                'Você informa o endereço do site e o que espera da busca orgânica.',
        },
        {
            title: 'Análise inicial',
            description:
                'Avaliamos o site e indicamos os problemas mais relevantes e a modalidade adequada.',
        },
        {
            title: 'Proposta',
            description:
                'Escopo, prazos e entregas definidos conforme o tamanho e a tecnologia do site.',
        },
        {
            title: 'Correções',
            description:
                'Implantamos as correções técnicas ou entregamos o plano para a sua equipe.',
        },
        {
            title: 'Acompanhamento',
            description:
                'Medimos pelos dados do Search Console e ajustamos o que for preciso.',
        },
    ],
    faq: [
        {
            question: 'Vocês garantem a primeira posição no Google?',
            answer: 'Não. Ninguém controla o ranqueamento do Google, e quem garante posição está prometendo o que não pode cumprir. O que entregamos é um site tecnicamente correto, rápido e bem estruturado, além de acompanhamento com dados oficiais.',
        },
        {
            question: 'Em quanto tempo aparecem resultados?',
            answer: 'Correções técnicas costumam ser percebidas pelos buscadores em algumas semanas, conforme o Google volta a rastrear as páginas. O ganho de visitas orgânicas depende da concorrência, do conteúdo e da autoridade do site, e normalmente aparece ao longo de meses.',
        },
        {
            question: 'Meu site não foi feito pela ABrasil. Vocês atendem?',
            answer: 'Sim. A análise inicial verifica a tecnologia do site (WordPress, plataformas de loja, sistemas próprios) e indica o que pode ser corrigido e como.',
        },
        {
            question: 'Qual a diferença entre SEO e anúncios pagos?',
            answer: 'O anúncio aparece enquanto há verba e cobra por clique. O SEO trabalha a presença orgânica, que leva mais tempo para crescer, mas não depende de pagamento por visita. Os dois podem ser usados juntos.',
        },
        {
            question: 'Quanto custa?',
            answer: 'Depende do tamanho do site, da tecnologia e da modalidade. Depois da análise inicial, enviamos uma proposta com escopo e prazos definidos.',
        },
        {
            question: 'Os sites que vocês desenvolvem já vêm com SEO?',
            answer: 'Sim. Todo projeto web público da ABrasil sai com SEO técnico incluído. O SEO profissional é para sites que já existem e para quem quer acompanhamento contínuo.',
        },
    ],
};

export const products: Product[] = [
    {
        slug: 'vetoros',
        status: 'available',
        freeTrial: true,
        heroImage: 'vetoros',
        name: 'VetorOS',
        segment: 'Assistências técnicas',
        tagline: 'A operação da assistência técnica em um só sistema.',
        logo: '/images/logo_os.png',
        logoClass: 'rounded-xl object-contain',
        accent: 'text-sky-700',
        problem:
            'Assistências técnicas costumam controlar ordens de serviço em cadernos, grupos de WhatsApp e planilhas. O resultado é cliente ligando para saber do aparelho, peça que some do estoque e caixa que não fecha.',
        pains: [
            'Informações de clientes e equipamentos espalhadas',
            'Clientes ligando o dia inteiro para saber o status',
            'Estoque de peças sem controle real',
            'Financeiro desconectado da operação',
        ],
        features: [
            {
                title: 'Ordens de serviço e orçamentos',
                description:
                    'Do recebimento do equipamento à entrega, com orçamento, aprovação, pagamentos e recibos.',
            },
            {
                title: 'Clientes e equipamentos',
                description:
                    'Histórico completo de cada cliente e de cada aparelho atendido.',
            },
            {
                title: 'Portal do cliente',
                description:
                    'O cliente acompanha a ordem de serviço por um link, sem precisar ligar.',
            },
            {
                title: 'Follow-ups e cobranças',
                description:
                    'Acompanhamento de orçamentos pendentes e de valores a receber.',
            },
            {
                title: 'Peças, estoque e vendas',
                description:
                    'Entrada e saída de peças e produtos, vendas de balcão e controle de estoque.',
            },
            {
                title: 'Financeiro e indicadores',
                description:
                    'Caixa, despesas, garantia, avaliações de clientes e painel com as prioridades do dia.',
            },
        ],
        outcomes: [
            'Histórico de cliente e equipamento em um só lugar',
            'Status da OS visível sem a equipe parar para responder',
            'Estoque com entrada, saída e alerta de reposição',
            'Financeiro conectado à operação',
        ],
        platforms: [
            'Web (computador, tablet e celular)',
            'Portal do cliente por link',
        ],
        deployment:
            'SaaS na nuvem: cadastro online, sem instalação, com 14 dias de teste gratuito sem cartão de crédito.',
        integrations: [
            'Envio de e-mails com SMTP próprio da empresa',
            'Atalho para os emissores fiscais oficiais',
        ],
        screenshot: {
            src: '/images/dashboard-vetoros.webp',
            alt: 'Painel do VetorOS com prioridades do dia, clientes, ordens, agenda e mensagens',
            width: 1926,
            height: 934,
        },
        externalUrl: 'https://vetoros.com.br',
        showcase: {
            title: 'Acompanhar uma ordem de serviço da entrada à conclusão',
            description:
                'O equipamento é recebido, o orçamento é aprovado, as peças saem do estoque e a entrega gera o recibo. Durante todo o processo, o cliente acompanha o status pelo link do portal.',
        },
        contactType: 'vetoros',
        faq: [
            {
                question: 'Preciso instalar alguma coisa?',
                answer: 'Não. O VetorOS funciona no navegador, em computador, tablet ou celular.',
            },
            {
                question: 'Como funciona o teste?',
                answer: 'O cadastro é feito online e libera 14 dias de acesso completo, sem pedir cartão de crédito.',
            },
            {
                question: 'Posso pedir uma demonstração?',
                answer: 'Sim. Fale com a equipe e apresentamos o sistema com base na rotina da sua assistência.',
            },
        ],
    },
    {
        slug: 'vetorsales',
        status: 'available',
        freeTrial: true,
        heroImage: 'vetorsales',
        name: 'VetorSales',
        segment: 'Representantes e equipes de vendas',
        tagline: 'Da visita ao pedido, com a equipe comercial sob controle.',
        logo: '/images/logo_vetorsales.png',
        logoClass: 'rounded-xl bg-white object-contain p-1',
        accent: 'text-emerald-700',
        problem:
            'Sistema comercial para representantes e equipes de vendas, com gestão de clientes, produtos, pedidos, condições comerciais, comissões e indicadores de desempenho. Atende distribuidores, atacadistas e indústrias de diferentes segmentos — inclusive o mercado pet.',
        pains: [
            'Pedido anotado no papel e digitado depois, com erro',
            'Vendedor sem histórico do cliente na visita',
            'Desconto e preço negociados sem regra',
            'Comissões calculadas manualmente',
            'Gestor sem visibilidade da equipe de campo',
        ],
        features: [
            {
                title: 'Carteira de clientes',
                description:
                    'Clientes, contatos e dados comerciais organizados por vendedor e região.',
            },
            {
                title: 'Catálogo de produtos',
                description:
                    'Produtos com marca, categoria, preço e estoque de referência.',
            },
            {
                title: 'Pedidos em campo',
                description:
                    'Pedido montado no painel ou no aplicativo, com itens, descontos e totais calculados pelo sistema.',
            },
            {
                title: 'Tabelas e condições comerciais',
                description:
                    'Preços, limites e regras comerciais aplicados no momento da emissão do pedido.',
            },
            {
                title: 'Comissões',
                description:
                    'Comissões registradas a partir dos pedidos, sem planilha.',
            },
            {
                title: 'Indicadores de desempenho',
                description:
                    'Painel do gestor com clientes, visitas, pedidos e resultados da equipe.',
            },
        ],
        outcomes: [
            'Pedido registrado ainda na visita',
            'Carteira e histórico na mão do vendedor',
            'Condições comerciais aplicadas pelo sistema',
            'Comissões sem planilha',
            'Visão clara do desempenho da equipe',
        ],
        platforms: ['Painel web', 'Aplicativo Android'],
        screenshot: {
            src: '/images/dashboard-vetorsales.webp',
            alt: 'Painel do VetorSales com valor e quantidade de pedidos, ticket médio, evolução mensal, comissões e ranking de representantes',
            width: 1440,
            height: 900,
        },
        deployment:
            'SaaS na nuvem: cadastro online, sem instalação, com 14 dias de teste gratuito sem cartão de crédito.',
        integrations: ['Aplicativo Android sincronizado com o painel web'],
        externalUrl: 'https://vetorsales.com.br',
        signupUrl: 'https://vetorsales.com.br/register',
        showcase: {
            title: 'Montar um pedido durante a visita',
            description:
                'O vendedor escolhe o cliente, adiciona os itens com a tabela de preço e as condições comerciais, e o sistema calcula descontos, totais e a comissão do pedido.',
        },
        contactType: 'vetorsales',
        faq: [
            {
                question: 'O VetorSales atende apenas o mercado pet?',
                answer: 'Não. Ele foi pensado para equipes de vendas de diferentes segmentos — distribuidores, atacadistas e indústrias com representantes. O mercado pet continua atendido como um desses segmentos.',
            },
            {
                question: 'O aplicativo funciona em qualquer celular?',
                answer: 'O aplicativo de campo é para Android; a gestão é feita no painel web.',
            },
            {
                question: 'Como funciona o teste?',
                answer: 'O cadastro é feito online e libera 14 dias de acesso completo, sem pedir cartão de crédito.',
            },
            {
                question: 'Posso pedir uma demonstração?',
                answer: 'Sim. Fale com a equipe e mostramos o sistema com base na rotina da sua equipe comercial.',
            },
        ],
    },
    {
        slug: 'vetorleads',
        status: 'available',
        heroImage: 'vetorleads',
        name: 'VetorLeads',
        segment: 'Prospecção e funil de vendas',
        tagline:
            'Da empresa captada à oportunidade ganha, com o funil comercial organizado.',
        logo: '/images/logo_vetorleads.webp',
        logoClass: 'rounded-xl bg-white object-contain p-1',
        accent: 'text-emerald-700',
        problem:
            'Plataforma para organizar a prospecção e acompanhar oportunidades comerciais, reunindo gestão de leads, funil de vendas, atendimento por WebChat e WhatsApp e recursos de inteligência artificial para apoio comercial.',
        pains: [
            'Empresas prospectadas em planilhas espalhadas',
            'Contatos repetidos e leads duplicados',
            'Negociações sem etapa, responsável ou próximo contato',
            'Conversas de site e WhatsApp sem organização',
            'Pipeline sem números para a equipe comercial',
        ],
        features: [
            {
                title: 'Captura de empresas',
                description:
                    'Empresas encontradas no Google Maps e enviadas pela extensão AB Prospect em lotes, sem duplicar as que já estão cadastradas.',
            },
            {
                title: 'Qualificação dos prospects',
                description:
                    'Score de aderência ao produto, com os motivos de cada nota, para priorizar quem tem mais chance de compra.',
            },
            {
                title: 'Funil Kanban configurável',
                description:
                    'Oportunidades em etapas, de Novo a Ganho ou Perdido, com responsáveis, valores estimados e motivo de perda.',
            },
            {
                title: 'Follow-ups e atividades',
                description:
                    'Registro de contatos, agenda do próximo passo e lista dos follow-ups vencidos.',
            },
            {
                title: 'Central de atendimento',
                description:
                    'Conversas de WebChat e WhatsApp reunidas em um só lugar, nos canais liberados para a empresa.',
            },
            {
                title: 'Inteligência artificial',
                description:
                    'Recursos de IA para apoio comercial, como o atendimento com IA, conforme a franquia contratada.',
            },
        ],
        outcomes: [
            'Prospecção organizada em um só lugar',
            'Prioridades claras para a equipe comercial',
            'Negociações com etapa, responsável e próximo contato',
            'Conversas do site e do WhatsApp reunidas, com histórico',
            'Indicadores de captação, atendimento e vendas',
        ],
        platforms: ['Painel web', 'Extensão para navegador'],
        screenshot: {
            src: '/images/dashboard-vetorleads.webp',
            alt: 'Painel do VetorLeads com empresas encontradas, leads adicionados ao CRM, conversas de atendimento, oportunidades abertas e negócios ganhos',
            width: 1440,
            height: 900,
        },
        deployment:
            'SaaS na nuvem: cadastro online e acesso pelo navegador, sem instalação.',
        integrations: [
            'Extensão AB Prospect (Google Maps)',
            'WebChat do site',
            'WhatsApp, sob liberação por empresa',
        ],
        externalUrl: 'https://vetorleads.com.br',
        secondaryCtaLabel: 'Conhecer o sistema',
        showcase: {
            title: 'Levar uma empresa da prospecção à oportunidade ganha',
            description:
                'A empresa é captada no Google Maps pela extensão AB Prospect, recebe o score de aderência e avança no funil Kanban, com responsável e próximo contato.',
        },
        contactType: 'vetorleads',
        faq: [
            {
                question: 'Qual a diferença entre o VetorLeads e o VetorSales?',
                answer: 'O VetorLeads cuida da prospecção e do funil de oportunidades. O VetorSales cuida da carteira de clientes, dos pedidos e das comissões da equipe de vendas. Cada um tem foco próprio.',
            },
            {
                question: 'O WhatsApp está incluído em todos os planos?',
                answer: 'Não. O atendimento por WhatsApp depende de liberação específica para cada empresa e não faz parte do acesso padrão.',
            },
            {
                question: 'Como funciona o funil comercial?',
                answer: 'As oportunidades ficam em etapas no Kanban, de Novo a Ganho ou Perdido. Proprietários e administradores podem renomear as etapas e mudar a ordem das etapas abertas.',
            },
            {
                question: 'Posso pedir uma demonstração?',
                answer: 'Sim. Fale com a equipe e mostramos o sistema com base na rotina da sua área comercial.',
            },
        ],
    },
    {
        slug: 'vetorsmart',
        status: 'review',
        heroImage: 'vetorsmart',
        name: 'VetorSmart',
        segment: 'Empresas prestadoras de serviços',
        tagline: 'Do site ao serviço concluído, com a operação em um só lugar.',
        logo: '/images/logo_vetorsmart.webp',
        logoClass: 'rounded-xl bg-white object-contain p-1',
        accent: 'text-blue-700',
        problem:
            'Quem presta serviços costuma ter o site em um lugar, a agenda em outro e os pedidos espalhados no celular. O VetorSmart reúne site da empresa, atendimento no site, agenda, clientes e solicitações de serviço na mesma plataforma.',
        pains: [
            'Pedidos de serviço perdidos entre conversas',
            'Agenda dos profissionais sem visão única',
            'Site que não conversa com a operação',
            'Falta de histórico de clientes e serviços',
        ],
        features: [
            {
                title: 'Site da empresa',
                description:
                    'Site profissional gerenciado no painel, com opção de domínio próprio, metadados e sitemap.',
            },
            {
                title: 'Atendimento virtual no site',
                description:
                    'Recepção do visitante e agendamento pelo chat, com passagem para a equipe na mesma conversa.',
            },
            {
                title: 'Agenda',
                description:
                    'Disponibilidade dos profissionais, reserva de horário, reagendamento e bloqueios.',
            },
            {
                title: 'Solicitações de serviço',
                description:
                    'Acompanhamento de cada pedido, da triagem à conclusão.',
            },
            {
                title: 'Clientes, serviços e profissionais',
                description: 'Cadastros e histórico reunidos na plataforma.',
            },
            {
                title: 'Indicadores operacionais',
                description: 'Números da operação no painel da empresa.',
            },
        ],
        outcomes: [
            'Pedidos do site chegando organizados à equipe',
            'Agenda dos profissionais em uma visão única',
            'Histórico de clientes e serviços preservado',
        ],
        inDevelopment: [
            'Interpretação de mensagens por modelo de IA',
            'Painel Meu Crescimento',
            'Pedido de avaliação no Google',
            'Atendimento por WhatsApp',
            'Aplicativo',
        ],
        platforms: ['Web (computador, tablet e celular)'],
        deployment:
            'Em revisão antes da liberação comercial: apresentação conduzida pela equipe em demonstração.',
        integrations: ['Domínio próprio para o site da empresa'],
        externalUrl: 'https://vetorsmart.com.br',
        secondaryCtaLabel: 'Visitar o site do VetorSmart',
        showcase: {
            title: 'Receber um agendamento pelo site',
            description:
                'O visitante conversa com o atendimento virtual no site da empresa, escolhe um horário disponível e o pedido chega à agenda do profissional.',
        },
        contactType: 'vetorsmart',
        faq: [
            {
                question: 'O VetorSmart já pode ser contratado?',
                answer: 'O VetorSmart está pronto e em revisão antes da liberação comercial. Enquanto isso, apresentamos o sistema em demonstração e avaliamos o uso na sua empresa.',
            },
            {
                question: 'Para quem ele foi feito?',
                answer: 'Para empresas e profissionais que prestam serviços, como climatização, elétrica, manutenção, beleza e assistência técnica.',
            },
            {
                question: 'Qual a diferença para o VetorOS?',
                answer: 'O VetorOS é voltado à assistência técnica, com ordens de serviço, peças e financeiro. O VetorSmart parte da presença digital e da agenda de quem presta serviços em geral.',
            },
            {
                question: 'O que ainda está em desenvolvimento?',
                answer: 'A interpretação de mensagens por modelo de IA, o painel Meu Crescimento, o pedido de avaliação no Google, o atendimento por WhatsApp e o aplicativo.',
            },
        ],
    },
    {
        // Dados conferidos no projeto vetorflex (catálogo de aplicações, página comercial e docs/COMMERCIAL.md).
        // Ainda sem domínio público: sem externalUrl e sem teste gratuito publicado.
        slug: 'vetorflex',
        status: 'review',
        heroImage: 'vetorflex',
        name: 'VetorFlex',
        segment: 'Pequenos negócios',
        tagline: 'Gestão modular, com as aplicações que o seu negócio usa.',
        logo: '/images/logo_vetorflex.webp',
        logoClass: 'rounded-xl bg-white object-contain p-1',
        accent: 'text-teal-700',
        problem:
            'Pequenos negócios costumam pagar por sistemas grandes demais ou controlar vendas, estoque e contas em ferramentas separadas. No VetorFlex, a empresa escolhe as aplicações de que precisa (clientes, produtos, compras, vendas, PDV, estoque, financeiro, Pix e documentos fiscais) e inclui outras conforme cresce.',
        pains: [
            'Sistema de gestão com módulos que a empresa não usa',
            'Vendas, estoque e contas controlados em lugares diferentes',
            'Balcão sem frente de caixa organizada',
            'Custo e saldo de mercadorias difíceis de conferir',
        ],
        features: [
            {
                title: 'Vendas e PDV',
                description:
                    'Orçamento que vira venda, entregas, retiradas e devoluções, e frente de caixa com pagamentos combinados, sangrias e suprimentos.',
            },
            {
                title: 'Produtos e estoque',
                description:
                    'Catálogo com variações e código de barras, saldos por depósito, transferências, inventário e alerta de estoque mínimo.',
            },
            {
                title: 'Compras',
                description:
                    'Fornecedores, pedidos de compra e recebimentos, com custo médio atualizado.',
            },
            {
                title: 'Financeiro',
                description:
                    'Contas a pagar e a receber, parcelas, recorrências, fluxo de caixa e conciliação.',
            },
            {
                title: 'Pagamentos por Pix',
                description:
                    'Cobrança com QR Code e link pela conta da própria empresa no provedor, com confirmação automática.',
            },
            {
                title: 'Documentos fiscais',
                description:
                    'NFS-e, NF-e e NFC-e pelo provedor fiscal integrado, depois de configurado e homologado para a empresa.',
            },
        ],
        outcomes: [
            'Só as aplicações que a empresa usa',
            'Venda, estoque e financeiro conectados',
            'Novas aplicações incluídas sem perder os dados',
        ],
        platforms: ['Web (computador, tablet e celular)'],
        deployment:
            'Em revisão antes da liberação comercial: apresentação conduzida pela equipe em demonstração.',
        integrations: [
            'Pix pela conta da empresa no provedor',
            'Provedor de documentos fiscais',
        ],
        screenshot: {
            src: '/images/dashboard-vetorflex.webp',
            alt: 'Painel do VetorFlex com as aplicações da empresa: clientes, produtos, compras, vendas, financeiro e estoque',
            width: 1440,
            height: 900,
        },
        showcase: {
            title: 'Montar o sistema com as aplicações da empresa',
            description:
                'A empresa escolhe as aplicações, registra uma venda no PDV e vê a baixa no estoque e o lançamento no financeiro.',
        },
        contactType: 'vetorflex',
        faq: [
            {
                question: 'O VetorFlex já pode ser contratado?',
                answer: 'O VetorFlex está pronto e em revisão antes da liberação comercial. Enquanto isso, apresentamos o sistema em demonstração a partir da rotina da sua empresa.',
            },
            {
                question: 'Preciso usar todas as aplicações?',
                answer: 'Não. Cada aplicação funciona sozinha. Quando uma depende de outra, o sistema mostra e inclui a dependência automaticamente.',
            },
            {
                question: 'Posso incluir ou remover aplicações depois?',
                answer: 'Sim. O responsável pela empresa gerencia as aplicações no painel. Remover uma aplicação preserva os dados já registrados.',
            },
            {
                question: 'O sistema emite nota fiscal e recebe Pix?',
                answer: 'As aplicações Documentos Fiscais e Pagamentos usam a conta da própria empresa nos provedores integrados. Elas exigem configuração, como certificado digital e credenciais, e só liberam a operação real depois de homologadas.',
            },
        ],
    },
];

/** Nomes dos produtos em texto corrido ("VetorOS, VetorSales, VetorLeads e VetorSmart"). */
export function productNames(list: Product[] = products): string {
    const names = list.map((product) => product.name);

    return names.length > 1
        ? `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`
        : names.join('');
}

/** Diferenciais da empresa: só o que é prática de trabalho verificável. */
export const differentials = [
    {
        title: 'Processo antes da tecnologia',
        description:
            'Começamos por como a operação funciona e onde ela perde tempo. A ferramenta vem depois.',
    },
    {
        title: 'Contato com quem desenvolve',
        description:
            'Você conversa direto com a equipe técnica, do diagnóstico à implantação.',
    },
    {
        title: 'Escopo por escrito',
        description:
            'Etapas, entregas e prazos definidos na proposta, antes de começar.',
    },
    {
        title: 'Experiência com produto próprio',
        description:
            'Criamos, publicamos e mantemos os nossos sistemas. A mesma engenharia vale para o seu projeto.',
    },
    {
        title: 'Tudo conectado',
        description:
            'Site, sistema, aplicativo e atendimento trocando dados, sem redigitação.',
    },
    {
        title: 'Evolução depois da entrega',
        description:
            'Correções e evolução conforme a empresa muda, nas condições definidas na proposta.',
    },
] as const;

/** Assinatura curta da marca (rodapé e comunicação institucional). */
export const brandSignature =
    'Criamos sistemas para quem faz a empresa funcionar.';

/** Apresentação da ABrasil na seção de diferenciais da home. */
export const aboutPitch = {
    title: 'Gostamos de criar sistemas. Gostamos de entender como sua empresa funciona.',
    description:
        'Desenvolvemos e mantemos nossos próprios produtos. Nos projetos sob medida, começamos pela rotina do cliente: conversamos com quem usa o sistema no dia a dia e entendemos onde a equipe perde tempo. Depois da implantação, acompanhamos o uso conforme o combinado na proposta.',
} as const;

/**
 * Acompanhamento depois da implantação. Prazos de suporte e revisões variam por projeto e
 * ficam na proposta: não publicar SLA aqui sem confirmação comercial.
 */
export const followUp = {
    title: 'Depois da implantação, acompanhamos o uso de verdade.',
    description:
        'Um sistema só está pronto quando a equipe consegue usá-lo na rotina. Por isso, depois de colocar em produção, voltamos para conferir o uso com quem trabalha com ele.',
    example: {
        title: 'Um exemplo, numa assistência técnica',
        description:
            'Conferimos com a equipe se ela consegue localizar uma OS pendente e identificar quem precisa dar o próximo retorno ao cliente. Se a tela não ajuda, ajustamos.',
    },
    items: [
        {
            title: 'Revisão do uso',
            description:
                'Conferimos com quem usa o sistema se as telas ajudam na rotina e ajustamos o que atrapalha.',
        },
        {
            title: 'Condições por escrito',
            description:
                'As condições de suporte e as revisões após a implantação ficam definidas na proposta.',
        },
    ],
} as const;

export const homeFaq = [
    {
        question: 'Quanto custa um projeto?',
        answer: 'Depende do escopo, das integrações e do prazo. Depois de uma conversa de diagnóstico, enviamos uma proposta com etapas, entregas e valores definidos por escrito.',
    },
    {
        question: 'Preciso de um sistema pronto ou sob medida?',
        answer: 'Se um dos nossos produtos atende à sua rotina, ele é o caminho mais rápido. Quando o processo é específico ou precisa integrar ferramentas que você já usa, o sob medida costuma fazer mais sentido. Indicamos o caminho no diagnóstico.',
    },
    {
        question: 'Vocês atendem empresas de qualquer região?',
        answer: 'Sim. O atendimento é remoto para empresas de todo o Brasil, com reuniões por vídeo, telefone ou mensagem.',
    },
    {
        question: 'Já tenho um site ou sistema. Dá para aproveitar?',
        answer: 'Muitas vezes, sim. Avaliamos o que existe e indicamos se vale corrigir, integrar, modernizar aos poucos ou substituir.',
    },
    {
        question: 'O que acontece depois que o projeto entra no ar?',
        answer: 'Seguimos com suporte, correções e evolução. As condições de manutenção, hospedagem e propriedade ficam definidas em contrato.',
    },
    {
        question: 'Como meus dados são usados?',
        answer: 'Os dados do formulário servem para responder ao seu contato. Novidades só são enviadas a quem marca a opção, e você pode pedir a exclusão a qualquer momento.',
    },
];

/** Processo de trabalho da ABrasil, usado na home e nas páginas institucionais. */
export const processSteps = [
    {
        title: 'Entendimento',
        description:
            'Entendemos o processo, as pessoas envolvidas e o problema a resolver.',
    },
    {
        title: 'Planejamento',
        description:
            'Definimos solução, arquitetura, prioridades e etapas de entrega.',
    },
    {
        title: 'Desenvolvimento',
        description: 'Construímos em etapas, com validação a cada entrega.',
    },
    {
        title: 'Integração',
        description:
            'Conectamos os sistemas e ferramentas que a operação já usa.',
    },
    {
        title: 'Implantação',
        description:
            'Colocamos em produção, migramos dados e preparamos a equipe.',
    },
    {
        title: 'Evolução',
        description:
            'Suporte, revisões e melhorias nas condições definidas na proposta.',
    },
] as const;

/**
 * Tecnologias efetivamente usadas nos projetos do ecossistema ABrasil
 * (auditadas nos repositórios em 2026-10). Só incluir o que estiver em uso.
 */
export const technologyGroups = [
    {
        title: 'Aplicações web',
        items: [
            'PHP',
            'Laravel',
            'React',
            'TypeScript',
            'Inertia.js',
            'Tailwind CSS',
        ],
    },
    { title: 'Aplicativos', items: ['React Native', 'Expo', 'Android'] },
    { title: 'Dados', items: ['MySQL', 'Redis', 'SQLite'] },
    {
        title: 'Integração e automação',
        items: ['APIs REST', 'Webhooks', 'Filas', 'n8n', 'WhatsApp'],
    },
    {
        title: 'Infraestrutura',
        items: ['Linux', 'Docker', 'Nginx', 'HTTPS / Let’s Encrypt'],
    },
] as const;

/** Cases publicados. Vazio até haver projetos autorizados pelos clientes. */
export const caseStudies: CaseStudy[] = [];

export function findService(slug: string): Service | undefined {
    return services.find((service) => service.slug === slug);
}

export function findProduct(slug: string): Product | undefined {
    return products.find((product) => product.slug === slug);
}

export function contactHref(type?: string): string {
    return type ? `/contato?tipo=${type}#formulario` : '/contato#formulario';
}

/** Serviço indicado ao fim do artigo, conforme a categoria do blog (docs/estrategia-editorial.md). */
export const blogCategoryServices: Record<string, string> = {
    'desenvolvimento-de-sistemas': 'desenvolvimento-de-sistemas',
    'sistemas-e-automacao': 'automacao-de-processos',
    'gestao-e-produtividade': 'automacao-de-processos',
    'tecnologia-e-inovacao': 'desenvolvimento-de-sistemas',
    'sites-e-presenca-digital': 'desenvolvimento-de-sites-para-empresas',
    'seo-e-performance': 'seo-tecnico-e-otimizacao-de-sites',
};
