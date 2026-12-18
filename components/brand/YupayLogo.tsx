import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type YupayLogoVariant = "default" | "white" | "icon-only";

export interface YupayLogoProps extends HTMLAttributes<HTMLSpanElement> {
	/**
	 * `default`: isotipo azul índigo + wordmark pizarra.
	 * `white`: isotipo blanco + wordmark blanco para fondos oscuros.
	 * `icon-only`: solo isotipo, ideal para sidebars colapsados.
	 */
	variant?: YupayLogoVariant;
	iconClassName?: string;
	wordmarkClassName?: string;
}

interface YupayMarkProps {
	inverse?: boolean;
	className?: string;
}

/**
 * Isotipo de Yupay: una "Y" geométrica construida como un khipu minimalista
 * (tres cuerdas con nodos y un nudo central esmeralda) dentro de un cuadrado
 * redondeado. Funciona como marca, favicon y símbolo de cálculo.
 */
export function YupayMark({ inverse = false, className }: YupayMarkProps) {
	const background = inverse ? "#FFFFFF" : "#1E40AF";
	const stroke = inverse ? "#1E40AF" : "#FFFFFF";
	const node = inverse ? "#1E40AF" : "#FFFFFF";
	const ring = inverse ? "#FFFFFF" : "#1E40AF";

	return (
		<svg
			viewBox="0 0 40 40"
			className={cn("h-9 w-9 shrink-0", className)}
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			aria-hidden="true"
			focusable="false"
		>
			<rect x="2" y="2" width="36" height="36" rx="10" fill={background} />
			{!inverse && (
				<rect
					x="2.5"
					y="2.5"
					width="35"
					height="35"
					rx="9.5"
					stroke="rgba(255,255,255,0.16)"
					strokeWidth="0.75"
				/>
			)}
			<path
				d="M12 10.5L20 19.5L28 10.5"
				stroke={stroke}
				strokeWidth="3.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M20 19.5V30"
				stroke={stroke}
				strokeWidth="3.1"
				strokeLinecap="round"
			/>
			<circle cx="12" cy="10.5" r="2.35" fill={node} />
			<circle cx="28" cy="10.5" r="2.35" fill={node} />
			<circle cx="20" cy="30" r="2.35" fill={node} />
			<circle cx="20" cy="19.5" r="3.45" fill="#10B981" stroke={ring} strokeWidth="1.7" />
		</svg>
	);
}

export default function YupayLogo({
	variant = "default",
	className,
	iconClassName,
	wordmarkClassName,
	...props
}: YupayLogoProps) {
	const isIconOnly = variant === "icon-only";
	const isWhite = variant === "white";

	return (
		<span
			className={cn(
				"inline-flex select-none items-center gap-2.5 whitespace-nowrap leading-none",
				className,
			)}
			role={isIconOnly ? "img" : undefined}
			aria-label={isIconOnly ? "Yupay" : undefined}
			{...props}
		>
			<YupayMark
				inverse={isWhite}
				className={cn(isIconOnly ? "h-10 w-10" : "h-9 w-9", iconClassName)}
			/>
			{!isIconOnly && (
				<span
					className={cn(
						"text-[1.4rem] font-semibold leading-none tracking-[-0.045em]",
						isWhite ? "text-white" : "text-slate-900",
						wordmarkClassName,
					)}
				>
					Yupay
				</span>
			)}
		</span>
	);
}
