import Confetes from "./components/Confetes";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { cache: "no-store" },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main className={styles.principal}>
      <Confetes />

      <section className={styles.cartao}>
        <span className={styles.selo}>🚧 Em construção</span>

        <h1 className={styles.titulo}>TabNews</h1>

        <p className={styles.frase}>
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </p>

        {total !== null ? (
          <div className={styles.contador}>
            <span className={styles.numero}>
              {total.toLocaleString("pt-BR")}
            </span>
            <span className={styles.legenda}>
              conteúdos publicados no TabNews
            </span>
          </div>
        ) : (
          <p className={styles.erro}>
            Não foi possível carregar o total de conteúdos publicados no
            momento.
          </p>
        )}

        <a
          className={styles.link}
          href={URL_TABNEWS}
          target="_blank"
          rel="noopener noreferrer"
        >
          Acesse o site oficial do TabNews
        </a>
      </section>
    </main>
  );
}
