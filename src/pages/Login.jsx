import { useNavigate } from "react-router-dom";


import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  RecaptchaVerifier
} from "firebase/auth";
import { auth } from "../firebase";

const Login = () => {
  const navigate = useNavigate();

  // Email states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Phone states
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  // Setup reCAPTCHA
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        { size: "invisible" }
      );
    }
  };

  // 📧 Login with Email (verification required)
  const handleEmailLogin = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (!userCredential.user.emailVerified) {
        alert("Please verify your email before logging in.");
        return;
      }

      alert("Login successful!");
      navigate("/dashboard");


    } catch (error) {
      alert(error.message);
    }
  };

  // 📱 Send OTP
  const sendOtp = async () => {
    try {
      setupRecaptcha();
      const result = await signInWithPhoneNumber(
        auth,
        phone,
        window.recaptchaVerifier
      );
      setConfirmation(result);
      alert("OTP sent");
    } catch (error) {
      alert(error.message);
    }
  };

  // 📱 Verify OTP
  const verifyOtp = async () => {
    try {
      await confirmation.confirm(otp);
      alert("Login successful with Phone!");
      navigate("/dashboard");

    } catch (error) {
      alert("Invalid OTP");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>

      {/* EMAIL LOGIN */}
      <h4>Login with Email</h4>
      <form onSubmit={handleEmailLogin}>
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
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Login with Email</button>
      </form>

      <hr />

      {/* PHONE LOGIN */}
      <h4>Login with Phone</h4>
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

export default Login;
