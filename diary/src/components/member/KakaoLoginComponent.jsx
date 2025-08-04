import { Link } from 'react-router-dom';
import { getKakaoLoginLink } from '../../api/kakaoApi';
import './KakaoLoginComponent.css';

import './KakaoLoginComponent.css';

const KakaoLoginComponent = () => {
    const link = getKakaoLoginLink();
    return (
        <div className="kakao-login-container">
            <button className="kakao-login-button">
                <Link className="kakao-login-link" to={link}>
                    KAKAO LOGIN
                </Link>
            </button>
        </div>
    );
};
export default KakaoLoginComponent;