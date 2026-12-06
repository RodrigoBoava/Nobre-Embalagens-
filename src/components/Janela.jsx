import { useEffect, useRef } from 'react'

// Janela que sobe de baixo no celular e fica no centro no computador.
// Usa o <dialog> do navegador: Esc fecha e o foco fica preso dentro dela.
function Janela({ id, aberta, aoFechar, titulo, larga = false, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!aberta) return
    const janela = ref.current
    janela.showModal()
    // Trava a rolagem da página atrás da janela
    document.documentElement.style.overflow = 'hidden'
    return () => {
      janela.close()
      document.documentElement.style.overflow = ''
    }
  }, [aberta])

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        aoFechar()
      }}
      onClick={(e) => e.target === ref.current && aoFechar()}
      aria-labelledby={id}
      className={`m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-2xl bg-white text-slate-800 shadow-2xl backdrop:bg-marinho-950/60 sm:m-auto sm:rounded-2xl ${
        larga ? 'sm:max-w-3xl' : 'sm:max-w-lg'
      }`}
    >
      <div className="flex max-h-[92dvh] flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-marinho-100 py-2 pr-2 pl-5">
          <h2 id={id} className="text-lg font-bold text-marinho-900">
            {titulo}
          </h2>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-2xl text-marinho-900 hover:bg-marinho-50"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export default Janela
