import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

interface ReposteraRow {
  id: string;
  nombre: string;
  zona: string;
  whatsapp: string | null;
  descripcion: string | null;
}

export default async function Home() {
  let reposteras: ReposteraRow[] = [];
  let errorMsg: string | null = null;

  try {
    const db = await getDb();
    const result = await db
      .prepare(
        `SELECT id, nombre, zona, whatsapp, descripcion
         FROM baker_profiles
         ORDER BY created_at DESC
         LIMIT 24`
      )
      .all<ReposteraRow>();

    reposteras = result.results ?? [];
  } catch (err) {
    errorMsg =
      err instanceof Error ? err.message : "No se pudieron cargar las reposteras.";
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Reposteras</h1>

      {errorMsg ? (
        <p className="mt-4 text-sm text-red-700">
          Error al cargar datos: {errorMsg}
        </p>
      ) : reposteras.length === 0 ? (
        <p className="mt-4 text-sm opacity-75">
          Todavía no hay reposteras publicadas.
        </p>
      ) : (
        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reposteras.map((repostera) => (
            <article
              key={repostera.id}
              className="rounded-xl border border-black/10 bg-white p-4"
            >
              <h2 className="text-lg font-medium">{repostera.nombre}</h2>
              <p className="mt-1 text-sm opacity-80">Zona: {repostera.zona}</p>
              {repostera.whatsapp ? (
                <p className="mt-1 text-sm opacity-80">
                  WhatsApp: {repostera.whatsapp}
                </p>
              ) : null}
              {repostera.descripcion ? (
                <p className="mt-2 text-sm">{repostera.descripcion}</p>
              ) : null}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}