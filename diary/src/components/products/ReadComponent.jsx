import { useEffect, useState } from "react";
import { getOne } from "../../api/productsApi";
import { API_SERVER_HOST } from "../../api/diaryApi";
import useCustomMove from "../../hooks/useCustomMove";
import FetchingModal from "../common/FetchingModal";
import './ReadComponent.css';

const initState = {
    pno: 0,
    pname: "",
    pdesc: "",
    price: 0,
    pdate: "",
    uploadFileNames: [],
    nickname: "", // 닉네임 추가
};
const host = API_SERVER_HOST;

const ReadComponent = ({ pno, onProductLoad }) => { // onProductLoad prop 추가
    const [product, setProduct] = useState(initState);
    const { moveToProductList, moveToProductModify } = useCustomMove(); //화면 이동용 함수
    const [fetching, setFetching] = useState(false); //fetching

    useEffect(() => {
        setFetching(true);
        getOne(pno).then((data) => {
            setProduct(data);
            setFetching(false);
            if (onProductLoad) { // 데이터 로드 후 부모 컴포넌트로 전달
                onProductLoad(data);
            }
        });
    }, [pno, onProductLoad]); // onProductLoad를 의존성 배열에 추가

    return (
        <div className="read-container">
            <div className="pno-display">{pno}</div>
            {fetching ? <FetchingModal /> : <></>}
            <form>

                <div className="form-group-custom-product">
                    <label className="form-label-custom">NICKNAME</label>
                    <input
                        value={product.nickname}
                        type="text"
                        placeholder="Enter name"
                        disabled
                        className="form-control-custom"
                    />
                </div>

                <div className="form-group-custom-product">
                    <label className="form-label-custom">DESCRIPTION</label>
                    <textarea
                        type="text"
                        value={product.pdesc}
                        placeholder="Enter price"
                        disabled
                        className="form-control-custom"
                    />
                </div>
                <div className="form-group-custom-product">
                    <label className="form-label-custom">DATE</label>
                    <input
                        type="date"
                        value={product.pdate}
                        disabled
                        className="form-control-custom"
                    />
                </div>
                <div className="form-group-custom-product image-group">
                    {product.uploadFileNames.map((imgFile, i) => (
                        imgFile !== 'default.png' && (
                            <img
                                alt="product"
                                key={i}
                                className="product-image-display"
                                src={`${host}/api/products/view/s_${imgFile}`}
                            />
                        )
                    ))}
                </div>
            </form>
        </div>
    );
};
export default ReadComponent;
