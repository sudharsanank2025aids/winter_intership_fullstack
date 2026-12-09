
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../../context/useAuth.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Register = () => {
  const navigate = useNavigate();
  const { setAuthenticatedUser } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || 'Unable to create your account.'
        );
      }

      setAuthenticatedUser(result.user);
      navigate('/', { replace: true });
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Unable to create your account.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <p className="auth-eyebrow">Join us</p>

        <h1 id="register-title">Create Account</h1>

        <p className="auth-description">
          Create an account to get started.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            <span>Name</span>
            <input
              autoComplete="name"
              maxLength={100}
              name="name"
              onChange={handleChange}
              placeholder="Your name"
              required
              value={formData.name}
            />
          </label>

          <label>
            <span>Email</span>
            <input
              autoComplete="email"
              name="email"
              onChange={handleChange}
              placeholder="you@example.com"
              required
              type="email"
              value={formData.email}
            />
          </label>

          <label>
            <span>Password</span>
            <input
              autoComplete="new-password"
              maxLength={72}
              minLength={6}
              name="password"
              onChange={handleChange}
              placeholder="At least 6 characters"
              required
              type="password"
              value={formData.password}
            />
          </label>

          <label>
            <span>Confirm password</span>
            <input
              autoComplete="new-password"
              maxLength={72}
              minLength={6}
              name="confirmPassword"
              onChange={handleChange}
              placeholder="Enter your password again"
              required
              type="password"
              value={formData.confirmPassword}
            />
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="auth-submit"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
};

export default Register;
