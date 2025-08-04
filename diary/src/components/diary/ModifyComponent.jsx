import { useEffect, useState } from "react";
import { getOne, putOne, deleteOne } from "../../api/diaryApi";
import InfoModal from "../common/InfoModal";

import './ModifyComponent.css';

const initState = {
    tno: 0,
    title: "",
    content: "",
    diaryDate: "",
    complete: false,
};

const ModifyComponent = ({ tno, moveToList }) => {
    const [diary, setDiary] = useState({ ...initState });
    const [infoModalOn, setInfoModalOn] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        getOne(tno).then((data) => {
            setDiary(data);
            console.log(data);
        });
    }, [tno]);

    const handleChangeDiary = (e) => {
        if (e.target.name === "complete") {
            diary[e.target.name] = e.target.value === "true";
        } else {
            diary[e.target.name] = e.target.value;
        }
        setDiary({ ...diary });
    };

    const handleClickModify = () => {
        putOne(diary).then((data) => {
            console.log("modify result: " + data);
            setResult(data.RESULT);
            setInfoModalOn(true);
        });
    };

    const handleClickDelete = () => {
        deleteOne(tno).then((data) => {
            console.log("modify result: " + data);
            setResult(data.RESULT);
            setInfoModalOn(true);
        });
    };

    const closeModal = () => {
        setInfoModalOn(false);
        moveToList();
    };

    return (
        <div className="modify-container-diary">
            <InfoModal
                show={infoModalOn}
                title={`RESULT`}
                content={`${result}`}
                callbackFn={closeModal}
            />
            <h2 className="modify-title">To-do #{tno}</h2>
            <div className="input-group">
                <label>TITLE</label>
                <input
                    type="text"
                    name="title"
                    value={diary.title}
                    placeholder="Enter title"
                    onChange={handleChangeDiary}
                    className="input-field"
                />
            </div>
            <div className="input-group">
                <label>CONTENT</label>
                <textarea
                    rows={5}
                    name="content"
                    value={diary.content}
                    placeholder="Enter content"
                    onChange={handleChangeDiary}
                    className="input-field"
                />
            </div>
            <div className="input-group">
                <label>DATE</label>
                <input
                    name="diaryDate"
                    value={diary.diaryDate}
                    type="date"
                    onChange={handleChangeDiary}
                    className="input-field"
                />
            </div>
            <div className="input-group">
                <label>COMPLETE</label>
                <select
                    name="complete"
                    value={diary.complete}
                    onChange={handleChangeDiary}
                    className="input-field"
                >
                    <option value="true">Completed</option>
                    <option value="false">Not Yet</option>
                </select>
            </div>
            <div className="button-group">
                <button
                    className="btn-modify"
                    type="button"
                    onClick={handleClickModify}
                >
                    수정하기
                </button>
                <button
                    className="btn-delete"
                    type="button"
                    onClick={handleClickDelete}
                >
                    삭제하기
                </button>
                <button
                    className="btn-list"
                    type="button"
                    onClick={() => {
                        moveToList();
                    }}
                >
                    목록가기
                </button>
            </div>
        </div>
    );
};
export default ModifyComponent;