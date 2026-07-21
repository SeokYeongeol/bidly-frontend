import { useState, useEffect, useCallback } from 'react';
import axiosInstance from '../api/axiosInstance';
import ProductCard from '../components/ProductCard';
import { MAIN_CATEGORIES } from '../constants/categories';

const TRADE_TYPES = [
    { label: '전체', value: '' },
    { label: '즉시판매', value: 'DIRECT' },
    { label: '경매', value: 'AUCTION' },
];

function Home() {
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState('');
    const [tradeType, setTradeType] = useState('');
    const [keyword, setKeyword] = useState('');
    const [searchInput, setSearchInput] = useState('');
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);

    const fetchProducts = useCallback(async (pageNum = 0, reset = false) => {
        try {
            setLoading(true);
            const response = await axiosInstance.get('/products', {
                params: {
                    categoryGroup: category || undefined,
                    tradeType: tradeType || undefined,
                    keyword: keyword || undefined,
                    page: pageNum,
                    size: 12,
                }
            });
            const data = response.data;
            if (reset) {
                setProducts(data.content);
            } else {
                setProducts(prev => [...prev, ...data.content]);
            }
            setHasMore(data.page.number + 1 < data.page.totalPages);
        } catch (error) {
            console.error('에러:', error);
        } finally {
            setLoading(false);
        }
    }, [category, tradeType, keyword]);

    useEffect(() => {
        setPage(0);
        setHasMore(true);
        fetchProducts(0, true);
    }, [fetchProducts]);

    const loadMore = () => {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchProducts(nextPage, false);
    };

    const handleSearch = (e) => {
        if (e.key === 'Enter') {
            setKeyword(searchInput.trim());
            setPage(0);
        }
    };

    return (
        <div className="p-5">

            {/* 검색창 */}
            <div className="relative mb-5 max-w-sm">
                <i className="ti ti-search absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm" aria-hidden="true" />
                <input
                    type="text"
                    placeholder="상품 검색 (엔터로 검색)"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={handleSearch}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-full pl-8 pr-4 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                />
                {keyword && (
                    <button
                        onClick={() => { setKeyword(''); setSearchInput(''); }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                    >
                        <i className="ti ti-x text-sm" aria-hidden="true" />
                    </button>
                )}
            </div>

            <div className="flex flex-col gap-3 mb-5">

                {/* 카테고리 */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {MAIN_CATEGORIES.map((cat) => (
                        <button
                            key={cat.value}
                            onClick={() => setCategory(cat.value)}
                            className={`px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap border transition
                                ${category === cat.value
                                ? 'bg-orange-500 border-orange-500 text-white font-medium'
                                : 'bg-transparent border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white'
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* 거래 방식 */}
                <div className="flex items-center gap-2">
                    {TRADE_TYPES.map((type) => (
                        <button
                            key={type.value}
                            onClick={() => setTradeType(type.value)}
                            className={`px-3.5 py-1.5 rounded-full text-xs border transition
                                ${tradeType === type.value
                                ? 'bg-zinc-100 border-zinc-100 text-zinc-900 font-medium'
                                : 'bg-transparent border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white'
                            }`}
                        >
                            {type.label}
                        </button>
                    ))}

                    {/* 활성 필터 표시 */}
                    {(category || tradeType || keyword) && (
                        <button
                            onClick={() => {
                                setCategory('');
                                setTradeType('');
                                setKeyword('');
                                setSearchInput('');
                            }}
                            className="ml-auto text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1 transition"
                        >
                            <i className="ti ti-refresh text-sm" aria-hidden="true" />
                            필터 초기화
                        </button>
                    )}
                </div>
            </div>

            {/* 검색 결과 안내 */}
            {keyword && (
                <p className="text-zinc-500 text-xs mb-3">
                    <span className="text-white font-medium">"{keyword}"</span> 검색 결과
                </p>
            )}

            {/* 상품 그리드 */}
            {loading && products.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-60 gap-2">
                    <i className="ti ti-loader-2 text-3xl text-zinc-600 animate-spin" aria-hidden="true" />
                    <p className="text-zinc-600 text-sm">불러오는 중...</p>
                </div>
            ) : products.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-60 gap-2">
                    <i className="ti ti-package-off text-4xl text-zinc-700" aria-hidden="true" />
                    <p className="text-zinc-600 text-sm">
                        {keyword ? `"${keyword}"에 대한 검색 결과가 없어요` : '상품이 없어요'}
                    </p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {hasMore && (
                        <div className="flex justify-center mt-8">
                            <button
                                onClick={loadMore}
                                disabled={loading}
                                className="px-6 py-2 bg-zinc-800 text-zinc-300 text-sm rounded-full border border-zinc-700 hover:bg-zinc-700 disabled:opacity-50 transition"
                            >
                                {loading ? '불러오는 중...' : '더 보기'}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default Home;