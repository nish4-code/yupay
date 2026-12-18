import { Fragment, type ReactNode } from "react";
import Link from "next/link";

const TOKEN = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

/** Renderiza texto con **negrita**, `código` y [enlaces](/ruta) sin usar HTML crudo. */
export default function RichText({ text }: { text: string }): ReactNode {
	return text.split(TOKEN).map((part, index) => {
		if (part.startsWith("**") && part.endsWith("**")) {
			return (
				<strong key={index} className="font-semibold text-ink">
					{part.slice(2, -2)}
				</strong>
			);
		}
		if (part.startsWith("`") && part.endsWith("`")) {
			return (
				<code key={index} className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.85em] text-slate-800">
					{part.slice(1, -1)}
				</code>
			);
		}
		const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
		if (link) {
			const href = link[2];
			const className = "font-medium text-brand underline-offset-2 hover:underline";
			return href.startsWith("/") ? (
				<Link key={index} href={href} className={className}>
					{link[1]}
				</Link>
			) : (
				<a key={index} href={href} target="_blank" rel="noopener noreferrer" className={className}>
					{link[1]}
				</a>
			);
		}
		return <Fragment key={index}>{part}</Fragment>;
	});
}
