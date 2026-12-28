import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import InstitutionPage from '../InstitutionPage/InstitutionPage';

const About = () => (
    <InstitutionPage title="প্রতিষ্ঠা-ইতিহাস">
        <Box className="two" sx={{ padding: { xs: 2, md: 4 }, marginBottom: 2 }}>
            <Typography paragraph sx={{ lineHeight: 2 }}>
                ইদারাতুল বুহুস আল-ইসলামিয়া, ঢাকা (Islamic Research Institute, Dhaka)
                প্রতিষ্ঠিত হয়েছে আরবি ভাষা, দ্বীনি জ্ঞান ও গবেষণার চর্চাকে আরও বোধগম্য
                করে তোলার উদ্দেশ্যে। প্রতিষ্ঠানটি কওমি ও আলিয়া ধারার শিক্ষার্থীদের পাশাপাশি
                সাধারণ শিক্ষার্থীদেরও শেখার সুযোগ দেয়।
            </Typography>
            <Typography paragraph sx={{ lineHeight: 2 }}>
                নাহু-সরফ ও আদবের ভিত্তি মজবুত করা, আরবি ভাষা শেখা এবং কুরআন-হাদিসের
                জ্ঞান অধ্যয়নে সহায়তা করা—এই চাহিদাগুলো থেকেই এখানে বিভিন্ন পাঠক্রম
                ও কোর্সের উদ্যোগ নেওয়া হয়েছে। পাঠের পাশাপাশি বুঝে পড়া, ভাষা চর্চা ও
                গবেষণামুখী অধ্যয়নেও গুরুত্ব দেওয়া হয়।
            </Typography>
            <Typography paragraph sx={{ lineHeight: 2, marginBottom: 0 }}>
                সীমিত পরিসরে যাত্রা শুরু করে প্রতিষ্ঠানটি ধীরে ধীরে নাহু-সরফ, আরবি ভাষা,
                আলেম-আলেমা, হিফজুল কুরআন, মাদানি নেসাব, ইফতা ও আদবসহ বিভিন্ন বিভাগ
                গড়ে তুলেছে। লক্ষ্য—শিক্ষার্থীদের জন্য সুসংগঠিত ইসলামি শিক্ষা ও জ্ঞানচর্চার
                পরিবেশ তৈরি করা।
            </Typography>
        </Box>

        <Box className="two" sx={{ padding: { xs: 2, md: 4 }, marginBottom: 2 }}>
            <Typography variant="h5" className="paragraph">প্রতিষ্ঠাতার ভাবনা ও অভিজ্ঞতা</Typography>
            <Typography sx={{ lineHeight: 2, marginTop: 2 }}>
                মুফতি মোহাম্মদ আমির হুসাইন দাওরায়ে হাদিসের পর ভারতে ইফতা অধ্যয়ন
                করেন এবং আরবি ভাষা-সাহিত্যে ডিপ্লোমা সম্পন্ন করেন। তিনি বিভিন্ন
                শিক্ষাপ্রতিষ্ঠানে আরবি ভাষা ও সাহিত্য বিভাগে পাঠদান ও বিভাগীয় দায়িত্ব
                পালন করেছেন।
            </Typography>
            <Typography sx={{ lineHeight: 2, marginTop: 1 }}>
                ঢাকা বিশ্ববিদ্যালয় থেকে প্রকাশিত আরবি ম্যাগাজিন আল-ইনজাযে সহকারী
                সম্পাদক হিসেবে কাজ করেছেন। তাঁর রচনার মধ্যে আরবি ক্রিয়াপদ-সম্পর্কিত
                গ্রন্থ এবং নামাজের মাসআলা ও সমসাময়িক বিষয়ের বই রয়েছে।
            </Typography>
        </Box>

        <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
                <Box className="two" sx={{ height: '100%', padding: { xs: 2, md: 3 } }}>
                    <Typography variant="h5" className="paragraph">প্রতিষ্ঠাতা</Typography>
                    <Typography variant="h6" sx={{ marginTop: 2 }}>
                        মাওলানা মুফতি মোহাম্মদ আমির হুসাইন
                    </Typography>
                    <Typography sx={{ lineHeight: 1.9 }}>
                        তিনি ইদারাতুল বুহুস আল-ইসলামিয়া, ঢাকা এবং জামিয়া গিয়াসউদ্দিন
                        আমিরুল উলুম, ঢাকার প্রতিষ্ঠাতা প্রিন্সিপাল। আরবি ভাষা ও সাহিত্য
                        শিক্ষাদান এবং ইসলামি জ্ঞানচর্চায়ও তাঁর দীর্ঘ অভিজ্ঞতা রয়েছে।
                    </Typography>
                </Box>
            </Grid>
            <Grid item xs={12} md={6}>
                <Box className="two" sx={{ height: '100%', padding: { xs: 2, md: 3 } }}>
                    <Typography variant="h5" className="paragraph">শিক্ষা কার্যক্রম</Typography>
                    <Typography variant="h6" sx={{ marginTop: 2 }}>
                        মুফতি আবু তালহা রহমানী
                    </Typography>
                    <Typography sx={{ lineHeight: 1.9 }}>
                        তিনি আরবি সাহিত্য বিভাগের মুশরিফ এবং ইসলামিক রিসার্চ ইনস্টিটিউটের
                        শিক্ষাসচিব হিসেবে দায়িত্ব পালন করছেন।
                    </Typography>
                </Box>
            </Grid>
        </Grid>
    </InstitutionPage>
);

export default About;
