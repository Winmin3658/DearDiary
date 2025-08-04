import './PageComponent.css';

const PageComponent = ({ serverData, moveToList }) => {
    return (
        <div className="pagination-container">
            <nav>
                <ul className="pagination">
                    {serverData.prev ? (
                        <li>
                            <button className="page-button" onClick={() => { moveToList({ page: serverData.prevPage }); }} >
                                &laquo;
                            </button>
                        </li>
                    ) : (
                        <></>
                    )}
                    {serverData.pageNumList.map((pageNum) =>
                        serverData.current === pageNum ? (
                            <li key={pageNum} className="page-item active">
                                <button className="page-button" onClick={() => { moveToList({ page: pageNum }); }} >
                                    {pageNum}
                                </button>
                            </li>
                        ) : (
                            <li key={pageNum} className="page-item">
                                <button className="page-button" onClick={() => { moveToList({ page: pageNum }); }} >
                                    {pageNum}
                                </button>
                            </li>
                        )
                    )}
                    {serverData.next ? (
                        <li>
                            <button className="page-button" onClick={() => { moveToList({ page: serverData.nextPage }); }} >
                                &raquo;
                            </button>
                        </li>
                    ) : (
                        <></>
                    )}
                </ul>
            </nav>
        </div>
    );
};
export default PageComponent;