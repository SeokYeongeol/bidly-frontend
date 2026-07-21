// src/pages/MyProducts.jsx
import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { getErrorMessage } from '../api/handleError';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ko';

dayjs.extend(relativeTime);
dayjs.locale('ko');

const STATUS_LABEL = {
    ON_SALE: { label: '판매중', color: 'text-green-400 bg-green-400/10' },
    RESERVED: { label: '예약중', color: 'text-yellow-400 bg-yellow-400/10' },
    SOLD: { label: '판매완료', color: 'text-zinc-400 bg-zinc-400/10' },
    DELETED: { label: '삭제됨', color: 'text-red-400 bg-red-400/10' },
};

function MyProductCard({ product }) {
    const isAuction = product.tradeType === 'AUCTION';
    const status = STATUS_LABEL[product.status] || STATUS_LABEL.ON_SALE;

    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition">
            <Link to={`/products/${product.id}`} className="flex gap-4 p-4">
                {/* 이미지 */}
                <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-zinc-800">
                    {product.imageUrls?.[0] ? (
                        <img
                            src={product.imageUrls[0]}
                            alt={product.title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <i className="ti ti-photo text-2xl text-zinc-700" aria-hidden="true" />
                        </div>
                    )}
                </div>

                {/* 정보 */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <p className="text-white text-sm font-medium truncate">{product.title}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${status.color}`}>
                            {status.label}
                        </span>
                    </div>

                    <p className="text-zinc-500 text-xs mt-0.5">{product.category}</p>

                    {isAuction ? (
                        <div className="mt-1.5">
                            <span className="text-xs text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-full">경매</span>
                            <p className="text-orange-400 text-sm font-medium mt-1">
                                현재가 {product.auction?.currentPrice?.toLocaleString()}원
                            </p>
                            <p className="text-zinc-600 text-xs">입찰 {product.auction?.bidCount}회</p>
                        </div>
                    ) : (
                        <p className="text-white text-sm font-medium mt-1.5">
                            {product.price?.toLocaleString()}원
                        </p>
                    )}

                    <p className="text-zinc-600 text-xs mt-1">
                        {dayjs(product.createdAt).fromNow()}
                    </p>
                </div>
            </Link>
        </div>
    );
}

function MyProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);

    const fetchMyProducts = useCallback(async (pageNum = 0, reset = false) => {
        try {
            setLoading(true);
            const response = await axiosInstance.get('/products/my', {
                params: {
                    page: pageNum,
                }
            });
            const data = response.data;
            console.log('내 상품 응답: ', data)
            if (reset) {
                setProducts(data.content);
            } else {
                setProducts(prev => [...prev, ...data.content]);
            }
            setHasMore(data.page.number + 1 < data.page.totalPages);
        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMyProducts(0, true);
    }, [fetchMyProducts]);

    const loadMore = () => {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchMyProducts(nextPage, false);
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-white">내 판매 목록</h1>
                <Link
                    to="/products/new"
                    className="flex items-center gap-1 px-4 py-2 bg-orange-500 text-white text-sm rounded-full font-medium hover:bg-orange-600 transition"
                >
                    <i className="ti ti-plus text-sm" aria-hidden="true" />
                    판매하기
                </Link>
            </div>

            {error && (
                <p className="text-red-400 text-sm mb-4 bg-red-400/10 px-4 py-3 rounded-xl">
                    {error}
                </p>
            )}

            {loading && products.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-60 gap-2">
                    <i className="ti ti-loader-2 text-3xl text-zinc-600 animate-spin" aria-hidden="true" />
                    <p className="text-zinc-600 text-sm">불러오는 중...</p>
                </div>
            ) : products.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-60 gap-2">
                    <i className="ti ti-package-off text-4xl text-zinc-700" aria-hidden="true" />
                    <p className="text-zinc-600 text-sm">등록한 상품이 없어요</p>
                    <Link
                        to="/products/new"
                        className="mt-2 px-4 py-2 bg-orange-500 text-white text-sm rounded-full font-medium hover:bg-orange-600 transition"
                    >
                        첫 상품 등록하기
                    </Link>
                </div>
            ) : (
                <>
                    <div className="flex flex-col gap-3">
                        {products.map((product) => (
                            <MyProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {hasMore && (
                        <div className="flex justify-center mt-6">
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

export default MyProducts;