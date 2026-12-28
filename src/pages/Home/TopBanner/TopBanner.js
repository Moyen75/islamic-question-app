import { Box, Button, Container, Typography } from '@mui/material';
import React from 'react';
import './TopBanner.css';

const TopBanner = () => {
    return (
        <Box id="about" component="section" className="home-hero">
            <Container maxWidth="xl" className="home-hero__inner">
                <Box className="home-hero__content">
                    <Typography component="p" className="home-hero__eyebrow">
                        আমাদের সম্পর্কে • ইদারাতুল বুহুস আল-ইসলামিয়া, ঢাকা
                    </Typography>
                    <Typography component="h1" className="home-hero__title">
                        আরবি ও ইসলামি শিক্ষায়
                        <br />
                        গড়ুন জ্ঞানের মজবুত ভিত্তি
                    </Typography>
                    <Typography component="p" className="home-hero__description">
                        ইদারাতুল বুহুস আল-ইসলামিয়া (Islamic Research Institute), ঢাকায়
                        আরবি ভাষা, কুরআন ও ইসলামি শিক্ষার বিভিন্ন কোর্সে শিখুন।
                    </Typography>
                    <Box className="home-hero__actions">
                        <Button component="a" href="#courses" className="home-hero__primary">
                            কোর্সসমূহ দেখুন
                        </Button>
                        <Button component="a" href="#admission" className="home-hero__secondary">
                            অনলাইন এডমিশন
                        </Button>
                    </Box>
                </Box>
                <Box className="home-hero__feature" aria-label="নাহু-সরফ কোর্স">
                    <Box className="home-hero__ornament" aria-hidden="true">۞</Box>
                    <Typography component="p">নাহু-সরফ</Typography>
                    <Typography component="span">আরবি কিতাব বুঝে পড়ার ভিত্তিমূলক পাঠ</Typography>
                    <Box className="home-hero__feature-rule" />
                    <Typography component="span">শুরু থেকে ধাপে ধাপে</Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default TopBanner;