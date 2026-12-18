"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyResultButtonProps {
	text: string;
	label?: string;
	disabled?: boolean;
	className?: string;
}

export default function CopyResultButton({
	text,
	label = "Copiar resultado",
	disabled = false,
	className,
}: CopyResultButtonProps) {
	const [copied, setCopied] = useState(false);
	const timeoutRef = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
		};
	}, []);

	async function copyToClipboard() {
		if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
			try {
				await navigator.clipboard.writeText(text);
				return true;
			} catch {
				// Puede fallar en contextos sin permiso de portapapeles; probamos el método clásico.
			}
		}

		try {
			const textarea = document.createElement("textarea");
			textarea.value = text;
			textarea.setAttribute("readonly", "");
			textarea.style.position = "fixed";
			textarea.style.top = "-1000px";
			textarea.style.opacity = "0";
			document.body.appendChild(textarea);
			textarea.select();
			const ok = document.execCommand("copy");
			document.body.removeChild(textarea);
			return ok;
		} catch {
			return false;
		}
	}

	async function handleCopy() {
		if (disabled) return;
		const ok = await copyToClipboard();
		if (!ok) return;

		setCopied(true);
		if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
		timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
	}

	return (
		<button
			type="button"
			onClick={handleCopy}
			disabled={disabled}
			className={cn(
				"inline-flex h-10 whitespace-nowrap items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
				copied
					? "border-emerald-200 bg-emerald-50 text-mint-dark"
					: "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-ink",
				className,
			)}
		>
			{copied ? (
				<Check className="h-4 w-4 text-mint-dark" aria-hidden="true" />
			) : (
				<Copy className="h-4 w-4" aria-hidden="true" />
			)}
			<span aria-live="polite">{copied ? "Resultado copiado" : label}</span>
		</button>
	);
}
