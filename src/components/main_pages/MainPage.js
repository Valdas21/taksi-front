import React from 'react';
import  NavBar  from '../NavBar.js';
import { Box } from '@mui/material';

function MainPage() {
    // This component can be used to display the main content of the application
    let role = localStorage.getItem('role');

    return (
        <Box >
            <NavBar />
            <h1>Main Page of {role}</h1>
        </Box>
    );
}
export default MainPage;
