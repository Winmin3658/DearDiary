import React, { useState, useCallback } from 'react';
import Header from '../../include/Header';
import { useNavigate, useParams } from 'react-router-dom';
import ReadComponent from '../../components/products/ReadComponent';
import useCustomLogin from '../../hooks/useCustomLogin'; // useCustomLogin 임포트

export default function ReadPage() {
    const { pno } = useParams();
    const { loginState, moveToPath } = useCustomLogin(); // 로그인 상태와 이동 함수 가져오기
    const [productData, setProductData] = useState(null); // product 데이터를 저장할 상태

    // ReadComponent로부터 product 데이터를 받을 콜백 함수
    const handleProductLoad = useCallback((data) => {
        setProductData(data);
    }, []);

    // 수정하기 버튼 클릭 핸들러
    const handleClickModify = useCallback(() => {
        if (productData && loginState.nickname === productData.nickname) {
            moveToPath(`/product/modify/${pno}`); // 수정 페이지로 이동
        } else {
            alert("이 상품을 수정할 권한이 없습니다.");
        }
    }, [productData, loginState.nickname, pno, moveToPath]);

    return (
        <div>
            <Header />
            {/* ReadComponent에 onProductLoad prop 전달 */}
            <ReadComponent pno={pno} onProductLoad={handleProductLoad} />

            {/* productData가 로드된 후에만 버튼 렌더링 */}
            {productData && (
                <div className="button-group-custom">
                    {/* 닉네임 일치 여부에 따라 수정 버튼 활성화/비활성화 */}
                    {loginState.nickname === productData.nickname ? (
                        <button
                            className="btn-secondary-custom"
                            type="button"
                            onClick={handleClickModify}
                        >
                            수정하기
                        </button>
                    ) : (
                        <button
                            className="btn-secondary-custom"
                            type="button"
                            disabled // 닉네임 불일치 시 비활성화
                        >
                            수정하기 (권한 없음)
                        </button>
                    )}
                    <button
                        className="btn-secondary-custom"
                        type="button"
                        onClick={() => moveToPath('/product/list')} // 리스트보기 버튼
                    >
                        리스트보기
                    </button>
                </div>
            )}
        </div>
    );
}