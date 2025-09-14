import { useState } from "react";

const uri = "http://localhost:3000/login";

export default function Login({ onLogin }) {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  const [invalidCredentials, setInvalidCredentials] = useState(false);

  /**@param {Response} res*/
  function handleLoginResponse(res) {
    if (res.status === 201) res.json().then((jwt) => onLogin(jwt.access_token));
    else setInvalidCredentials(true);
  }

  function handleSubmit() {
    const request = new Request(uri, {
      headers: {
        "content-type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(credentials),
    });

    fetch(request).then(handleLoginResponse);
  }

  return (
    <>
      {invalidCredentials ? <p>Invalid username or password!</p> : null}
      <form onSubmit={handleSubmit} method="dialog">
        <div>
          <input
            id="login"
            type="text"
            placeholder=" "
            value={credentials.username}
            required
            onChange={(e) =>
              setCredentials((prev) => ({ ...prev, username: e.target.value }))
            }
          />
          <label htmlFor="login">username</label>
        </div>
        <div>
          <input
            id="pass"
            type="password"
            placeholder=" "
            value={credentials.password}
            required
            onChange={(e) =>
              setCredentials((prev) => ({ ...prev, password: e.target.value }))
            }
          />
          <label htmlFor="pass">password</label>
        </div>
        <input id="submit" type="submit" value="Login" />
        <a href="/">Sign up</a>
      </form>
    </>
  );
}
