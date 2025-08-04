import React from 'react';
import Header from "../../include/Header";
import { useParams } from "react-router-dom";
import ModifyComponent from "../../components/diary/ModifyComponent";
import useCustomMove from "../../hooks/useCustomMove";

const ModifyPage = () => {
    const { tno } = useParams()
    const { moveToList, moveRead } = useCustomMove();
    return (
        <div>
            <Header />
            <ModifyComponent tno={tno} moveToList={moveToList} moveRead={moveRead} />
        </div>
    );
}
export default ModifyPage;