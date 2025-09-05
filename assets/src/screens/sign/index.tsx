import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';
import { styles } from './styles';

export function Sign () {
  const [text, setText] = useState("");
  return (
    <View style={styles.container}>
      <Text>Digite algo aqui!</Text>
      <TextInput
  style={{ width: 200, height: 50, borderWidth: 3 }}
  onChangeText={(text) => setText(text)}
  value={text}
/>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
