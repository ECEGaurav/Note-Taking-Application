import './SignUp.css';
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
 

const api = axios.create({ baseURL: "http://localhost:4000/api" });

type FormData = { name: string; dob: string; email: string };

export default function SignupPage1() {
  const { register, handleSubmit } = useForm<FormData>();
  const navigate = useNavigate();

  async function onSubmit(data: FormData) {
    try {
      await api.post("/auth/send-otp", { email: data.email });
      // data ko next page me pass karne ke liye localStorage use karenge
      localStorage.setItem("signupData", JSON.stringify(data));
      navigate("/signup-verify");
    } catch (err: any) {
      alert(err.response?.data?.error || err.message);
    }
  }

  return (
    <div className="signup-wrapper">
      {/* Left side form */}
      <div className="signup-left">
         
        <div className="signup-form">
          <h1>Sign up</h1>
          <p className="subtitle">Sign up to enjoy the feature of HD</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label>Your Name</label>
              <input {...register("name", { required: true })} placeholder="Jonas Khanwald" />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" {...register("dob", { required: true })} />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" {...register("email", { required: true })} placeholder="you@example.com" />
            </div>

            <button type="submit" className="primary-btn">Get OTP</button>
          </form>

          <p className="signin-text">
            Already have an account?? <a href="/login">Sign in</a>
          </p>
        </div>
      </div>

    </div>
  );
}
