import React from 'react';
import Header from "../../include/Header"
import { useParams } from 'react-router-dom';
import ModifyComponent from '../../components/products/ModifyComponent';

export default function ModifyPage() {
    const { pno } = useParams();

    return (
        <div>
            <Header />
            <ModifyComponent pno={pno} />
        </div>
    );
}