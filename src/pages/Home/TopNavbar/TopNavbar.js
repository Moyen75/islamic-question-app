import React from 'react';
import {
    Box,
    Button,
    Container,
    Drawer,
    IconButton,
    List,
    ListItemButton,
    ListItemText,
    Typography
} from '@mui/material';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { Link } from 'react-router-dom';
import '../../../Style/Style.css';
import './TopNavbar.css';
import useFirebase from '../../../firebase/useFirebase';
import ListDrawer from '../ListDrawer/ListDrawer';

const navigation = [
    { label: 'আমাদের সম্পর্কে', to: '/about' },
    { label: 'বিভাগসমূহ', to: '/#departments' },
    { label: 'কোর্সসমূহ', to: '/courses' },
    { label: 'অনলাইন এডমিশন', to: '/admission' },
    { label: 'রেজাল্ট', to: '/#results' }
];

const departmentCategories = [
    { label: 'আরবি ভাষা বিভাগ', to: '/#departments' },
    { label: 'আলেম-আলেমা বিভাগ', to: '/#departments' },
    { label: 'সাকিনা বিভাগ', to: '/#departments' },
    { label: 'হিফজুল কুরআন বিভাগ', to: '/#departments' },
    { label: 'মাদানি নেসাব বিভাগ', to: '/#departments' },
    { label: 'ইফতা ও আদব বিভাগ', to: '/#departments' }
];

const TopNavbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const [drawerState, setDrawerState] = React.useState({ right: false });
    const { user, logOut } = useFirebase();

    const toggleDrawer = (anchor, open) => (event) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }

        setDrawerState({ ...drawerState, [anchor]: open });
    };

    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <Box component="header" className="site-header">
            <Box component="nav" className="site-header__nav" aria-label="প্রধান নেভিগেশন">
                <Container maxWidth={false} className="site-header__nav-inner">
                    <Link className="site-brand" to="/" aria-label="ইদারাতুল বুহুস আল-ইসলামিয়া">
                        <Box className="site-brand__mark" aria-hidden="true">
                            <MenuBookOutlinedIcon />
                        </Box>
                        <Typography component="span" className="site-brand__name">ইদারাতুল বুহুস</Typography>
                    </Link>
                    <Box className="site-header__desktop-links">
                        {navigation.map((item) => (
                            <Box key={item.label} className="site-header__nav-item">
                                <a className="site-header__nav-link" href={item.to}>{item.label}</a>
                                {item.label === 'বিভাগসমূহ' && (
                                    <Box className="site-header__dropdown">
                                        {departmentCategories.map((category) => (
                                            <a key={category.label} href={category.to}>{category.label}</a>
                                        ))}
                                    </Box>
                                )}
                            </Box>
                        ))}
                        <Button
                            component="a"
                            href="/admission"
                            className="site-header__ask-button"
                        >
                            ভর্তি হন
                        </Button>
                        <Box className="site-header__nav-item">
                            <Button
                                className="site-header__index-button"
                                onClick={toggleDrawer('right', true)}
                            >
                                কোর্স তালিকা
                            </Button>
                        </Box>
                        {user?.email ? (
                            <Button className="site-header__account" onClick={logOut}>লগ আউট</Button>
                        ) : (
                            <Link className="site-header__account" to="/login">লগ ইন</Link>
                        )}
                    </Box>

                    <IconButton
                        className="site-header__mobile-toggle"
                        aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
                    </IconButton>
                </Container>
            </Box>

            <Drawer
                anchor="right"
                open={mobileMenuOpen}
                onClose={closeMobileMenu}
                PaperProps={{ className: 'site-header__mobile-drawer' }}
            >
                <Box className="site-header__mobile-heading">
                    <Typography component="span">মেনু</Typography>
                    <IconButton aria-label="মেনু বন্ধ করুন" onClick={closeMobileMenu}>
                        <CloseRoundedIcon />
                    </IconButton>
                </Box>
                <List>
                    {navigation.map((item) => (
                        <ListItemButton
                            key={item.label}
                            component="a"
                            href={item.to}
                            onClick={closeMobileMenu}
                        >
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    ))}
                    <ListItemButton component="a" href="/admission" onClick={closeMobileMenu}>
                        <ListItemText primary="ভর্তি হন" />
                    </ListItemButton>
                    <ListItemButton onClick={(event) => {
                        closeMobileMenu();
                        toggleDrawer('right', true)(event);
                    }}>
                        <ListItemText primary="কোর্স তালিকা" />
                    </ListItemButton>
                    {user?.email ? (
                        <ListItemButton onClick={() => {
                            closeMobileMenu();
                            logOut();
                        }}>
                            <ListItemText primary="লগ আউট" />
                        </ListItemButton>
                    ) : (
                        <ListItemButton component={Link} to="/login" onClick={closeMobileMenu}>
                            <ListItemText primary="লগ ইন" />
                        </ListItemButton>
                    )}
                </List>
            </Drawer>

            <ListDrawer toggleDrawer={toggleDrawer} state={drawerState} />
        </Box>
    );
};

export default TopNavbar;
