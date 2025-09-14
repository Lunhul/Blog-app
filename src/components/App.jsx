import "./App.css";
import { useState } from "react";
import Login from "./Login.jsx";
import Posts from "./Posts.jsx";

function isLoggedIn() {
  return !!sessionStorage.getItem("accessToken");
}

function App() {
  const [loginState, setLoginState] = useState(isLoggedIn());

  function handleLogin(token) {
    sessionStorage.setItem("accessToken", token);
    setLoginState(true);
  }

  return <>{loginState ? <Posts /> : <Login onLogin={handleLogin} />}</>;
}

export default App;
