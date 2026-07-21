import { useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { getErrorMessage } from '../api/handleError';
import { CATEGORIES } from '../constants/categories';

const DURATIONS = [
    { label: '1일', value: 'ONE_DAY' },
    { label: '3일', value: 'THREE_DAYS' },
    { label: '7일', value: 'SEVEN_DAYS' },
];

function ProductNew() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState([]);

    const [form, setForm] = useState({
        title: '',
        description: '',
        category: '',
        tradeType: '',
        price: '',
        startPrice: '',
        duration: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // 이미지 선택
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (images.length + files.length > 5) {
            setError('이미지는 최대 5장까지 업로드 가능해요.');
            return;
        }
        setImages(prev => [...prev, ...files]);
        const newPreviews = files.map(file => URL.createObjectURL(file));
        setPreviews(prev => [...prev, ...newPreviews]);
    };

    // 이미지 삭제
    const handleRemoveImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
        setPreviews(prev => prev.filter((_, i) => i !== index));
    };

    const validate = () => {
        if (!form.title.trim()) return '제목을 입력해주세요.';
        if (!form.description.trim()) return '설명을 입력해주세요.';
        if (!form.category) return '카테고리를 선택해주세요.';
        if (form.tradeType === 'DIRECT' && !form.price) return '가격을 입력해주세요.';
        if (form.tradeType === 'AUCTION' && !form.startPrice) return '시작가를 입력해주세요.';
        if (form.tradeType === 'AUCTION' && !form.duration) return '경매 기간을 입력해주세요.'
        return '';
    };

    const handleSubmit = async () => {
        const errorMsg = validate();
        if (errorMsg) {
            setError(errorMsg);
            return;
        }

        try {
            setLoading(true);
            setError('');

            const formData = new FormData();

            // request 파트 — JSON을 Blob으로 변환
            const requestData = {
                title: form.title,
                description: form.description,
                category: form.category,
                tradeType: form.tradeType,
                price: form.tradeType === 'DIRECT' ? Number(form.price) : null,
                startPrice: form.tradeType === 'AUCTION' ? Number(form.startPrice) : null,
                duration: form.tradeType === 'AUCTION' ? form.duration : null,
            };

            formData.append('request', new Blob([JSON.stringify(requestData)], {
                type: 'application/json'
            }));

            images.forEach((image) => {
                formData.append('images', image);
            });

            await axiosInstance.post('/products/new', formData);
            // , {
            //     headers: { 'Content-Type': 'multipart/form-data' }
            // });

            alert('상품이 등록됐어요!');
            window.location.href = '/';

        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-xl font-bold text-white mb-6">상품 등록</h1>

            {error && (
                <p className="text-red-400 text-sm mb-4 bg-red-400/10 px-4 py-3 rounded-xl">
                    {error}
                </p>
            )}

            <div className="flex flex-col gap-5">

                {/* 이미지 업로드 */}
                <div>
                    <label className="text-zinc-300 text-sm font-medium mb-2 block">
                        상품 이미지 <span className="text-zinc-500">(최대 5장)</span>
                    </label>
                    <div className="flex gap-2 flex-wrap">
                        {previews.map((preview, index) => (
                            <div key={index} className="relative w-24 h-24">
                                <img
                                    src={preview}
                                    alt="preview"
                                    className="w-24 h-24 object-cover rounded-xl border border-zinc-700"
                                />
                                <button
                                    onClick={() => handleRemoveImage(index)}
                                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-zinc-800 border border-zinc-600 rounded-full text-zinc-400 hover:text-white flex items-center justify-center text-xs"
                                >
                                    <i className="ti ti-x" aria-hidden="true" />
                                </button>
                            </div>
                        ))}
                        {images.length < 5 && (
                            <label className="w-24 h-24 border border-dashed border-zinc-700 rounded-xl flex flex-col items-center justify-center text-zinc-600 hover:border-zinc-500 hover:text-zinc-400 cursor-pointer transition">
                                <i className="ti ti-camera text-2xl" aria-hidden="true" />
                                <span className="text-xs mt-1">사진 추가</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </label>
                        )}
                    </div>
                </div>

                {/* 제목 */}
                <div>
                    <label className="text-zinc-300 text-sm font-medium mb-2 block">제목</label>
                    <input
                        type="text"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="상품 제목을 입력해주세요"
                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                </div>

                {/* 카테고리 */}
                <div>
                    <label className="text-zinc-300 text-sm font-medium mb-2 block">카테고리</label>
                    <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-white text-sm focus:outline-none focus:border-zinc-500 appearance-none"
                    >
                        <option value="">카테고리 선택</option>
                        {CATEGORIES.filter(cat => cat.value !== '').map((cat) => (
                            <option key={cat.value} value={cat.value}>
                                {cat.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* 거래 방식 */}
                <div>
                    <label className="text-zinc-300 text-sm font-medium mb-2 block">거래 방식</label>
                    <div className="flex gap-2">
                        {[
                            { label: '즉시판매', value: 'DIRECT' },
                            { label: '경매', value: 'AUCTION' },
                        ].map((type) => (
                            <button
                                key={type.value}
                                onClick={() => setForm({ ...form, tradeType: type.value })}
                                className={`flex-1 py-3 rounded-xl text-sm font-medium border transition
                                    ${form.tradeType === type.value
                                    ? 'bg-orange-500 border-orange-500 text-white'
                                    : 'bg-transparent border-zinc-700 text-zinc-400 hover:border-zinc-500'
                                }`}
                            >
                                {type.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 가격 — tradeType에 따라 다르게 */}
                {form.tradeType === 'DIRECT' ? (
                    <div>
                        <label className="text-zinc-300 text-sm font-medium mb-2 block">가격</label>
                        <div className="relative">
                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                placeholder="0"
                                className="w-full px-4 py-3 pr-10 bg-zinc-900 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">원</span>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {/* 시작가 */}
                        <div>
                            <label className="text-zinc-300 text-sm font-medium mb-2 block">시작가</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    name="startPrice"
                                    value={form.startPrice}
                                    onChange={handleChange}
                                    placeholder="0"
                                    className="w-full px-4 py-3 pr-10 bg-zinc-900 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">원</span>
                            </div>
                        </div>

                        {/* 경매 기간 */}
                        <div>
                            <label className="text-zinc-300 text-sm font-medium mb-2 block">경매 기간</label>
                            <div className="flex gap-2">
                                {DURATIONS.map((d) => (
                                    <button
                                        key={d.value}
                                        onClick={() => setForm({ ...form, duration: d.value })}
                                        className={`flex-1 py-3 rounded-xl text-sm font-medium border transition
                                            ${form.duration === d.value
                                            ? 'bg-orange-500 border-orange-500 text-white'
                                            : 'bg-transparent border-zinc-700 text-zinc-400 hover:border-zinc-500'
                                        }`}
                                    >
                                        {d.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* 설명 */}
                <div>
                    <label className="text-zinc-300 text-sm font-medium mb-2 block">상품 설명</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="상품 상태, 구매 시기, 하자 여부 등을 자세히 적어주세요"
                        rows={5}
                        className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-zinc-500 resize-none"
                    />
                </div>

                {/* 등록 버튼 */}
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full py-3.5 bg-orange-500 text-white rounded-xl font-bold text-sm hover:bg-orange-600 disabled:opacity-50 transition"
                >
                    {loading ? '등록 중...' : '상품 등록하기'}
                </button>
            </div>
        </div>
    );
}

export default ProductNew;