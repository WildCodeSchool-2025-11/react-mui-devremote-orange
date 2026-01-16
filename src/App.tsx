
import {Container, Box, Typography} from '@mui/material';

import { Header, Footer } from './layout';

export default function App() {
  return (
    <Container maxWidth="md">
      <Header />
        <Box component={'main'} >
          <Typography sx={{ color: {xs:'red', md:'blue'} }} component={'h3'} variant="h1" align="center" gutterBottom>
            Welcome to MUI with Vite and TypeScript
          </Typography>
        </Box>
       <Footer />
    </Container>
  );
}
