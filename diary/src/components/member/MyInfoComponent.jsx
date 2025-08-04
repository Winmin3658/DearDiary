import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { modifyMember, changePassword } from '../../api/memberApi';
import FetchingModal from '../common/FetchingModal';
import useCustomLogin from '../../hooks/useCustomLogin';
import InfoModal from '../common/InfoModal';
import './MyInfoComponent.css';

const MyInfoComponent = () => {
    const loginState = useSelector(state => state.loginSlice);
    const { moveToLoginReturn } = useCustomLogin();

    const [memberInfo, setMemberInfo] = useState({
        email: '',
        nickname: '',
        social: false,
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
    });

    const [fetching, setFetching] = useState(false);
    const [result, setResult] = useState(null);

    useEffect(() => {
        if (!loginState.email) {
            moveToLoginReturn();
            return;
        }
        setMemberInfo(loginState);
    }, [loginState]);

    const handleChange = (e) => {
        setMemberInfo({
            ...memberInfo,
            [e.target.name]: e.target.value,
        });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    const handleClickModify = () => {
        setFetching(true);
        modifyMember(memberInfo).then(data => {
            console.log("Modify result:", data);
            setResult("Modified");
            setFetching(false);
        }).catch(error => {
            console.error("Error modifying member info:", error);
            setFetching(false);
            setResult("Failed to modify member info.");
        });
    };

    const handleClickChangePassword = () => {
        if (passwordData.newPassword !== passwordData.confirmNewPassword) {
            alert("새로운 비밀번호가 일치하지 않습니다.");
            return;
        }
        setFetching(true);
        changePassword({
            currentPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword
        }).then(data => {
            alert("비밀번호가 성공적으로 변경되었습니다.");
            setFetching(false);
            setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
        }).catch(error => {
            console.error("Error changing password:", error);
            alert("비밀번호 변경에 실패했습니다.");
            setFetching(false);
        });
    };

    const closeModal = () => {
        setResult(null);
    };

    return (
        <div className="myinfo-container">
            {fetching ? <FetchingModal /> : <></>}
            <form className="form-centered-buttons">
                <h2 className="mypage-title">My Page</h2>
                <div className="form-group-custom-myinfo">
                    <label className="form-label-custom-myinfo">이메일</label>
                    <input type="text" name="email" value={memberInfo.email} readOnly className="form-control-custom" />
                </div>
                <div className="form-group-custom-myinfo">
                    <label className="form-label-custom-myinfo">닉네임</label>
                    <input type="text" name="nickname" value={memberInfo.nickname} onChange={handleChange} className="form-control-custom" />
                </div>
                <div className="form-group-custom-myinfo">
                    <label className="form-label-custom-myinfo">소셜 로그인</label>
                    <input type="text" name="social" value={memberInfo.social ? '예' : '아니오'} readOnly className="form-control-custom" />
                </div>
                <button type="button" onClick={handleClickModify} className="btn-primary-custom">
                    정보 수정
                </button>
            </form>

            <hr className="divider" />

            <form className="form-centered-buttons">
                <h4 className="password-change-title">비밀번호 변경</h4>
                <div className="form-group-custom-myinfo">
                    <label className="form-label-custom-myinfo">현재 비밀번호</label>
                    <input type="password" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} className="form-control-custom" />
                </div>
                <div className="form-group-custom-myinfo">
                    <label className="form-label-custom-myinfo">새 비밀번호</label>
                    <input type="password" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} className="form-control-custom" />
                </div>
                <div className="form-group-custom-myinfo">
                    <label className="form-label-custom-myinfo">새 비밀번호 확인</label>
                    <input type="password" name="confirmNewPassword" value={passwordData.confirmNewPassword} onChange={handlePasswordChange} className="form-control-custom" />
                </div>
                <button type="button" onClick={handleClickChangePassword} className="btn-danger-custom">
                    비밀번호 변경
                </button>
            </form>
        </div>
    );
};

export default MyInfoComponent;