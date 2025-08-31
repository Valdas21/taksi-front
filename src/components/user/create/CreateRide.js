    import React from "react";
    import { Box, Typography, TextField, Container, Button, Stack } from "@mui/material";
    import Fieldset from "../../Fieldset.js";
    import NavBar from "../../NavBar.js";
    import { MapContainer, TileLayer, useMap, Marker, Popup, useMapEvents } from 'react-leaflet'
    import { useState } from "react";
import axios from "axios";

    function LocationClickHandler({ setStartLocation, setEndLocation, startPoint }) {
        useMapEvents({
            click: (e) => {
                const { lat, lng } = e.latlng;
                if (!startPoint) {
                    setStartLocation([lat, lng]);
                } else {
                    setEndLocation([lat, lng]);
                }
            }
        });
        return null;
    }

    function CreateRide() {
        const [startLocation, setStartLocation] = useState(null);
        const [endLocation, setEndLocation] = useState(null);
        const [error, setError] = useState('');
        const [form, setForm] = useState({
            startLocation: '',
            endLocation: '',
        });
        const handleSubmit = async e => {
            e.preventDefault();
            try {
            await axios.post('http://localhost:8080/api/rides', form);
            }
            catch (error) {
            const errorMessage = error.response?.data?.message || 'Prisijungimo klaida';
            setError(errorMessage);
        }
        };
        return (
            
            <Container sx={{ marginTop: '80px', padding: '20px'}}>
                <NavBar />
                <Box sx ={{ marginTop: '25px'}}>
                    <Fieldset legend="Užsakymo informacija">
                        <MapContainer center={[54.898255, 23.885048]} zoom={13} scrollWheelZoom={true}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <LocationClickHandler 
                                setStartLocation={setStartLocation} 
                                setEndLocation={setEndLocation} 
                                startPoint={startLocation}
                            />
                            {startLocation && (
                                <Marker position={startLocation}>
                                    <Popup>
                                        Pradžios vieta: {startLocation[0].toFixed(4)}, {startLocation[1].toFixed(4)}
                                    </Popup>
                                </Marker>
                            )}
                            {endLocation && (
                                <Marker position={endLocation}>
                                    <Popup>
                                        Pabaigos vieta: {endLocation[0].toFixed(4)}, {endLocation[1].toFixed(4)}
                                    </Popup>
                                </Marker>
                            )}
                        </MapContainer>
                        <Box sx={{ marginTop: '20px'}}>
                            <Typography variant="h6">Pradžios vieta:</Typography>
                            <Stack direction="row" spacing={2} alignItems="center">
                                <TextField
                                    fullWidth
                                    value={startLocation ? `${startLocation[0].toFixed(4)}, ${startLocation[1].toFixed(4)}` : 'Pasirinkite vietą žemėlapyje'}
                                    disabled
                                    onChange={(e) => setForm({ ...form, startLocation: e.target.value })}
                                />
                                <Button color="secondary" variant="outlined" onClick={() => setStartLocation(null)}>IŠVALYTI</Button>
                            </Stack>
                            
                            
                            
                        </Box>
                        <Box sx={{ marginTop: '20px' }}>
                            <Typography variant="h6">Pabaigos vieta:</Typography>
                            <Stack direction="row" spacing={2} alignItems="center">
                                <TextField
                                    fullWidth
                                    value={endLocation ? `${endLocation[0].toFixed(4)}, ${endLocation[1].toFixed(4)}` : 'Pasirinkite vietą žemėlapyje'}
                                    disabled
                                    onChange={(e) => setForm({ ...form, endLocation: e.target.value })}
                                />
                                <Button color="secondary" variant="outlined" onClick={() => setEndLocation(null)}>IŠVALYTI</Button>
                            </Stack>
                        </Box>
                        <Box sx={{ marginTop: '20px' }}>
                            <Button variant="contained" color="secondary" disabled={!startLocation || !endLocation} onClick={handleSubmit}>
                                SUKURTI UŽSAKYMĄ
                            </Button>
                        </Box>
                        {error && (
                            <Box sx={{ marginTop: '20px' }}>
                                <Typography variant="body1" color="error">{error}</Typography>
                            </Box>
                        )}
                    </Fieldset>
                </Box>
            </Container>
        );
    }
    export default CreateRide;