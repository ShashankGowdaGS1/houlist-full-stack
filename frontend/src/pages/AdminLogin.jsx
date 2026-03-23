import { useState } from "react";

export default function AdminLogin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {

      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {

        // 🔐 Optional: restrict admin access
        if (email !== "admin@houlist.com") {
          alert("Access denied. Not an admin.");
          setLoading(false);
          return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", "admin");

        alert("Admin login successful");

        window.location.href = "/admin";

      } else {
        alert(data.message);
      }

    } catch (err) {
      console.error(err);
      alert("Server error");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-primary-dark)] px-4">

      <div className="w-full max-w-md bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-soft)] p-8">

        {/* Header */}
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-[var(--color-primary)]">
            Admin Login
          </h2>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Restricted access to Houlist dashboard
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">

          {/* Email */}
          <div>
            <label className="text-sm">Admin Email</label>
            <input
              type="email"
              placeholder="admin@houlist.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full mt-1 px-4 py-2 border border-[var(--color-border)] rounded-[var(--radius-md)] focus:ring-2 focus:ring-[var(--color-primary-light)] outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full mt-1 px-4 py-2 border border-[var(--color-border)] rounded-[var(--radius-md)] focus:ring-2 focus:ring-[var(--color-primary-light)] outline-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--color-secondary)] text-black py-2 rounded-[var(--radius-md)] hover:opacity-90 transition"
          >
            {loading ? "Logging in..." : "Login as Admin"}
          </button>

        </form>

        {/* Footer */}
        <p className="text-xs text-center text-[var(--color-muted-foreground)] mt-6">
          Unauthorized access is prohibited.
        </p>

      </div>
    </div>
  );
}