import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { ballStyles } from '../styles/globalStyles';
import { ANIMATION_DURATIONS } from '../utils/constants';

const MagicBall = ({ 
  theme, 
  currentResponse, 
  onResponseChange,
  isShaking,
  onShakeStart,
  onShakeEnd 
}) => {
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const responseAnimation = useRef(new Animated.Value(1)).current;

  const getRandomResponse = () => {
    const responses = theme.responses;
    const randomIndex = Math.floor(Math.random() * responses.length);
    return responses[randomIndex];
  };

  const shake = async () => {
    if (isShaking) return;
    
    onShakeStart();
    
    // Haptic feedback for shake
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Fade out current response
    Animated.timing(responseAnimation, {
      toValue: 0,
      duration: ANIMATION_DURATIONS.FADE,
      useNativeDriver: true,
    }).start(() => {
      onResponseChange("•••");
      
      // Fade back in with loading
      Animated.timing(responseAnimation, {
        toValue: 1,
        duration: ANIMATION_DURATIONS.FADE,
        useNativeDriver: true,
      }).start();
    });
    
    // Shake animation
    Animated.sequence([
      Animated.timing(shakeAnimation, { 
        toValue: 1, 
        duration: ANIMATION_DURATIONS.SHAKE, 
        useNativeDriver: true 
      }),
      Animated.timing(shakeAnimation, { 
        toValue: -1, 
        duration: ANIMATION_DURATIONS.SHAKE, 
        useNativeDriver: true 
      }),
      Animated.timing(shakeAnimation, { 
        toValue: 1, 
        duration: ANIMATION_DURATIONS.SHAKE, 
        useNativeDriver: true 
      }),
      Animated.timing(shakeAnimation, { 
        toValue: 0, 
        duration: ANIMATION_DURATIONS.SHAKE, 
        useNativeDriver: true 
      })
    ]).start();
    
    // Show result after delay
    setTimeout(async () => {
      const randomResponse = getRandomResponse();
      
      // Success haptic feedback
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      Animated.timing(responseAnimation, {
        toValue: 0,
        duration: ANIMATION_DURATIONS.FADE,
        useNativeDriver: true,
      }).start(() => {
        onResponseChange(randomResponse);
        Animated.timing(responseAnimation, {
          toValue: 1,
          duration: ANIMATION_DURATIONS.RESPONSE_REVEAL,
          useNativeDriver: true,
        }).start();
        onShakeEnd();
      });
    }, ANIMATION_DURATIONS.THINKING_DELAY);
  };

  const ballTransform = shakeAnimation.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-10deg', '10deg']
  });

  return (
    <TouchableOpacity 
      style={ballStyles.container} 
      onPress={shake}
      disabled={isShaking}
      activeOpacity={0.8}
    >
      <Animated.View 
        style={[
          ballStyles.shadow,
          { transform: [{ rotate: ballTransform }] }
        ]}
      >
        <LinearGradient
          colors={theme.colors.ballGradient}
          style={ballStyles.ball}
        >
          <View 
            style={[
              ballStyles.windowElement, 
              { 
                backgroundColor: theme.colors.windowBg,
                borderColor: theme.colors.windowBorder 
              }
            ]}
          >
            <Animated.View 
              style={[
                ballStyles.responseContainer, 
                { opacity: responseAnimation }
              ]}
            >
              <Text style={[ballStyles.responseText, { color: theme.colors.text }]}>
                {currentResponse}
              </Text>
            </Animated.View>
          </View>
        </LinearGradient>
      </Animated.View>
    </TouchableOpacity>
  );
};

export default MagicBall;