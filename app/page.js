import { Suspense } from "react";
import Celebration from "./celebration";

export const dynamic = "force-dynamic";

async function getPublishedContentsTotal() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return null;

    const total = response.headers.get("x-pagination-total-rows");
    if (total === null || !/^\d+$/.test(total)) return null;

    const count = Number(total);
    return Number.isSafeInteger(count) ? count : null;
  } catch {
    return null;
  }
}

async function ContentsCount({ totalPromise }) {
  const total = await totalPromise;

  return (
    <p className="count">
      {total === null ? (
        "Não foi possível consultar o total de conteúdos agora."
      ) : (
        <>
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </>
      )}
    </p>
  );
}

async function ContentsStatus({ totalPromise }) {
  const total = await totalPromise;

  return (
    <div className="status">
      {total === null
        ? "Contagem temporariamente indisponível."
        : "Atualizado a cada visita."}
    </div>
  );
}

export default function Home() {
  const totalPromise = getPublishedContentsTotal();

  return (
    <>
      <Celebration />
      <main>
        <div className="brand">
          TabNews<span aria-hidden="true">.</span>
        </div>
        <section className="panel" aria-labelledby="page-title">
          <div className="content">
            <p className="badge">
              <span aria-hidden="true" />
              Um novo lugar na internet
            </p>
            <h1 id="page-title">Em construção</h1>
            <p className="intro">
              Estamos neste momento construindo o TabNews, um lugar na internet
              para quem trabalha com tecnologia e precisa consumir conteúdos com
              valor concreto
            </p>
            <Suspense
              fallback={
                <p className="count">Consultando o total de conteúdos…</p>
              }
            >
              <ContentsCount totalPromise={totalPromise} />
            </Suspense>
            <a className="official-link" href="https://www.tabnews.com.br/">
              Visite o site oficial do TabNews ↗
            </a>
          </div>
          <Suspense fallback={<div className="status" aria-hidden="true" />}>
            <ContentsStatus totalPromise={totalPromise} />
          </Suspense>
        </section>
      </main>
    </>
  );
}
