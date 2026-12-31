"use client";

import { useState } from "react";
import styles from "./treasury.module.css";

export default function CampaignControl({ initialOpen }: { initialOpen: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function updateCampaign(nextOpen: boolean) {
    if (busy) return;
    if (
      open &&
      !nextOpen &&
      !window.confirm(
        "Se cerrará la campaña y se intentarán vencer las sesiones de pago abiertas. ¿Continuar?",
      )
    ) {
      return;
    }

    setBusy(true);
    setMessage("");
    setError("");
    try {
      const response = await fetch("/api/tesoreria/campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ open: nextOpen }),
        cache: "no-store",
      });
      const result = (await response.json()) as {
        open?: boolean;
        expired?: boolean;
      };
      if (!response.ok || typeof result.open !== "boolean") {
        throw new Error("campaign_failed");
      }
      setOpen(result.open);
      setMessage(
        result.open
          ? "La campaña está abierta."
          : result.expired
            ? "Campaña cerrada y sesiones abiertas vencidas."
            : "Campaña cerrada. La expiración no terminó; puedes reintentar.",
      );
    } catch {
      setError("No se pudo actualizar la campaña. Comprueba la conexión e inténtalo de nuevo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={styles.campaignPanel} aria-label="Campaña del manto">
      <div>
        <p
          className={
            open
              ? styles.campaignState
              : styles.campaignState + " " + styles.campaignClosed
          }
        >
          Campaña del manto · {open ? "Abierta" : "Cerrada"}
        </p>
        <p className={styles.campaignCopy}>
          {open
            ? "Los donantes pueden iniciar nuevas aportaciones. Al cerrar, el cambio se guarda antes de vencer los enlaces de pago que sigan abiertos."
            : "No se aceptan nuevas aportaciones. Si una incidencia dejó enlaces de pago activos, reintenta su vencimiento."}
        </p>
        {message ? (
          <p className={styles.formSuccess} role="status">
            {message}
          </p>
        ) : null}
        {error ? (
          <p className={styles.formError} role="alert">
            {error}
          </p>
        ) : null}
      </div>
      <div className={styles.actionGroup}>
        {open ? (
          <button
            className={styles.buttonDanger}
            disabled={busy}
            type="button"
            onClick={() => void updateCampaign(false)}
          >
            {busy ? "Cerrando…" : "Cerrar campaña"}
          </button>
        ) : (
          <>
            <button
              className={styles.buttonSecondary}
              disabled={busy}
              type="button"
              onClick={() => void updateCampaign(false)}
            >
              {busy ? "Reintentando…" : "Reintentar expiración"}
            </button>
            <button
              className={styles.buttonPrimary}
              disabled={busy}
              type="button"
              onClick={() => void updateCampaign(true)}
            >
              {busy ? "Actualizando…" : "Abrir campaña"}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
