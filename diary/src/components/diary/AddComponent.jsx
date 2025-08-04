import { useState, React } from 'react';
import useCustomMove from '../../hooks/useCustomMove';
import { postAdd } from '../../api/diaryApi';
import InfoModal from '../common/InfoModal';

import './AddComponent.css';

const initState = { title: '', content: '', date: '' };
export default function AddComponent() {
    const [todo, setTodo] = useState({ ...initState });
    const [result, setResult] = useState(null);
    const { moveToList } = useCustomMove();
    const [infoModalOn, setInfoModalOn] = useState(false);

    const handleChangeTodo = (e) => {
        todo[e.target.name] = e.target.value;
        setTodo({ ...todo });
    };
    //저장버튼클릭
    const handleClickAdd = () => {
        postAdd(todo)
            .then((result) => {
                console.log(result)
                setResult(result.TNO); //결과 데이터 변경
                setInfoModalOn(true);
                setTodo({ ...initState }); // 초기화
            })
            .catch((e) => {
                console.error(e);
            });
        console.log(todo);
    };
    const closeModal = () => {
        setInfoModalOn(false);
        moveToList();
    };
    return (
        <div className="add-container-diary">
            <InfoModal
                show={infoModalOn}
                onHide={() => setInfoModalOn(false)}
                title={`ADD RESULT`}
                content={`New ${result} Added`}
                callbackFn={() => closeModal()}
            />
            <h2 className="add-title-diary">New To-do</h2>
            <form>
                <div className="form-group-custom-diary">
                    <label className="form-label-custom-diary">TITLE ⠀ ⠀⠀</label>
                    <input
                        name="title"
                        type="text"
                        value={todo.title}
                        onChange={handleChangeTodo}
                        placeholder="Enter Title"
                        className="form-control-custom-diary"
                    />
                </div>
                <div className="form-group-custom-diary">
                    <label className="form-label-custom-diary">CONTENT ⠀</label>
                    <input
                        name="content"
                        type="text"
                        value={todo.content}
                        onChange={handleChangeTodo}
                        placeholder="Enter Content"
                        className="form-control-custom-diary"
                    />
                </div>
                <div className="form-group-custom-diary last-group">
                    <label className="form-label-custom-diary">DATE ⠀⠀⠀</label>
                    <input
                        name="diaryDate"
                        type="date"
                        value={todo.diaryDate}
                        onChange={handleChangeTodo}
                        placeholder="Enter Date"
                        className="form-control-custom-diary"
                    />
                </div>
            </form>
            <div className="button-group-custom-diary">
                <button type="button" onClick={handleClickAdd} className="btn-primary-custom-diary">저장</button>
                <button type="button" onClick={() => { moveToList({ page: 1 }); }} className="btn-primary-custom-diary">목록</button>
            </div>
        </div>
    );
}
