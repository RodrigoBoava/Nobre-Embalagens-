const passos = [
  { titulo: 'Monte a lista', texto: 'Adicione os produtos e a quantidade de pacotes. O total aparece na hora.' },
  { titulo: 'Envie pelo WhatsApp', texto: 'A mensagem já vai escrita com os itens, as quantidades e os valores.' },
  { titulo: 'Combine com a gente', texto: 'Confirmamos o pedido, o prazo e a forma de receber na conversa.' },
]

function ComoPedir() {
  return (
    <section id="como-pedir" className="border-t border-marinho-100 bg-white px-5 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-extrabold text-marinho-900 sm:text-center sm:text-3xl">Como pedir</h2>
        <ol className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-3 sm:gap-10">
          {passos.map((passo, i) => (
            <li key={passo.titulo} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marinho-900 font-bold text-dourado-300"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-marinho-900">{passo.titulo}</h3>
                <p className="mt-1 text-slate-600">{passo.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default ComoPedir
