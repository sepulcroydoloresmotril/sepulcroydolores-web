import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import CertificateTable from "./CertificateTable";
import CampaignControl from "./CampaignControl";
import DonationEntryForms from "./DonationEntryForms";
import {
  isTreasuryAuthConfigured,
  isTreasuryLiveEmailEnabled,
  parseCalendarYear,
  TREASURY_SESSION_COOKIE,
  verifyTreasurySession,
} from "@/lib/donations/certificates";
import {
  getCampaignOpen,
  isDonationStoreConfigured,
  listAnnualDonations,
} from "@/lib/donations/store";
import styles from "./treasury.module.css";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type TreasuryPageProps = {
  searchParams: Promise<{ year?: string | string[] }>;
};

function currentMadridYear(): number {
  return Number(
    new Intl.DateTimeFormat("en", {
      timeZone: "Europe/Madrid",
      year: "numeric",
    }).format(new Date()),
  );
}

function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export default async function TreasuryPage({
  searchParams,
}: TreasuryPageProps) {
  if (!isTreasuryAuthConfigured()) {
    return (
      <main className={styles.page}>
        <div className={styles.loadError} role="status">
          El acceso de Tesorería todavía no está configurado.
        </div>
      </main>
    );
  }

  const cookieStore = await cookies();
  if (!verifyTreasurySession(cookieStore.get(TREASURY_SESSION_COOKIE)?.value)) {
    redirect("/tesoreria/login");
  }

  const query = await searchParams;
  const currentYear = currentMadridYear();
  const yearValue = Array.isArray(query.year) ? null : query.year;
  const parsedYear = parseCalendarYear(yearValue);
  const year = parsedYear ?? currentYear;
  const yearWasInvalid = yearValue !== undefined && parsedYear === null;

  let data: Awaited<ReturnType<typeof listAnnualDonations>> | null = null;
  let campaignOpen: boolean | null = null;
  let loadError = false;
  if (isDonationStoreConfigured()) {
    const [donationsResult, campaignResult] = await Promise.allSettled([
      listAnnualDonations(year),
      getCampaignOpen(),
    ]);
    if (donationsResult.status === "fulfilled") {
      data = donationsResult.value;
    } else {
      loadError = true;
    }
    if (campaignResult.status === "fulfilled") {
      campaignOpen = campaignResult.value;
    }
  } else {
    loadError = true;
  }

  const recipients = data?.recipients ?? [];
  const unidentified = data?.unidentified ?? [];
  const unidentifiedCount = data?.unidentifiedCount ?? 0;
  const pendingCount = recipients.filter((recipient) => !recipient.sentAt).length;
  const netTotal =
    recipients.reduce((total, recipient) => total + recipient.total, 0) +
    unidentified.reduce(
      (total, donation) => total + donation.amount - donation.refunded,
      0,
    );
  const liveEmailEnabled = isTreasuryLiveEmailEnabled();

  return (
    <main className={styles.page}>
      <header className={styles.masthead}>
        <div className={styles.brandLine}>COFRADÍA · ÁREA PRIVADA</div>
        <div className={styles.mastheadGrid}>
          <div>
            <p className={styles.eyebrow}>TESORERÍA</p>
            <h1 className={styles.title}>
              Certificados
              <br />
              de donativos
            </h1>
            <p className={styles.lede}>
              Revisa las aportaciones por ejercicio natural, identifica los
              registros pendientes y prepara certificados individuales.
            </p>
          </div>
          <aside className={styles.modeBox}>
            <p className={styles.modeLabel}>
              {liveEmailEnabled ? "Envío por correo activado" : "Modo de pruebas"}
            </p>
            <p className={styles.modeText}>
              {liveEmailEnabled
                ? "Al pulsar Enviar, tras confirmar, el PDF se remitirá al correo del donante."
                : "Enviar guarda una copia en el buzón simulado. No llega ningún correo a los donantes."}
            </p>
          </aside>
        </div>
      </header>

      <div className={styles.pageTools}>
        <form className={styles.yearForm} method="get">
          <label className={styles.field}>
            <span>Ejercicio natural</span>
            <select className={styles.select} defaultValue={year} name="year">
              {Array.from(
                { length: currentYear - 1999 },
                (_, index) => currentYear - index,
              ).map((candidate) => (
                <option key={candidate} value={candidate}>
                  {candidate}
                </option>
              ))}
            </select>
          </label>
          <button className={styles.buttonSecondary} type="submit">
            Ver ejercicio
          </button>
        </form>
        <form
          className={styles.logoutForm}
          action="/api/tesoreria/session"
          method="post"
        >
          <input name="action" type="hidden" value="logout" />
          <button className={styles.buttonQuiet} type="submit">
            Cerrar sesión
          </button>
        </form>
      </div>

      {yearWasInvalid ? (
        <p className={styles.formHint} role="status">
          El año indicado no es válido. Se muestra el ejercicio {year}.
        </p>
      ) : null}
      {loadError ? (
        <div className={styles.loadError} role="alert">
          No se pudo cargar el registro de donativos. Comprueba la configuración
          de almacenamiento o inténtalo de nuevo más tarde.
        </div>
      ) : null}

      <section className={styles.metrics} aria-label="Resumen anual">
        <div className={styles.metric}>
          <p className={styles.metricLabel}>Ejercicio</p>
          <p className={styles.metricValue}>{year}</p>
        </div>
        <div className={styles.metric}>
          <p className={styles.metricLabel}>Donantes identificados</p>
          <p className={styles.metricValue}>{recipients.length}</p>
        </div>
        <div className={styles.metric}>
          <p className={styles.metricLabel}>Pendientes de identificar</p>
          <p className={styles.metricValue}>{unidentifiedCount}</p>
        </div>
        <div className={styles.metric}>
          <p className={styles.metricLabel}>Total neto registrado</p>
          <p className={styles.metricValue}>{formatCurrency(netTotal)}</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="annual-certificate-title">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>EJERCICIO {year}</p>
            <h2
              className={styles.sectionTitle}
              id="annual-certificate-title"
            >
              Donantes y certificados
            </h2>
          </div>
          <p className={styles.sectionNote}>
            {pendingCount} certificado{pendingCount === 1 ? "" : "s"} pendiente
            {pendingCount === 1 ? "" : "s"}. Descargar e imprimir generan una
            copia; el correo solo se registra al pulsar Enviar y confirmar.
          </p>
        </div>
        {recipients.length > 0 ? (
          <CertificateTable
            recipients={recipients}
            year={year}
            liveEmailEnabled={liveEmailEnabled}
          />
        ) : (
          <div className={styles.emptyState}>
            {loadError
              ? "El registro no está disponible."
              : "Todavía no hay donantes identificados en este ejercicio."}
          </div>
        )}
      </section>

      <section className={styles.section} aria-labelledby="donation-entry-title">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>ACTUALIZACIÓN DEL REGISTRO</p>
            <h2 className={styles.sectionTitle} id="donation-entry-title">
              Atribuir aportaciones
            </h2>
          </div>
          <p className={styles.sectionNote}>
            Los certificados solo incluyen donativos vinculados a una identidad
            y calculan el neto después de devoluciones.
          </p>
        </div>
        {data ? (
          <DonationEntryForms year={year} unidentified={unidentified} />
        ) : (
          <div className={styles.emptyState}>
            No se pueden registrar cambios mientras el almacenamiento no esté
            disponible.
          </div>
        )}
      </section>

      <section className={styles.section} aria-labelledby="campaign-title">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>APORTACIONES EN LÍNEA</p>
            <h2 className={styles.sectionTitle} id="campaign-title">
              Campaña del manto
            </h2>
          </div>
        </div>
        {campaignOpen === null ? (
          <div className={styles.notice}>
            No se pudo consultar el estado de la campaña.
          </div>
        ) : (
          <CampaignControl initialOpen={campaignOpen} />
        )}
      </section>
    </main>
  );
}
