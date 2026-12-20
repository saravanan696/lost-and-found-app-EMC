import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const promoImage = "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85";

export function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  if (user) {
    return <div className="container page-empty empty-state"><span className="empty-icon">✓</span><h1>You&apos;re already signed in</h1><p>Head back to the community board to continue.</p><Link className="button button-primary" to="/discover">Explore listings</Link></div>;
  }

  function onSubmit(values) {
    setError("");
    if (isRegister && values.password !== values.confirmPassword) {
      setError("Those passwords don't match. Please try again.");
      return;
    }
    if (isRegister) {
      const name = values.name.trim();
      const user = login({ name, email: values.email });
      navigate(location.state?.from || "/profile", { replace: true });
      return user;
    }
    login({ email: values.email });
    navigate(location.state?.from || "/discover", { replace: true });
  }

  return (
    <section className="container auth-wrap">
      <div className="auth-promo" style={{ backgroundImage: `linear-gradient(180deg, rgba(17, 44, 29, 0.05), rgba(17, 44, 29, 0.85)), url("${promoImage}")` }}>
        <Link className="brand" to="/"><span className="brand-mark">⌕</span><span>Trace<em>It</em></span></Link>
        <h2>Because every lost thing deserves a way back.</h2>
        <p>A little kindness can bring a lot of joy.</p>
      </div>
      <div className="auth-form-wrap">
        <div className="eyebrow"><span className="eyebrow-dot" /> YOUR COMMUNITY IS HERE</div>
        <h1>{isRegister ? "Join the network" : "Welcome back"}</h1>
        <p className="auth-subtitle">{isRegister ? "Create an account to post items and reconnect with your neighbors." : "Sign in to manage your reports and follow up on claims."}</p>
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          {error && <div className="form-alert" role="alert">{error}</div>}
          {isRegister && <div className="form-field"><label htmlFor="name">Your name</label><input id="name" autoComplete="name" placeholder="Jamie Parker" {...register("name", { required: "Enter your name.", minLength: { value: 2, message: "Enter at least 2 characters." } })} />{errors.name && <span className="field-error">{errors.name.message}</span>}</div>}
          <div className="form-field"><label htmlFor="email">Email address</label><input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email", { required: "Enter your email.", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address." } })} />{errors.email && <span className="field-error">{errors.email.message}</span>}</div>
          <div className="form-field"><label htmlFor="password">Password</label><input id="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} placeholder="At least 6 characters" {...register("password", { required: "Enter a password.", minLength: { value: 6, message: "Use at least 6 characters." } })} />{errors.password && <span className="field-error">{errors.password.message}</span>}</div>
          {isRegister && <div className="form-field"><label htmlFor="confirmPassword">Confirm password</label><input id="confirmPassword" type="password" autoComplete="new-password" placeholder="Enter your password again" {...register("confirmPassword", { required: "Confirm your password." })} />{errors.confirmPassword && <span className="field-error">{errors.confirmPassword.message}</span>}</div>}
          <button className="button button-primary" type="submit" disabled={isSubmitting}>{isRegister ? "Create my account" : "Log in"} <span>→</span></button>
        </form>
        <p className="auth-switch">{isRegister ? "Already part of the network?" : "New to TraceIt?"}{" "}<Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create an account"}</Link></p>
        <p className="auth-switch">Demo only: your sign-in is stored in this browser; no backend is connected.</p>
      </div>
    </section>
  );
}
