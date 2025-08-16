export default function Newsletter() {
  return (
    <section id="newsletter">
      <div className="container">
        <h2>Receba novidades fresquinhas ☕</h2>
        <p>Cadastre seu e-mail para receber dicas, receitas e novidades do mundo do café.</p>
        <form className="newsletter-form" onSubmit={e => {
          e.preventDefault()
          alert("Obrigado por se inscrever! Em breve você receberá novidades.")
        }}>
          <input type="email" placeholder="Digite seu e-mail" required />
          <button type="submit">Quero receber</button>
        </form>
      </div>
    </section>
  )
}
