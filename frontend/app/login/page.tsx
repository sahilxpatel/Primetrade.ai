"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { useState } from "react";
import AuthForm from "../../components/AuthForm";
import { persistSession } from "../../lib/auth";
import { login } from "../../services/auth";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (_name: string, email: string, password: string) => {
    setLoading(true);
    setMessage(null);
    setError(null);
    try {
      const data = await login(email, password);
      persistSession(data.user);
      setMessage("Login successful. Redirecting to dashboard...");
      router.push("/dashboard");
    } catch (errorObject) {
      const typedError = errorObject as AxiosError<{ message?: string }>;
      setError(typedError.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="shell center-page">
      <div className="stack">
        {message ? <p className="alert success">{message}</p> : null}
        {error ? <p className="alert error">{error}</p> : null}
        <AuthForm mode="login" onSubmit={handleLogin} loading={loading} />
        <p className="muted center-text">
          Don&apos;t have an account? <Link href="/register">Register</Link>
        </p>
      </div>
    </main>
  );
}
