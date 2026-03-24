
import './App.css';

function App() {
  return (
    <div className='Login'>
        <h1>Login</h1>
        <form>
          <input type="email" placeholder="E-mail" required/>
          <input type="password" placeholder="Password" required/>
          <button type="submit">Login</button>
          <a href="#">Forget Password ?</a>
        </form>
      </div>
    );
  }

export default App;
