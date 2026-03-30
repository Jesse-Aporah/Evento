import { useState } from "react";

export default function AdminLogin({ onAuth }) {
  const [pw,      setPw]      = useState("");
  const [error,   setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!pw.trim()) { setError("Password is required"); return; }
    setLoading(true);
    setTimeout(() => {
      if (pw === "admin123") {
        onAuth();
      } else {
        setError("Incorrect password. Hint: admin123");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        className="fade-up"
        style={{
          background: "var(--bg2)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "40px 36px",
          width: "100%", maxWidth: 420,
          boxShadow: "0 20px 80px rgba(0,0,0,.5)",
        }}
      >
        {/* Icon + heading */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div
            style={{
              width: 56, height: 56,
              background: "var(--gold-dim)",
              border: "1px solid rgba(212,168,83,.3)",
              borderRadius: 14,
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px",
              fontSize: 24,
            }}
          >
            🔐
          </div>
          <h2 className="serif" style={{ fontSize: 24, fontWeight: 700, marginBottom: 6 }}>
            Admin Access
          </h2>
          <p style={{ color: "var(--text3)", fontSize: 14 }}>
            Enter your password to continue
          </p>
        </div>

        {/* Field */}
        <label
          style={{
            fontSize: 13, fontWeight: 500,
            color: "var(--text2)", display: "block", marginBottom: 6,
          }}
        >
          Password
        </label>
        <input
          type="password"
          value={pw}
          onChange={(e) => { setPw(e.target.value); setError(""); }}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Enter password…"
          className={`input ${error ? "error" : ""}`}
          style={{ marginBottom: 6 }}
        />
        {error && (
          <p style={{ color: "var(--red)", fontSize: 12, marginBottom: 8 }}>{error}</p>
        )}

        <p style={{ fontSize: 12, color: "var(--text3)", marginBottom: 20 }}>
          Demo password:{" "}
          <code
            style={{
              background: "var(--bg3)",
              padding: "2px 6px", borderRadius: 4,
              color: "var(--gold)",
            }}
          >
            admin123
          </code>
        </p>

        <button
          className="btn-primary"
          onClick={submit}
          disabled={loading}
          style={{ width: "100%", justifyContent: "center" }}
        >
          {loading ? "Authenticating…" : "Access Dashboard"}
        </button>
      </div>
    </div>
  );
}
