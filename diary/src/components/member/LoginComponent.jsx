import { React, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginPostAsync } from "../../slices/loginSlice"
import useCustomLogin from "../../hooks/useCustomLogin"
import KakaoLoginComponent from './KakaoLoginComponent';
import './LoginComponent.css';

const initState = {
    email: '',
    pw: '',
};
export default function LoginComponent() {
    const [loginParam, setLoginParam] = useState({ ...initState });
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { doLogin, moveToPath } = useCustomLogin()

    const handleChange = (e) => {
        loginParam[e.target.name] = e.target.value;
        setLoginParam({ ...loginParam });
    };

    const handleClickLogin = (e) => {
        doLogin(loginParam)
            // loginSlice 의 비동기 호출
            .then(data => {
                console.log(data)
                if (data.error) {
                    alert("이메일과 패스워드를 다시 확인하세요")
                } else {
                    alert("로그인 성공")
                    moveToPath('/')
                }
            })
    }
    return (
        <div className="login-container">
            <h2 className="login-title">로그인</h2>
            <div className="form-group">
                <label htmlFor="email">이메일 주소</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    value={loginParam.email}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>
            <div className="form-group">
                <label htmlFor="password">비밀번호</label>
                <input
                    id="password"
                    name="pw"
                    type="password"
                    placeholder="Password"
                    value={loginParam.pw}
                    onChange={handleChange}
                    className="form-control"
                />
            </div>
            <div className="button-group">
                <button className="login-button" onClick={handleClickLogin}>
                    로그인
                </button>
            </div>
            <KakaoLoginComponent />
        </div>
    );
}