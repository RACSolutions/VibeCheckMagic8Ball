import * as Haptics from 'expo-haptics';
import React from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { themes } from '../data/themes';
import { themeSelectorStyles } from '../styles/globalStyles';

const ThemeSelector = ({ currentTheme, onThemeChange, isShaking }) => {
  const handleThemePress = async (themeName) => {
    if (isShaking) return;
    
    // Haptic feedback when switching themes
    await Haptics.selectionAsync();
    
    onThemeChange(themeName);
  };

  return (
    <ScrollView 
      horizontal 
      style={themeSelectorStyles.container}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={themeSelectorStyles.content}
    >
      {Object.keys(themes).map((themeName) => (
        <TouchableOpacity 
          key={themeName}
          style={[
            themeSelectorStyles.button, 
            currentTheme === themeName && themeSelectorStyles.activeButton
          ]}
          onPress={() => handleThemePress(themeName)}
          disabled={isShaking}
        >
          <Text style={themeSelectorStyles.buttonText}>
            {themes[themeName].emoji} {themes[themeName].displayName}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default ThemeSelector;