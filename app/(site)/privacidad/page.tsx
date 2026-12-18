import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import LegalPage, { LegalSection } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, LEGAL_UPDATED_AT } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata({
	title: "Política de Privacidad",
	description:
		"Cómo trata Yupay tus datos: los XML y comprobantes se procesan en tu navegador, no se suben a ningún servidor. Información sobre cookies, almacenamiento local y publicidad de Google AdSense.",
	path: "/privacidad",
});

export default function PrivacidadPage() {
	return (
		<LegalPage
			breadcrumbLabel="Privacidad"
			icon={ShieldCheck}
			title="Política de Privacidad"
			description="En Yupay tus comprobantes no salen de tu equipo. Aquí explicamos qué datos se tratan, dónde se guardan y qué terceros intervienen para mostrar publicidad."
			updatedAt={LEGAL_UPDATED_AT}
		>
			<LegalSection title="1. Quiénes somos">
				<p>
					Yupay (<strong>yupay.vesla.lat</strong>) es un conjunto de utilidades gratuitas para
					contabilidad y facturación electrónica en Perú: conversión de XML de SUNAT a Excel, cálculo
					del IGV y cálculo de detracciones. El sitio es operado por el equipo de Vesla. Para cualquier
					consulta sobre esta política puedes escribirnos a{" "}
					<a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
				</p>
			</LegalSection>

			<LegalSection title="2. Tus archivos XML y comprobantes se procesan en tu navegador">
				<p>
					Yupay <strong>no tiene un servidor que reciba tus archivos</strong>. Cuando arrastras o
					eliges archivos XML, el navegador los lee, extrae los datos (RUC, razón social, serie,
					importes, IGV, detracciones, etc.), calcula los totales y genera el archivo Excel
					directamente en tu dispositivo, con JavaScript del lado del cliente.
				</p>
				<ul>
					<li>Los XML, los montos que escribes en las calculadoras y el Excel generado no se envían a Yupay ni a terceros.</li>
					<li>No pedimos registro, correo electrónico ni datos personales para usar las herramientas.</li>
					<li>No podemos ver, recuperar ni restablecer los datos que procesas, porque nunca llegan a nosotros.</li>
				</ul>
			</LegalSection>

			<LegalSection title="3. Qué se guarda en tu dispositivo (almacenamiento local)">
				<p>
					Si decides guardar un lote desde el Dashboard (por ejemplo con “Abrir en Dashboard” o “Guardar
					y ver resumen”), los comprobantes de ese lote se almacenan <strong>únicamente en el
					almacenamiento local (<code>localStorage</code>) de tu navegador</strong>, en el dispositivo
					que estás usando. También guardamos una preferencia de interfaz (si la barra lateral está
					colapsada).
				</p>
				<ul>
					<li>Esa información no se sincroniza con ningún servidor ni con otros dispositivos.</li>
					<li>Puedes eliminar lotes concretos o todo el historial desde la sección Historial del Dashboard.</li>
					<li>También se borra si limpias los datos del sitio desde la configuración de tu navegador.</li>
					<li>Si usas un equipo compartido, recuerda borrar tu historial al terminar.</li>
				</ul>
			</LegalSection>

			<LegalSection title="4. Datos que sí pueden recopilar terceros">
				<p>
					Yupay no usa cuentas de usuario ni formularios que almacenen datos en nuestros servidores.
					Los únicos datos que pueden generarse al visitar el sitio provienen de la infraestructura de
					alojamiento (registros técnicos de acceso, como dirección IP y navegador, que se usan por
					seguridad y funcionamiento) y de los servicios de publicidad descritos a continuación.
				</p>
				<p>
					Si nos escribes por correo electrónico, usaremos tu mensaje y tu dirección únicamente para
					responderte.
				</p>
			</LegalSection>

			<LegalSection id="cookies" title="5. Cookies y publicidad de Google AdSense">
				<p>
					Para mantener las herramientas gratuitas, Yupay puede mostrar anuncios de{" "}
					<strong>Google AdSense</strong> en las páginas públicas (herramientas y guías). El Dashboard
					no muestra publicidad.
				</p>
				<ul>
					<li>
						Google y sus socios publicitarios usan cookies y tecnologías similares para mostrar anuncios
						basados en tus visitas anteriores a este y otros sitios web.
					</li>
					<li>
						El uso de la cookie de publicidad de Google permite que Google y sus socios muestren
						anuncios a los usuarios según su navegación en Yupay y/o en otros sitios de Internet.
					</li>
					<li>
						Puedes inhabilitar la publicidad personalizada en{" "}
						<a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
							adssettings.google.com
						</a>{" "}
						o consultar{" "}
						<a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
							aboutads.info
						</a>{" "}
						para optar por no participar en la publicidad personalizada de otros proveedores.
					</li>
					<li>
						Puedes conocer cómo Google usa los datos de sitios que utilizan sus servicios en{" "}
						<a
							href="https://policies.google.com/technologies/partner-sites"
							target="_blank"
							rel="noopener noreferrer"
						>
							policies.google.com/technologies/partner-sites
						</a>
						.
					</li>
				</ul>
				<p>
					Además, puedes bloquear o eliminar cookies desde la configuración de tu navegador. Ten en
					cuenta que, si las bloqueas, algunas funciones de terceros pueden dejar de funcionar, pero las
					herramientas de Yupay seguirán procesando tus datos de forma local.
				</p>
			</LegalSection>

			<LegalSection title="6. Enlaces a otros sitios">
				<p>
					Nuestras páginas pueden enlazar a sitios de terceros, como SUNAT u otras fuentes normativas.
					No controlamos su contenido ni sus prácticas de privacidad; te recomendamos revisar sus
					políticas.
				</p>
			</LegalSection>

			<LegalSection title="7. Menores de edad">
				<p>
					Yupay está dirigido a personas que trabajan con facturación y contabilidad. No recopilamos
					de forma intencional información de menores de edad.
				</p>
			</LegalSection>

			<LegalSection title="8. Tus derechos">
				<p>
					De acuerdo con la Ley N.º 29733, Ley de Protección de Datos Personales del Perú, y su
					reglamento, puedes solicitar el acceso, la rectificación, la cancelación y la oposición
					respecto de los datos personales que pudiéramos tener sobre ti. Como no almacenamos tus
					comprobantes ni creamos perfiles de usuario, normalmente solo trataremos los datos del correo
					que nos envíes. Escríbenos a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
				</p>
			</LegalSection>

			<LegalSection title="9. Cambios en esta política">
				<p>
					Podemos actualizar esta política cuando cambien las herramientas o los servicios de terceros
					que usamos. Publicaremos la versión vigente en esta página, con su fecha de actualización. Para
					más detalle sobre el uso del sitio, revisa nuestros{" "}
					<Link href="/terminos">Términos y Condiciones</Link>.
				</p>
			</LegalSection>
		</LegalPage>
	);
}
