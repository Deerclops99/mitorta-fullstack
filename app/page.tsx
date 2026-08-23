import { supabase } from '@/lib/supabase'

export default async function Home() {
  const { data: reposteras, error } = await supabase
    .from('reposteras')
    .select('*')

  if (error) {
    return <p>Error al cargar datos: {error.message}</p>
  }

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Reposteras</h1>
      {reposteras?.map((repostera) => (
        <div key={repostera.id} style={{ marginBottom: '1rem' }}>
          <h2>{repostera.nombre}</h2>
          <p>Zona: {repostera.zona}</p>
          <p>WhatsApp: {repostera.whatsapp}</p>
          <p>{repostera.descripcion}</p>
        </div>
      ))}
    </main>
  )
} 