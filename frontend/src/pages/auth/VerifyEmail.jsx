import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { MailCheck, CheckCircle2, RefreshCw } from 'lucide-react';

import { authService } from '../../services/authService';
import { getErrorMessage } from '../../services/api';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const token = searchParams.get('token');
  const email = location.state?.email || searchParams.get('email') || '';

  const [status, setStatus] = useState(token ? 'verifying' : 'waiting');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;

    let active = true;

    const verify = async () => {
      try {
        const response = await authService.verifyEmail(token);

        if (active) {
          setStatus('success');
          setMessage(
            response.message ||
              'Your email has been verified successfully.'
          );
        }
      } catch (error) {
        if (active) {
          setStatus('error');
          setMessage(getErrorMessage(error));
        }
      }
    };

    verify();

    return () => {
      active = false;
    };
  }, [token]);

  const handleResend = async () => {
    if (!email) {
      setMessage('Email address is not available. Please register again.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await authService.resendVerification(email);

      setMessage(
        response.message ||
          'Verification email sent. Please check your inbox.'
      );
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-icon-circle">
        {status === 'success' ? (
          <CheckCircle2 size={30} />
        ) : (
          <MailCheck size={30} />
        )}
      </div>

      <div className="auth-heading">
        <span className="eyebrow">EMAIL VERIFICATION</span>

        <h2>
          {status === 'success'
            ? 'Email verified!'
            : status === 'error'
              ? 'Verification failed'
              : status === 'verifying'
                ? 'Verifying email...'
                : 'Check your inbox'}
        </h2>

        <p>
          {status === 'success'
            ? message
            : status === 'error'
              ? message
              : status === 'verifying'
                ? 'Please wait while we verify your email address.'
                : email
                  ? `We have sent a verification link to ${email}.`
                  : 'Please open the verification link sent to your registered email address.'}
        </p>
      </div>

      {status !== 'success' && (
        <div className="auth-form">
          <button
            type="button"
            className="btn btn-primary auth-submit"
            onClick={handleResend}
            disabled={loading || !email || status === 'verifying'}
          >
            <RefreshCw size={17} />
            {loading ? 'Sending...' : 'Resend verification email'}
          </button>
        </div>
      )}

      {message && status !== 'success' && (
        <div className="alert alert-info" role="status">
          {message}
        </div>
      )}

      {status === 'success' && (
        <Link to="/login" className="btn btn-primary auth-submit">
          Continue to Sign In
        </Link>
      )}

      <p className="auth-switch">
        Already verified? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}