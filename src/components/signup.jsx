import React from "react";
import "./signup.css";

export default function Signup() {
  return (
    <div className="page-bg">
      <div className="signup-card">
        
        <div className="left-section">
          <div className="logo">
            better
            <br />
            market
          </div>
          <p className="tagline">
            Say hello to global <br /> food and beverage <br /> producers and
            <br /> suppliers, all in one <br /> place food products
          </p>
        </div>

        <div className="right-section">
          <h2>
            Let’s get started<br/> with a few simple steps
            <br />
            <br />
          </h2>
          <form>
            <label>Email</label>
            <input type="email" />
            
            <label>FullName</label>
            <input type="text" />

            <label>Password</label>
            <input type="password" />

            <button type="submit">Sign up</button>
          </form>
          <div class="login">
            <p>
              By signing up, you agree to our{" "}
              <span class="underline">Terms of Service.</span> <br />
              Already have an account?{" "}
              <span class="underline-login">Login</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
