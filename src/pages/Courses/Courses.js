import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import InstitutionPage from '../InstitutionPage/InstitutionPage';

const courses = [
    {
        title: 'নাহু-সরফ ও আদব',
        audience: 'আলিয়া ও কওমি শিক্ষার্থী',
        description: 'দাখিল থেকে কামিল এবং কওমি মাদরাসার বিভিন্ন স্তরের শিক্ষার্থীদের জন্য আরবি ব্যাকরণ ও আদবের পাঠ। লক্ষ্য—হরকত ছাড়া কিতাব পড়া, আরবিতে কথা বলা এবং দরখাস্ত, প্রবন্ধ ও পরীক্ষার উত্তর লেখা।'
    },
    {
        title: 'জেনারেল শিক্ষার্থীদের আরবি ভাষা',
        audience: 'সাধারণ শিক্ষার্থী',
        description: 'Reading, Writing, Speaking ও Listening—এই চারটি ভাষা-দক্ষতার চর্চা। কোর্সের উদ্দেশ্য কুরআন, হাদিস ও তাফসিরের পাঠ বুঝতে এবং আরবি ভাষা ব্যবহার করতে সহায়তা করা।'
    },
    {
        title: 'আলেম-আলেমা কোর্স',
        audience: 'বয়স ও পেশা নির্বিশেষে আগ্রহীরা',
        description: 'পাঁচ বছরের সুসংগঠিত ইসলামি পাঠক্রমে আরবি ভাষা, কুরআন-হাদিস, ফিকহ, সিরাত, আকিদা, তাফসির ও ইতিহাস অধ্যয়ন। পাঠক্রমটি বেফাকের মানদণ্ড অনুসরণ করে; বোর্ড পরীক্ষা ও সনদের সুযোগ সম্পর্কে ভর্তি বিভাগে জেনে নিন।'
    },
    {
        title: 'সাকিনা কোর্স',
        audience: 'বিবাহিত ও অবিবাহিত শিক্ষার্থী',
        description: 'বিয়ে, আকদ, দাম্পত্য অধিকার ও দায়িত্ব এবং পারিবারিক জীবনের বিভিন্ন বিষয় কুরআন-হাদিস ও হানাফি ফিকহের আলোকে অধ্যয়ন।'
    },
    {
        title: 'অনলাইনে হিফজুল কুরআন',
        audience: 'দেশ-বিদেশের আগ্রহী শিক্ষার্থী',
        description: 'অনলাইনে তিলাওয়াত, হিফজ ও নিয়মিত পুনরাবৃত্তির পাঠ। পূর্ণ কুরআনের পাশাপাশি নির্বাচিত সূরা ও আয়াত মুখস্থ করার বিষয়েও প্রতিষ্ঠানের সঙ্গে কথা বলা যাবে।'
    },
    {
        title: 'মাদানি নেসাব',
        audience: 'ইসলামি উচ্চশিক্ষায় আগ্রহী শিক্ষার্থী',
        description: 'সুসংগঠিত পাঠক্রমে দাওরায়ে হাদিস পর্যন্ত অধ্যয়নের বিশেষ ব্যবস্থা; প্রতিষ্ঠানের বর্ণনা অনুযায়ী কোর্সটির মেয়াদ সাত বছর।'
    },
    {
        title: 'ইফতা বিভাগ',
        audience: 'উচ্চতর ফিকহ অধ্যয়নে আগ্রহী আলেম',
        description: 'ইসলামি ফিকহ, দলিলভিত্তিক অধ্যয়ন ও ফতোয়া রচনার জন্য প্রস্তুতিমূলক উচ্চতর পাঠক্রম।'
    },
    {
        title: 'আদব: আরবি ভাষা ডিপ্লোমা',
        audience: 'আরবি ভাষা ও সাহিত্যে আগ্রহী শিক্ষার্থী',
        description: 'এক বছরের পাঠক্রমে আরবি ব্যাকরণ, সাহিত্য, রচনা ও যোগাযোগ দক্ষতার চর্চা।'
    }
];

const Courses = () => (
    <InstitutionPage title="কোর্সসমূহ">
        <Typography sx={{ lineHeight: 1.9, marginBottom: 3 }}>
            বিভিন্ন শিক্ষাগত পটভূমি ও শেখার লক্ষ্য অনুযায়ী কোর্সগুলো সাজানো হয়েছে।
            ভর্তির আগে প্রতিটি কোর্সের বর্তমান সময়সূচি, যোগ্যতা ও ফি নিশ্চিত করুন।
        </Typography>
        <Grid container spacing={2}>
            {courses.map((course) => (
                <Grid item xs={12} md={6} key={course.title}>
                    <Box className="two" sx={{ height: '100%', padding: { xs: 2, md: 3 } }}>
                        <Typography variant="h5" className="paragraph">{course.title}</Typography>
                        <Typography variant="subtitle2" sx={{ marginTop: 2, color: '#7b654d' }}>
                            উপযোগী: {course.audience}
                        </Typography>
                        <Typography sx={{ lineHeight: 1.9, marginTop: 1 }}>
                            {course.description}
                        </Typography>
                    </Box>
                </Grid>
            ))}
        </Grid>
    </InstitutionPage>
);

export default Courses;
