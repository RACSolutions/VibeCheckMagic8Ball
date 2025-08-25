import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import { Animated, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const themes = {
  classic: {
    title: "Magic 8-Ball",
    subtitle: "Ask a question and tap the ball!",
    emoji: "🎱",
    displayName: "Classic",
    colors: {
      background: ['#1a1a2e', '#16213e'],
      ballGradient: ['#333', '#000'],
      windowBg: '#0f3460',
      windowBorder: '#1e5f8b',
      text: '#fff',
      subText: '#ccc'
    },
    responses: [
      "It is certain", "Without a doubt", "Yes definitely",
      "You may rely on it", "As I see it, yes", "Most likely",
      "Outlook good", "Yes", "Signs point to yes",
      "Don't count on it", "My reply is no", "My sources say no",
      "Outlook not so good", "Very doubtful",
      "Reply hazy, try again", "Ask again later",
      "Better not tell you now", "Cannot predict now",
      "Concentrate and ask again"
    ]
  },
  genZ: {
    title: "Cosmic Vibes Ball ✨",
    subtitle: "Ask the universe and vibe check! 🌈",
    emoji: "🔮",
    displayName: "Gen Z",
    colors: {
      background: ['#ff006e', '#8338ec', '#3a86ff'],
      ballGradient: ['#ff006e', '#8338ec'],
      windowBg: 'rgba(255,255,255,0.2)',
      windowBorder: 'rgba(255,255,255,0.4)',
      text: '#fff',
      subText: '#f0f0f0'
    },
    responses: [
      "That's a whole mood ✨", "Absolutely slaying 💅", "No cap, it's happening 🧢",
      "Living rent free - YES 🏠", "That hits different - absolutely 💯",
      "Main character energy says yes 👑", "It's giving positive vibes ⚡",
      "Periodt. Yes. 💋", "The universe said ✨YES✨",
      "That's not it chief 😬", "Absolutely not bestie 💔", "That's sus, gonna be a no 🚩",
      "Not the vibe rn ❌", "That's gonna be a hard pass 🙅‍♀️",
      "Ask again after you touch grass 🌱", "The signal is weak bestie 📶",
      "My third eye is buffering 👁️", "Mercury retrograde is blocking me 🪐",
      "Consult your birth chart first ⭐"
    ]
  },
  millennial: {
    title: "Adulting Decision Ball 🎯",
    subtitle: "Because we can't even... 🤷‍♀️",
    emoji: "💎",
    displayName: "Millennial",
    colors: {
      background: ['#06ffa5', '#0066ff', '#9900ff'],
      ballGradient: ['#06ffa5', '#0066ff'],
      windowBg: 'rgba(6,255,165,0.3)',
      windowBorder: 'rgba(255,255,255,0.5)',
      text: '#fff',
      subText: '#e0e0e0'
    },
    responses: [
      "Yasss queen, go for it! 👑", "That's so fetch, totally yes ✨", "I ship it, definitely! 💕",
      "That's goals AF, yes! 🎯", "Slay all day, it's a yes 💪", "That's fire, absolutely 🔥",
      "Squad goals say yes! 👯‍♀️", "Living your best life = yes 🌟", "That's iconic, do it! 💎",
      "Nah fam, that ain't it 😞", "Hard pass on that one 🙅‍♀️", "That's not very cash money 💸",
      "404: Good idea not found 🤖", "That's gonna be a no from me dawg 🐕",
      "Ask again after your coffee ☕", "Loading... please wait ⏳",
      "ERROR: Adult not found 🚫", "Try turning it off and on again 🔄",
      "Have you tried Google? 🔍"
    ]
  },
  boomer: {
    title: "Old-School Fortune Ball 🎯",
    subtitle: "Back in my day wisdom ball 📚",
    emoji: "🎯",
    displayName: "Boomer",
    colors: {
      background: ['#8b4513', '#daa520', '#2f4f4f'],
      ballGradient: ['#daa520', '#8b4513'],
      windowBg: 'rgba(218,165,32,0.3)',
      windowBorder: 'rgba(245,245,220,0.5)',
      text: '#f5f5dc',
      subText: '#e0e0c0'
    },
    responses: [
      "You betcha, kiddo! 👍", "That's the ticket, sport! 🎫", "Absolutely, champ! 🏆",
      "By golly, yes indeed! ⭐", "That's a winner, tiger! 🐅", "You can bank on it! 🏦",
      "That's the bee's knees - yes! 🐝", "Hot diggity dog, yes! 🌭", "That's the cat's pajamas! 🐱",
      "Not on your life, buckaroo 🤠", "That's a no-go, sport 🚫", "Forget about it, pal 👋",
      "That dog won't hunt 🐕", "Not by a long shot 🎯",
      "Ask me after the evening news 📺", "Check back after dinner 🍽️",
      "Let me consult my newspaper 📰", "That's above my pay grade 💰",
      "Better call your mother first 📞"
    ]
  }
};

export default function TabOneScreen() {
  const [currentTheme, setCurrentTheme] = useState('genZ');
  const [currentResponse, setCurrentResponse] = useState("Pick a vibe and ask away!");
  const [isShaking, setIsShaking] = useState(false);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const responseAnimation = useRef(new Animated.Value(1)).current;

  const theme = themes[currentTheme];

  const handleThemeChange = async (themeName) => {
    if (isShaking) return;
    try {
      await Haptics.selectionAsync();
    } catch (error) {
      // Haptics might not be available on all devices
      console.log('Haptics not available:', error);
    }
    setCurrentTheme(themeName);
    setCurrentResponse(`Ready for some ${themes[themeName].displayName} vibes!`);
  };

  const shake = async () => {
    if (isShaking) return;
    
    setIsShaking(true);
    
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (error) {
      console.log('Haptics not available:', error);
    }
    
    // Fade out and show loading
    Animated.timing(responseAnimation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setCurrentResponse("•••");
      Animated.timing(responseAnimation, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });
    
    // Shake animation
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 1, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -1, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 1, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 100, useNativeDriver: true })
    ]).start();
    
    // Show result
    setTimeout(async () => {
      const responses = theme.responses;
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      try {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (error) {
        console.log('Haptics not available:', error);
      }
      
      Animated.timing(responseAnimation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        setCurrentResponse(randomResponse);
        Animated.timing(responseAnimation, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
        setIsShaking(false);
      });
    }, 1200);
  };

  const ballTransform = shakeAnimation.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-10deg', '10deg']
  });

  return (
    <LinearGradient colors={theme.colors.background} style={styles.container}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.appName, { color: theme.colors.text }]}>Vibe Check</Text>
        </View>

        {/* Theme Selector */}
        <ScrollView 
          horizontal 
          style={styles.themeSelector} 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.themeSelectorContent}
        >
          {Object.keys(themes).map((themeName) => (
            <TouchableOpacity 
              key={themeName}
              style={[styles.themeBtn, currentTheme === themeName && styles.activeThemeBtn]}
              onPress={() => handleThemeChange(themeName)}
              disabled={isShaking}
            >
              <Text style={styles.themeBtnText}>
                {themes[themeName].emoji} {themes[themeName].displayName}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <Text style={[styles.title, { color: theme.colors.text }]}>{theme.title}</Text>
          <Text style={[styles.subtitle, { color: theme.colors.subText }]}>{theme.subtitle}</Text>
          
          {/* Magic Ball */}
          <TouchableOpacity style={styles.ballContainer} onPress={shake} disabled={isShaking} activeOpacity={0.8}>
            <Animated.View style={[styles.ballShadow, { transform: [{ rotate: ballTransform }] }]}>
              <LinearGradient colors={theme.colors.ballGradient} style={styles.ball}>
                <View style={[styles.window, { backgroundColor: theme.colors.windowBg, borderColor: theme.colors.windowBorder }]}>
                  <Animated.View style={[styles.responseContainer, { opacity: responseAnimation }]}>
                    <Text style={[styles.responseText, { color: theme.colors.text }]}>{currentResponse}</Text>
                  </Animated.View>
                </View>
              </LinearGradient>
            </Animated.View>
          </TouchableOpacity>
          
          <Text style={[styles.instruction, { color: theme.colors.subText }]}>
            {isShaking ? "Thinking..." : "Tap for your vibe check"}
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, paddingHorizontal: 20 },
  header: { alignItems: 'center', paddingTop: 10, paddingBottom: 20 },
  appName: { fontSize: 24, fontWeight: 'bold', letterSpacing: 1 },
  themeSelector: { maxHeight: 60, marginBottom: 20 },
  themeSelectorContent: { paddingHorizontal: 10, alignItems: 'center' },
  themeBtn: { 
    paddingHorizontal: 20, 
    paddingVertical: 12, 
    backgroundColor: 'rgba(255,255,255,0.15)', 
    borderRadius: 25, 
    marginHorizontal: 8, 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.2)' 
  },
  activeThemeBtn: { 
    backgroundColor: 'rgba(255,255,255,0.3)', 
    transform: [{ scale: 1.05 }], 
    borderColor: 'rgba(255,255,255,0.5)' 
  },
  themeBtnText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  mainContent: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, marginBottom: 50, textAlign: 'center', opacity: 0.9 },
  ballContainer: { marginBottom: 40 },
  ballShadow: { 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 15 }, 
    shadowOpacity: 0.6, 
    shadowRadius: 25, 
    elevation: 25 
  },
  ball: { width: 280, height: 280, borderRadius: 140, justifyContent: 'center', alignItems: 'center' },
  window: { 
    width: 120, 
    height: 120, 
    borderRadius: 60, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 2 
  },
  responseContainer: { 
    width: 100, 
    height: 100, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 10 
  },
  responseText: { fontSize: 12, fontWeight: 'bold', textAlign: 'center', lineHeight: 16 },
  instruction: { fontSize: 18, textAlign: 'center', fontStyle: 'italic', opacity: 0.8 },
});