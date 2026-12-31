"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import styles from "./treasury.module.css";

type UnidentifiedDonation = {
  reference: string;
  date: string;
  purpose: "manto" | "general";
  amount: number;
  refunded: number;
};

type Donor = {
  name: string;
  taxId: string;
  email: string;
  address: string;
};

type Props = {
  year: number;
  unidentified: UnidentifiedDonation[];
};

function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value;
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    dateStyle: "medium",
  }).format(date);
}

function purposeLabel(purpose: "manto" | "general"): string {
  return purpose === "manto"
    ? "Realización del manto procesional"
    : "Fines generales";
}

function DonorFields({ prefix }: { prefix: string }) {
  return (
    <div className={styles.formGrid}>
      <label className={styles.field}>
        <span>Nombre completo</span>
        <input
          autoComplete="name"
          className={styles.input}
          maxLength={150}
          name={prefix + "name"}
          required
        />
      </label>
      <label className={styles.field}>
        <span>NIF / NIE</span>
        <input
          autoComplete="off"
          className={styles.input}
          maxLength={32}
          name={prefix + "taxId"}
          required
        />
      </label>
      <label className={styles.field + " " + styles.fieldWide}>
        <span>Dirección del donante</span>
        <input
          autoComplete="street-address"
          className={styles.input}
          minLength={5}
          maxLength={250}
          name={prefix + "address"}
          required
        />
      </label>
      <label className={styles.field + " " + styles.fieldWide}>
        <span>Correo electrónico</span>
        <input
          autoComplete="email"
          className={styles.input}
          maxLength={254}
          name={prefix + "email"}
          required
          type="email"
        />
      </label>
    </div>
  );
}

function collectDonor(form: HTMLFormElement, prefix: string): Donor {
  const data = new FormData(form);
  return {
    name: String(data.get(prefix + "name") || ""),
    taxId: String(data.get(prefix + "taxId") || ""),
    email: String(data.get(prefix + "email") || ""),
    address: String(data.get(prefix + "address") || ""),
  };
}

function ResponseMessage({
  error,
  success,
}: {
  error: string;
  success: string;
}) {
  if (error) {
    return (
      <p className={styles.formError} role="alert">
        {error}
      </p>
    );
  }
  if (success) {
    return (
      <p className={styles.formSuccess} role="status">
        {success}
      </p>
    );
  }
  return null;
}

