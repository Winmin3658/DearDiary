import { useState, useEffect } from "react";
import { getArchiveList } from "../../api/productsApi";
import useCustomMove from "../../hooks/useCustomMove";
import FetchingModal from "../common/FetchingModal";
import { API_SERVER_HOST } from "../../api/diaryApi";
import PageComponent from '../common/PageComponent';
import useCustomLogin from "../../hooks/useCustomLogin";

import './SaveComponent.css';

const host = API_SERVER_HOST;
const initState = {
    dtoList: [],
    pageNumList: [],
    pageRequestDTO: null,
    prev: false,
    next: false,
    totalCount: 0,
    prevPage: 0,
    nextPage: 0,
    totalPage: 0,
    current: 0,
};

const SaveComponent = () => {
    const { exceptionHandle } = useCustomLogin()
    const { page, size, moveToProductList, moveToProductRead, refresh } =
        useCustomMove();
    const [serverData, setServerData] = useState(initState);
    const [fetching, setFetching] = useState(false);

    useEffect(() => {
        setFetching(true);
        getArchiveList({ page, size }).then((data) => {
            console.log(data);
            setFetching(false);
            setServerData(data);
        }).catch(err => exceptionHandle(err))
    }, [page, size, refresh]);

    return (
        <>
            <div className="save-container">
                {fetching ? <FetchingModal /> : <></>}
                <div className="product-grid">
                    {serverData.dtoList.map((product) => (
                        <div
                            className="product-card"
                            key={product.pno}
                            onClick={() => moveToProductRead(product.pno)}
                        >
                            <div className="pno-display-list">{product.pno}</div>
                            <div className="card-body">
                                <h5 className="card-title">WRITER : {product.nickname}</h5>
                                <h5 className="card-title">DATE : {product.pdate}</h5>
                                <p className="card-text"></p>
                            </div>
                            <img
                                alt="product" className="product-image"
                                src={`${host}/api/products/view/s_${product.uploadFileNames && product.uploadFileNames.length > 0 ? product.uploadFileNames[0] : 'default.png'} `}
                            />
                        </div>
                    ))}
                </div>
                <PageComponent serverData={serverData} moveToList={moveToProductList}></PageComponent>
            </div>
        </>
    );
};

export default SaveComponent;