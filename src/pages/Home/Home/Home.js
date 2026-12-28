import React from 'react';
import Books from '../Books/Books';
import Footer from '../Footer/Footer';
import SixPack from '../SixPack/SixPack';
import TopNavbar from '../TopNavbar/TopNavbar';
import TopBanner from '../TopBanner/TopBanner';
import TopQuestions from '../TopQuestions/TopQuestions';
import TwoSection from '../TwoSection/TwoSection';
import './Home.css';

const Home = () => {
    return (
        <div id="top" className="home-page">
            <TopNavbar />
            <TopBanner />
            <SixPack></SixPack>
            <TwoSection></TwoSection>
            <Books></Books>
            <TopQuestions></TopQuestions>
            <Footer></Footer>
        </div>
    );
};

export default Home;