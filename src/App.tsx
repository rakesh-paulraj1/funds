
import './App.css'
import { useAuth } from './auth/Authprovider'

function App() {
const {authtoken,handlelogin,handlelogout}=useAuth();
  return (
    <>
      <div>
        <h1>Hi user </h1>
        {authtoken ? <button onClick={handlelogout}>
          Logout
        </button>: <button onClick={handlelogin}>Login</button>}        </div>
    </>
  )
}

export default App
