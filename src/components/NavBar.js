import { AppBar, Box, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";



function NavBar() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('id');
        localStorage.removeItem('role');
        navigate('/');
    };
    const role = localStorage.getItem('role');
    const loggedIn = localStorage.getItem('id') !== null;
    return (
        <AppBar position="fixed" sx={{ backgroundColor: 'primary.main', padding: '10px' }}> 
            <Toolbar>
                <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
                    <Typography variant="h4">TAKSI</Typography>
                </Box>
                
                    {loggedIn ? (
                        <Box>
                            {role === 'client' && (
                                <Button color="secondary" variant="contained" onClick={() => navigate('/CreateRide')}>Sukurti užsakymą</Button>
                            )}
                            <Button color="secondary" variant="contained" onClick={() => navigate('/MainPage')}>Grįžti į pradžią</Button>
                            <Button color="secondary" variant="contained" onClick={handleLogout}>Atsijungti</Button>

                        </Box>
                    ):(
                        <Typography variant="body1">Prašome prisijungti</Typography>
                    )}
            </Toolbar>
        </AppBar>
    );
}
export default NavBar;