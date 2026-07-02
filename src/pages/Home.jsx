import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import axiosInstance from '../api/axiosInstance';

const CATEGORIES = [
    { label: '전체', value: '' },
    { label: '전자기기', value: 'LAPTOP' },
    { label: '의류/패션', value: 'TOP' },
    { label: '가구/인테리어', value: 'FURNITURE' },
    { label: '스포츠/레저', value: 'BICYCLE' },
    { label: '도서/문구', value: 'BOOK' },
    { label: '취미/수집', value: 'FIGURE' },
];

function Home() {
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [tradeType, setTradeType] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, [selectedCategory, tradeType]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get('/products', {
                params: {
                    category: selectedCategory || undefined,
                    tradeType: tradeType || undefined,
                    page: 0,
                    size: 20,
                }
            });
            setProducts(response.data.content);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-white">
            <Navbar />

            {/* 본문 */}
            <main className="max-w-5xl mx-auto px-4 pt-20 pb-10">

                {/* 카테고리 필터 */}
                <div className="flex gap-2 mt-6 overflow-x-auto pb-2 scrollbar-hide">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.value}
                            onClick={() => setSelectedCategory(cat.value)}
                            className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap border transition
                                ${selectedCategory === cat.value
                                ? 'bg-orange-500 border-orange-500 text-white'
                                : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* 거래 방식 필터 */}
                <div className="flex gap-2 mt-3">
                    {[
                        { label: '전체', value: '' },
                        { label: '즉시구매', value: 'DIRECT' },
                        { label: '경매', value: 'AUCTION' },
                    ].map((type) => (
                        <button
                            key={type.value}
                            onClick={() => setTradeType(type.value)}
                            className={`px-4 py-1.5 rounded-full text-sm border transition
                                ${tradeType === type.value
                                ? 'bg-zinc-100 border-zinc-100 text-zinc-900 font-medium'
                                : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:border-zinc-500'
                            }`}
                        >
                            {type.label}
                        </button>
                    ))}
                </div>

                {/* 상품 목록 */}
                {loading ? (
                    <div className="flex justify-center items-center h-60">
                        <p className="text-zinc-400">불러오는 중...</p>
                    </div>
                ) : products.length === 0 ? (
                    <div className="flex justify-center items-center h-60">
                        <p className="text-zinc-400">상품이 없어요</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default Home;