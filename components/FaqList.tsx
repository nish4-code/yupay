import { Plus } from "lucide-react";
import type { FaqItem } from "@/components/SeoFaqSchema";

interface FaqListProps {
	faqs: readonly FaqItem[];
}

/** Lista de preguntas frecuentes accesible con <details> nativos (sin JavaScript). */
export default function FaqList({ faqs }: FaqListProps) {
	return (
		<div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
			{faqs.map((faq) => (
				<details key={faq.question} className="group px-5 py-1 sm:px-6">
					<summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[0.95rem] font-medium leading-6 text-ink marker:content-none [&::-webkit-details-marker]:hidden">
						<span>{faq.question}</span>
						<span
							className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition-transform duration-200 group-open:rotate-45 group-open:border-blue-200 group-open:bg-blue-50 group-open:text-brand"
							aria-hidden="true"
						>
							<Plus className="h-3.5 w-3.5" />
						</span>
					</summary>
					<p className="max-w-3xl pb-5 pr-6 text-sm leading-6 text-slate-600">{faq.answer}</p>
				</details>
			))}
		</div>
	);
}
