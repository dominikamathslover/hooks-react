import { useEffect, useRef, useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim() === "") {
      emailRef.current.focus();
      return;
    }
  }
  return (
    <main>
      <form onSubmit={handleSubmit} className="login-form" noValidate>
        <label htmlFor="email">
          Email
          <input
            ref={emailRef}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-login input-text"
            type="email"
            id="email"
            placeholder="eg. kowalski@com.pl"
          />
        </label>
        <label htmlFor="password">
          Password
          <input
            className="input-login input-text"
            type="password"
            id="password"
          />
        </label>
        <button className="btn btn-submit" type="submit">
          Log in
        </button>
      </form>
    </main>
  );
}
