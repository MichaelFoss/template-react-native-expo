import { useState } from 'react';

export function useCounter() {
  const [counter, setCounter] = useState(0);

  function increment() {
    setCounter((currentCounter) => currentCounter + 1);
  }

  return {
    counter,
    increment,
  };
}
