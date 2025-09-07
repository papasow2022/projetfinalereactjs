import { render, screen, fireEvent } from '@testing-library/react';
import TaskForm from '../TaskForm';

describe('TaskForm', () => {
  test('should render form with input and button', () => {
    const mockOnAdd = jest.fn();
    render(<TaskForm onAdd={mockOnAdd} />);
    
    expect(screen.getByPlaceholderText('Ajouter une tâche...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ajouter' })).toBeInTheDocument();
  });

  test('should call onAdd with trimmed input value on form submit', () => {
    const mockOnAdd = jest.fn();
    render(<TaskForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Ajouter une tâche...');
    const button = screen.getByRole('button', { name: 'Ajouter' });
    
    fireEvent.change(input, { target: { value: '  Nouvelle tâche  ' } });
    fireEvent.click(button);
    
    expect(mockOnAdd).toHaveBeenCalledWith('Nouvelle tâche');
  });

  test('should not call onAdd with empty input', () => {
    const mockOnAdd = jest.fn();
    render(<TaskForm onAdd={mockOnAdd} />);
    
    const button = screen.getByRole('button', { name: 'Ajouter' });
    fireEvent.click(button);
    
    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  test('should clear input after adding task', () => {
    const mockOnAdd = jest.fn();
    render(<TaskForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Ajouter une tâche...');
    const button = screen.getByRole('button', { name: 'Ajouter' });
    
    fireEvent.change(input, { target: { value: 'Test tâche' } });
    fireEvent.click(button);
    
    expect(input.value).toBe('');
  });
});