import {useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../../App.css'; // Assuming you have a CSS file for styling

function Register() {
    const [form, setForm] = useState({
        name: '',
        lastName: '',
        email: '',
        password: '',
        role: 'client' // Default role is 'client'
    });
    const navigate = useNavigate();

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        console.log(form);
        try {
            await axios.post('http://localhost:8080/api/auth/register', form);
            navigate('/login'); // Redirect to login after successful registration
        } catch (error) {
            console.error('Registration error:', error);
        }
    };
    return (
        <form onSubmit={handleSubmit}>
            <fieldset>
                <legend>Register</legend>
                <input name="name" type="text" placeholder="Vardas" onChange={handleChange} required />
                <input name="lastName" type="text" placeholder="Pavardė" onChange={handleChange} required />
                <input name="email" type="email" placeholder="El. paštas" onChange={handleChange} required />
                <input name="password" type="password" placeholder="Slaptažodis" onChange={handleChange} required />
                <select name="role" onChange={handleChange} value={form.role}>
                    <option value="client">Klientas</option>
                    <option value="driver">Vairuotojas</option>
                    <option value="admin">Administratorius</option>
                </select>
                <button type="submit">Registruotis</button>
                <p>Jau turite paskyrą? <a href="/login">Prisijunkite</a></p>
            </fieldset>
        </form>
    );
}
export default Register;