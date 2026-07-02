import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/AuthStore.js';

function OAuthCallback() {
    const navigate = useNavigate();
    const { login } = useAuthStore();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');

        if (token) {
            login(token);
            navigate('/');
        } else {
            navigate('/');
        }
    }, []);

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
            <p className="text-zinc-400">로그인 처리 중...</p>
        </div>
    );
}

export default OAuthCallback;