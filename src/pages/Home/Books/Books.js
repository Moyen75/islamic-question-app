import { Container, Grid, Typography } from '@mui/material';
import { Box } from '@mui/system';
import React from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

AOS.init();

const Books = () => (
    <Box id="admission" data-aos="fade-up" sx={{ marginTop: '40px' }}>
        <Container>
            <Grid container spacing={2}>
                <Grid item xs={12} md={4} sx={{ order: { xs: 1, md: 2 } }}>
                    <Box id="results" className="two time">
                        <Typography variant="h6" className="paragraph">
                            রেজাল্ট
                        </Typography>
                        <Box sx={{ padding: '25px 16px', textAlign: 'left' }}>
                            <Typography>
                                পরীক্ষার ফলাফল জানতে কোর্সের নাম ও রোল নম্বরসহ প্রতিষ্ঠানের সঙ্গে যোগাযোগ করুন।
                            </Typography>
                            <Box className="questions">
                                <Box>
                                    <Typography>ফলাফল সংক্রান্ত সহায়তা</Typography>
                                    <a className="question-link" href="tel:01914999938">01914-999938</a>
                                </Box>
                            </Box>
                            <a className="question-link" href="tel:01914999936">অন্য নম্বরে যোগাযোগ</a>
                        </Box>
                    </Box>
                </Grid>
                <Grid item xs={12} md={4} sx={{ order: { xs: 0, md: 1 } }}>
                    <Box className="two time">
                        <Typography variant="h6" className="paragraph">
                            অনলাইন এডমিশন
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            <Box sx={{ padding: '60px 10px' }}>
                                <Typography variant="h6">ভর্তির যোগ্যতা</Typography>
                                <Box className="pray-time">
                                    <Typography>আলিয়া ধারার শিক্ষার্থী</Typography>
                                </Box>
                                <Box className="pray-time">
                                    <Typography>কওমি মাদরাসার শিক্ষার্থী</Typography>
                                </Box>
                                <Box className="pray-time">
                                    <Typography>জেনারেল শিক্ষার্থী</Typography>
                                </Box>
                                <Typography>
                                    আলেম-আলেমা কোর্সে বয়স ও পেশা নির্বিশেষে অংশ নেওয়া যায়।
                                </Typography>
                                <a
                                    className="question-link"
                                    href="https://forms.gle/C7d1bwtDm7XksEBDA"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    অনলাইন ভর্তি ফর্ম পূরণ করুন
                                </a>
                                <a
                                    className="question-link"
                                    href="https://wa.me/8801914999938?text=আমি%20কোর্সে%20ভর্তি%20হতে%20আগ্রহী"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    WhatsApp-এ ভর্তি আবেদন
                                </a>
                            </Box>
                        </Box>
                    </Box>
                </Grid>
                <Grid item xs={12} md={4} id="contact" sx={{ order: { xs: 2, md: 3 } }}>
                    <Box className="two time">
                        <Typography variant="h6" className="paragraph">
                            ভর্তি ও যোগাযোগ
                        </Typography>
                        <Box sx={{ padding: '30px 18px', textAlign: 'left' }}>
                            <Typography>
                                কোর্স, সময়সূচি ও বর্তমান ফি সম্পর্কে জানতে সরাসরি যোগাযোগ করুন।
                            </Typography>
                            <Box className="questions">
                                <Box>
                                    <Typography>ফোন / WhatsApp</Typography>
                                    <a className="question-link" href="tel:01914999938">01914-999938</a>
                                </Box>
                            </Box>
                            <Box className="questions">
                                <Box>
                                    <Typography>ভর্তি সহায়তা</Typography>
                                    <a className="question-link" href="tel:01914999936">01914-999936</a>
                                </Box>
                            </Box>
                            <a className="question-link" href="tel:01914999938">ভর্তি বিষয়ে কথা বলুন</a>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    </Box>
);

export default Books;
