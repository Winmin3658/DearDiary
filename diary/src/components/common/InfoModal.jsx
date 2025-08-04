import React from 'react';
import './InfoModal.css';
const InfoModal = ({ show, onHide, title, content, callbackFn }) => {
    if (!show) {
        return null;
    }
    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <div className="modal-header">
                    <h5 className="modal-title">{title}</h5>
                    <button type="button" className="close-button" onClick={onHide}>&times;</button>
                </div>
                <div className="modal-body">
                    <div className="form-group-custom">
                        <label className="form-label-custom">{content}</label>
                    </div>
                    <div className="button-container-custom">
                        <button type="button" className="modal-button-custom" onClick={callbackFn}>CLOSE</button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default InfoModal;