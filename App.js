import React, { useEffect, useState } from 'react';
import { BackHandler, Keyboard, Modal, Pressable, StatusBar, Text, View } from 'react-native';
import Calculator from './src/Calculator';
import { styles } from './src/styles';

export default function App() {
  const [screen, setScreen] = useState('Main');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'Main') return false;
      setScreen('Main');
      return true;
    });
    return () => subscription.remove();
  }, [screen]);

  function navigate(destination) {
    setScreen(destination);
    setDrawerOpen(false);
  }

  return (
    <View style={styles.app}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Open navigation drawer"
          style={styles.menu} onPress={() => { Keyboard.dismiss(); setDrawerOpen(true); }}>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
        <Text style={styles.headerTitle}>{screen === 'Main' ? 'Pay Calculator' : 'About'}</Text>
      </View>
      <View style={screen === 'Main' ? styles.screen : styles.hidden}>
        <Calculator />
      </View>
      {screen === 'About' && (
        <View style={styles.content}>
          <Text style={styles.title}>About</Text>
          <View style={styles.card}>
            <Text style={styles.name}>Mechel Fernando</Text>
            <Text style={styles.label}>Student ID 101352126</Text>
          </View>
          <Pressable accessibilityRole="button" style={styles.primary} onPress={() => navigate('Main')}>
            <Text style={styles.primaryText}>Back to Main</Text>
          </Pressable>
        </View>
      )}
      <Modal visible={drawerOpen} transparent animationType="fade" onRequestClose={() => setDrawerOpen(false)}>
        <View style={styles.drawerOverlay}>
          <Pressable accessibilityRole="button" accessibilityLabel="Close navigation drawer"
            style={styles.backdrop} onPress={() => setDrawerOpen(false)} />
          <View style={styles.drawer} accessibilityViewIsModal>
            <Text style={styles.drawerTitle}>Pay Calculator</Text>
            {['Main', 'About'].map((item) => (
              <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: screen === item }}
                style={[styles.drawerItem, screen === item && styles.selected]}
                onPress={() => navigate(item)}>
                <Text style={styles.label}>{item}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}
