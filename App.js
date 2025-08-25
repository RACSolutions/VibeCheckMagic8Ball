import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { SafeAreaView, Text, View } from 'react-native';

// Components
import AppHeader from './components/AppHeader';
import MagicBall from './components/MagicBall';
import ThemeSelector from './components/ThemeSelector';

// Data and Styles
import { themes } from './data/themes';
import { globalStyles } from './styles/globalStyles';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState('genZ'); // Start with Gen Z theme
  const [currentResponse, setCurrentResponse] = useState("Pick a vibe and ask away!");
  const [isShaking, setIsShaking] = useState(false);

  const theme = themes[currentTheme];

  const handleThemeChange = (themeName) => {
    setCurrentTheme(themeName);
    setCurrentResponse(`Ready for some ${themes[themeName].displayName} vibes!`);
  };

  const handleShakeStart = () => {
    setIsShaking(true);
  };

  const handleShakeEnd = () => {
    setIsShaking(false);
  };

  const handleResponseChange = (response) => {
    setCurrentResponse(response);
  };

  return (
    <LinearGradient
      colors={theme.colors.background}
      style={globalStyles.container}
    >
      <StatusBar style="light" />
      <SafeAreaView style={globalStyles.safeArea}>
        {/* Header */}
        <AppHeader theme={theme} />

        {/* Theme Selector */}
        <ThemeSelector 
          currentTheme={currentTheme}
          onThemeChange={handleThemeChange}
          isShaking={isShaking}
        />

        {/* Main Content */}
        <View style={globalStyles.mainContent}>
          <Text style={[globalStyles.title, { color: theme.colors.text }]}>
            {theme.title}
          </Text>
          <Text style={[globalStyles.subtitle, { color: theme.colors.subText }]}>
            {theme.subtitle}
          </Text>
          
          {/* Magic Ball */}
          <MagicBall 
            theme={theme}
            currentResponse={currentResponse}
            onResponseChange={handleResponseChange}
            isShaking={isShaking}
            onShakeStart={handleShakeStart}
            onShakeEnd={handleShakeEnd}
          />
          
          <Text style={[globalStyles.instruction, { color: theme.colors.subText }]}>
            {isShaking ? "Thinking..." : "Tap for your vibe check"}
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}