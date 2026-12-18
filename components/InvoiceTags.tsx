import { invoiceTags } from "@/lib/invoice-utils";
import type { ParsedInvoice } from "@/lib/xml-parser";

/** Etiquetas de condiciones especiales: exonerado, inafecto, detracción, retención, etc. */
export default function InvoiceTags({ invoice }: { invoice: ParsedInvoice }) {
	const tags = invoiceTags(invoice);
	if (tags.length === 0) return null;

	return (
		<span className="mt-1 flex flex-wrap gap-1">
			{tags.map((tag) => (
				<span
					key={tag}
					className="inline-block rounded border border-slate-200 bg-white px-1.5 py-px text-[10px] font-medium leading-4 text-slate-600"
				>
					{tag}
				</span>
			))}
		</span>
	);
}
