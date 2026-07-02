import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/AuthStore';

function Navbar() {
    const navigate = useNavigate();
    const { isLoggedIn, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 border-b border-zinc-700">
            <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/" className="text-xl font-bold text-white">
                    🔨 Bidly
                </Link>

                <input
                    type="text"
                    placeholder="상품 검색"
                    className="w-64 px-4 py-1.5 rounded-full bg-zinc-800 text-sm text-white placeholder-zinc-400 border border-zinc-600 focus:outline-none focus:border-zinc-400"
                />

                <div className="flex items-center gap-3">
                    {isLoggedIn ? (
                        <>
                            <Link
                                to="/products/new"
                                className="px-4 py-1.5 bg-orange-500 text-white text-sm rounded-full font-medium hover:bg-orange-600"
                            >
                                + 판매하기
                            </Link>
                            <Link to="/mypage" className="text-zinc-300 text-sm hover:text-white">
                                마이페이지
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="text-zinc-400 text-sm hover:text-white"
                            >
                                로그아웃
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-zinc-300 text-sm hover:text-white">
                                로그인
                            </Link>
                            <Link
                                to="/signup"
                                className="px-4 py-1.5 bg-orange-500 text-white text-sm rounded-full font-medium hover:bg-orange-600"
                            >
                                회원가입
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;