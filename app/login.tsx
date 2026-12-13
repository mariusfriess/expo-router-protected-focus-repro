import { useFocusEffect, useIsFocused, useNavigation } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, Text } from 'react-native';

export default function Login() {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const runs = useRef(0);
  const [focusEffectRuns, setFocusEffectRuns] = useState(0);
  const [navIsFocused, setNavIsFocused] = useState('?');

  useFocusEffect(
    useCallback(() => {
      runs.current += 1;
      setFocusEffectRuns(runs.current);
      console.log(`[repro] useFocusEffect ran (${runs.current})`);
    }, []),
  );

  // navigation.isFocused() is read in effects, not during render.
  useEffect(() => {
    const atMount = navigation.isFocused();
    setNavIsFocused(`${atMount} at mount`);
    console.log(`[repro] mount: navigation.isFocused()=${atMount}`);
    const timer = setTimeout(() => {
      const later = navigation.isFocused();
      setNavIsFocused(`${atMount} at mount, ${later} after 2 s`);
      console.log(
        `[repro] after 2 s: useFocusEffect runs=${runs.current}, navigation.isFocused()=${later}`,
      );
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 24, gap: 12 }}
    >
      <Text>useFocusEffect runs: {focusEffectRuns}</Text>
      <Text>useIsFocused(): {String(isFocused)}</Text>
      <Text>navigation.isFocused(): {navIsFocused}</Text>
    </ScrollView>
  );
}
