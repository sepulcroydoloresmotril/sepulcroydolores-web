"use client";

import { useState } from "react";
import type { AnnualRecipient } from "@/lib/donations/store";
import styles from "./treasury.module.css";

type Props = {
  recipients: AnnualRecipient[];
  year: number;
  liveEmailEnabled: boolean;
};

type DeliveryResult = {
  mode: "preview" | "email";
  text: string;
};

function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

function certificateUrl(year: number, recipientId: string, view?: "print") {
  const url =
    "/api/tesoreria/certificate?year=" +
    year +
    "&recipientId=" +
    encodeURIComponent(recipientId);
  return view === "print" ? url + "&view=print" : url;
}

export default function CertificateTable({
  recipients,
  year,
  liveEmailEnabled,
}: Props) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, DeliveryResult>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function sendCertificate(recipient: AnnualRecipient) {
    if (busyId) return;
    const message = liveEmailEnabled
      ? "Se enviará el certificado en PDF a " +
        recipient.email +
        ". ¿Confirmas el envío?"
      : "Se guardará una copia de prueba en el buzón simulado. No se enviará ningún correo a " +
        recipient.email +
        ". ¿Continuar?";
    if (!window.confirm(message)) return;

    setBusyId(recipient.id);
    setErrors((previous) => ({ ...previous, [recipient.id]: "" }));
    try {
      const response = await fetch("/api/tesoreria/certificates/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          year,
          recipientId: recipient.id,
          expectedVersion: recipient.version,
        }),
        cache: "no-store",
      });
      const body = (await response.json()) as {
        status?: "preview" | "email" | "already-sent";
        deliveryMode?: "preview" | "email" | null;
        code?: string;
      };
      if (body.status === "already-sent") {
        const mode = body.deliveryMode || "preview";
        setResults((previous) => ({
          ...previous,
          [recipient.id]: {
            mode,
            text:
              mode === "email"
                ? "El certificado ya figura como enviado."
                : "El certificado ya está archivado en el buzón simulado.",
          },
        }));
        return;
      }
      if (!response.ok || (body.status !== "preview" && body.status !== "email")) {
        if (body.code === "certificate_changed") {
          setErrors((previous) => ({
            ...previous,
            [recipient.id]:
              "Los datos cambiaron. Actualiza el ejercicio antes de volver a enviar.",
          }));
          return;
        }
        throw new Error("send_failed");
      }

      const text =
        body.status === "email"
          ? "Certificado enviado por correo."
          : "Copia de prueba archivada; no salió ningún correo.";
      setResults((previous) => ({
        ...previous,
        [recipient.id]: { mode: body.status as "preview" | "email", text },
      }));
    } catch {
      setErrors((previous) => ({
        ...previous,
        [recipient.id]: "No se pudo registrar la entrega. Inténtalo de nuevo.",
      }));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className={styles.tableFrame}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Donante</th>
              <th scope="col">NIF / NIE</th>
              <th scope="col">Donativos netos</th>
              <th scope="col">Estado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {recipients.map((recipient) => {
              const localResult = results[recipient.id];
              const alreadySent = Boolean(recipient.sentAt) || Boolean(localResult);
              const statusLabel = localResult
                ? localResult.mode === "email"
                  ? "Enviado por correo"
                  : "Previsualizado"
                : recipient.deliveryMode === "email"
                  ? "Enviado por correo"
                  : recipient.deliveryMode === "preview"
                    ? "Previsualizado"
                    : "Pendiente";
              const statusClass =
                localResult?.mode === "preview" ||
                recipient.deliveryMode === "preview"
                  ? styles.status + " " + styles.statusTest
                  : alreadySent
                    ? styles.status + " " + styles.statusDone
                    : styles.status;
              return (
                <tr key={recipient.id}>
                  <td>
                    <p className={styles.recipientName}>{recipient.name}</p>
                    <span className={styles.recipientEmail}>
                      {recipient.email}
                    </span>
                  </td>
                  <td className={styles.taxId}>{recipient.taxId}</td>
                  <td className={styles.amount}>
                    {formatCurrency(recipient.total)}
                  </td>
                  <td>
                    <span className={statusClass}>{statusLabel}</span>
                    {localResult ? (
                      <p className={styles.actionFeedback}>{localResult.text}</p>
                    ) : recipient.sentAt ? (
                      <p className={styles.actionFeedback}>
                        {recipient.deliveryMode === "email"
                          ? "Entrega registrada."
                          : "No se envió ningún correo."}
                      </p>
                    ) : null}
                    {errors[recipient.id] ? (
                      <p
                        className={
                          styles.actionFeedback + " " + styles.actionError
                        }
                        role="alert"
                      >
                        {errors[recipient.id]}
                      </p>
                    ) : null}
                  </td>
                  <td>
                    <div className={styles.actionGroup}>
                      <a
                        className={styles.textButton}
                        href={certificateUrl(year, recipient.id)}
                      >
                        Descargar PDF
                      </a>
                      <a
                        className={styles.textButton}
                        href={certificateUrl(year, recipient.id, "print")}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Imprimir
                      </a>
                      {!alreadySent ? (
                        <button
                          className={styles.buttonPrimary}
                          type="button"
                          disabled={busyId !== null}
                          onClick={() => void sendCertificate(recipient)}
                        >
                          {busyId === recipient.id ? "Guardando…" : "Enviar"}
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
