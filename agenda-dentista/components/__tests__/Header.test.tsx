import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import Header from '../Header';

// Mock do expo vector icons para evitar erro no jest
jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons'
}));

describe('Header Component', () => {
  it('renders the userName correctly', async () => {
    await render(<Header userName="Dra. Teste" onLogout={() => {}} />);
    expect(screen.getByText('Dra. Teste')).toBeTruthy();
  });

  it('calls onLogout when exit button is pressed', async () => {
    const onLogoutMock = jest.fn();
    await render(<Header userName="Dra. Teste" onLogout={onLogoutMock} />);
    
    fireEvent.press(screen.getByText('Sair'));
    expect(onLogoutMock).toHaveBeenCalledTimes(1);
  });
});
