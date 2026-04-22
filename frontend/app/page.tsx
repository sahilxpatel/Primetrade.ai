import Link from "next/link";

export default function HomePage() {
  return (
    <main className="shell center-page">
      <section className="hero card">
        <h1>Task Management System</h1>
        <p className="muted">Production-style auth, RBAC, and task operations powered by a modular backend.</p>
        <div className="row">
          <Link href="/register" className="button-link">
            Register
          </Link>
          <Link href="/login" className="button-link ghost-link">
            Login
          </Link>
        </div>
      </section>
    </main>
  );
}
