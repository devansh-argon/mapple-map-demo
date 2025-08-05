import { Box } from '@mui/material';
import MappleMap from '../components/MappleMap';
import SearchForm from '../components/SearchForm';
import BottomSheet from '../components/BottomSheet';

export default function HomePage() {
  return (
    <Box sx={{ height: '100vh', width: '100%', position: 'relative' }}>
      <MappleMap />
      <BottomSheet>
        <SearchForm />
      </BottomSheet>
    </Box>
  );
}
