import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      <header role="banner">
        <h1>Loja Fitness</h1>
        <p>Produtos de academia para todos os públicos</p>
      </header>

      <nav aria-label="Menu de Navegação">
        <ul>
          <li><a href="#produtos">Produtos</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>

      <main id="produtos" role="main">
        <h2>Nossos Produtos</h2>

        <section aria-labelledby="whey-titulo">
          <h3 id="whey-titulo">Whey Protein</h3>
          <img
            src="https://images.tcdn.com.br/img/img_prod/1048598/100_whey_chocolate_max_titanium_900gr_refil_12183_1_d90f77dbb883052b84830c97ea405b20.png"
            alt="Pote de Whey Protein sabor chocolate"
            width="200"
          />
          <p>Suplemento proteico para ganho de massa muscular.</p>
          <button aria-label="Adicionar Whey Protein ao carrinho">Comprar</button>
        </section>

        <section aria-labelledby="creatina-titulo">
          <h3 id="creatina-titulo">Creatina</h3>
          <img
            src="https://images.tcdn.com.br/img/img_prod/801282/creatina_max_titanium_monohidratada_em_po_300g_1148_1_5735d9bf0656e6a829202a49a23a8deb.jpg"
            alt="Embalagem de creatina monohidratada"
            width="200"
          />
          <p>Aumenta a força e melhora o desempenho físico.</p>
          <button aria-label="Adicionar Creatina ao carrinho">Comprar</button>
        </section>

        <section aria-labelledby="pretreino-titulo">
          <h3 id="pretreino-titulo">Pré-Treino</h3>
          <img
            src="https://cdn.awsli.com.br/2500x2500/924/924345/produto/146655104/87ce68a124.jpg"
            alt="Frasco de pré-treino energético"
            width="200"
          />
          <p>Energia extra para treinos intensos e focados.</p>
          <button aria-label="Adicionar Pré-Treino ao carrinho">Comprar</button>
        </section>
      </main>
      <center>
        <section id="contato" aria-labelledby="contato-titulo">
          <h2 id="contato-titulo">Fale Conosco</h2>
          <form>
            <label htmlFor="nome">Nome:</label>
            <input id="nome" name="nome" type="text" required />

            <label htmlFor="email">E-mail:</label>
            <input id="email" name="email" type="email" required />

            <label htmlFor="mensagem">Mensagem:</label>
            <textarea id="mensagem" name="mensagem" rows="4"></textarea>

            <button type="submit" aria-label="Enviar formulário de contato">
              Enviar
            </button>
          </form>
        </section>
      </center>
      <footer role="contentinfo">
        <p>&copy; 2025 Loja Acetness. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
