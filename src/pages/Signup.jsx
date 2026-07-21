import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { getErrorMessage } from '../api/HandleError';

function Signup() {
    const [form, setForm] = useState({
        email: '',
        password: '',
        rePassword: '',
        name: '',
    });
    const [code, setCode] = useState('');
    const [step, setStep] = useState('form');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(0);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // 인증 코드 발송
    const handleSendCode = async () => {
        if (!form.email) {
            setError('이메일을 입력해주세요.');
            return;
        }
        try {
            setLoading(true);
            setError('');
            await axiosInstance.post('/auth/email/send', { email: form.email });
            setStep('codeSent');

            // 5분 타이머
            let time = 300;
            setTimer(time);
            const interval = setInterval(() => {
                time--;
                setTimer(time);
                if (time <= 0) clearInterval(interval);
            }, 1000);

        } catch (error) {
            setError(error.response?.data?.message || '인증 코드 발송에 실패했어요.');
        } finally {
            setLoading(false);
        }
    };

    // 인증 코드 확인
    const handleVerifyCode = async () => {
        if (!code) {
            setError('인증 코드를 입력해주세요.');
            return;
        }
        try {
            setLoading(true);
            setError('');
            await axiosInstance.post('/auth/email/verify', {
                email: form.email,
                code,
            });
            setStep('verified');
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    // 회원가입
    const handleSignup = async () => {
        if (!form.name || !form.password || !form.rePassword) {
            setError('모든 항목을 입력해주세요.');
            return;
        }
        if (form.password !== form.rePassword) {
            setError('비밀번호가 일치하지 않아요.');
            return;
        }
        if (form.password.length < 8 || form.password.length > 12) {
            setError('비밀번호는 8~12자의 영문, 숫자, 특수문자를 포함해야 합니다.');
            return;
        }
        try {
            setLoading(true);
            setError('');
            await axiosInstance.post('/auth/signup', {
                email: form.email,
                password: form.password,
                name: form.name,
                rePassword: form.rePassword
            });
            alert('회원가입 완료!');
            window.location.href = '/login';
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    const formatTimer = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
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
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white">🔨 Bidly</h1>
                        <p className="text-zinc-400 text-sm mt-2">중고 경매 플랫폼</p>
                    </div>

                    <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-700">
                        <h2 className="text-lg font-bold text-white mb-4">회원가입</h2>

                        {error && (
                            <p className="text-red-400 text-sm mb-3 bg-red-400/10 px-3 py-2 rounded-lg">
                                {error}
                            </p>
                        )}

                        {/* 이메일 입력 + 인증 코드 발송 */}
                        <div className="flex gap-2 mb-3">
                            <input
                                type="email"
                                name="email"
                                placeholder="이메일"
                                value={form.email}
                                onChange={handleChange}
                                disabled={step !== 'form'}
                                className="flex-1 px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-orange-500 disabled:opacity-50"
                            />
                            <button
                                onClick={handleSendCode}
                                disabled={loading || step === 'verified'}
                                className="px-3 py-3 bg-zinc-700 text-white text-xs rounded-xl hover:bg-zinc-600 disabled:opacity-50 whitespace-nowrap transition"
                            >
                                {step === 'codeSent' ? '재발송' : '인증코드 발송'}
                            </button>
                        </div>

                        {/* 인증 코드 입력 */}
                        {(step === 'codeSent' || step === 'verified') && (
                            <div className="flex gap-2 mb-3">
                                <div className="relative flex-1">
                                    <input
                                        type="text"
                                        placeholder="인증 코드 6자리"
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        disabled={step === 'verified'}
                                        maxLength={6}
                                        className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-orange-500 disabled:opacity-50"
                                    />
                                    {step === 'codeSent' && timer > 0 && (
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-orange-400 text-xs">
                                            {formatTimer(timer)}
                                        </span>
                                    )}
                                </div>
                                {step === 'verified' ? (
                                    <div className="px-3 py-3 bg-green-500/20 text-green-400 text-xs rounded-xl flex items-center whitespace-nowrap">
                                        ✓ 인증완료
                                    </div>
                                ) : (
                                    <button
                                        onClick={handleVerifyCode}
                                        disabled={loading}
                                        className="px-3 py-3 bg-orange-500 text-white text-xs rounded-xl hover:bg-orange-600 disabled:opacity-50 whitespace-nowrap transition"
                                    >
                                        확인
                                    </button>
                                )}
                            </div>
                        )}

                        {/* 나머지 정보 — 인증 완료 후에만 표시 */}
                        {step === 'verified' && (
                            <>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="닉네임"
                                    value={form.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 mb-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-orange-500"
                                />
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="비밀번호 (8~12자의 영문, 숫자, 특수문자 포함)"
                                    value={form.password}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 mb-3 bg-zinc-800 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-orange-500"
                                />
                                <input
                                    type="password"
                                    name="rePassword"
                                    placeholder="비밀번호 확인"
                                    value={form.rePassword}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 mb-4 bg-zinc-800 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-500 focus:outline-none focus:border-orange-500"
                                />
                                <button
                                    onClick={handleSignup}
                                    disabled={loading}
                                    className="w-full py-3 bg-orange-500 text-white rounded-xl font-bold text-sm hover:bg-orange-600 disabled:opacity-50 transition"
                                >
                                    {loading ? '가입 중...' : '회원가입'}
                                </button>
                            </>
                        )}
                    </div>

                    <p className="text-center text-zinc-500 text-sm mt-4">
                        이미 계정이 있으신가요?{' '}
                        <Link to="/login" className="text-orange-400 hover:text-orange-300 font-medium">
                            로그인
                        </Link>
                    </p>
                </div>
            </div>
        </nav>
    );
}

export default Signup;