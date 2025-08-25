import { Dimensions } from 'react-native';

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const BALL_SIZE = 280;
export const WINDOW_SIZE = 120;
export const RESPONSE_CONTAINER_SIZE = 100;

export const ANIMATION_DURATIONS = {
  SHAKE: 100,
  FADE: 200,
  RESPONSE_REVEAL: 500,
  THINKING_DELAY: 1200,
};

export const HAPTIC_TYPES = {
  SELECTION: 'selection',
  MEDIUM_IMPACT: 'medium',
  SUCCESS: 'success',
};