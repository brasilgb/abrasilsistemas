import { Link } from '@inertiajs/react';
import { Bell } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { ProductStatusBadge } from '@/components/site/product-status';
import type { Product } from '@/data/site';

export function LaunchWaitlist({ products }: { products: Product[] }) {
    const [processing, setProcessing] = useState(false);
    const [feedback, setFeedback] = useState<{
        text: string;
        error?: boolean;
    }>();

    async function subscribe(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (processing) {
            return;
        }

        const form = event.currentTarget;
        const data = new FormData(form);
        const selected = data.getAll('products[]');

        if (selected.length === 0) {
            setFeedback({
                text: 'Escolha pelo menos um sistema.',
                error: true,
            });
            form.querySelector('input[type="checkbox"]')?.focus();

            return;
        }

        setProcessing(true);
        setFeedback(undefined);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN':
                        document.querySelector<HTMLMetaElement>(
                            'meta[name="csrf-token"]',
                        )?.content ?? '',
                },
                body: JSON.stringify({
                    email: data.get('email'),
                    products: selected,
                }),
            });

            if (response.status !== 204) {
                const message =
                    response.status === 429
                        ? 'Muitos envios em sequência. Aguarde um minuto e tente novamente.'
                        : response.status === 422
                          ? 'Confira o e-mail e os sistemas selecionados.'
                          : 'Não foi possível registrar seu interesse agora. Tente novamente.';
                setFeedback({ text: message, error: true });

                return;
            }

            const names = products
                .filter((product) => selected.includes(product.slug))
                .map((product) => product.name);
            form.reset();
            setFeedback({
                text: `Interesse registrado em ${names.join(' e ')}.`,
            });
        } catch {
            setFeedback({
                text: 'Falha na conexão. Tente novamente.',
                error: true,
            });
        } finally {
            setProcessing(false);
        }
    }

    return (
        <aside
            aria-labelledby="na-bancada"
            className="flex min-w-0 flex-col rounded-2xl border border-dashed border-stone-400 bg-[#f6f4ee]/95 p-6 sm:p-8 md:col-span-2 xl:col-span-1"
        >
            <div className="flex flex-wrap items-center gap-3">
                <h3 id="na-bancada" className="text-lg font-semibold">
                    Na bancada
                </h3>
                <ProductStatusBadge status="review" />
            </div>
            <div className="mt-4 space-y-3">
                {products.map((product) => (
                    <div key={product.slug}>
                        <Link
                            href={`/sistemas/${product.slug}`}
                            className="font-semibold underline decoration-stone-400 underline-offset-4 hover:text-brand-blue"
                        >
                            {product.name}
                        </Link>
                        <p className="mt-1 text-sm leading-5 text-slate-700">
                            {product.tagline}
                        </p>
                    </div>
                ))}
            </div>
            <form
                action="/avisos-de-lancamento"
                method="post"
                onSubmit={subscribe}
                className="mt-auto pt-5"
            >
                <fieldset
                    disabled={processing}
                    className="space-y-3 disabled:opacity-70"
                >
                    <legend className="text-sm font-semibold">
                        Sobre quais sistemas você quer receber um aviso?
                    </legend>
                    <div className="flex flex-wrap gap-x-4">
                        {products.map((product) => (
                            <label
                                key={product.slug}
                                className="flex min-h-10 cursor-pointer items-center gap-2 text-sm"
                            >
                                <input
                                    type="checkbox"
                                    name="products[]"
                                    value={product.slug}
                                    className="size-4 accent-brand-blue"
                                />
                                {product.name}
                            </label>
                        ))}
                    </div>
                    <div>
                        <label
                            htmlFor="launch-email"
                            className="mb-1 block text-sm font-semibold"
                        >
                            Seu e-mail
                        </label>
                        <input
                            id="launch-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            maxLength={254}
                            className="min-h-11 w-full rounded-lg border border-stone-400 bg-white px-3 text-base outline-brand-blue"
                        />
                    </div>
                    <button
                        type="submit"
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                    >
                        <Bell className="size-4" aria-hidden="true" />
                        {processing ? 'Registrando…' : 'Avise-me'}
                    </button>
                </fieldset>
                <p className="mt-3 text-xs leading-5 text-slate-600">
                    Seu e-mail será usado para o aviso dos sistemas escolhidos.{' '}
                    <Link href="/politica-de-privacidade" className="underline">
                        Privacidade
                    </Link>
                </p>
                <p
                    role="status"
                    className={`text-sm ${feedback ? 'mt-2' : ''} ${feedback?.error ? 'text-red-800' : 'text-emerald-800'}`}
                >
                    {feedback?.text}
                </p>
            </form>
        </aside>
    );
}
