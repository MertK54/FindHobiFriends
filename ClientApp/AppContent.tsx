import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import RegisterScreen from './screens/RegisterScreen';

const AppContent: React.FC = () => {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: safeAreaInsets.top }]}>
      <RegisterScreen />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default AppContent;
