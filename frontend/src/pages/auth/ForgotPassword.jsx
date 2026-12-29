import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

import { authService } from '../../services/authService';
import { getErrorMessage } from '../../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const response = await authService.forgotPassword(email.trim());

      setMessage(
        response.message ||
          'If an account exists with this email, password reset instructions have been sent.'
      );
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-icon-circle">
        <Mail size={30} />
      </div>

      <div className="auth-heading">
        <span className="eyebrow">ACCOUNT RECOVERY</span>
        <h2>Forgot your password?</h2>
        <p>
          Enter your registered email address. We will send instructions
          to reset your password.
        </p>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {message && (
        <div className="alert alert-success" role="status">
          {message}
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="email">Email address</label>

          <div className="input-wrapper">
            <Mail size={18} />
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary auth-submit"
          disabled={loading}
        >
          {loading ? 'Sending instructions...' : 'Send Reset Instructions'}
          {!loading && <ArrowRight size={18} />}
        </button>
      </form>

      <Link to="/login" className="auth-back-link">
        <ArrowLeft size={16} />
        Back to Sign In
      </Link>

      <div className="auth-security-note">
        <ShieldCheck size={16} />
        <span>Your account information remains secure.</span>
      </div>
    </div>
  );
}