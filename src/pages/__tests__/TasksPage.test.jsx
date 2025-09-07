import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import TasksPage from '../TasksPage';

// Mock du hook useLocalStorage
const mockSetTasks = jest.fn();
jest.mock('../../hooks/useLocalStorage', () => ({
  useLocalStorage: jest.fn(() => [[], mockSetTasks])
}));

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('TasksPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should render task form and empty state', () => {
    renderWithRouter(<TasksPage />);
    
    expect(screen.getByText('Tâches')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ajouter une tâche...')).toBeInTheDocument();
    expect(screen.getByText('Aucune tâche pour le moment.')).toBeInTheDocument();
  });

  test('should display correct statistics', () => {
    const mockTasks = [
      { id: '1', title: 'Tâche 1', done: false },
      { id: '2', title: 'Tâche 2', done: true },
      { id: '3', title: 'Tâche 3', done: false }
    ];
    
    const { useLocalStorage } = require('../../hooks/useLocalStorage');
    useLocalStorage.mockReturnValue([mockTasks, mockSetTasks]);
    
    renderWithRouter(<TasksPage />);
    
    expect(screen.getByText('Total: 3')).toBeInTheDocument();
    expect(screen.getByText('Faites: 1')).toBeInTheDocument();
    expect(screen.getByText('Restantes: 2')).toBeInTheDocument();
  });

  test('should filter tasks correctly', () => {
    const mockTasks = [
      { id: '1', title: 'Tâche active', done: false },
      { id: '2', title: 'Tâche faite', done: true }
    ];
    
    const { useLocalStorage } = require('../../hooks/useLocalStorage');
    useLocalStorage.mockReturnValue([mockTasks, mockSetTasks]);
    
    renderWithRouter(<TasksPage />);
    
    // Par défaut, toutes les tâches sont affichées
    expect(screen.getByText('Tâche active')).toBeInTheDocument();
    expect(screen.getByText('Tâche faite')).toBeInTheDocument();
    
    // Filtrer les tâches actives
    fireEvent.click(screen.getByText('Actives'));
    expect(screen.getByText('Tâche active')).toBeInTheDocument();
    expect(screen.queryByText('Tâche faite')).not.toBeInTheDocument();
    
    // Filtrer les tâches faites
    fireEvent.click(screen.getByText('Faites'));
    expect(screen.queryByText('Tâche active')).not.toBeInTheDocument();
    expect(screen.getByText('Tâche faite')).toBeInTheDocument();
    
    // Retourner à toutes les tâches
    fireEvent.click(screen.getByText('Toutes'));
    expect(screen.getByText('Tâche active')).toBeInTheDocument();
    expect(screen.getByText('Tâche faite')).toBeInTheDocument();
  });

  test('should add new task', () => {
    renderWithRouter(<TasksPage />);
    
    const input = screen.getByPlaceholderText('Ajouter une tâche...');
    const button = screen.getByRole('button', { name: 'Ajouter' });
    
    fireEvent.change(input, { target: { value: 'Nouvelle tâche' } });
    fireEvent.click(button);
    
    expect(mockSetTasks).toHaveBeenCalled();
    expect(input.value).toBe('');
  });

  test('should disable clear completed button when no completed tasks', () => {
    const mockTasks = [
      { id: '1', title: 'Tâche active', done: false }
    ];
    
    const { useLocalStorage } = require('../../hooks/useLocalStorage');
    useLocalStorage.mockReturnValue([mockTasks, mockSetTasks]);
    
    renderWithRouter(<TasksPage />);
    
    const clearButton = screen.getByText('Supprimer les faites');
    expect(clearButton).toBeDisabled();
  });

  test('should enable clear completed button when there are completed tasks', () => {
    const mockTasks = [
      { id: '1', title: 'Tâche active', done: false },
      { id: '2', title: 'Tâche faite', done: true }
    ];
    
    const { useLocalStorage } = require('../../hooks/useLocalStorage');
    useLocalStorage.mockReturnValue([mockTasks, mockSetTasks]);
    
    renderWithRouter(<TasksPage />);
    
    const clearButton = screen.getByText('Supprimer les faites');
    expect(clearButton).not.toBeDisabled();
  });

  test('should render task with modify button', () => {
    const mockTasks = [
      { id: '1', title: 'Tâche originale', done: false }
    ];
    
    const { useLocalStorage } = require('../../hooks/useLocalStorage');
    useLocalStorage.mockReturnValue([mockTasks, mockSetTasks]);
    
    renderWithRouter(<TasksPage />);
    
    // Vérifier que la tâche est affichée avec le bouton modifier
    expect(screen.getByText('Tâche originale')).toBeInTheDocument();
    expect(screen.getByText('Modifier')).toBeInTheDocument();
  });
});