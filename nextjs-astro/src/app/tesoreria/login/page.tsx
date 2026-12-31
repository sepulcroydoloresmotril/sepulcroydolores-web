import Link from "next/link";
import { isTreasuryAuthConfigured } from "@/lib/donations/certificates";
import styles from "../treasury.module.css";

export const dynamic = "force-dynamic";

type LoginPageProps = {
  searchParams: Promise<{ error?: string | string[] }>;
};

export default async function TreasuryLoginPage({
  searchParams,
}: LoginPageProps) {
  const query = await searchParams;
  const hasError = query.error === "1";
  const configured = isTreasuryAuthConfigured();

  return (
    <main className={styles.loginWrap}>
      <section className={styles.loginCard} aria-labelledby="treasury-login-title">
        <div className={styles.brandLine}>COFRADÍA · ÁREA PRIVADA</div>
        <p className={styles.eyebrow}>TESORERÍA</p>
        <h1 id="treasury-login-title" className={styles.loginTitle}>
          Acceso de gestión
        </h1>
        <p className={styles.loginCopy}>
          Consulta el registro anual de donativos y prepara sus certificados.
        </p>
        {!configured ? (
          <div className={styles.notice} role="status">
            El acceso de Tesorería todavía no está configurado.
          </div>
        ) : (
          <form
            className={styles.loginForm}
            action="/api/tesoreria/session"
            method="post"
          >
            <label className={styles.field}>
              <span>Clave de acceso</span>
              <input
                autoComplete="current-password"
                className={styles.input}
                maxLength={512}
                name="token"
                required
                type="password"
              />
            </label>
            {hasError ? (
              <p className={styles.formError} role="alert">
                No se pudo iniciar sesión. Revisa la clave e inténtalo de nuevo.
              </p>
            ) : null}
            <button className={styles.buttonPrimary} type="submit">
              Entrar a Tesorería
            </button>
          </form>
        )}
        <Link className={styles.backLink} href="/">
          Volver a la web
        </Link>
      </section>
    </main>
  );
}
