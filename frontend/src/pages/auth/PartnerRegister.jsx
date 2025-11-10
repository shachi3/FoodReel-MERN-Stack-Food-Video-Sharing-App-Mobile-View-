import "../../assets/theme.css";
import "../../App.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function PartnerRegister() {
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const password = event.target.password.value;
    const contactNumber = event.target.contactNumber.value;

    await axios
      .post(
        "http://localhost:3000/api/auth/foodPartner/register",
        {
          name,
          email,
          password,
          contactNumber,
        },
        {
          withCredentials: true,
        }
      )
      .then((res) => {
        console.log("Registered Successfully");
        console.log(res.data);
        navigate("/create-food");
      })
      .catch((err) => {
        console.error("Registration failed:", err);
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">Food Partner Register</div>
        <div className="auth-switch-dot auth-switch-top">
          <span className="auth-dot">•</span>
          <Link className="auth-switch-link" to="/user/register">
            Switch to User Register
          </Link>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            className="auth-input"
            type="text"
            name="name"
            placeholder="Business Name"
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
          <input
            className="auth-input"
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            required
          />
          <button className="auth-btn" type="submit">
            Register
          </button>
        </form>
        <Link className="auth-link" to="/food-partner/login">
          Already have an account? Login
        </Link>
      </div>
    </div>
  );
}
