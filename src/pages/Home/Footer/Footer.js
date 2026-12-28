import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import img1 from '../../../images/top-foote2.png';
import img2 from '../../../images/top-footer.png';
import './Footer.css';

const Footer = () => {
    return (
        <Box component="footer" className="home-footer">
            <Container maxWidth="lg">
                <Grid container spacing={2} className="home-footer__promos">
                    <Grid item xs={12} md={6}>
                        <Box className="home-footer__promo">
                            <img src={img1} alt="" />
                            <Box className="home-footer__promo-copy">
                                <Typography component="h2">নাহু-সরফ ও আরবি ভাষা</Typography>
                                <Link to="/courses">কোর্স দেখুন <span aria-hidden="true">←</span></Link>
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Box className="home-footer__promo">
                            <img src={img2} alt="" />
                            <Box className="home-footer__promo-copy">
                                <Typography component="h2">ইফতা, হিফজ ও মাদানি নেসাব</Typography>
                                <Link to="/courses">সব কোর্স দেখুন <span aria-hidden="true">←</span></Link>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            <Box className="home-footer__main">
                <Container maxWidth="lg">
                    <Grid container spacing={4}>
                        <Grid item xs={12} md={4}>
                            <Typography component="h2" className="home-footer__brand">
                                ইদারাতুল বুহুস আল-ইসলামিয়া
                            </Typography>
                            <Typography component="p" className="home-footer__description">
                                ঢাকাভিত্তিক ইসলামি শিক্ষা প্রতিষ্ঠান। আরবি ভাষা, কুরআন
                                ও ইসলামি জ্ঞানের বিভিন্ন বিষয়ে অনলাইন কোর্স পরিচালনা করে।
                            </Typography>
                        </Grid>
                        <Grid item xs={6} md={2}>
                            <Typography component="h3" className="home-footer__heading">দ্রুত লিংক</Typography>
                            <Link to="/">হোম</Link>
                            <Link to="/about">আমাদের সম্পর্কে</Link>
                            <Link to="/courses">কোর্সসমূহ</Link>
                            <Link to="/admission">ভর্তি তথ্য</Link>
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <Typography component="h3" className="home-footer__heading">কোর্সসমূহ</Typography>
                            <Link to="/courses">নাহু-সরফ ও আরবি ভাষা</Link>
                            <Link to="/courses">আলেম-আলেমা ও মাদানি নেসাব</Link>
                            <Link to="/courses">হিফজুল কুরআন ও ইফতা</Link>
                        </Grid>
                        <Grid item xs={12} md={3}>
                            <Typography component="h3" className="home-footer__heading">যোগাযোগ</Typography>
                            <Typography component="p" className="home-footer__description">
                                ভর্তি ও কোর্স সম্পর্কে জানতে ফোন বা WhatsApp করুন।
                            </Typography>
                            <a className="home-footer__question-link" href="tel:01914999938">01914-999938</a>
                            <a className="home-footer__question-link" href="tel:01914999936">01914-999936</a>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            <Box className="home-footer__bottom">
                <Container maxWidth="lg">
                    <Typography component="p">
                        © {new Date().getFullYear()} ইদারাতুল বুহুস আল-ইসলামিয়া। সর্বস্বত্ব সংরক্ষিত।
                    </Typography>
                    <Link to="/">হোমে ফিরুন ↑</Link>
                </Container>
            </Box>
        </Box>
    );
};

export default Footer;
