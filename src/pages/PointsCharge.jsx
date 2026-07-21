import { useState } from 'react';
import * as PortOne from '@portone/browser-sdk/v2';
import axiosInstance from '../api/axiosInstance';
import { getErrorMessage } from '../api/handleError';

const CHARGE_AMOUNTS = [
    { label: '1만원', value: 10000 },
    { label: '3만원', value: 30000 },
    { label: '5만원', value: 50000 },
    { label: '10만원', value: 100000 },
    { label: '30만원', value: 300000 },
    { label: '50만원', value: 500000 },
];

function Points() {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [balance, setBalance] = useState(null);

    const getChargeAmount = () => {
        return selectedAmount || Number(customAmount);
    };

    const handleCharge = async () => {
        const amount = getChargeAmount();

        if (!amount || amount < 1000) {
            setError('최소 충전 금액은 1,000원이에요.');
            return;
        }

        if (amount % 10 != 0) {
            setError('10원 단위로 충전해야됩니다.');
            return;
        }

        try {
            setLoading(true);
            console.log('storeId: ', import.meta.env.VITE_PORTONE_STORE_ID);
            console.log('channelKey: ', import.meta.env.VITE_PORTONE_CHANNEL_KEY,);
            setError('');

            // 고유 paymentId 생성
            const paymentId = `payment-${crypto.randomUUID().replace(/-/g, '')}`;

            // 포트원 결제창 호출
            const response = await PortOne.requestPayment({
                storeId: import.meta.env.VITE_PORTONE_STORE_ID,
                channelKey: import.meta.env.VITE_PORTONE_CHANNEL_KEY,
                paymentId: paymentId,
                orderName: `Bidly 포인트 ${amount.toLocaleString()}원 충전`,
                totalAmount: amount,
                currency: 'CURRENCY_KRW',
                payMethod: 'CARD',
                customer: {
                    fullName: '테스트',
                    email: 'test@test.com',
                    phoneNumber: '010-0000-0000',
                }
            });
            console.log('response: ', response);

            if (response.code !== undefined) {
                // 결제 실패 또는 취소
                setError(response.message || '결제가 취소됐어요.');
                return;
            }

            // 백엔드에 결제 검증 요청
            const verifyResponse = await axiosInstance.post('/points/charge', {
                paymentId: paymentId,
            });

            setBalance(verifyResponse.data.currentBalance);
            alert(`${amount.toLocaleString()}원 충전 완료! 현재 잔액: ${verifyResponse.data.currentBalance.toLocaleString()}원`);

        } catch (error) {
            console.log('catch 에러: ', error);
            console.error('에러 메시지: ', error.message);
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-xl font-bold text-white mb-2">포인트 충전</h1>
            <p className="text-zinc-500 text-sm mb-6">충전한 포인트로 상품을 구입할 수 있어요</p>

            {error && (
                <p className="text-red-400 text-sm mb-4 bg-red-400/10 px-4 py-3 rounded-xl">
                    {error}
                </p>
            )}

            {/* 잔액 */}
            {balance !== null && (
                <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-4 mb-6">
                    <p className="text-zinc-400 text-sm">현재 잔액</p>
                    <p className="text-white text-2xl font-bold mt-1">
                        {balance.toLocaleString()}원
                    </p>
                </div>
            )}

            {/* 금액 선택 */}
            <div className="mb-5">
                <label className="text-zinc-300 text-sm font-medium mb-3 block">
                    충전 금액 선택
                </label>
                <div className="grid grid-cols-3 gap-2">
                    {CHARGE_AMOUNTS.map((item) => (
                        <button
                            key={item.value}
                            onClick={() => {
                                setSelectedAmount(item.value);
                                setCustomAmount('');
                            }}
                            className={`py-3 rounded-xl text-sm font-medium border transition
                                ${selectedAmount === item.value
                                ? 'bg-orange-500 border-orange-500 text-white'
                                : 'bg-transparent border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* 직접 입력 */}
            <div className="mb-6">
                <label className="text-zinc-300 text-sm font-medium mb-2 block">
                    직접 입력
                </label>
                <div className="relative">
                    <input
                        type="number"
                        placeholder="충전할 금액 입력"
                        value={customAmount}
                        onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setSelectedAmount(null);
                        }}
                        className="w-full px-4 py-3 pr-10 bg-zinc-900 border border-zinc-700 rounded-xl text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">원</span>
                </div>
            </div>

            {/* 선택된 금액 표시 */}
            {getChargeAmount() > 0 && (
                <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-4 mb-5">
                    <div className="flex justify-between items-center">
                        <span className="text-zinc-400 text-sm">충전 금액</span>
                        <span className="text-white font-bold">
                            {getChargeAmount().toLocaleString()}원
                        </span>
                    </div>
                </div>
            )}

            {/* 충전 버튼 */}
            <button
                onClick={handleCharge}
                disabled={loading || !getChargeAmount()}
                className="w-full py-3.5 bg-orange-500 text-white rounded-xl font-bold text-sm hover:bg-orange-600 disabled:opacity-50 transition"
            >
                {loading ? '결제 처리 중...' : `${getChargeAmount() ? getChargeAmount().toLocaleString() + '원 ' : ''}충전하기`}
            </button>

            {/* 안내 */}
            <div className="mt-4 p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
                <p className="text-zinc-500 text-xs leading-relaxed">
                    · 포인트는 상품 구입에 사용이 가능해요<br />
                    · 입찰 실패 시 포인트는 자동 환불돼요
                </p>
            </div>
        </div>
    );
}

export default Points;