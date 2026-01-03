import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/dashboard.css';

export default function Dashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (!token || !userData) {
            // Redirect to login if not authenticated
            navigate('/login');
            return;
        }

        // Parse user data
        setUser(JSON.parse(userData));
        setLoading(false);
    }, [navigate]);

    const handleLogout = () => {
        // Clear localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        // Redirect to login
        navigate('/login');
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="dashboard-container">
                <div className="loading">Loading...</div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>My Dashboard</h1>
                <button onClick={handleLogout} className="logout-button">
                    Logout
                </button>
            </div>

            <div className="dashboard-content">
                <div className="profile-card">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                        </div>
                        <h2>{user?.firstName} {user?.lastName}</h2>
                        <p className="username">@{user?.username}</p>
                    </div><br/><br/> 
    <div className="profile-stats">
                        <div className="stat-card">
                            
                            <div className="stat-info">
                                <h4>Welcome!</h4>
                                <p>Your account is active</p>
                            </div>
                        </div>
                    </div>
                    <div className="profile-details">
                        <h3>Account Details</h3>

                        <div className="detail-item">
                            <span className="detail-label"> Email</span>
                            <span className="detail-value">{user?.email}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label"> Username</span>
                            <span className="detail-value">{user?.username}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label"> Phone Number</span>
                            <span className="detail-value">{user?.phoneNumber}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label"> Account Created</span>
                            <span className="detail-value">{formatDate(user?.createdAt)}</span>
                        </div>
                    </div>

                 
                </div>
            </div>
        </div>
    );
}
