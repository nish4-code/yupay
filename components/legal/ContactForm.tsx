"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site-config";

const SUBJECTS = [
	"Consulta general",
	"Un XML no se lee bien",
	"Sugerencia de herramienta",
	"Error en un cálculo",
	"Publicidad o alianzas",
];

const FIELD =
	"mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-ink outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-brand focus:ring-4 focus:ring-brand/10";

/**
 * Formulario visual que abre tu cliente de correo con el mensaje listo (mailto).
 * No envía datos a ningún servidor de Yupay.
 */
export default function ContactForm() {
	const [opened, setOpened] = useState(false);

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const name = String(data.get("nombre") ?? "").trim();
		const email = String(data.get("correo") ?? "").trim();
		const subject = String(data.get("asunto") ?? SUBJECTS[0]);
		const message = String(data.get("mensaje") ?? "").trim();

		const body = `${message}\n\n—\nNombre: ${name}\nCorreo de respuesta: ${email}`;
		window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[Yupay] ${subject}`)}&body=${encodeURIComponent(body)}`;
		setOpened(true);
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
			<div className="grid gap-4 sm:grid-cols-2">
				<label className="block text-sm font-medium text-ink">
					Nombre
					<input name="nombre" type="text" required autoComplete="name" className={`${FIELD} h-10`} placeholder="Tu nombre" />
				</label>
				<label className="block text-sm font-medium text-ink">
					Correo electrónico
					<input name="correo" type="email" required autoComplete="email" className={`${FIELD} h-10`} placeholder="tu@correo.com" />
				</label>
			</div>
			<label className="block text-sm font-medium text-ink">
				Asunto
				<select name="asunto" className={`${FIELD} h-10`} defaultValue={SUBJECTS[0]}>
					{SUBJECTS.map((subject) => (
						<option key={subject}>{subject}</option>
					))}
				</select>
			</label>
			<label className="block text-sm font-medium text-ink">
				Mensaje
				<textarea
					name="mensaje"
					required
					minLength={10}
					rows={6}
					className={`${FIELD} py-2.5 leading-6`}
					placeholder="Cuéntanos qué necesitas. No adjuntes comprobantes con datos sensibles."
				/>
			</label>
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-xs leading-5 text-slate-500">
					Al enviar se abrirá tu aplicación de correo con el mensaje listo. Yupay no guarda lo que escribes
					aquí.
				</p>
				<button
					type="submit"
					className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-blue-900"
				>
					<Send className="h-4 w-4" aria-hidden="true" />
					Preparar correo
				</button>
			</div>
			{opened && (
				<p role="status" className="rounded-lg bg-mint-soft px-3 py-2 text-xs text-mint-dark">
					Si no se abrió tu aplicación de correo, escríbenos directamente a {CONTACT_EMAIL}.
				</p>
			)}
		</form>
	);
}
