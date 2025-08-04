import React, { Suspense, lazy } from 'react';
import Header from "../../include/Header";
import MyInfoComponent from '../../components/member/MyInfoComponent';
import Loading from '../../pages/Loading';

const MyPage = () => {
    return (
        <div>
            <Header />
            <Suspense fallback={<Loading />}>
                <MyInfoComponent />
            </Suspense>
        </div>
    );
};

export default MyPage;