import { fireEvent, render, screen } from '@testing-library/react-native';

import { Counter } from '@/components/Counter/Counter';
import { COUNTER_BUTTON_LABEL } from '@/constants/app';

describe('Counter', () => {
  it('renders the current count', () => {
    render(<Counter counter={3} onClick={jest.fn()} />);

    expect(screen.getByText(`${COUNTER_BUTTON_LABEL}: 3`)).toBeTruthy();
  });

  it('calls onClick when the control is pressed', () => {
    const onClick = jest.fn();

    render(<Counter counter={3} onClick={onClick} />);

    fireEvent.press(screen.getByText(`${COUNTER_BUTTON_LABEL}: 3`));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
