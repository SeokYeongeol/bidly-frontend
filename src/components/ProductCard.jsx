import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/ko';

dayjs.extend(relativeTime);
dayjs.locale('ko');

function ProductCard({ product }) {
    const isAuction = product.tradeType === 'AUCTION';

    return (
        <Link to={`/products/${product.id}`}>
            <div className="bg-zinc-800 rounded-xl overflow-hidden hover:bg-zinc-700 transition cursor-pointer">
                {/* 이미지 */}
                <div className="relative">
                    <img
                        src={product.imageUrls?.[0] || '/no-image.png'}
                        alt={product.title}
                        className="w-full h-44 object-cover"
                    />
                    {/* 경매 배지 */}
                    {isAuction && (
                        <span className="absolute top-2 left-2 px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full font-medium">
                            경매
                        </span>
                    )}
                </div>

                {/* 정보 */}
                <div className="p-3">
                    <p className="text-white text-sm font-medium truncate">{product.title}</p>
                    <p className="text-zinc-400 text-xs mt-0.5">{product.category}</p>

                    {isAuction ? (
                        <div className="mt-2">
                            <p className="text-orange-400 text-sm font-bold">
                                현재가 {product.auction?.currentPrice?.toLocaleString()}원
                            </p>
                            <p className="text-zinc-500 text-xs">
                                입찰 {product.auction?.bidCount}회
                            </p>
                        </div>
                    ) : (
                        <p className="text-white text-sm font-bold mt-2">
                            ₩ {product.price?.toLocaleString()}원
                        </p>
                    )}

                    <p className="text-zinc-500 text-xs mt-1">
                        {dayjs(product.createdAt).fromNow()}
                    </p>
                </div>
            </div>
        </Link>
    );
}

export default ProductCard;