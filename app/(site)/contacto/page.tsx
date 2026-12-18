import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Globe, Mail, MessageSquare } from "lucide-react";
import ContactForm from "@/components/legal/ContactForm";
import LegalPage from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, PARENT_SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
	title: "Contacto",
	description:
		"Escríbenos a contacto@vesla.lat para reportar un XML que no se lee bien, sugerir una herramienta o resolver dudas sobre Yupay.",
	path: "/contacto",
});

const CHANNELS = [
	{
		icon: Mail,
		title: "Correo",
		body: (
			<a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-brand hover:underline">
				{CONTACT_EMAIL}
			</a>
		),
	},
	{
		icon: Clock,
		title: "Tiempo de respuesta",
		body: <span>Respondemos en 2 a 3 días hábiles.</span>,
	},
	{
		icon: Globe,
		title: "Sitio principal",
		body: (
			<a
				href={PARENT_SITE_URL}
				target="_blank"
				rel="noopener noreferrer"
				className="font-medium text-brand hover:underline"
			>
				vesla.lat
			</a>
		),
	},
];

export default function ContactoPage() {
	return (
		<LegalPage
			breadcrumbLabel="Contacto"
			icon={MessageSquare}
			title="Contacto"
			description="¿Un XML no se lee bien, encontraste un error en un cálculo o quieres sugerir una herramienta? Escríbenos."
		>
			<div className="grid gap-6 lg:grid-cols-[1fr_17rem]">
				<ContactForm />

				<aside aria-label="Datos de contacto" className="space-y-3">
					{CHANNELS.map((channel) => (
						<div key={channel.title} className="rounded-2xl border border-slate-200 bg-white p-4">
							<div className="flex items-center gap-2.5">
								<span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
									<channel.icon className="h-4 w-4" aria-hidden="true" />
								</span>
								<h2 className="text-sm font-semibold text-ink">{channel.title}</h2>
							</div>
							<p className="mt-2 break-words text-sm leading-6 text-slate-600">{channel.body}</p>
						</div>
					))}
				</aside>
			</div>

			<section className="rounded-2xl border border-slate-200 bg-white p-6">
				<h2 className="text-base font-semibold text-ink">Antes de escribirnos</h2>
				<ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-600">
					<li>
						Si tu XML no se procesa, indícanos el tipo de comprobante y el mensaje de error. Evita adjuntar
						archivos con datos sensibles de clientes.
					</li>
					<li>
						No brindamos asesoría tributaria personalizada: para eso consulta a un contador público
						colegiado.
					</li>
					<li>
						Revisa nuestra <Link href="/privacidad" className="font-medium text-brand hover:underline">Política de Privacidad</Link> y los{" "}
						<Link href="/terminos" className="font-medium text-brand hover:underline">Términos</Link> para saber cómo tratamos la información.
					</li>
				</ul>
			</section>
		</LegalPage>
	);
}
