import React, { useRef, useState } from 'react';
import { postAdd } from "../../api/productsApi";
import FetchingModal from '../common/FetchingModal';
import InfoModal from '../common/InfoModal';
import useCustomMove from '../../hooks/useCustomMove';
import useCustomLogin from '../../hooks/useCustomLogin';

import './AddComponent.css';

export default function AddComponent() {
    const { loginState } = useCustomLogin();
    const initState = { pname: loginState.email || '', pdesc: '', price: 0, pdate: '', files: [] };
    const [product, setProduct] = useState({ ...initState });
    // fetching 모달을 결정하는 state
    const [fetching, setFetching] = useState(false);
    // 모달창을 보여줄 정보 저장
    const [result, setResult] = useState(false);

    const { moveToProductList } = useCustomMove();

    const uploadRef = useRef(); //type =”file” 위치
    const handleChangeProduct = (e) => {
        product[e.target.name] = e.target.value;
        setProduct({ ...product });
    };

    // 모달창을 close
    const closeModal = () => {
        setResult(null);
        moveToProductList();
    }
    // 전송 버튼을 눌렀을 때 data Api server 전송(insert)
    const handleClickAdd = (e) => {
        // 파일의 정보 [file1, file2]
        const files = uploadRef.current.files
        // <form method="post" action="전송할 주소"> form 안에서 보내질 키값=value </form>
        const formData = new FormData()
        for (let i = 0; i < files.length; i++) {
            formData.append("files", files[i]);
        }
        //other data
        formData.append("pname", product.pname)
        formData.append("pdesc", product.pdesc)
        formData.append("price", product.price)
        formData.append("pdate", product.pdate)
        console.log(formData);
        setFetching(true); // 페칭 모달 보이는 것
        postAdd(formData).then((data) => {
            setFetching(false);
            console.log(data);
            setResult(data.result);
        });
    }
    return (
        <div className="add-container-products">
            {fetching ? (<FetchingModal />) : (<></>)}
            {result ? (<InfoModal
                show={true}
                title={`Product ADD RESULT`}
                content={`${result} 등록 완료`}
                callbackFn={closeModal}
            />) : (<></>)}

            <form>
                <div className="form-group-custom-products">
                    <label className="form-label-custom-products">WRITER</label>
                    <input
                        name="pname"
                        type="text"
                        value={product.pname}
                        onChange={handleChangeProduct}
                        placeholder="Enter pname"
                        disabled
                        className="form-control-custom-products"
                    />
                </div>
                <div className="form-group-custom-products">
                    <label className="form-label-custom-products">DIARY CONTENT</label>
                    <textarea
                        name="pdesc"
                        style={{ resize: "none" }}
                        value={product.pdesc}
                        rows={4}
                        onChange={handleChangeProduct}
                        className="form-control-custom-products"
                    />
                </div>
                <div className="form-group-custom-products">
                    <label className="form-label-custom-products">DATE</label>
                    <input
                        name="pdate"
                        type="date"
                        value={product.pdate}
                        onChange={handleChangeProduct}
                        className="form-control-custom-products"
                    />
                </div>
                <div className="form-group-custom-products">
                    <label className="form-label-custom-products">FILES</label>
                    <input ref={uploadRef} type="file" multiple="true" className="form-control-custom-products" />
                </div>
            </form>
            <div className="button-group-custom-products">
                <button type="button" onClick={handleClickAdd} className="btn-primary-custom-products">
                    저장
                </button>
            </div>
        </div>
    );
}