export default function DonationEntryForms({ year, unidentified }: Props) {
  const router = useRouter();
  const [manualBusy, setManualBusy] = useState(false);
  const [manualError, setManualError] = useState("");
  const [manualSuccess, setManualSuccess] = useState("");
  const [linkBusy, setLinkBusy] = useState<string | null>(null);
  const [linkError, setLinkError] = useState<Record<string, string>>({});
  const [linkSuccess, setLinkSuccess] = useState<Record<string, string>>({});
  const [openReference, setOpenReference] = useState<string | null>(null);

  async function createManualDonation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (manualBusy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setManualBusy(true);
    setManualError("");
    setManualSuccess("");
    try {
      const response = await fetch("/api/tesoreria/donations/manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference: data.get("reference"),
          date: data.get("date"),
          amount: data.get("amount"),
          purpose: data.get("purpose"),
          donor: collectDonor(form, "donor-"),
        }),
        cache: "no-store",
      });
      if (!response.ok) throw new Error("manual_failed");
      form.reset();
      setManualSuccess("Donativo registrado. Ya aparece en el ejercicio que corresponda.");
      const date = String(data.get("date") || "");
      const donationYear = date.slice(0, 4);
      if (/^\d{4}$/.test(donationYear)) {
        router.push("/tesoreria?year=" + donationYear);
      } else {
        router.refresh();
      }
    } catch {
      setManualError(
        "No se pudo registrar. Comprueba los datos y que el donativo no esté ya anotado.",
      );
    } finally {
      setManualBusy(false);
    }
  }

  async function linkDonation(
    event: FormEvent<HTMLFormElement>,
    donation: UnidentifiedDonation,
  ) {
    event.preventDefault();
    if (linkBusy) return;
    const form = event.currentTarget;
    setLinkBusy(donation.reference);
    setLinkError((previous) => ({ ...previous, [donation.reference]: "" }));
    setLinkSuccess((previous) => ({ ...previous, [donation.reference]: "" }));
    try {
      const response = await fetch("/api/tesoreria/donations/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          year,
          reference: donation.reference,
          donor: collectDonor(form, "donor-"),
        }),
        cache: "no-store",
      });
      if (!response.ok) throw new Error("link_failed");
      setLinkSuccess((previous) => ({
        ...previous,
        [donation.reference]: "Donativo asociado al donante.",
      }));
      router.refresh();
    } catch {
      setLinkError((previous) => ({
        ...previous,
        [donation.reference]:
          "No se pudo asociar. Comprueba la referencia y los datos del donante.",
      }));
    } finally {
      setLinkBusy(null);
    }
  }

  return (
    <div className={styles.split}>
      <section className={styles.panel} aria-labelledby="manual-donation-title">
        <div className={styles.panelHeader}>
          <p className={styles.eyebrow}>REGISTRO MANUAL</p>
          <h3 className={styles.panelTitle} id="manual-donation-title">
            Donativo fuera de la web
          </h3>
          <p className={styles.panelCopy}>
            Anota una transferencia, efectivo u otra aportación recibida por la
            Cofradía. Usa una referencia comprobable para que repetir el envío
            no cree una segunda anotación.
          </p>
        </div>
        <form className={styles.loginForm} onSubmit={createManualDonation}>
          <div className={styles.formGrid}>
            <label className={styles.field + " " + styles.fieldWide}>
              <span>Referencia del recibo o movimiento</span>
              <input
                autoComplete="off"
                className={styles.input}
                maxLength={96}
                name="reference"
                required
              />
            </label>
            <label className={styles.field}>
              <span>Fecha del donativo</span>
              <input className={styles.input} name="date" required type="date" />
            </label>
            <label className={styles.field}>
              <span>Importe (€)</span>
              <input
                className={styles.input}
                inputMode="decimal"
                name="amount"
                placeholder="25,00"
                required
                type="text"
              />
            </label>
            <label className={styles.field + " " + styles.fieldWide}>
              <span>Destino</span>
              <select className={styles.select} name="purpose" required>
                <option value="general">Fines y actividades generales</option>
              <option value="manto">Realización del manto procesional</option>
              </select>
            </label>
          </div>
          <DonorFields prefix="donor-" />
          <p className={styles.formHint}>
            Esta anotación no inicia un pago ni envía un correo.
          </p>
          <div className={styles.formActions}>
            <button
              className={styles.buttonPrimary}
              disabled={manualBusy}
              type="submit"
            >
              {manualBusy ? "Guardando…" : "Registrar donativo"}
            </button>
          </div>
          <ResponseMessage error={manualError} success={manualSuccess} />
        </form>
      </section>

      <section className={styles.panel} aria-labelledby="unidentified-title">
        <div className={styles.panelHeader}>
          <p className={styles.eyebrow}>DATOS PENDIENTES</p>
          <h3 className={styles.panelTitle} id="unidentified-title">
            Identificar donativos
          </h3>
          <p className={styles.panelCopy}>
            Asocia un pago confirmado de la web introduciendo los datos
            verificados del donante. El año {year} muestra solo referencias sin
            identidad asociada.
          </p>
        </div>
        {unidentified.length === 0 ? (
          <div className={styles.notice}>No hay donativos pendientes de identificar.</div>
        ) : (
          <div className={styles.unknownList}>
            {unidentified.map((donation) => {
              const net = donation.amount - donation.refunded;
              const isOpen = openReference === donation.reference;
              return (
                <article className={styles.unknownCard} key={donation.reference}>
                  <div className={styles.unknownTop}>
                    <strong className={styles.amount}>{formatCurrency(net)}</strong>
                    <span className={styles.unknownRef}>{donation.reference}</span>
                  </div>
                  <p className={styles.unknownMeta}>
                    {formatDate(donation.date)} · {purposeLabel(donation.purpose)}
                  </p>
                  {!isOpen ? (
                    <button
                      className={styles.textButton}
                      type="button"
                      onClick={() => setOpenReference(donation.reference)}
                    >
                      Asociar donante
                    </button>
                  ) : (
                    <form
                      className={styles.unknownForm}
                      onSubmit={(event) => void linkDonation(event, donation)}
                    >
                      <DonorFields prefix="donor-" />
                      <div className={styles.formActions}>
                        <button
                          className={styles.buttonPrimary}
                          disabled={linkBusy !== null}
                          type="submit"
                        >
                          {linkBusy === donation.reference
                            ? "Asociando…"
                            : "Asociar donante"}
                        </button>
                        <button
                          className={styles.buttonQuiet}
                          disabled={linkBusy !== null}
                          type="button"
                          onClick={() => setOpenReference(null)}
                        >
                          Cancelar
                        </button>
                      </div>
                      <ResponseMessage
                        error={linkError[donation.reference] || ""}
                        success={linkSuccess[donation.reference] || ""}
                      />
                    </form>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
