import { useParams } from "react-router-dom";
import Header from "../../include/Header";
import ReadComponent from "../../components/diary/ReadComponent";
import useCustomMove from "../../hooks/useCustomMove";

const ReadPage = () => {
    const { tno } = useParams()
    const { moveToList, moveToModify } = useCustomMove();
    return (
        <div>
            <Header />
            <ReadComponent tno={tno} moveToList={moveToList} moveToModify={moveToModify} />
        </div>
    );
}
export default ReadPage;