import Header from '../include/Header';
import { Link } from "react-router-dom";
import mainImage from '../assets/mainPage.png'

const MainPage = () => {
    return (
        <>
            <Header />
            <div className="d-grid gap-2 mt-3">
                <img
                    src={mainImage}
                    alt="Main"
                    style={{
                        width: "500px",             // 정사각형 너비
                        height: "500px",            // 정사각형 높이
                        objectFit: "contain",       // 잘리지 않게 전체 보여줌
                        borderRadius: "10px",
                        marginTop: "20px",
                        display: "block",
                        marginLeft: "auto",
                        marginRight: "auto"
                    }}
                />
                <p style={{
                    textAlign: "center",
                    marginTop: "30px",
                    fontSize: "1.2em",
                    color: "#555",
                    fontFamily: "'Gaegu', cursive",
                    lineHeight: "1.6",
                    maxWidth: "600px",
                    margin: "30px auto"
                }}>
                    안녕! ✨ 여기는 너의 특별한 순간들을 기록하고, 소중한 일상들을 예쁘게<br />
                    담아낼 수 있는 마법 같은 공간이야! 💖 다이어리처럼 하루하루를 채워나가고,<br />
                    너만의 스토리를 만들어봐. 아기자기한 디자인과 편리한 기능들로 너의 기록이<br />
                    더욱 반짝일 거야! 🌟 지금 바로 시작해볼까? 🎀
                </p>

            </div>
        </>
    );
};
export default MainPage;