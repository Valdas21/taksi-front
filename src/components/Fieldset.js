import { Stack, Box, Paper, Typography } from "@mui/material";
function Fieldset({ legend, children }) {
    return (
    
        <Paper elevation={6} sx={{ backgroundColor: 'primary.main', padding: '20px', borderRadius: '8px' }}>
            <Typography variant="h5" component="legend" sx={{ marginBottom: '20px', textAlign: 'center' }}>
                {legend}
            </Typography>
            <Stack spacing={2}>
                {children}
            </Stack>
        
        </Paper>
    );
}
export default Fieldset;