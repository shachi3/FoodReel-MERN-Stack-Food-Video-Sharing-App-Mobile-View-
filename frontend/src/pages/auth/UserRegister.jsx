import "../../assets/theme.css";
import "../../App.css";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UserRegister() {
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const fullName = event.target.fullName.value;
    const email = event.target.email.value;
    const password = event.target.password.value;
    console.log(fullName);

    const response = await axios.post(
      "http://localhost:3000/api/auth/user/register",
      {
        fullName: fullName,
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );
    console.log("Registered Successfully");
    console.log(response.data);

    navigate("/");
  };
  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">User Register</div>
        <div className="auth-switch-dot auth-switch-top">
          <span className="auth-dot">•</span>
          <Link className="auth-switch-link" to="/food-partner/register">
            Switch to Food Partner Register
          </Link>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="auth-input"
            type="text"
            name="fullName"
            placeholder="Full Name"
            required
          />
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
            Register
          </button>
        </form>
        <Link className="auth-link" to="/user/login">
          Already have an account? Login
        </Link>
      </div>
    </div>
  );
}
