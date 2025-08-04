import { useEffect, useState, useRef } from 'react';
import { deleteOne, getOne, putOne } from '../../api/productsApi';
import FetchingModal from '../common/FetchingModal';
import { API_SERVER_HOST } from '../../api/diaryApi';
import useCustomMove from '../../hooks/useCustomMove';
import InfoModal from "../common/InfoModal"


import './ModifyComponent.css';

const initState = {
    pno: 0,
    pname: "",
    pdesc: "",
    price: 0,
    pdate: "",
    delFlag: false,
    uploadFileNames: [],
};

const host = API_SERVER_HOST;

const ModifyComponent = ({ pno }) => {
    const [product, setProduct] = useState(initState);
    const [fetching, setFetching] = useState(false);
    const uploadRef = useRef();
    const [result, setResult] = useState(null);
    const { moveToProductRead, moveToProductList } = useCustomMove();

    useEffect(() => {
        setFetching(true);
        getOne(pno).then((data) => {
            setProduct(data);
            setFetching(false);
        });
    }, [pno]);

    const handleChangeProduct = (e) => {
        product[e.target.name] = e.target.value;
        setProduct({ ...product });
    };

    const deleteOldImages = (imageName) => {
        const resultFileNames = product.uploadFileNames.filter(fileName =>
            fileName !== imageName)
        product.uploadFileNames = resultFileNames
        setProduct({ ...product })
    }

    const handleClickModify = () => {
        const files = uploadRef.current.files;
        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append('files', files[i]);
        }
        formData.append('pname', product.pname);
        formData.append('pdesc', product.pdesc);
        formData.append('price', product.price);
        formData.append('pdate', product.pdate);
        formData.append('delFlag', product.delFlag);

        for (let i = 0; i < product.uploadFileNames.length; i++) {
            formData.append('uploadFileNames', product.uploadFileNames[i]);
        }
        setFetching(true)
        putOne(pno, formData).then((data) => {
            setResult('Modified');
            setFetching(false);
        });
    };

    const handleClickDelete = () => {
        setFetching(true);
        deleteOne(pno).then((data) => {
            setResult('Deleted');
            setFetching(false);
        });
    };
    const closeModal = () => {
        if (result === 'Modified') {
            moveToProductRead(pno);
        } else if (result === 'Deleted') {
            moveToProductList({ page: 1 });
        }
        setResult(null);
    };

    return (
        <div className="modify-container">
            {fetching ? <FetchingModal /> : null}
            {result ? (
                <InfoModal
                    title={`${result}`}
                    content={'정상적으로 처리되었습니다.'}
                    callbackFn={closeModal}
                />
            ) : null}
            <div className="input-group">
                <label>PNAME</label>
                <input
                    name="pname"
                    value={product.pname}
                    type="text"
                    placeholder="Enter name"
                    onChange={handleChangeProduct}
                    className="input-field"
                />
            </div>
            {/* <div className="input-group">
                <label>PRICE</label>
                <input
                    name="price"
                    type="number"
                    value={product.price}
                    placeholder="Enter price"
                    onChange={handleChangeProduct}
                    className="input-field"
                />
            </div> */}
            <div className="input-group">
                <label>DESCRIPTION</label>
                <textarea
                    name="pdesc"
                    defaultValue={product.pdesc}
                    rows={5}
                    onChange={handleChangeProduct}
                    className="input-field"
                />
            </div>
            <div className="input-group">
                <label>DATE</label>
                <input
                    name="pdate"
                    type="date"
                    value={product.pdate}
                    onChange={handleChangeProduct}
                    className="input-field"
                />
            </div>
            <div className="input-group">
                <label>공개 여부</label>
                <div className="switch-group">
                    <input
                        type="checkbox"
                        id="delFlag-switch"
                        checked={product.delFlag}
                        onChange={(e) => {
                            setProduct({ ...product, delFlag: e.target.checked });
                        }}
                        className="switch-checkbox"
                    />
                    <label htmlFor="delFlag-switch" className="switch-label">
                        <span className="switch-inner"></span>
                        <span className="switch-switch"></span>
                    </label>
                    <span className="switch-text">{product.delFlag ? '비밀' : '공개'}</span>
                </div>
            </div>
            <div className="input-group">
                <label>Files</label>
                <input ref={uploadRef} type="file" multiple={true} className="input-field" />
            </div>
            <div className="image-grid">
                {product.uploadFileNames.map((imgFile, i) => (
                    <div className="image-card" key={i}>
                        <button
                            className="btn-delete-img"
                            onClick={() => deleteOldImages(imgFile)}
                        >
                            DELETE
                        </button>
                        <img
                            alt="img"
                            src={`${host}/api/products/view/s_${imgFile}`}
                        />
                    </div>
                ))}
            </div>
            <div className="button-group">
                <button
                    className="btn-delete"
                    type="button"
                    onClick={handleClickDelete}
                >
                    DELETE
                </button>
                <button
                    className="btn-modify"
                    type="button"
                    onClick={handleClickModify}
                >
                    MODIFY
                </button>
                <button
                    className="btn-list"
                    type="button"
                    onClick={moveToProductList}
                >
                    LIST
                </button>
            </div>
        </div>
    );
};
export default ModifyComponent;