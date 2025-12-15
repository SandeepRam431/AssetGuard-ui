import { AppBar, Container, Toolbar, Typography, Button, Box } from '@mui/material';
import InventoryIcon from '@mui/icons-material/Inventory';

export default function NavBar() {
    return (
        <AppBar position="static">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <InventoryIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        ASSETGUARD
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        <Button sx={{ my: 2, color: 'white', display: 'block' }}>
                            Dashboard
                        </Button>
                        <Button sx={{ my: 2, color: 'white', display: 'block' }}>
                            Create Asset
                        </Button>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}