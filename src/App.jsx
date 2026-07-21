import {BrowserRouter, Routes, Route, Outlet} from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OAuthCallback from './pages/OAuthCallback';
import OAuthSetup from './pages/OAuthSetup';
import Layout from './components/Layout';
import ProductNew from './pages/ProductNew';
import Points from "./pages/PointsCharge";
import MyProducts from './pages/MyProducts';

function LayoutWrapper() {
    return (
        <Layout>
            <Outlet />
        </Layout>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* 로그인 관련 페이지는 Layout 없이 */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/oauth/callback" element={<OAuthCallback />} />
                <Route path="/oauth/setup" element={<OAuthSetup />} />

                {/* 레이아웃 있는 페이지 */}
                <Route element={<LayoutWrapper />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/products/new" element={<ProductNew />} />
                    <Route path="/products/my" element={<MyProducts />} />
                    <Route path="/auctions" element={<div className="p-6 text-white">경매</div>} />
                    <Route path="/chat" element={<div className="p-6 text-white">채팅</div>} />
                    <Route path="/points/charge" element={<Points />} />
                    <Route path="/mypage" element={<div className="p-6 text-white">마이페이지</div>} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;