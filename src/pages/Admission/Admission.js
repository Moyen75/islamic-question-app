import React from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import InstitutionPage from '../InstitutionPage/InstitutionPage';

const admissionFormUrl = 'https://forms.gle/C7d1bwtDm7XksEBDA';

const Admission = () => (
    <InstitutionPage title="অনলাইন এডমিশন">
        <Grid container spacing={2}>
            <Grid item xs={12} md={7}>
                <Box className="two" sx={{ height: '100%', padding: { xs: 2, md: 4 } }}>
                    <Typography variant="h5" className="paragraph">ভর্তির যোগ্যতা</Typography>
                    <Typography sx={{ lineHeight: 1.9, marginTop: 2 }}>
                        আলিয়া ধারার (দাখিল থেকে কামিল), কওমি মাদরাসা ও জেনারেল শিক্ষার্থীরা
                        বিভিন্ন কোর্সে আবেদন করতে পারবেন। আলেম-আলেমা কোর্সে যেকোনো বয়স
                        ও পেশার আগ্রহীরা অংশ নিতে পারেন।
                    </Typography>
                    <Typography variant="h5" className="paragraph" sx={{ marginTop: 3 }}>
                        আবেদন প্রক্রিয়া
                    </Typography>
                    <Typography sx={{ lineHeight: 1.9, marginTop: 2 }}>
                        আপনার পছন্দের কোর্স নির্বাচন করে অনলাইন ফর্মটি পূরণ করুন। বিশেষ
                        কোর্সের ফি ২০০৳ থেকে শুরু; বর্তমান ফি ও প্রযোজ্য অফার ফর্মে বা
                        ভর্তি বিভাগের সঙ্গে যোগাযোগ করে নিশ্চিত করুন।
                    </Typography>
                    <Button
                        component="a"
                        href={admissionFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="contained"
                        sx={{
                            marginTop: 2,
                            backgroundColor: '#713500',
                            '&:hover': { backgroundColor: '#5d2c00' }
                        }}
                    >
                        অনলাইন ভর্তি ফর্ম পূরণ করুন
                    </Button>
                </Box>
            </Grid>
            <Grid item xs={12} md={5}>
                <Box className="two" sx={{ height: '100%', padding: { xs: 2, md: 4 } }}>
                    <Typography variant="h5" className="paragraph">সরাসরি যোগাযোগ</Typography>
                    <Typography sx={{ lineHeight: 1.9, marginTop: 2 }}>
                        ফর্ম পূরণ বা কোর্স নির্বাচন নিয়ে সহায়তার জন্য ফোন কিংবা WhatsApp-এ যোগাযোগ করুন।
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, marginTop: 2 }}>
                        <a className="question-link" href="tel:01914999938">ফোন: 01914-999938</a>
                        <a className="question-link" href="tel:01914999936">ফোন: 01914-999936</a>
                        <a
                            className="question-link"
                            href="https://wa.me/8801914999938"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            WhatsApp-এ যোগাযোগ
                        </a>
                    </Box>
                </Box>
            </Grid>
        </Grid>
    </InstitutionPage>
);

export default Admission;
