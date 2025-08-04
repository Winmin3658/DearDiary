import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './CalendarComponent.css';
import { getList } from '../../api/productsApi'; // Assuming this fetches all products
import moment from 'moment';
import useCustomMove from '../../hooks/useCustomMove';

const CalendarComponent = () => {
    const { moveToProductList, moveToProductRead } = useCustomMove();
    const [value, onChange] = useState(new Date());
    const [products, setProducts] = useState([]);
    const [selectedDateProducts, setSelectedDateProducts] = useState([]);

    useEffect(() => {
        getList({}).then(data => {
            setProducts(data.dtoList || []);
        });
    }, []);

    const handleDateClick = (value) => {
        const formattedDate = moment(value).format('YYYY-MM-DD');
        const productsForDate = products.filter(p => moment(p.pdate).format('YYYY-MM-DD') === formattedDate);
        setSelectedDateProducts(productsForDate);
    };

    const tileContent = ({ date, view }) => {
        if (view === 'month') {
            const formattedDate = moment(date).format('YYYY-MM-DD');
            const productForDate = products.find(p => moment(p.pdate).format('YYYY-MM-DD') === formattedDate);
            if (productForDate) {
                return <p>📝</p>;
            }
        }
        return null;
    };

    return (
        <div>
            <Calendar
                onChange={onChange}
                value={value}
                onClickDay={handleDateClick}
                tileContent={tileContent}
            />
            {selectedDateProducts.length > 0 && (
                <div className="selected-products-container">
                    <h4>Selected Date's Diary</h4>
                    <ul>
                        {selectedDateProducts.map(product => (
                            <li key={product.pno} onClick={() => moveToProductRead(product.pno)} style={{ cursor: 'pointer' }}>
                                <h5>{product.pname}</h5>
                                <p>{product.pdesc}</p>
                                
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default CalendarComponent;
