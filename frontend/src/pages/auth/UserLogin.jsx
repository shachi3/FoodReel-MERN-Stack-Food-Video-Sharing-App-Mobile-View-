import "../../assets/theme.css";
import "../../App.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function UserLogin() {
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;

    const response = await axios.post(
      "http://localhost:3000/api/auth/user/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );
    console.log("Logged in Successfully");
    console.log(response.data);

    navigate("/");
  };
  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">User Login</div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="auth-input"
            type="email"
            name="email"
            placeholder="Email"
            required
          />
          <input
            className="auth-input"
            type="password"
            name="password"
            placeholder="Password"
            required
          />
          <button className="auth-btn" type="submit">
            Login
          </button>
        </form>
        <Link className="auth-link" to="/user/register">
          Don't have an account? Register
        </Link>
      </div>
    </div>
  );
}
