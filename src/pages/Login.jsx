import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className="container">
      <h1>LOGIN</h1>

      <label>Usuário:</label>
      <input type="text" placeholder="Digite seu usuário" />

      <label>Senha:</label>
      <input type="password" placeholder="Digite sua senha" />

      <div className="options">
        <label>
          <input type="checkbox" /> Manter conectado
        </label>
        <a href="#">Esqueceu a senha?</a>
      </div>

      <button>ENTRAR</button>

      <p>Logar com</p>
      <div className="social">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
        <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" alt="Google" />
        <img src="https://cdn-icons-png.flaticon.com/512/179/179309.png" alt="Apple" />
      </div>

      <small>
        Não tem conta? <Link to="/cadastro">Inscrever-se</Link>
      </small>
    </div>
  )
}

export default Login
