import React from 'react';
import { Container } from 'react-bootstrap';
import Header from '../../include/Header';
import AddComponent from '../../components/products/AddComponent';

export default function AddPage() {
    return (
        <>
            <Header />
            <Container>
                <AddComponent />
            </Container>
        </>
    );
}