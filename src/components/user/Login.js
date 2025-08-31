import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../../App.css';
import { Button, TextField, Typography, Container, Stack, Box, Input, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff} from "@mui/icons-material";
import Fieldset from "../Fieldset.js";
import NavBar from "../NavBar.js";

function Login() {
    const [form, setForm] =useState({
        email: '',
        password: ''
    });
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        try{
            const response = await axios.post('http://localhost:8080/api/auth/login', form);
            const role = response.data.role;
            localStorage.setItem('id', response.data.id);
            localStorage.setItem('role', role);
            navigate(`/MainPage`);
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Prisijungimo klaida';
            setError(errorMessage);
        }
    };

    return ( 
        
        <Box sx={{ backgroundColor:"secondary.main"}}>
        <NavBar />   
        <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)'}}>
        <form onSubmit={handleSubmit}>
            <Fieldset legend="Prisijungimas">
                <TextField label="El. paštas" name="email" type="email" placeholder="paštas@gmail.com" onChange={handleChange} required color="secondary" />
                <TextField label="Slaptažodis" name="password" placeholder="*********" onChange={handleChange} required color="secondary" type={showPassword ? 'text' : 'password'}
                InputProps={{ 
                endAdornment: (
                    <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                    </InputAdornment>
                )
                }} />
                <Button variant="contained" type="submit" color="secondary">Prisijungti</Button>
                <Typography variant="body1">Neturite paskyros? <a href="/">Registruokitės</a></Typography>
            </Fieldset>
            {error && <Typography color="error" variant="body2" sx={{ marginTop: '10px' }}>{error}</Typography>}
        </form>
        </Container>
        </Box>
    );
}
export default Login;