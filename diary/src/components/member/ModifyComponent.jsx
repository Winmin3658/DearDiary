import { React, useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { modifyMember } from '../../api/memberApi';
import InfoModal from '../common/InfoModal';
import useCustomLogin from '../../hooks/useCustomLogin';


import './ModifyComponent.css';

const initState = {
    email: '',
    pw: '',
    nickname: '',
};
export default function ModifyComponent() {
    const [member, setMember] = useState(initState);
    const loginInfo = useSelector((state) => state.loginSlice);
    const [result, setResult] = useState();
    const [infoModalOn, setInfoModalOn] = useState(false);
    const { moveToLogin } = useCustomLogin();
    useEffect(() => {
        setMember({ ...loginInfo, pw: '' });
    }, [loginInfo]);
    const handleChange = (e) => {
        member[e.target.name] = e.target.value;
        setMember({ ...member });
    };
    const handleClickModify = () => {
        modifyMember(member).then(() => {
            setResult("Modified");
            setInfoModalOn(true);
        });
    }
    const closeModal = () => {
        setResult(null);
        moveToLogin();
    };
    return (
        <div className="modify-container">
            {infoModalOn ? (
                <InfoModal
                    show={true}
                    title={`회원정보`}
                    content={`정보수정완료`}
                    callbackFn={closeModal}
                />
            ) : null}
            <h2 className="modify-title">Modify Component</h2>
            <div className="input-group">
                <label htmlFor="email">Email address</label>
                <input
                    id="email"
                    name="email" type="text"
                    placeholder="name@example.com"
                    value={member.email}
                    onChange={handleChange} disabled={true}
                    className="input-field"
                />
            </div>
            <div className="input-group">
                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    name="pw"
                    type="password"
                    placeholder="Password"
                    value={member.pw}
                    onChange={handleChange}
                    className="input-field"
                />
            </div>
            <div className="input-group">
                <label htmlFor="nickname">Nickname</label>
                <input
                    id="nickname"
                    name="nickname"
                    type="text"
                    placeholder="member nickname"
                    value={member.nickname}
                    onChange={handleChange}
                    className="input-field"
                />
            </div>
            <div className="button-group">
                <button className="btn-modify" onClick={handleClickModify}>
                    수정하기
                </button>
            </div>
        </div>
    );
}