import Box from '@mui/material/Box';
import * as React from 'react';
import { styled } from '@mui/system';
import TabsUnstyled from '@mui/base/TabsUnstyled';
import TabsListUnstyled from '@mui/base/TabsListUnstyled';
import TabPanelUnstyled from '@mui/base/TabPanelUnstyled';
import { buttonUnstyledClasses } from '@mui/base/ButtonUnstyled';
import TabUnstyled, { tabUnstyledClasses } from '@mui/base/TabUnstyled';
import { Container, Grid, Typography } from '@mui/material';
import img from '../../../images/download.png';

const courseQuestions = [
    'কোন কোন বিষয়ে কোর্স করা যায়?',
    'নাহু-সরফ কোর্সে কী শেখানো হয়?',
    'কারা আলেম-আলেমা কোর্সে অংশ নিতে পারবেন?',
    'আরবি ভাষা কোর্সে কী কী দক্ষতা চর্চা হয়?',
    'হিফজুল কুরআন ও মাদানি নেসাবের কোর্স আছে কি?',
    'ইফতা ও আদব বিভাগে কীভাবে পড়াশোনা শুরু করব?'
];

const admissionQuestions = [
    'ভর্তির জন্য কারা আবেদন করতে পারবেন?',
    'কোর্সের বর্তমান ফি কীভাবে জানব?',
    'কীভাবে ভর্তি প্রক্রিয়া সম্পন্ন করব?',
    'আলিয়া, কওমি ও জেনারেল শিক্ষার্থীরা কি আবেদন করতে পারবেন?',
    'আলেম-আলেমা কোর্সে বয়স বা পেশার বাধা আছে কি?',
    'ভর্তি বিষয়ে কার সঙ্গে যোগাযোগ করব?'
];

const Tab = styled(TabUnstyled)`
    font-family: IBM Plex Sans, sans-serif;
    color: white;
    font-size: 0.875rem;
    font-weight: bold;
    background-color: transparent;
    width: 100%;
    padding: 26px 16px;
    border: none;
    display: flex;
    justify-content: center;
    transition:all .6s;
    &:hover {
      background-color: #e5d8ca;
      color: #7b654d;
      cursor: pointer;
    }

    &.${buttonUnstyledClasses.focusVisible} {
      color: #fff;
      outline: none;
      background-color: #e5d8ca;
      cursor: unset;
    }

    &.${tabUnstyledClasses.selected} {
      background-color: #e5d8ca;
      color: #7b654d;
      cursor: unset;
    }

    &.${buttonUnstyledClasses.disabled} {
      opacity: 0.5;
      cursor: not-allowed;
    }
`;

const TabPanel = styled(TabPanelUnstyled)`
  width: 100%;
  font-family: IBM Plex Sans, sans-serif;
  font-size: 0.875rem;
`;

const TabsList = styled(TabsListUnstyled)`
  min-width: 320px;
  background-color: #7b654d;
  display: flex;
  align-items: center;
  justify-content: center;
  align-content: space-between;
  transition:all .3s;
`;

const QuestionList = ({ questions }) => (
    <Box sx={{ borderRight: { xs: 'none', md: '1px solid #E4E2DF' }, padding: '2px 10px' }}>
        {questions.map((question) => (
            <Box key={question}>
                <Box className="questions">
                    <Box className="question-box">
                        <a href="#courses">
                            <img style={{ width: '100%', height: '100%' }} src={img} alt="" />
                        </a>
                    </Box>
                    <Box sx={{ textAlign: 'left' }}>
                        <Typography>{question}</Typography>
                        <a className="question-link" href="#contact">
                            <i className="fas fa-angle-right" /> বিস্তারিত
                        </a>
                    </Box>
                </Box>
            </Box>
        ))}
    </Box>
);

const FeaturedCourse = ({ title, description }) => (
    <Box sx={{ textAlign: 'left', paddingLeft: '15px' }}>
        <Typography>আমাদের কোর্স</Typography>
        <Typography variant="h4">{title}</Typography>
        <Typography>{description}</Typography>
        <a className="question-link" href="#contact">
            <i className="fas fa-angle-right" /> ভর্তি তথ্য
        </a>
    </Box>
);

const TopQuestions = () => (
    <Box sx={{ marginTop: '52px' }} className="main-top-question">
        <Container>
            <TabsUnstyled defaultValue={0}>
                <TabsList>
                    <Tab>কোর্স সম্পর্কিত প্রশ্ন</Tab>
                    <Tab>ভর্তি ও ফি</Tab>
                </TabsList>
                <TabPanel value={0}>
                    <Grid container sx={{ backgroundColor: 'white', paddingTop: '20px' }}>
                        <Grid item xs={12} md={4}>
                            <QuestionList questions={courseQuestions.slice(0, 3)} />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <QuestionList questions={courseQuestions.slice(3)} />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <FeaturedCourse
                                title="নাহু-সরফ ও আরবি কিতাব পাঠ"
                                description="ব্যাকরণ, তাহকীক, তারকীব ও ইবারতের ধাপে ধাপে চর্চার মাধ্যমে আরবি কিতাব বোঝার ভিত্তি তৈরি করুন।"
                            />
                        </Grid>
                    </Grid>
                </TabPanel>
                <TabPanel value={1}>
                    <Grid container sx={{ backgroundColor: 'white', paddingTop: '20px' }}>
                        <Grid item xs={12} md={4}>
                            <QuestionList questions={admissionQuestions.slice(0, 3)} />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <QuestionList questions={admissionQuestions.slice(3)} />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <FeaturedCourse
                                title="আপনার জন্য উপযুক্ত কোর্স বেছে নিন"
                                description="বিশেষ কোর্সের ফি ২০০ টাকা থেকে শুরু হতে পারে। বর্তমান ফি ও ভর্তি-সংক্রান্ত তথ্য সরাসরি জেনে নিন।"
                            />
                        </Grid>
                    </Grid>
                </TabPanel>
            </TabsUnstyled>
        </Container>
    </Box>
);

export default TopQuestions;
