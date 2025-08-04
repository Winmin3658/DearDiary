import React from 'react';
import './FetchingModal.css';
export default function FetchingModal() {
    return (
        <div className="fetching-modal-backdrop">
            <div className="fetching-modal-dialog">
                <div className="fetching-modal-header">
                    <h5 className="fetching-modal-title">MESSAGE</h5>
                </div>
                <div className="fetching-modal-body">
                    <p>Loading ...... </p>
                </div>
            </div>
        </div>
    );
}