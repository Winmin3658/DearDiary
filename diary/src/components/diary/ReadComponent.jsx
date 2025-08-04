import { useEffect, useState } from "react"
import { getOne } from "../../api/diaryApi"
import './ReadComponent.css';

import './ReadComponent.css';

const initState = {
    tno: '',
    title: '',
    content: '',
    diaryDate: null,
    complete: false,
};
const ReadComponent = ({ tno, moveToList, moveToModify }) => {
    const [diary, setDiary] = useState(initState);
    const [disabled, setDisabled] = useState(false);

    useEffect(() => {
        getOne(tno).then((data) => {
            console.log(data);
            setDiary(data);
        });
    }, [tno]);

    return (
        <div className="read-container-diary">
            <h2 className="read-title">To-do #{diary.tno}</h2>
            <form>
                <div className="form-group-custom-read">
                    <label className="form-label-custom">TITLE</label>
                    <input
                        type="text"
                        value={diary.title}
                        placeholder="Enter title"
                        readOnly
                        className="form-control-custom"
                    />
                </div>
                <div className="form-group-custom-read">
                    <label className="form-label-custom">CONTENT</label>
                    <textarea
                        rows={5}                // 원하는 줄 수
                        value={diary.content}
                        readOnly                // 읽기 전용
                        placeholder="Enter content"
                        className="form-control-custom"
                    />
                </div>
                <div className="form-group-custom-read">
                    <label className="form-label-custom">DATE</label>
                    <input value={diary.diaryDate} type="text" disabled className="form-control-custom" />
                </div>
                <div className="form-group-custom-read">
                    <label className="form-label-custom">COMPLETE</label>
                    <input
                        value={diary.complete ? 'Completed' : 'Not Yet'}
                        type="text"
                        readOnly
                        className="form-control-custom"
                    />
                </div>
            </form>
            <div className="button-group-custom">
                <button className="btn-secondary-custom" type="button" onClick={() => { moveToModify(tno); }}>수정하기</button>
                <button className="btn-primary-custom" type="button" onClick={() => { moveToList(); }}>목록가기</button>
            </div>
        </div>
    );
};
export default ReadComponent;