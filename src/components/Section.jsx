// Sección con el número y el título en una columna a la izquierda y el contenido a la derecha.
// En pantallas medianas en adelante el título se queda fijo mientras se lee la sección.
export default function Section({ id, index, title, children }) {
  return (
    <section id={id} className="border-t border-rule">
      <div className="wrap grid gap-x-10 gap-y-8 py-20 md:grid-cols-12 md:py-28">
        <header className="md:col-span-3">
          <div className="md:sticky md:top-24">
            <p className="label">{index}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h2>
          </div>
        </header>
        <div className="min-w-0 md:col-span-9">{children}</div>
      </div>
    </section>
  )
}
