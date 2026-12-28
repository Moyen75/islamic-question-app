import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import TopNavbar from '../Home/TopNavbar/TopNavbar';
import Footer from '../Home/Footer/Footer';
import '../Home/Home/Home.css';

const InstitutionPage = ({ title, children }) => (
    <Box className="home-page">
        <TopNavbar />
        <Box component="main" sx={{ paddingY: { xs: 3, md: 6 } }}>
            <Container maxWidth="lg">
                <Typography component="h1" variant="h4" className="paragraph" sx={{ marginBottom: 3 }}>
                    {title}
                </Typography>
                {children}
            </Container>
        </Box>
        <Footer />
    </Box>
);

export default InstitutionPage;
