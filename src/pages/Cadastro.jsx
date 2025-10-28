import { Link } from 'react-router-dom'

function Cadastro() {
  return (
    <div className="container">
      <h1>CADASTRO</h1>

      <label>Nome:</label>
      <input type="text" placeholder="Digite seu nome" />

      <label>E-mail:</label>
      <input type="email" placeholder="Digite seu e-mail" />

      <label>CPF:</label>
      <input type="text" placeholder="Digite seu CPF" />

      <label>Usuário:</label>
      <input type="text" placeholder="Crie um usuário" />

      <label>Senha:</label>
      <input type="password" placeholder="Crie uma senha" />

      <button>CADASTRAR</button>

      <p>Ou cadastre-se com</p>
      <div className="social">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
        <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" alt="Google" />
        <img src="https://cdn-icons-png.flaticon.com/512/179/179309.png" alt="Apple" />
      </div>

      <small>
        Já tem conta? <Link to="/">Fazer login</Link>
      </small>
    </div>
  )
}

export default Cadastro
