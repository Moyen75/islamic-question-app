import { Container, Grid, Typography } from '@mui/material';
import { Box } from '@mui/system';
import React from 'react';
import book from '../../../images/is-book.png'
import books from '../../../images/is-books.png'
import contact from '../../../images/contact.png'
import bani from '../../../images/bani.png'
import banies from '../../../images/is-banies.png'
import design from '../../../images/is-design.png'

const departments = [
    { title: 'আরবি ভাষা বিভাগ', description: 'আরবি ভাষা শেখার কোর্স', image: book },
    { title: 'আলেম-আলেমা বিভাগ', description: 'আলেম ও আলেমাদের জন্য পাঠক্রম', image: design },
    { title: 'সাকিনা বিভাগ', description: 'সাকিনা কোর্সে অধ্যয়নের সুযোগ', image: bani },
    { title: 'হিফজুল কুরআন বিভাগ', description: 'কুরআন হিফজের কোর্স', image: contact },
    { title: 'মাদানি নেসাব বিভাগ', description: 'মাদানি নেসাবের পাঠক্রম', image: books },
    { title: 'ইফতা ও আদব বিভাগ', description: 'ইফতা ও আদবের অধ্যয়ন', image: banies }
];

const SixPack = () => {
    return (
        <Box id="departments" sx={{marginTop:'36px'}}>
            <Container sx={{ marginTop: '20px' }}>
                <Typography variant="h4" sx={{ textAlign: 'center', marginBottom: '20px' }}>
                    বিভাগসমূহ
                </Typography>
                <Grid container spacing={2}>
                    {departments.map((course) => (
                        <Grid item xs={12} md={4} key={course.title}>
                            <Box className='main-pack'>
                                <Box>
                                    <img src={course.image} alt="" />
                                </Box>
                                <Box sx={{ textAlign: 'left', paddingRight: '15px' }}>
                                    <Typography>{course.title}</Typography>
                                    <Typography>{course.description}</Typography>
                                </Box>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default SixPack;