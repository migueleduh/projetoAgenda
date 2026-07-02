import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import AgendamentoCard from '../AgendamentoCard';


jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons'
}));

describe('AgendamentoCard Component', () => {
  const mockItem = {
    id: 1,
    data_horario: '2025-10-10T14:30:00Z',
    paciente: { nome: 'João Silva' },
    dentista: { nome: 'Dr. Lucas' }
  };

  it('renders patient and dentist names', async () => {
    await render(
      <AgendamentoCard item={mockItem} onDelete={() => {}} onEdit={() => {}} />
    );
    expect(screen.getByText('João Silva')).toBeTruthy();
    expect(screen.getByText('Dentista: Dr. Lucas')).toBeTruthy();
  });
});
