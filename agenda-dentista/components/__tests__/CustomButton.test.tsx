import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import CustomButton from '../CustomButton';

describe('CustomButton', () => {
  it('renders correctly with title', async () => {
    await render(<CustomButton title="Test Button" onPress={() => {}} />);
    expect(screen.getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when clicked', async () => {
    const onPressMock = jest.fn();
    await render(<CustomButton title="Click Me" onPress={onPressMock} />);
    
    fireEvent.press(screen.getByText('Click Me'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });
});
