import { useState } from "react";
import { register } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { setStoredAuth } from "../utils/storage";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const age = Number(form.age);

    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (!Number.isInteger(age) || age < 1) {
      alert("Please enter a valid age.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        age
      });

      setStoredAuth({ token: res.data.token, user: res.data.user });
      navigate("/movies", { replace: true });
    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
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
              <h2 className="mb-4 text-center fw-bold">Register</h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    className="form-control"
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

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

                <div className="mb-3">
                  <input
                    type="number"
                    min="1"
                    className="form-control"
                    placeholder="Age"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-dark w-100 rounded-3" disabled={submitting}>
                  {submitting ? "Creating account..." : "Create account"}
                </button>
              </form>

              <p className="mt-3 text-center">
                Already have an account? <Link to="/">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;