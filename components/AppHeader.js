import React from 'react';
import { Text, View } from 'react-native';
import { headerStyles } from '../styles/globalStyles';

const AppHeader = ({ theme }) => {
  return (
    <View style={headerStyles.container}>
      <Text style={[headerStyles.appName, { color: theme.colors.text }]}>
        Vibe Check
      </Text>
    </View>
  );
};

export default AppHeader;