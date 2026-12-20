import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: user.name, email: user.email },
  });

  function onSubmit(values) {
    updateProfile({ name: values.name.trim(), email: values.email.trim().toLowerCase() });
    setSaved(true);
  }

  return (
    <section className="container">
      <div className="page-header"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR ACCOUNT</div><h1>Profile settings</h1><p>Keep your contact details up to date.</p></div>
      <div className="profile-layout">
        <aside className="content-card profile-summary">
          <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>
          <h2>{user.name}</h2><p>{user.email}</p>
        </aside>
        <form className="content-card profile-edit" onSubmit={handleSubmit(onSubmit)}>
          <h2>Personal information</h2>
          {saved && <div className="success-alert" role="status">Your profile was updated.</div>}
          <div className="form-grid">
            <div className="form-field full"><label htmlFor="profile-name">Full name</label><input id="profile-name" {...register("name", { required: "Enter your name.", minLength: { value: 2, message: "Enter at least 2 characters." } })} />{errors.name && <span className="field-error">{errors.name.message}</span>}</div>
            <div className="form-field full"><label htmlFor="profile-email">Email address</label><input id="profile-email" type="email" {...register("email", { required: "Enter your email.", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address." } })} />{errors.email && <span className="field-error">{errors.email.message}</span>}</div>
          </div>
          <div className="form-actions"><button className="button button-primary" type="submit">Save changes</button></div>
        </form>
      </div>
    </section>
  );
}
