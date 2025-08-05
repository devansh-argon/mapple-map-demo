// BottomSheet.tsx
import { Box, Paper } from '@mui/material';
import { useSpring, animated } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { useEffect, useRef } from 'react';

const SHEET_HEIGHT = 500;
const COLLAPSED_HEIGHT = 60;
const COLLAPSED_Y = SHEET_HEIGHT - COLLAPSED_HEIGHT;

export default function BottomSheet({ children }: { children: React.ReactNode }) {
  const sheetRef = useRef<HTMLDivElement>(null);

  const [{ y }, api] = useSpring(() => ({ y: COLLAPSED_Y }));

  const open = () => api.start({ y: 0 });
  const close = () => api.start({ y: COLLAPSED_Y });

  const bind = useDrag(
    ({ last, movement: [, my], direction: [, dy], velocity: [, vy] }) => {
      if (last) {
        if (my > 100 || (vy > 0.5 && dy > 0)) close();
        else open();
      } else {
        api.start({ y: my, immediate: true });
      }
    },
    {
      from: () => [0, y.get()],
      bounds: { top: 0, bottom: COLLAPSED_Y },
      rubberband: true,
    }
  );

  useEffect(() => {
    close();
  }, []);

  return (
    <animated.div
      {...bind()}
      ref={sheetRef}
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        margin: '0 auto',
        width: '100%',
        maxWidth: 720,
        height: SHEET_HEIGHT,
        y,
        zIndex: 30,
        touchAction: 'none',
        overflow: 'visible', // Important to not clip dropdown
        pointerEvents: 'auto',
      }}
    >
      <Paper
        elevation={6}
        sx={{
          position: 'relative',
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'visible', // Important to allow child overflow
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 6,
            backgroundColor: '#aaa',
            borderRadius: 3,
            alignSelf: 'center',
            mt: 1,
            mb: 1,
          }}
        />
        <Box
          sx={{
            flexGrow: 1,
            overflowY: 'visible',
            px: 2,
            pb: 4,
          }}
        >
          {children}
        </Box>
      </Paper>
    </animated.div>
  );
}
