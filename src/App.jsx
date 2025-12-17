import "./App.css";

// 1) CONTROLE DOS INPUTS
// - Crie um estado para o email (autor do comentário).
// - Crie um estado para o conteúdo do comentário.
// - Os inputs devem ser controlados usando:
//   value e onChange.

// -----------------------------------------------------

// 2) ENVIO DO FORMULÁRIO
// - Crie uma função para tratar o envio do formulário.
// - Utilize o evento onSubmit no <form>.
// - Impedir o comportamento padrão do formulário
//   (não pode recarregar a página).

// -----------------------------------------------------

// 3) OBJETO DE COMENTÁRIO
// Ao enviar o formulário, crie um objeto contendo:
// - id único
// - author (email)
// - content (comentário)
// - createdAt (data de criação)

// Dica: a data pode ser criada com new Date().

// -----------------------------------------------------

// 4) LISTA DE COMENTÁRIOS
// - Crie um estado para armazenar os comentários.
// - Esse estado deve ser um array.
// - Ao enviar um novo comentário, adicione-o
//   à lista existente.

// Dica: utilize o valor anterior do estado para
// criar o novo array.

// -----------------------------------------------------

// 5) LIMPAR O FORMULÁRIO
// - Após enviar um comentário:
//   - limpar o campo de email
//   - limpar o campo de comentário

// -----------------------------------------------------

// 6) RENDERIZAÇÃO DOS COMENTÁRIOS
// - Utilize map para renderizar a lista de comentários.
// - Cada comentário deve exibir:
//   - email do autor
//   - data
//   - conteúdo do comentário
// - Lembre-se de usar a propriedade key.

// -----------------------------------------------------

// 7) RENDERIZAÇÃO CONDICIONAL
// - Se não existir nenhum comentário, exiba
//   uma mensagem informando isso.
// - Se existirem comentários, exiba a lista.

// -----------------------------------------------------
// RESTRIÇÕES
// -----------------------------------------------------
// - Não utilizar document.getElementById
// - Não manipular DOM manualmente
// - Não usar alert
// - Não criar componentes extras
// - Toda a lógica deve ficar no componente App
export default function App() {
  return (
    <div id="app">
      <h2>Seção de Comentários</h2>
      <form>
        <label htmlFor="author">Email</label>
        <input type="text" id="author" required />
        <label htmlFor="content">Comentário</label>
        <textarea id="content" cols="30" rows="6" required></textarea>
        <button>Enviar comentário</button>
      </form>
      <hr />
      <section id="comments">
        <div>
          <h3>autor@email.com</h3>
          <span>Em 01/01/2001</span>
          <p>Comentário de exemplo</p>
        </div>
      </section>
    </div>
  );
}
