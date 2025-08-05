// src/components/ThemeButton.tsx
import { Button } from '@mui/material';

type Props = {
  text: string;
  onClick?: () => void;
  color?: 'primary' | 'secondary';
};

export default function ThemeButton({ text, onClick, color = 'primary' }: Props) {
  return (
    <Button variant="contained" color={color} onClick={onClick}>
      {text}
    </Button>
  );
}
