import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import './SignUp.css';

const api = axios.create({ baseURL: "http://localhost:4000/api" });

type FormData = { otp: string };

export default function SignupPage2() {
  const { register, handleSubmit } = useForm<FormData>();
  const navigate = useNavigate();

  const signupData = JSON.parse(localStorage.getItem("signupData") || "{}");

  async function onSubmit(data: FormData) {
    try {
      const res = await api.post("/auth/verify-otp", {
        email: signupData.email,
        otp: data.otp,
        name: signupData.name,
      });
      localStorage.setItem("token", res.data.token);
      navigate("/welcome");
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
              <input value={signupData.name} disabled />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input value={signupData.dob} disabled />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input value={signupData.email} disabled />
            </div>

            <div className="form-group">
              <label>OTP</label>
              <input {...register("otp", { required: true })} placeholder="Enter OTP" />
            </div>

            <button type="submit" className="primary-btn">Sign up</button>
          </form>

          <p className="signin-text">
            Already have an account?? <a href="/login">Sign in</a>
          </p>
        </div>
      </div>

    </div>
  );
}
