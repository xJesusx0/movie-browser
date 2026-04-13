import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import classes from './ProfileSelector.module.css';
import { usersApi } from '../../services/apiClient';
import type { UserResponse } from '../../api';

const PROFILE_COLORS = ['#E50914', '#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

function getColorForIndex(index: number): string {
    return PROFILE_COLORS[index % PROFILE_COLORS.length];
}

export default function ProfileSelector() {
    const navigate = useNavigate();
    const [users, setUsers] = useState<UserResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await usersApi.getAllUsers();
                setUsers(response.data);
                setError(null);
            } catch (err: any) {
                console.error('Error fetching users:', err);
                setError(err?.response?.data?.message || err.message || 'Error occurred fetching users');
                setUsers([]);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const handleProfileSelect = (userId: number) => {
        localStorage.setItem('activeProfile', userId.toString());
        navigate('/browse');
    };

    if (loading) {
        return (
            <div className={classes.container}>
                <div className={classes.loading}>Loading profiles...</div>
            </div>
        );
    }

    if (error && users.length === 0) {
        return (
            <div className={classes.container}>
                <div className={classes.error}>Error loading profiles. Please try again.</div>
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className={classes.container}>
                <div className={classes.emptyState}>
                    <h1 className={classes.title}>No profiles yet</h1>
                    <p className={classes.emptyText}>Create a user to get started watching your favorite content.</p>
                    <button 
                        className={classes.createFirstBtn}
                        onClick={() => navigate('/users')}
                    >
                        Create Profile
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={classes.container}>
            <h1 className={classes.title}>Who's watching?</h1>
            <div className={classes.profilesWrapper}>
                {users.map((user, index) => (
                    <div
                        key={user.id}
                        className={classes.profileCard}
                        onClick={() => handleProfileSelect(user.id!)}
                    >
                        <div
                            className={classes.avatar}
                            style={{ backgroundColor: getColorForIndex(index) }}
                        >
                            {user.username?.charAt(0).toUpperCase() || '?'}
                        </div>
                        <span className={classes.name}>{user.username || 'Unknown'}</span>
                    </div>
                ))}
            </div>
            <button 
                className={classes.manageButton}
                onClick={() => navigate('/users')}
            >
                Manage Profiles
            </button>
        </div>
    );
}
