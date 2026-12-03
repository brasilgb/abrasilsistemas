import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, Check, Quote } from 'lucide-react';
import {
    ButtonLink,
    Container,
    FaqList,
    HeroBackdrop,
    ProcessSteps,
    SectionHeading,
} from '@/components/site/blocks';
import { ContactSection } from '@/components/site/contact-form';
import { ProductStatusBadge } from '@/components/site/product-status';
import { serviceIcons } from '@/components/site/service-icons';
import { SiteLayout } from '@/components/site/site-layout';
import { heroImages } from '@/data/hero-images';
import type { Product } from '@/data/site';
import {
    aboutPitch,
    caseStudies,
    contactHref,
    differentials,
    followUp,
    homeFaq,
    processSteps,
    products,
    productStatuses,
    services,
    technologyGroups,
} from '@/data/site';
import { useContact } from '@/lib/contact';

const featuredProduct = products.find((product) => product.slug === 'vetoros');
const availableProducts = products.filter(
    (product) => product.status === 'available' && product !== featuredProduct,
);
const productsInReview = products.filter(
    (product) => product.status !== 'available',
);

const customProjectHref = contactHref('sistema_sob_medida');

/** Situações reais que costumam virar um sistema sob medida. */
const customSituations = [
    'Os mesmos dados cadastrados mais de uma vez, em lugares diferentes',
    'Informações espalhadas em planilhas que só uma pessoa entende',
    'Ferramentas que precisam trocar dados e hoje dependem de redigitação',
    'Um processo próprio da empresa que nenhum sistema pronto atende',
];

type BlogPostSummary = {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    published_at: string;
    category?: { name: string; slug: string } | null;
};

type TestimonialSummary = {
    id: number;
    author_name: string;
    author_role: string | null;
    photo_url: string | null;
    quote: string;
};

type PortfolioItemSummary = {
    id: number;
    title: string;
    description: string;
    screenshot_url: string;
    site_url: string | null;
};

