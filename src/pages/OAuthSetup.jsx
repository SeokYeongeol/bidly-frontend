import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import useAuthStore from '../store/authStore';
import { getErrorMessage } from '../api/handleError';

function OAuthSetup() {
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuthStore();

    // 쿼리 파라미터에서 토큰 꺼내서 저장
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');

        if (token) login(token);
        else navigate('/');
    }, []);

    const handleSetNickname = async () => {
        if (!name) {
            setError('닉네임을 입력해주세요.');
            return;
        }
        try {
            setLoading(true);
            setError('');
            await axiosInstance.patch('/members/name', { name });
            window.location.href = '/';
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white">🔨 Bidly</h1>
                </div>

                <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
                    <h2 className="text-lg font-bold text-white mb-2">닉네임 설정</h2>
                    <p className="text-zinc-400 text-sm mb-4">
                        Bidly에서 사용할 닉네임을 입력해주세요.
                    </p>

                    {error && (
                        <p className="text-red-400 text-sm mb-3 bg-red-400/10 px-3 py-2 rounded-lg">
                            {error}
                        </p>
                    )}

                    <input
                        type="text"
                        placeholder="닉네임 (2~10자)"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        maxLength={10}
                        className="w-full px-4 py-3 mb-4 bg-zinc-800 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-orange-500"
                    />
                    <button
                        onClick={handleSetNickname}
                        disabled={loading}
                        className="w-full py-3 bg-orange-500 text-white rounded-xl font-bold text-sm hover:bg-orange-600 disabled:opacity-50 transition"
                    >
                        {loading ? '설정 중...' : '시작하기'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OAuthSetup;