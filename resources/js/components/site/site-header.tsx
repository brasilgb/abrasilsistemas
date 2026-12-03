import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PublicBrand } from '@/components/public-brand';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { products, services } from '@/data/site';
import type { User } from '@/types';

const mainLinks = [
    { href: '/sistemas', label: 'Sistemas prontos' },
    { href: '/sobre', label: 'Sobre' },
    { href: '/blog', label: 'Blog' },
    { href: '/contato', label: 'Contato' },
] as const;

/** Páginas com o formulário na própria tela: o botão do cabeçalho rola até ele. */
function useBudgetHref(): string {
    const { component } = usePage();

    if (component === 'contato') {
        return '#formulario';
    }

    return component === 'welcome' ||
        component === 'servicos' ||
        component.startsWith('site/')
        ? '#orcamento'
        : '/contato#formulario';
}

/** Botão de orçamento: âncora nativa na própria página, navegação do Inertia nas demais. */
function BudgetLink({
    className,
    onClick,
    children,
}: {
    className: string;
    onClick?: () => void;
    children: string;
}) {
    const href = useBudgetHref();

    return href.startsWith('#') ? (
        <a href={href} onClick={onClick} className={className}>
            {children}
        </a>
    ) : (
        <Link href={href} onClick={onClick} className={className}>
            {children}
        </Link>
    );
}

/** Cabeçalho único do site institucional (home, soluções, sistemas, sobre, contato, páginas legais). */
export function SiteHeader() {
    // `auth` pode faltar na página 404 renderizada pelo handler de exceções (sem middleware).
    const user =
        usePage<{ auth?: { user: User | null } }>().props.auth?.user ?? null;
    const { url } = usePage();
    const currentPath = url.split('?')[0];
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    const accountHref =
        user?.role === 'admin' ? '/atendimento' : '/settings/profile';

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-stone-200 bg-[#f6f4ee]/95 text-slate-950 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 lg:px-8">
                <PublicBrand />

                <nav
                    className="hidden items-center gap-7 text-sm font-medium text-slate-700 lg:flex"
                    aria-label="Navegação principal"
                >
                    <DropdownMenu modal={false}>
                        <DropdownMenuTrigger className="flex items-center gap-1 transition hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue data-[state=open]:text-brand-blue">
                            Soluções
                            <ChevronDown className="size-3.5" />
                        </DropdownMenuTrigger>
                        {/* Cores fixas: o menu é renderizado fora da página e não deve seguir o tema escuro do sistema. */}
                        <DropdownMenuContent
                            align="start"
                            sideOffset={14}
                            className="w-[34rem] border-slate-200 bg-white p-2 text-slate-900"
                        >
                            <div className="grid grid-cols-2 gap-1">
                                {services.map((service) => (
                                    <DropdownMenuItem
                                        key={service.slug}
                                        asChild
                                        className="focus:bg-slate-100 focus:text-slate-900"
                                    >
                                        <Link
                                            href={`/${service.slug}`}
                                            className="flex flex-col items-start gap-1 rounded-md p-3"
                                        >
                                            <span className="text-sm font-semibold">
                                                {service.label}
                                            </span>
                                            <span className="text-xs leading-5 text-slate-500">
                                                {service.summary}
                                            </span>
                                        </Link>
                                    </DropdownMenuItem>
                                ))}
                            </div>
                            <div className="mt-1 border-t border-slate-100 pt-1">
                                <DropdownMenuItem
                                    asChild
                                    className="focus:bg-slate-100 focus:text-slate-900"
                                >
                                    <Link
                                        href="/servicos"
                                        className="flex items-center justify-between rounded-md p-3 text-sm font-semibold"
                                    >
                                        Ver todas as soluções
                                        <ArrowRight className="size-4" />
                                    </Link>
                                </DropdownMenuItem>
                            </div>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    {mainLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={
                                currentPath === link.href ? 'page' : undefined
                            }
                            className="transition hover:text-brand-blue aria-[current=page]:font-semibold aria-[current=page]:text-brand-blue"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-5 lg:flex">
                    <Link
                        href={user ? accountHref : '/login'}
                        className="text-sm font-medium text-slate-700 transition hover:text-brand-blue"
                    >
                        {user ? 'Minha conta' : 'Entrar'}
                    </Link>
                    <BudgetLink className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-blue px-4 text-sm font-semibold text-white transition hover:bg-brand-blue-hover">
                        Solicitar orçamento
                    </BudgetLink>
                </div>

                <div className="flex items-center gap-2 lg:hidden">
                    <BudgetLink
                        onClick={close}
                        className="inline-flex h-11 items-center rounded-lg bg-brand-blue px-3 text-sm font-semibold text-white"
                    >
                        Orçamento
                    </BudgetLink>
                    <button
                        type="button"
                        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                        aria-expanded={open}
                        aria-controls="menu-movel"
                        className="grid size-11 place-items-center rounded-md border border-stone-300"
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>
            </div>

            {open && (
                <nav
                    id="menu-movel"
                    className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-stone-200 bg-[#f6f4ee] px-4 pt-2 pb-6 sm:px-6 lg:hidden"
                    aria-label="Navegação móvel"
                >
                    <Link
                        href="/servicos"
                        onClick={close}
                        className="mt-3 block py-2 text-sm font-semibold text-brand-blue"
                    >
                        Soluções
                    </Link>
                    {services.map((service) => (
                        <Link
                            key={service.slug}
                            href={`/${service.slug}`}
                            onClick={close}
                            className="block py-2.5 text-[15px] text-slate-800"
                        >
                            {service.label}
                        </Link>
                    ))}
                    <Link
                        href="/sistemas"
                        onClick={close}
                        className="mt-3 block py-2 text-sm font-semibold text-brand-blue"
                    >
                        Sistemas prontos
                    </Link>
                    {products.map((product) => (
                        <Link
                            key={product.slug}
                            href={`/sistemas/${product.slug}`}
                            onClick={close}
                            className="block py-2.5 text-[15px] text-slate-800"
                        >
                            {product.name}
                        </Link>
                    ))}
                    <div className="mt-4 border-t border-stone-200 pt-2">
                        {mainLinks.slice(1).map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={close}
                                className="block py-2.5 text-[15px] text-slate-800"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href={user ? accountHref : '/login'}
                            onClick={close}
                            className="block py-2.5 text-[15px] text-slate-700"
                        >
                            {user ? 'Minha conta' : 'Entrar'}
                        </Link>
                    </div>
                    <BudgetLink
                        onClick={close}
                        className="mt-4 flex h-11 items-center justify-center rounded-lg bg-brand-blue text-sm font-semibold text-white"
                    >
                        Solicitar orçamento
                    </BudgetLink>
                </nav>
            )}
        </header>
    );
}
