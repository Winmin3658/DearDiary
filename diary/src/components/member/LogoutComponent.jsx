import React from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../../slices/loginSlice';
import { useNavigate } from 'react-router-dom';
import useCustomLogin from "../../hooks/useCustomLogin";
import './LogoutComponent.css';

const LogoutComponent = () => {
    const { doLogout, moveToPath } = useCustomLogin()
    const handleClickLogout = () => {
        doLogout()
        alert("로그아웃되었습니다.")
        moveToPath("/")
    }
    return (
        <div className="logout-container">
            <div className="logout-card">
                <div className="logout-header">로그아웃 팝업</div>
                <div className="logout-body">
                    <h5 className="logout-title">로그아웃을 진행합니다.</h5>
                    <div className="button-group">
                        <button className="logout-button" onClick={handleClickLogout}>
                            로그아웃
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default LogoutComponent;