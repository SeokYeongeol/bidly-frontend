import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const GUEST_MENUS = [
    { label: '홈', path: '/', icon: 'ti-home' }
];

const USER_MENUS = [
    { label: '홈', path: '/', icon: 'ti-home' },
    { label: '내 판매 목록', path: '/products/my', icon: 'ti-tag' },
    { label: '내 입찰 목록', path: '/auctions', icon: 'ti-gavel' },
    { label: '채팅', path: '/chat', icon: 'ti-message-2' },
    { label: '포인트 충전', path: '/points/charge', icon: 'ti-coin' },
];

function Layout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();
    const { isLoggedIn, logout } = useAuthStore();
    const menus = isLoggedIn ? USER_MENUS : GUEST_MENUS;

    const handleLogout = () => {
        logout();
        window.location.href = '/';
    };

    return (
        <div className="flex flex-col h-screen bg-zinc-950 overflow-hidden">

            {/* 상단 Navbar */}
            <nav className="h-13 bg-zinc-900 border-b border-zinc-800 flex items-center px-4 gap-3 flex-shrink-0 z-20">

                {/* 햄버거 버튼 */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="w-10 h-10 rounded-xl
                    bg-zinc-800
                    hover:bg-zinc-700
                    text-zinc-300
                    hover:text-white
                    flex items-center justify-center
                    transition-all duration-200"
                >
                    <i className="ti ti-menu-2 text-xl"></i>
                </button>

                {/* 로고 */}
                <Link to="/" className="text-base font-medium text-white flex-shrink-0">
                    🔨 Bidly
                </Link>

                {/* 검색 */}
                <div className="relative flex-1 max-w-sm ml-2">
                    <i className="ti ti-search absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm" aria-hidden="true" />
                    <input
                        type="text"
                        placeholder="상품 검색"
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-full pl-8 pr-4 py-1.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600"
                    />
                </div>

                {/* 우측 */}
                <div className="ml-auto flex items-center gap-2">
                    {isLoggedIn ? (
                        <>
                            <button className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 flex items-center justify-center hover:text-white transition">
                                <i className="ti ti-bell text-base" aria-hidden="true" />
                            </button>
                            <Link
                                to="/products/new"
                                className="flex items-center gap-1 px-3 py-1.5 bg-orange-500 text-white text-sm rounded-full font-medium hover:bg-orange-600 transition"
                            >
                                <i className="ti ti-plus text-sm" aria-hidden="true" />
                                판매하기
                            </Link>
                            <button
                                onClick={() => navigate('/mypage')}
                                className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center text-xs font-medium hover:bg-orange-600 transition"
                            >
                                <i className="ti ti-user text-sm" aria-hidden="true" />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-zinc-400 text-sm hover:text-white transition">
                                로그인
                            </Link>
                            <Link
                                to="/signup"
                                className="px-3 py-1.5 bg-orange-500 text-white text-sm rounded-full font-medium hover:bg-orange-600 transition"
                            >
                                회원가입
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            {/* 바디 */}
            <div className="flex flex-1 overflow-hidden">

                {/* 사이드바 */}
                <aside
                    className={`bg-zinc-900 border-r border-zinc-800 flex flex-col py-3 overflow-hidden flex-shrink-0 transition-all duration-200
                        ${sidebarOpen ? 'w-48 px-2.5 opacity-100' : 'w-0 px-0 opacity-0'}`}
                >
                    <nav className="flex flex-col gap-0.5">
                        {menus.map((menu) => {
                            const isActive = menu.path === '/'
                                ? location.pathname === '/'
                                : location.pathname.startsWith(menu.path);
                            return (
                                <Link
                                    key={menu.path}
                                    to={menu.path}
                                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition whitespace-nowrap
                                        ${isActive
                                        ? 'bg-orange-500/10 text-orange-400 font-medium'
                                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    <i className={`ti ${menu.icon} text-base flex-shrink-0`} aria-hidden="true" />
                                    {menu.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="h-px bg-zinc-800 my-2" />

                    {isLoggedIn && (
                        <Link
                            to="/mypage"
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition whitespace-nowrap
                                ${location.pathname === '/mypage'
                                ? 'bg-orange-500/10 text-orange-400 font-medium'
                                : 'text-zinc-400 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <i className="ti ti-user text-base flex-shrink-0" aria-hidden="true" />
                            마이페이지
                        </Link>
                    )}

                    <div className="flex-1" />

                    {isLoggedIn && (
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-zinc-600 hover:text-zinc-400 transition whitespace-nowrap"
                        >
                            <i className="ti ti-logout text-sm flex-shrink-0" aria-hidden="true" />
                            로그아웃
                        </button>
                    )}
                </aside>

                {/* 메인 콘텐츠 */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default Layout;