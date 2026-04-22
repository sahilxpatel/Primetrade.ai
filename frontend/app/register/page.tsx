"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { useState } from "react";
import AuthForm from "../../components/AuthForm";
import { persistSession } from "../../lib/auth";
import { register } from "../../services/auth";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleRegister = async (name: string, email: string, password: string) => {
    setLoading(true);
    setMessage(null);
    setError(null);
    try {
      const data = await register(name, email, password);
      persistSession(data.user);
      setMessage("Registration successful. Redirecting to dashboard...");
      router.push("/dashboard");
    } catch (errorObject) {
      const typedError = errorObject as AxiosError<{ message?: string }>;
      setError(typedError.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="shell center-page">
      <div className="stack">
        {message ? <p className="alert success">{message}</p> : null}
        {error ? <p className="alert error">{error}</p> : null}
        <AuthForm mode="register" onSubmit={handleRegister} loading={loading} />
        <p className="muted center-text">
          Already have an account? <Link href="/login">Login</Link>
        </p>
      </div>
    </main>
  );
}
