import { SafeAreaView, Text } from 'react-native';

import { Counter } from '@/components/Counter/Counter';
import { APP_TITLE } from '@/constants/app';
import { useCounter } from '@/hooks/useCounter';

import { styles } from './Home.styles';

export function Home() {
  const { counter, increment } = useCounter();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{APP_TITLE}</Text>
      <Counter counter={counter} onClick={increment} />
    </SafeAreaView>
  );
}
