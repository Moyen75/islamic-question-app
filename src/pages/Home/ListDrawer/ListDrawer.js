import React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import FolderIcon from '@mui/icons-material/Folder';

const courses = [
    'নাহু-সরফ',
    'তাহকীক ও তারকীব',
    'ইবারত পাঠ',
    'আরবি ভাষা',
    'আলেম-আলেমা',
    'সাকিনা',
    'হিফজুল কুরআন',
    'মাদানি নেসাব',
    'ইফতা',
    'আদব'
];

const ListDrawer = ({ toggleDrawer, state }) => {
    const list = (anchor) => (
        <Box
            sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 350 }}
            role="presentation"
            onClick={toggleDrawer(anchor, false)}
            onKeyDown={toggleDrawer(anchor, false)}
        >
            <List className="list">
                {courses.map((course) => (
                    <ListItem button component="a" href="/courses" key={course}>
                        <FolderIcon />
                        <ListItemText>{course}</ListItemText>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <Drawer
            anchor="right"
            open={state.right}
            className="list"
            onClose={toggleDrawer('right', false)}
        >
            {list('right')}
        </Drawer>
    );
};

export default ListDrawer;
