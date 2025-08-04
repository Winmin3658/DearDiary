import React from 'react';
import { Container } from 'react-bootstrap';
import Header from "../../include/Header";
import SaveComponent from "../../components/products/SaveComponent";

const SavePage = () => {
    return (
        <Container>
            <Header />
            <SaveComponent />
        </Container>
    );
}

export default SavePage;