import { Pressable, Text } from 'react-native';

import { COUNTER_BUTTON_LABEL } from '@/constants/app';

import { styles } from './Counter.styles';

type CounterProps = {
  counter: number;
  onClick: () => void;
};

export function Counter({ counter, onClick }: CounterProps) {
  return (
    <Pressable onPress={onClick} style={styles.button}>
      <Text style={styles.buttonText}>
        {COUNTER_BUTTON_LABEL}: {counter}
      </Text>
    </Pressable>
  );
}
