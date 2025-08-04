import React from 'react';
import Header from "../../include/Header";
import CalendarComponent from '../../components/products/CalendarComponent';

const CalendarPage = () => {
    return (
        <div>
            <Header />
            <h2 className="calendar-page-title">My Diary Log</h2>
            <CalendarComponent />
        </div>
    );
};

export default CalendarPage;
