import './Login.css';

function Login({ onLogin }) {
  return (
    <div className="login-page">
      <h2>Login Page</h2>
      <button onClick={onLogin}>Login</button>
    </div>
  );
}

export default Login;
