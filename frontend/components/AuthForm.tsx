"use client";

import { FormEvent, useState } from "react";

type AuthFormProps = {
  mode: "login" | "register";
  onSubmit: (name: string, email: string, password: string) => Promise<void>;
  loading: boolean;
};

const AuthForm = ({ mode, onSubmit, loading }: AuthFormProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await onSubmit(name, email, password);
  };

  return (
    <form onSubmit={handleSubmit} className="card form-card">
      <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
      <p className="muted">
        {mode === "login"
          ? "Log in to continue managing your tasks."
          : "Start organizing work with secure auth and role-based access."}
      </p>

      {mode === "register" ? (
        <>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />
        </>
      ) : null}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        minLength={8}
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="At least 8 characters"
      />

      <button type="submit" disabled={loading}>
        {loading ? "Please wait..." : mode === "login" ? "Log In" : "Create Account"}
      </button>
    </form>
  );
};

export default AuthForm;
