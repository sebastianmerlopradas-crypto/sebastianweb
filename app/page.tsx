import fs from 'node:fs'
import path from 'node:path'
import Postal from '@/components/Postal'
import { getAllPosts } from '@/lib/blog'

function escapar(valor: string) {
  return valor.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
}

export default function HomePage() {
  const portada = fs.readFileSync(path.join(process.cwd(),'content','portada.html'),'utf8')
  const [ultimo] = getAllPosts()
  const fecha = ultimo && new Date(ultimo.date).toLocaleDateString('es-ES', {dateStyle:'long', timeZone:'UTC'})
  const bloque = ultimo ? `<section id="insights" class="marco">
    <div class="etiqueta">Blog · ${fecha} · ${escapar(ultimo.readingTime)}</div>
    <h2><a href="/blog/${encodeURIComponent(ultimo.slug)}">${escapar(ultimo.title)} ↗</a></h2>
    <p>${escapar(ultimo.description)}</p><a href="/blog">Todos los artículos →</a>
  </section>` : ''
  const html = portada.replace('<!-- ARTICULO_RECIENTE -->', () => bloque)
  return <><div dangerouslySetInnerHTML={{__html:html}}/><Postal/></>
}
