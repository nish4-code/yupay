import type { ReactNode } from "react";

interface DashboardPageHeaderProps {
	title: string;
	description?: string;
	actions?: ReactNode;
}

export default function DashboardPageHeader({ title, description, actions }: DashboardPageHeaderProps) {
	return (
		<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
			<div className="min-w-0">
				<h1 className="text-2xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-[1.75rem]">
					{title}
				</h1>
				{description && (
					<p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>
				)}
			</div>
			{actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
		</div>
	);
}
