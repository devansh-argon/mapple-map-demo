// src/components/SearchForm.tsx
import {
  Box,
  TextField,
  Slider,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Button,
  Typography,
} from '@mui/material';
import { useState, useRef } from 'react';
import types from '../data/Types';

export default function SearchForm() {
  const [location, setLocation] = useState('');
  const [radius, setRadius] = useState(500);
  const [type, setType] = useState('');
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const handleSearch = () => {
    console.log({ location, radius, type });
  };

  return (
    <Box ref={menuContainerRef}>
      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}

        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          mt: 4,
          maxWidth: 400,
          mx: 'auto',
        }}
      >
        <TextField fullWidth
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <Box>
          <Typography gutterBottom>Radius: {radius} meters</Typography>
          <Slider
            value={radius}
            onChange={(_, value) => setRadius(value as number)}
            min={500}
            max={10000}
            step={100}
            valueLabelDisplay="auto"
          />
        </Box>

        <FormControl fullWidth>
          <InputLabel>Type</InputLabel>
          <Select
            value={type}
            label="Type"
            onChange={(e) => setType(e.target.value)}
            MenuProps={{
              container: () => menuContainerRef.current,
              PaperProps: {
                sx: {
                  zIndex: 60,
                  maxHeight: 300,       
                  overflowY: 'auto',    
                },
              },
            }}
          >
            {types.map((t) => (
              <MenuItem key={t} value={t}>
                {t}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button type="submit" variant="contained" color="primary">
          Search
        </Button>
      </Box>
    </Box>
  );
}
