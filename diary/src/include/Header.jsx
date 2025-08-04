import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from './../assets/logo.png';

export default function Header() {
    const loginState = useSelector((state) => state.loginSlice);
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-menu">
                    <Link to="/" className="nav-link"><img src={logo} alt="Logo" style={{ height: '30px', verticalAlign: 'middle' }} /></Link>
                    {loginState.email ? (
                        <>
                            <div className="nav-dropdown">
                                <button className="dropdown-toggle">TODO</button>
                                <div className="dropdown-menu">
                                    <Link to="/diary/list" className="dropdown-item">LIST</Link>
                                    <Link to="/diary/add" className="dropdown-item">ADD</Link>
                                </div>
                            </div>
                            <div className="nav-dropdown">
                                <button className="dropdown-toggle">DIARY</button>
                                <div className="dropdown-menu">
                                    <Link to="/product/list" className="dropdown-item">LIST</Link>
                                    <Link to="/product/add" className="dropdown-item">ADD</Link>
                                    <Link to="/product/calendar" className="dropdown-item">CALENDAR</Link>
                                    <Link to="/product/save" className="dropdown-item">SAVE</Link>
                                </div>
                            </div>
                        </>
                    ) : null}
                </div>
                <div className="navbar-user-menu">
                    {!loginState.email ? (
                        <Link to={'/member/login'} className="nav-link">Login</Link>
                    ) : (
                        <>
                            <Link to={'/member/mypage'} className="nav-link">My Page</Link>
                            <Link to={'/member/logout'} className="nav-link">Logout</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}