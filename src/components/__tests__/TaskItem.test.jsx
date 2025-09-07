import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../TaskItem';

describe('TaskItem', () => {
  const mockTask = {
    id: '1',
    title: 'Test tâche',
    done: false,
  };

  test('should render task with checkbox and delete button', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    expect(screen.getByText('Test tâche')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
    expect(screen.getByText('Modifier')).toBeInTheDocument();
    expect(screen.getByText('Supprimer')).toBeInTheDocument();
  });

  test('should call onToggle when checkbox is clicked', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockOnToggle).toHaveBeenCalledWith('1');
  });

  test('should call onDelete when delete button is clicked', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const deleteButton = screen.getByText('Supprimer');
    fireEvent.click(deleteButton);
    
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  test('should show strikethrough text for completed tasks', () => {
    const completedTask = { ...mockTask, done: true };
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={completedTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const taskText = screen.getByText('Test tâche');
    expect(taskText).toHaveClass('line-through', 'text-gray-400');
  });

  test('should show normal text for incomplete tasks', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const taskText = screen.getByText('Test tâche');
    expect(taskText).not.toHaveClass('line-through', 'text-gray-400');
  });

  test('should enter edit mode when modify button is clicked', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const modifyButton = screen.getByText('Modifier');
    fireEvent.click(modifyButton);
    
    expect(screen.getByDisplayValue('Test tâche')).toBeInTheDocument();
    expect(screen.getByText('Sauvegarder')).toBeInTheDocument();
    expect(screen.getByText('Annuler')).toBeInTheDocument();
    expect(screen.queryByText('Modifier')).not.toBeInTheDocument();
  });

  test('should call onUpdate when save button is clicked with new title', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    // Entrer en mode édition
    fireEvent.click(screen.getByText('Modifier'));
    
    // Modifier le texte
    const input = screen.getByDisplayValue('Test tâche');
    fireEvent.change(input, { target: { value: 'Tâche modifiée' } });
    
    // Sauvegarder
    fireEvent.click(screen.getByText('Sauvegarder'));
    
    expect(mockOnUpdate).toHaveBeenCalledWith('1', 'Tâche modifiée');
  });

  test('should not call onUpdate when save button is clicked with same title', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    // Entrer en mode édition
    fireEvent.click(screen.getByText('Modifier'));
    
    // Sauvegarder sans modification
    fireEvent.click(screen.getByText('Sauvegarder'));
    
    expect(mockOnUpdate).not.toHaveBeenCalled();
  });

  test('should cancel edit mode when cancel button is clicked', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    // Entrer en mode édition
    fireEvent.click(screen.getByText('Modifier'));
    
    // Modifier le texte
    const input = screen.getByDisplayValue('Test tâche');
    fireEvent.change(input, { target: { value: 'Tâche modifiée' } });
    
    // Annuler
    fireEvent.click(screen.getByText('Annuler'));
    
    expect(screen.getByText('Test tâche')).toBeInTheDocument();
    expect(screen.getByText('Modifier')).toBeInTheDocument();
    expect(mockOnUpdate).not.toHaveBeenCalled();
  });

  test('should save on Enter key press', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    // Entrer en mode édition
    fireEvent.click(screen.getByText('Modifier'));
    
    // Modifier le texte
    const input = screen.getByDisplayValue('Test tâche');
    fireEvent.change(input, { target: { value: 'Tâche modifiée' } });
    
    // Appuyer sur Entrée
    fireEvent.keyDown(input, { key: 'Enter' });
    
    expect(mockOnUpdate).toHaveBeenCalledWith('1', 'Tâche modifiée');
  });

  test('should cancel on Escape key press', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TaskItem 
        task={mockTask} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    // Entrer en mode édition
    fireEvent.click(screen.getByText('Modifier'));
    
    // Modifier le texte
    const input = screen.getByDisplayValue('Test tâche');
    fireEvent.change(input, { target: { value: 'Tâche modifiée' } });
    
    // Appuyer sur Échap
    fireEvent.keyDown(input, { key: 'Escape' });
    
    expect(screen.getByText('Test tâche')).toBeInTheDocument();
    expect(mockOnUpdate).not.toHaveBeenCalled();
  });
});