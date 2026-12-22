import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { createAppStore } from '../src/store';

function renderApp() {
  const store = createAppStore();
  render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
  return { store };
}

describe('Project 04 interactive app', () => {
  it('renders single h1, confirmed In Progress badge, disclaimer, and Recommended technician', () => {
    renderApp();
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Sahabad Solution');
    expect(screen.getAllByText('In Progress').length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByText(
        'Interactive client-side simulation using mock data (Redux state, no database). Not production data.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('Recommended')).toBeInTheDocument();
  });

  it('assigns recommended technician, advances status to Completed, and resets state', async () => {
    const user = userEvent.setup();
    renderApp();

    // Assign top recommended technician for SB-201 (ORD-201)
    const assignButtons = screen.getAllByRole('button', { name: 'Assign Technician' });
    const firstAssign = assignButtons[0];
    expect(firstAssign).toBeDefined();
    if (firstAssign) {
      await user.click(firstAssign);
    }

    expect(screen.getByText(/Assigned .* to ORD-201/i)).toBeInTheDocument();

    // Advance ORD-201: Assigned -> In Progress -> Completed
    const startButtons = screen.getAllByRole('button', { name: 'Start Service' });
    const firstStart = startButtons[0];
    if (firstStart) {
      await user.click(firstStart);
    }
    expect(screen.getByText(/ORD-201 moved to In Progress/i)).toBeInTheDocument();

    const completeButtons = screen.getAllByRole('button', { name: 'Mark Completed' });
    const firstComplete = completeButtons[0];
    if (firstComplete) {
      await user.click(firstComplete);
    }
    expect(screen.getByText(/ORD-201 marked Completed/i)).toBeInTheDocument();

    // Reset mock data
    await user.click(screen.getByRole('button', { name: 'Reset Mock Data' }));
    expect(screen.getByText('Recommended')).toBeInTheDocument();
  });
});
