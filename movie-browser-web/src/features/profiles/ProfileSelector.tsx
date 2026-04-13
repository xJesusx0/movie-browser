import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import classes from './ProfileSelector.module.css';
import { usersApi } from '../../services/apiClient';
import type { UserResponse } from '../../api';
import PinModal from './PinModal';

const PROFILE_COLORS = ['#E50914', '#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

function getColorForIndex(index: number): string {
    return PROFILE_COLORS[index % PROFILE_COLORS.length];
}

export default function ProfileSelector() {
    const navigate = useNavigate();
    const [users, setUsers] = useState<UserResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [pinModalUser, setPinModalUser] = useState<{ id: number; username: string } | null>(null);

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

    const handleProfileClick = (user: UserResponse) => {
        if (user.hasPin) {
            setPinModalUser({ id: user.id!, username: user.username || 'Unknown' });
        } else {
            localStorage.setItem('activeProfile', user.id!.toString());
            navigate('/browse');
        }
    };

    const handlePinValidate = async (pin: string): Promise<boolean> => {
        if (!pinModalUser) return false;

        try {
            const response = await usersApi.validatePin({
                userId: pinModalUser.id.toString(),
                pin: pin
            });
            const result = response.data;

            if (result.valid) {
                localStorage.setItem('activeProfile', pinModalUser.id.toString());
                navigate('/browse');
                return true;
            }
            return false;
        } catch (err) {
            console.error('Error validating PIN:', err);
            return false;
        }
    };

    const handlePinCancel = () => {
        setPinModalUser(null);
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
                        onClick={() => handleProfileClick(user)}
                    >
                        <div
                            className={classes.avatar}
                            style={{ backgroundColor: getColorForIndex(index) }}
                        >
                            {user.username?.charAt(0).toUpperCase() || '?'}
                        </div>
                        {user.hasPin && (
                            <svg className={classes.pinIcon} viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/>
                            </svg>
                        )}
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

            {pinModalUser && (
                <PinModal
                    username={pinModalUser.username}
                    onValidate={handlePinValidate}
                    onCancel={handlePinCancel}
                />
            )}
        </div>
    );
}