export default function Welcome({
    blogPosts,
    testimonials,
    portfolioItems,
    projectTypes,
}: {
    blogPosts: BlogPostSummary[];
    testimonials: TestimonialSummary[];
    portfolioItems: PortfolioItemSummary[];
    projectTypes: Record<string, string>;
}) {
    const contact = useContact();

    return (
        <SiteLayout>
            {/* Hero */}
            <section className="relative isolate overflow-hidden bg-brand-navy pt-28 pb-16 text-white sm:pt-36 sm:pb-24 lg:pb-28">
                <HeroBackdrop image={heroImages.home} />
                <Container>
                    <div className="max-w-2xl">
                        <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl">
                            Sistemas prontos e sob medida para a rotina da sua
                            empresa
                        </h1>
                        <p className="mt-6 text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
                            Criamos e mantemos nossos próprios sistemas. Também
                            desenvolvemos software para empresas que precisam
                            organizar um processo específico. Você conversa
                            diretamente com quem desenvolve, do entendimento da
                            sua rotina à implantação.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <ButtonLink
                                href="#sistemas"
                                variant="inverse"
                                arrow
                            >
                                Conhecer os sistemas prontos
                            </ButtonLink>
                            <ButtonLink
                                href={customProjectHref}
                                variant="ghostInverse"
                            >
                                Conversar sobre meu projeto
                            </ButtonLink>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Sistemas prontos: logo após a primeira dobra, para quem chega de um post sobre um produto. */}
            <section
                id="sistemas"
                className="scroll-mt-16 bg-brand-navy py-16 text-white sm:py-24"
            >
                <Container>
                    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                        <SectionHeading
                            title="Conheça os sistemas que criamos"
                            description="Software para a rotina de assistências técnicas, equipes de vendas e prospecção comercial."
                            inverse
                        />
                        <Link
                            href="/sistemas"
                            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-sky-200 hover:text-white"
                        >
                            Ver todos os sistemas{' '}
                            <ArrowRight className="size-4" />
                        </Link>
                    </div>
                    <div className="mt-10 space-y-8 sm:mt-14">
                        {featuredProduct && (
                            <ProductShowcase
                                product={featuredProduct}
                                featured
                            />
                        )}
                        <div className="grid gap-6 md:grid-cols-2">
                            {availableProducts.map((product) => (
                                <ProductShowcase
                                    key={product.slug}
                                    product={product}
                                />
                            ))}
                        </div>
                        {productsInReview.length > 0 && (
                            <ul className="grid gap-x-8 border-t border-white/15 pt-2 sm:grid-cols-2">
                                {productsInReview.map((product) => (
                                    <li key={product.slug}>
                                        <Link
                                            href={`/sistemas/${product.slug}`}
                                            className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-2 py-3 text-white hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
                                        >
                                            <span className="font-semibold">
                                                {product.name}
                                            </span>
                                            <span className="text-sm text-slate-300">
                                                {
                                                    productStatuses[
                                                        product.status
                                                    ].label
                                                }
                                            </span>
                                            <ArrowUpRight
                                                className="ml-auto size-4"
                                                aria-hidden="true"
                                            />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </Container>
            </section>

            {/* Desenvolvimento sob medida */}
            <section className="py-20 sm:py-24">
                <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
                    <div>
                        <SectionHeading
                            eyebrow="Desenvolvimento sob medida"
                            title="Conte como sua empresa trabalha"
                            description="Gostamos de criar sistemas a partir de situações reais da rotina. Se nenhum produto pronto atende ao seu processo, desenvolvemos o sistema com você."
                        />
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <ButtonLink
                                href={customProjectHref}
                                variant="primary"
                                arrow
                            >
                                Conversar sobre meu projeto
                            </ButtonLink>
                            <ButtonLink
                                href="/desenvolvimento-de-sistemas"
                                variant="secondary"
                            >
                                Quando faz sentido desenvolver
                            </ButtonLink>
                        </div>
                    </div>
                    <ul className="grid gap-3">
                        {customSituations.map((situation) => (
                            <li
                                key={situation}
                                className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4 text-[15px] leading-6 text-slate-700"
                            >
                                <Check
                                    className="mt-0.5 size-5 shrink-0 text-brand-blue"
                                    aria-hidden="true"
                                />
                                {situation}
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>

            {/* Serviços */}
            <section
                id="servicos"
                className="scroll-mt-16 border-t border-slate-200 py-20 sm:py-24"
            >
                <Container>
                    <SectionHeading
                        eyebrow="Serviços"
                        title="O que podemos fazer pela sua empresa."
                        description="Escolha pelo problema que precisa resolver. Se a solução envolver mais de uma frente, cuidamos do conjunto."
                    />
                    <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {services.map((service) => {
                            const Icon = serviceIcons[service.visual];

                            return (
                                <li key={service.slug}>
                                    <Link
                                        href={`/${service.slug}`}
                                        className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                                    >
                                        <span className="grid size-11 place-items-center rounded-md bg-blue-50 text-brand-blue">
                                            <Icon
                                                className="size-5"
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <h3 className="mt-5 text-lg font-semibold text-slate-900 group-hover:text-brand-blue-hover">
                                            {service.label}
                                        </h3>
                                        <p className="mt-2 text-[15px] leading-6 text-slate-600">
                                            {service.summary}
                                        </p>
                                        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand-blue">
                                            Saiba mais
                                            <ArrowRight
                                                className="size-4"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                        <li>
                            <a
                                href="#orcamento"
                                className="flex h-full flex-col rounded-lg bg-brand-navy p-6 text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                            >
                                <h3 className="text-lg font-semibold">
                                    Não sabe por onde começar?
                                </h3>
                                <p className="mt-2 text-[15px] leading-6 text-slate-300">
                                    Descreva a situação da empresa e indicamos o
                                    caminho mais direto.
                                </p>
                                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold">
                                    Solicitar orçamento
                                    <ArrowRight
                                        className="size-4"
                                        aria-hidden="true"
                                    />
                                </span>
                            </a>
                        </li>
                    </ul>
                </Container>
            </section>

            {/* Diferenciais */}
            <section className="py-20 sm:py-24">
                <Container>
                    <SectionHeading
                        eyebrow="Sobre a ABrasil"
                        title={aboutPitch.title}
                        description={aboutPitch.description}
                    />
                    <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                        {differentials.map((item) => (
                            <div
                                key={item.title}
                                className="border-t border-slate-200 pt-5"
                            >
                                <dt className="text-lg font-semibold text-slate-900">
                                    {item.title}
                                </dt>
                                <dd className="mt-2 text-[15px] leading-7 text-slate-600">
                                    {item.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>
            {/* Processo */}
            <section className="bg-brand-navy py-20 text-white sm:py-28">
                <Container>
                    <SectionHeading
                        eyebrow="Como trabalhamos"
                        title="Um método claro, do entendimento à evolução."
                        description="Cada projeto passa pelas mesmas etapas. Você sabe o que está sendo feito, por quê, e o que vem depois."
                        inverse
                    />
                    <div className="mt-14">
                        <ProcessSteps steps={processSteps} inverse />
                    </div>
                </Container>
            </section>

            {/* Acompanhamento após a implantação (etapa "Evolução" do processo) */}
            <section className="py-20 sm:py-24">
                <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                    <div>
                        <SectionHeading
                            eyebrow="Acompanhamento"
                            title={followUp.title}
                            description={followUp.description}
                        />
                        <div className="mt-8 rounded-lg border border-blue-200 bg-blue-50/50 p-6">
                            <h3 className="text-base font-semibold text-slate-900">
                                {followUp.example.title}
                            </h3>
                            <p className="mt-2 text-[15px] leading-7 text-slate-700">
                                {followUp.example.description}
                            </p>
                        </div>
                    </div>
                    <dl className="grid content-start gap-6">
                        {followUp.items.map((item) => (
                            <div
                                key={item.title}
                                className="border-t border-slate-200 pt-5"
                            >
                                <dt className="text-lg font-semibold text-slate-900">
                                    {item.title}
                                </dt>
                                <dd className="mt-2 text-[15px] leading-7 text-slate-600">
                                    {item.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>

            {/* Tecnologias */}
            <section className="border-t border-slate-200 py-20 sm:py-28">
                <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <SectionHeading
                        eyebrow="Tecnologia"
                        title="Ferramentas consolidadas, escolhidas pelo problema."
                        description="Usamos tecnologias maduras e amplamente adotadas, o que facilita a manutenção, a segurança e a evolução dos sistemas ao longo dos anos."
                    />
                    <dl className="grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2">
                        {technologyGroups.map((group) => (
                            <div
                                key={group.title}
                                className="bg-white p-5 sm:last:odd:col-span-2"
                            >
                                <dt className="text-sm font-semibold text-slate-900">
                                    {group.title}
                                </dt>
                                <dd className="mt-2 text-sm leading-6 text-slate-600">
                                    {group.items.join(' · ')}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>

            {/* Projetos */}
            {(caseStudies.length > 0 || portfolioItems.length > 0) && (
                <section className="border-y border-slate-200 bg-slate-50 py-20 sm:py-28">
                    <Container>
                        <SectionHeading
                            eyebrow="Projetos"
                            title="Trabalhos entregues."
                            description="Alguns dos projetos que colocamos no ar."
                        />
                        {caseStudies.length > 0 && (
                            <div className="mt-12 grid gap-6 lg:grid-cols-2">
                                {caseStudies.map((study) => (
                                    <article
                                        key={study.slug}
                                        className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
                                    >
                                        <p className="text-sm font-medium text-brand-blue">
                                            {study.segment}
                                        </p>
                                        <h3 className="mt-1 text-xl font-semibold text-slate-900">
                                            {study.title}
                                        </h3>
                                        <dl className="mt-5 grid gap-4 text-[15px] leading-7">
                                            {(
                                                [
                                                    ['Problema', study.problem],
                                                    ['Solução', study.solution],
                                                    [
                                                        'Tecnologia',
                                                        study.technology.join(
                                                            ', ',
                                                        ),
                                                    ],
                                                    ['Resultado', study.result],
                                                ] as const
                                            ).map(([label, value]) => (
                                                <div key={label}>
                                                    <dt className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                                                        {label}
                                                    </dt>
                                                    <dd className="text-slate-700">
                                                        {value}
                                                    </dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </article>
                                ))}
                            </div>
                        )}
                        {portfolioItems.length > 0 && (
                            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {portfolioItems.map((item) => (
                                    <article
                                        key={item.id}
                                        className="overflow-hidden rounded-lg border border-slate-200 bg-white"
                                    >
                                        <img
                                            src={item.screenshot_url}
                                            alt={`Captura de tela: ${item.title}`}
                                            loading="lazy"
                                            className="aspect-[16/10] w-full object-cover object-top"
                                        />
                                        <div className="p-5">
                                            <h3 className="text-base font-semibold text-slate-900">
                                                {item.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                                {item.description}
                                            </p>
                                            {item.site_url && (
                                                <a
                                                    href={item.site_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-blue"
                                                >
                                                    Visitar site{' '}
                                                    <ArrowUpRight className="size-3.5" />
                                                </a>
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </Container>
                </section>
            )}

            {testimonials.length > 0 && (
                <section className="py-20 sm:py-28">
                    <Container>
                        <SectionHeading
                            eyebrow="Clientes"
                            title="Quem trabalha com a ABrasil."
                        />
                        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {testimonials.map((testimonial) => (
                                <figure
                                    key={testimonial.id}
                                    className="flex flex-col rounded-lg border border-slate-200 p-6"
                                >
                                    <Quote className="size-5 text-slate-300" />
                                    <blockquote className="mt-3 flex-1 text-[15px] leading-7 text-slate-700">
                                        “{testimonial.quote}”
                                    </blockquote>
                                    <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                                        {testimonial.photo_url ? (
                                            <img
                                                src={testimonial.photo_url}
                                                alt=""
                                                loading="lazy"
                                                className="size-10 rounded-full object-cover"
                                            />
                                        ) : (
                                            <span className="grid size-10 place-items-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                                                {testimonial.author_name.charAt(
                                                    0,
                                                )}
                                            </span>
                                        )}
                                        <span>
                                            <span className="block text-sm font-semibold text-slate-900">
                                                {testimonial.author_name}
                                            </span>
                                            {testimonial.author_role && (
                                                <span className="block text-xs text-slate-500">
                                                    {testimonial.author_role}
                                                </span>
                                            )}
                                        </span>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </Container>
                </section>
            )}

            {blogPosts.length > 0 && (
                <section className="border-t border-slate-200 py-20 sm:py-24">
                    <Container>
                        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                            <SectionHeading
                                eyebrow="Blog"
                                title="Tecnologia e gestão, sem complicação."
                            />
                            <Link
                                href="/blog"
                                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-blue"
                            >
                                Ver todos os artigos{' '}
                                <ArrowRight className="size-4" />
                            </Link>
                        </div>
                        <div className="mt-10 grid gap-6 lg:grid-cols-3">
                            {blogPosts.map((post) => (
                                <Link
                                    key={post.id}
                                    href={`/blog/${post.slug}`}
                                    className="group rounded-lg border border-slate-200 p-6 transition hover:border-slate-300 hover:bg-slate-50"
                                >
                                    <p className="text-xs font-semibold tracking-wider text-brand-blue uppercase">
                                        {post.category?.name ?? 'Artigo'}
                                    </p>
                                    <h3 className="mt-3 text-lg leading-snug font-semibold text-slate-900 group-hover:text-brand-blue-hover">
                                        {post.title}
                                    </h3>
                                    {post.excerpt && (
                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                                            {post.excerpt}
                                        </p>
                                    )}
                                </Link>
                            ))}
                        </div>
                    </Container>
                </section>
            )}

            {/* Perguntas frequentes */}
            <section className="border-t border-slate-200 py-20 sm:py-24">
                <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <SectionHeading
                        eyebrow="Perguntas frequentes"
                        title="Antes de pedir um orçamento."
                    />
                    <FaqList items={homeFaq} />
                </Container>
            </section>

            <ContactSection
                title="Conte o que a sua empresa precisa."
                description={`Sua mensagem chega direto à equipe que desenvolve as soluções. Se preferir, escreva para ${contact.email}.`}
                projectTypes={projectTypes}
            />
        </SiteLayout>
    );
}

function ProductShowcase({
    product,
    featured = false,
}: {
    product: Product;
    featured?: boolean;
}) {
    return (
        <article
            className={`grid min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-white/5 ${featured ? 'lg:grid-cols-[2fr_3fr] lg:items-center' : 'content-start'}`}
        >
            <div className={`min-w-0 p-6 sm:p-8 ${featured ? 'xl:p-10' : ''}`}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <ProductStatusBadge status={product.status} />
                </div>
                <p className="mt-2 text-sm text-slate-300">{product.segment}</p>
                <p
                    className={`mt-5 font-semibold tracking-tight text-balance ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}
                >
                    {product.showcase.title}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                    {product.showcase.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <ButtonLink
                        href={`/sistemas/${product.slug}`}
                        variant="inverse"
                        arrow
                    >
                        Conhecer {product.name}
                    </ButtonLink>
                    <Link
                        href={contactHref(product.contactType)}
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-sky-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200"
                    >
                        Solicitar demonstração
                    </Link>
                </div>
            </div>
            {product.screenshot && (
                <figure className="min-w-0 bg-white/5 p-3 sm:p-5">
                    <a
                        href={product.screenshot.src}
                        className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
                        aria-label={`Ampliar captura do ${product.name}`}
                    >
                        <img
                            src={product.screenshot.src}
                            alt={product.screenshot.alt}
                            width={product.screenshot.width}
                            height={product.screenshot.height}
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full rounded-lg border border-white/20"
                        />
                    </a>
                </figure>
            )}
        </article>
    );
}
