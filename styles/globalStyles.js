import { StyleSheet } from 'react-native';
import { BALL_SIZE, RESPONSE_CONTAINER_SIZE, WINDOW_SIZE } from '../utils/constants';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 50,
    textAlign: 'center',
    opacity: 0.9,
  },
  instruction: {
    fontSize: 18,
    textAlign: 'center',
    fontStyle: 'italic',
    opacity: 0.8,
  },
});

export const ballStyles = StyleSheet.create({
  container: {
    marginBottom: 40,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.6,
    shadowRadius: 25,
    elevation: 25,
  },
  ball: {
    width: BALL_SIZE,
    height: BALL_SIZE,
    borderRadius: BALL_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  windowElement: {
    width: WINDOW_SIZE,
    height: WINDOW_SIZE,
    borderRadius: WINDOW_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  responseContainer: {
    width: RESPONSE_CONTAINER_SIZE,
    height: RESPONSE_CONTAINER_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  responseText: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 16,
  },
});

export const headerStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});

export const themeSelectorStyles = StyleSheet.create({
  container: {
    maxHeight: 60,
    marginBottom: 20,
  },
  content: {
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 25,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  activeButton: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    transform: [{ scale: 1.05 }],
    borderColor: 'rgba(255,255,255,0.5)',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});