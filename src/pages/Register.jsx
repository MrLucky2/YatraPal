import { useNavigate } from "react-router-dom";


import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithPhoneNumber,
  RecaptchaVerifier
} from "firebase/auth";
import { auth } from "../firebase";

const Register = () => {
  const navigate = useNavigate();
  // Email states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Phone states
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  // Setup reCAPTCHA for phone auth
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        { size: "invisible" }
      );
    }
  };

  // 📧 Register with Email + Verification
  const handleEmailRegister = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await sendEmailVerification(userCredential.user);

      alert(
        "Registration successful! Verification email sent. Please verify your email before login."
      );
      navigate("/login");


    } catch (error) {
      alert(error.message);
    }
  };

  // 📱 Send OTP (Phone Register/Login)
  const sendOtp = async () => {
    try {
      setupRecaptcha();
      const result = await signInWithPhoneNumber(
        auth,
        phone,
        window.recaptchaVerifier
      );
      setConfirmation(result);
      alert("OTP sent to phone");
    } catch (error) {
      alert(error.message);
    }
  };

  // 📱 Verify OTP
  const verifyOtp = async () => {
    try {
      await confirmation.confirm(otp);
      alert("Registered / Logged in successfully with Phone!");
      navigate("/dashboard");

    } catch (error) {
      alert("Invalid OTP");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Create Account</h2>

      {/* EMAIL REGISTER */}
      <h4>Register with Email</h4>
      <form onSubmit={handleEmailRegister}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Register with Email</button>
      </form>

      <hr />

      {/* PHONE REGISTER */}
      <h4>Register with Phone</h4>
      <input
        type="tel"
        placeholder="+91XXXXXXXXXX"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <br /><br />

      <button onClick={sendOtp}>Send OTP</button>
      <br /><br />

      {confirmation && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <br /><br />

          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}

      <div id="recaptcha-container"></div>
    </div>
  );
};

export default Register;
