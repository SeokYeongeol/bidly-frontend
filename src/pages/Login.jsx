import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import useAuthStore from '../store/AuthStore';
import {getErrorMessage} from "../api/HandleError.js";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuthStore();

    const handleLogin = async () => {
        if (!email || !password) {
            setError('이메일과 비밀번호를 입력해주세요.');
            return;
        }
        try {
            setLoading(true);
            setError('');
            const response = await axiosInstance.post('/auth/login', { email, password });
            login(response.data.accessToken);
            navigate('/');
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleLogin();
    };

    // 소셜 로그인
    const handleKakaoLogin = () => {
        window.location.href = 'http://localhost:8080/oauth2/authorization/kakao';
    };
    const handleGoogleLogin = () => {
        window.location.href = 'http://localhost:8080/oauth2/authorization/google';
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 border-b border-zinc-700">
            <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/" className="text-xl font-bold text-white">
                    🔨 Bidly
                </Link>
            </div>

            <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
                <div className="w-full max-w-sm">
                    {/* 로고 */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white">🔨 Bidly</h1>
                        <p className="text-zinc-400 text-sm mt-2">중고 경매 플랫폼</p>
                    </div>

                    {/* 로그인 폼 */}
                    <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
                        <h2 className="text-lg font-bold text-white mb-4">로그인</h2>

                        {error && (
                            <p className="text-red-400 text-sm mb-3 bg-red-400/10 px-3 py-2 rounded-lg">
                                {error}
                            </p>
                        )}

                        <input
                            type="email"
                            placeholder="이메일"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="w-full px-4 py-3 mb-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-orange-500"
                        />
                        <input
                            type="password"
                            placeholder="비밀번호"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="w-full px-4 py-3 mb-4 bg-zinc-800 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-orange-500"
                        />
                        <button
                            onClick={handleLogin}
                            disabled={loading}
                            className="w-full py-3 bg-orange-500 text-white rounded-xl font-bold text-sm hover:bg-orange-600 disabled:opacity-50 transition"
                        >
                            {loading ? '로그인 중...' : '로그인'}
                        </button>

                        {/* 구분선 */}
                        <div className="flex items-center gap-3 my-4">
                            <div className="flex-1 h-px bg-zinc-700" />
                            <span className="text-zinc-500 text-xs">또는</span>
                            <div className="flex-1 h-px bg-zinc-700" />
                        </div>

                        {/* 소셜 로그인 */}
                        <div className="flex justify-center gap-4 mt-4">
                            {/* 카카오 */}
                            <button
                                onClick={handleKakaoLogin}
                                className="w-12 h-12 rounded-full bg-yellow-400 hover:bg-yellow-300 transition flex items-center justify-center"
                                title="카카오로 로그인"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M12 3C6.477 3 2 6.477 2 10.8c0 2.7 1.632 5.076 4.121 6.527L5.1 21l4.393-2.89C10.243 18.36 11.11 18.6 12 18.6c5.523 0 10-3.477 10-7.8S17.523 3 12 3z"
                                        fill="#3C1E1E"
                                    />
                                </svg>
                            </button>

                            {/* 구글 */}
                            <button
                                onClick={handleGoogleLogin}
                                className="w-12 h-12 rounded-full bg-white hover:bg-zinc-100 transition flex items-center justify-center border border-zinc-200"
                                title="구글로 로그인"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                                </svg>
                            </button>
                        </div>
                        <p className="text-center text-zinc-600 text-xs mt-3">
                            소셜 계정으로 간편 로그인
                        </p>
                    </div>

                    <p className="text-center text-zinc-500 text-sm mt-4">
                        계정이 없으신가요?{' '}
                        <Link to="/signup" className="text-orange-400 hover:text-orange-300 font-medium">
                            회원가입
                        </Link>
                    </p>
                </div>
            </div>
        </nav>
    );
}

export default Login;