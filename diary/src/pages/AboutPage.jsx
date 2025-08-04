import Header from '../include/Header';
import useCustomLogin from '../hooks/useCustomLogin';

const AboutPage = () => {
    const { isLogin, moveToLoginReturn } = useCustomLogin();
    if (!isLogin) {
        alert('로그인을 해야만 볼수있는 페이집니다');
        return moveToLoginReturn();
    }
    return (
        <>
            <Header />
            <div style={{
                padding: "20px",
                textAlign: "center",
                marginTop: "50px",
                fontFamily: "'Gaegu', cursive",
                fontSize: "1.2em",
                lineHeight: "1.6",
                color: "#555",
                maxWidth: "800px",
                margin: "50px auto"
            }}>
                <p>✨ 이 사이트는 당신의 소중한 순간들을 기록하고 관리하기 위해 만들어졌어요! ✨</p>
                <p>일기처럼 하루하루의 감정과 생각을 담을 수 있고, 중요한 일정이나 할 일들을 꼼꼼하게 정리할 수 있답니다. 💖</p>
                <p>아기자기하고 예쁜 디자인으로 당신의 기록이 더욱 즐거워질 거예요. 🌟</p>
                <p>언제든지 당신의 이야기를 펼쳐보세요! 🎀</p>
            </div>
        </>
    );
};
export default AboutPage;