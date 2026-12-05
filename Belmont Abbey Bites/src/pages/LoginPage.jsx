
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../css/login.css";

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const navigate = useNavigate();
    const location = useLocation();

    const { login } = useAuth();

    // Remember the page the user originally wanted to visit
    const redirectTo = location.state?.from?.pathname || '/';

    const handleSubmit = (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        if (!username.trim() || !password.trim()) {
            setError('Please enter both username and password.');
            return;
        }

        const result = login(username.trim(), password);

        if (!result.success) {
            setError(result.message);
            return;
        }

        setSuccess(result.message);

        setTimeout(() => {
            navigate(redirectTo, { replace: true });
        }, 800);
    };

    return (
        <div className='login-container'>
            <div className='login-card'>
                <h2>Welcome to Belmont Abbey Bites!</h2>

                <p className='login-subtitle'>
                    Login using your username and password.
                </p>

                {error && (
                    <div className="error-message" role="alert">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="success-message" role="status">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className='form-group'>
                        <label htmlFor="username">Username</label>
                        <input
                            type='text'
                            id='username'
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder='Enter your username'
                            required
                        />
                    </div>

                    <div className='form-group'>
                        <label htmlFor="password">Password</label>
                        <input
                            type='password'
                            id='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder='Enter your password'
                            required
                        />
                    </div>

                    <button type='submit' className='login-button'>
                        Login
                    </button>

                    <p>
                        Don't have an account?{' '}
                        <Link to="/register">Register here</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;
