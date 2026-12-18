import { Fragment } from "react";
import { Lightbulb } from "lucide-react";
import AdBanner from "@/components/AdBanner";
import RichText from "@/components/RichText";
import type { GuideBlock } from "@/lib/guides/types";

function Block({ block }: { block: GuideBlock }) {
	switch (block.type) {
		case "p":
			return (
				<p className="text-[16px] leading-8 text-slate-700">
					<RichText text={block.text} />
				</p>
			);
		case "h2":
			return (
				<h2
					id={block.id}
					className="scroll-mt-24 pt-4 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[1.7rem]"
				>
					{block.text}
				</h2>
			);
		case "h3":
			return <h3 className="pt-1 text-lg font-semibold tracking-[-0.02em] text-ink">{block.text}</h3>;
		case "ul":
			return (
				<ul className="list-disc space-y-2 pl-6 text-[16px] leading-8 text-slate-700 marker:text-slate-400">
					{block.items.map((item) => (
						<li key={item}>
							<RichText text={item} />
						</li>
					))}
				</ul>
			);
		case "ol":
			return (
				<ol className="list-decimal space-y-2 pl-6 text-[16px] leading-8 text-slate-700 marker:font-semibold marker:text-brand">
					{block.items.map((item) => (
						<li key={item}>
							<RichText text={item} />
						</li>
					))}
				</ol>
			);
		case "table":
			return (
				<div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
					<table className="w-full min-w-[32rem] border-collapse text-left text-sm">
						<caption className="border-b border-slate-200 bg-slate-50/70 px-4 py-2.5 text-left text-xs font-medium text-slate-500">
							{block.caption}
						</caption>
						<thead className="bg-slate-50 text-xs text-slate-500">
							<tr>
								{block.headers.map((header) => (
									<th key={header} scope="col" className="px-4 py-2.5 font-medium">
										{header}
									</th>
								))}
							</tr>
						</thead>
						<tbody className="divide-y divide-slate-100">
							{block.rows.map((row) => (
								<tr key={row.join("|")}>
									{row.map((cell, index) => (
										<td
											key={`${index}-${cell}`}
											className={index === 0 ? "px-4 py-3 font-medium text-ink" : "px-4 py-3 leading-6 text-slate-600"}
										>
											<RichText text={cell} />
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			);
		case "code":
			return (
				<figure>
					{block.label && (
						<figcaption className="mb-1.5 text-xs font-medium text-slate-500">{block.label}</figcaption>
					)}
					<pre className="scrollbar-slim overflow-x-auto rounded-xl bg-slate-900 p-4 text-[13px] leading-6 text-slate-100">
						<code>{block.text}</code>
					</pre>
				</figure>
			);
		case "callout":
			return (
				<aside className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
					<Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
					<div>
						<p className="text-sm font-semibold text-ink">{block.title}</p>
						<p className="mt-1 text-sm leading-6 text-slate-700">
							<RichText text={block.text} />
						</p>
					</div>
				</aside>
			);
	}
}

/** Renderiza los bloques de una guía e inserta un anuncio a mitad de lectura, en un límite de sección. */
export default function GuideBody({ blocks }: { blocks: GuideBlock[] }) {
	const h2Indexes = blocks.flatMap((block, index) => (block.type === "h2" ? [index] : []));
	const adIndex = h2Indexes.length >= 3 ? h2Indexes[Math.floor(h2Indexes.length / 2)] : -1;

	return (
		<div className="space-y-5">
			{blocks.map((block, index) => (
				<Fragment key={index}>
					{index === adIndex && <AdBanner className="my-8" />}
					<Block block={block} />
				</Fragment>
			))}
		</div>
	);
}
