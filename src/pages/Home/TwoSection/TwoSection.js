import { Container, Grid, Typography } from '@mui/material';
import { Box } from '@mui/system';
import React from 'react';
import img from '../../../images/download.png';

const courses = [
    {
        title: 'নাহু-সরফ ও আরবি কিতাব পাঠ',
        description: 'ব্যাকরণ, তাহকীক, তারকীব ও ইবারতের অনুশীলন'
    },
    {
        title: 'আরবি ভাষা',
        description: 'পড়া, বলা ও লেখার দক্ষতা গড়ে তোলার পাঠ'
    },
    {
        title: 'আলেম-আলেমা ও মাদানি নেসাব',
        description: 'বিভিন্ন শিক্ষার্থীর জন্য ধারাবাহিক ইসলামি শিক্ষা'
    }
];

const learningGoals = [
    {
        title: 'আরবি কিতাব পড়া',
        description: 'হরকত ছাড়া আরবি পাঠ বুঝে পড়ার অনুশীলন'
    },
    {
        title: 'আরবিতে যোগাযোগ',
        description: 'আরবি ভাষায় কথোপকথন ও প্রকাশভঙ্গি চর্চা'
    },
    {
        title: 'লিখিত দক্ষতা',
        description: 'দরখাস্ত, প্রবন্ধ ও পরীক্ষার উত্তর লেখার প্রস্তুতি'
    }
];

const FeatureList = ({ title, items }) => (
    <Box className="two">
        <Typography variant="h3" className="paragraph">
            {title}
        </Typography>
        {items.map((item) => (
            <Box key={item.title}>
                <Box className="questions">
                    <Box className="question-box">
                        <a href="#courses">
                            <img style={{ width: '100%', height: '100%' }} src={img} alt="" />
                        </a>
                    </Box>
                    <Box sx={{ textAlign: 'left' }}>
                        <a className="question-link" href="#courses">{item.title}</a>
                        <Typography>{item.description}</Typography>
                    </Box>
                </Box>
            </Box>
        ))}
    </Box>
);

const TwoSection = () => (
    <Box id="courses" sx={{ marginTop: '30px' }}>
        <Container>
            <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                    <FeatureList title="আমাদের কোর্সসমূহ" items={courses} />
                </Grid>
                <Grid item xs={12} md={6}>
                    <FeatureList title="কোর্স শেষে যা শিখবেন" items={learningGoals} />
                </Grid>
            </Grid>
        </Container>
    </Box>
);

export default TwoSection;
