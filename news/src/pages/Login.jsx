import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import { LogIn, Lock, User, AlertCircle } from 'lucide-react';
import './Login.css';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useNews();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(username, password)) {
            navigate('/admin');
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <div className="logo-circle">
                        <Lock size={32} color="#FFCE00" />
                    </div>
                    <h1>Admin Login</h1>
                    <p>Enter your credentials to manage Gaon Junction</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && (
                        <div className="error-box">
                            <AlertCircle size={18} /> {error}
                        </div>
                    )}

                    <div className="input-group">
                        <label>Username</label>
                        <div className="input-wrapper">
                            <User size={18} />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Username (admin)"
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <div className="input-wrapper">
                            <Lock size={18} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password (admin123)"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="login-btn">
                        <LogIn size={20} /> Login to Dashboard
                    </button>
                </form>

                <div className="credentials-helper">
                    <p><strong>Login ID:</strong> admin</p>
                    <p><strong>Password:</strong> admin123</p>
                </div>

                <div className="login-footer">
                    <p>&copy; 2026 Gaon Junction CMS</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
