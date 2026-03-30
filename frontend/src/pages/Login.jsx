import { useState } from "react";
import { login } from "../services/authService";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { setStoredAuth } from "../utils/storage";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      alert("Please enter both email and password.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await login({
        email: form.email.trim(),
        password: form.password
      });

      setStoredAuth({ token: res.data.token, user: res.data.user });

      navigate(location.state?.from?.pathname || "/movies", { replace: true });
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow border-0 rounded-4">
            <div className="card-body p-4">
              <h2 className="mb-4 text-center fw-bold">Login</h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-dark w-100 rounded-3" disabled={submitting}>
                  {submitting ? "Signing in..." : "Login"}
                </button>
              </form>

              <p className="mt-3 text-center">
                No account? <Link to="/register">Register</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;