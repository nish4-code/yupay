import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import FaqList from "@/components/FaqList";
import RichText from "@/components/RichText";
import SeoFaqSchema from "@/components/SeoFaqSchema";
import GuideBody from "@/components/guides/GuideBody";
import { GUIDES, getGuide, getOtherGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
	return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const guide = getGuide(slug);
	if (!guide) return {};
	return {
		...pageMetadata({
			title: guide.metaTitle,
			description: guide.description,
			path: `/guias/${guide.slug}`,
			type: "article",
		}),
		openGraph: {
			...pageMetadata({
				title: guide.metaTitle,
				description: guide.description,
				path: `/guias/${guide.slug}`,
				type: "article",
			}).openGraph,
			type: "article",
			publishedTime: guide.datePublished,
			modifiedTime: guide.dateModified,
		},
	};
}

function formatLongDate(iso: string): string {
	return new Date(`${iso}T12:00:00`).toLocaleDateString("es-PE", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const guide = getGuide(slug);
	if (!guide) notFound();

	const url = `${SITE_URL}/guias/${guide.slug}`;
	const toc = guide.blocks.flatMap((block) => (block.type === "h2" ? [block] : []));
	const articleLd = JSON.stringify({
		"@context": "https://schema.org",
		"@type": "Article",
		headline: guide.title,
		description: guide.description,
		inLanguage: "es-PE",
		datePublished: guide.datePublished,
		dateModified: guide.dateModified,
		mainEntityOfPage: url,
		author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
		publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
	}).replace(/</g, "\\u003c");

	return (
		<>
			<SeoFaqSchema
				faqs={guide.faqs ?? []}
				breadcrumbs={[
					{ name: "Inicio", url: SITE_URL },
					{ name: "Guías", url: `${SITE_URL}/guias` },
					{ name: guide.title, url },
				]}
			/>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleLd }} />

			<header className="border-b border-slate-200/80 bg-white">
				<div className="mx-auto max-w-3xl px-4 pb-10 pt-7 sm:px-6 lg:pt-9">
					<nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
						<Link href="/" className="transition-colors hover:text-brand">Inicio</Link>
						<ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
						<Link href="/guias" className="transition-colors hover:text-brand">Guías</Link>
						<ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
						<span className="line-clamp-1 text-slate-700" aria-current="page">{guide.category}</span>
					</nav>
					<div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
						<span className="rounded-md bg-brand-soft px-2 py-0.5 text-brand">{guide.category}</span>
						<span className="inline-flex items-center gap-1">
							<Clock className="h-3.5 w-3.5" aria-hidden="true" />
							{guide.readingMinutes} min de lectura
						</span>
						<span>Actualizado el {formatLongDate(guide.dateModified)}</span>
					</div>
					<h1 className="text-balance mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[2.5rem]">
						{guide.title}
					</h1>
					<p className="mt-4 text-pretty text-lg leading-8 text-slate-600">
						<RichText text={guide.intro} />
					</p>
				</div>
			</header>

			<div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
				{toc.length > 1 && (
					<nav aria-label="Contenido de la guía" className="mb-10 rounded-xl border border-slate-200 bg-white p-5">
						<p className="text-sm font-semibold text-ink">En esta guía</p>
						<ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-600 marker:text-slate-400">
							{toc.map((item) => (
								<li key={item.id}>
									<a href={`#${item.id}`} className="transition-colors hover:text-brand hover:underline">
										{item.text}
									</a>
								</li>
							))}
						</ol>
					</nav>
				)}

				<article>
					<GuideBody blocks={guide.blocks} />
				</article>

				{guide.faqs && guide.faqs.length > 0 && (
					<section aria-labelledby="faq-guia" className="mt-12">
						<h2 id="faq-guia" className="text-2xl font-semibold tracking-[-0.03em] text-ink">
							Preguntas frecuentes
						</h2>
						<div className="mt-5">
							<FaqList faqs={guide.faqs} />
						</div>
					</section>
				)}

				<AdBanner className="mt-12" />

				<section aria-labelledby="herramientas-relacionadas" className="mt-12">
					<h2 id="herramientas-relacionadas" className="text-lg font-semibold tracking-[-0.02em] text-ink">
						Herramientas relacionadas
					</h2>
					<ul className="mt-4 grid gap-3 sm:grid-cols-3">
						{guide.relatedTools.map((tool) => (
							<li key={tool.href}>
								<Link
									href={tool.href}
									className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/30"
								>
									<span className="text-sm font-semibold text-ink">{tool.label}</span>
									<span className="mt-1 flex-1 text-sm leading-6 text-slate-600">{tool.description}</span>
									<span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand">
										Abrir <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
									</span>
								</Link>
							</li>
						))}
					</ul>
				</section>

				<section aria-labelledby="mas-guias" className="mt-12">
					<h2 id="mas-guias" className="text-lg font-semibold tracking-[-0.02em] text-ink">
						Sigue leyendo
					</h2>
					<ul className="mt-4 space-y-3">
						{getOtherGuides(guide.slug).map((other) => (
							<li key={other.slug}>
								<Link href={`/guias/${other.slug}`} className="text-sm font-medium text-brand hover:underline">
									{other.title}
								</Link>
							</li>
						))}
					</ul>
				</section>

				<p className="mt-12 border-t border-slate-200 pt-5 text-xs leading-5 text-slate-500">
					Esta guía es informativa y referencial. No constituye asesoría contable, tributaria ni legal, y
					Yupay no es un sistema oficial de SUNAT. Verifica la normativa vigente y consulta a un contador
					público colegiado.{" "}
					<Link href="/terminos#descargo" className="font-medium text-brand hover:underline">
						Descargo de responsabilidad
					</Link>
					.
				</p>
			</div>
		</>
	);
}
