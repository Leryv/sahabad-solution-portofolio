import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../src/App';
import { createAppStore } from '../src/store';
import { LOCALE_STORAGE_KEY, THEME_STORAGE_KEY } from '../src/store/uiSlice';

function renderApp(initialEntries?: string[]) {
  const store = createAppStore();
  render(
    <Provider store={store}>
      <App initialEntries={initialEntries} />
    </Provider>,
  );
  return { store };
}

describe('Sahabad Solution multi-route app', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.documentElement.setAttribute('lang', 'en');
  });

  it('renders Overview with single h1, In Progress badge, disclaimer, Quick-Try guide, and concrete furniture services', () => {
    renderApp(['/']);

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Sahabad Solution');

    expect(screen.getAllByText('In Progress').length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByText(
        'Interactive client-side simulation using mock data (Redux state, no database). Not production data.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('3-Step Recruiter Quick-Try')).toBeInTheDocument();
    expect(screen.getByText('Simplified concept flow')).toBeInTheDocument();

    // Reported progress qualifiers
    expect(screen.getByText('~70% admin web')).toBeInTheDocument();
    expect(screen.getByText(/~30% overall/i)).toBeInTheDocument();
    expect(screen.getAllByText(/reported by the developer/i).length).toBeGreaterThanOrEqual(1);

    // Concrete furniture services
    expect(screen.getByText('Wardrobe Assembly')).toBeInTheDocument();
    expect(screen.getByText('Kitchen Set Installation')).toBeInTheDocument();
    expect(screen.getByText('Office Desk Assembly')).toBeInTheDocument();
    expect(screen.getByText('Cabinet Hinge & Slider Repair')).toBeInTheDocument();
    expect(screen.getByText('Sofa Frame Repair')).toBeInTheDocument();
    expect(screen.getByText('Wood Dining Set Tightening & Care')).toBeInTheDocument();
    expect(screen.getByText('Flat-Pack Bedroom Set Delivery')).toBeInTheDocument();
  });

  it('toggles a catalog service active state on Overview', () => {
    const { store } = renderApp(['/']);

    const toggle = screen.getByRole('switch', { name: 'Toggle Wardrobe Assembly' });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    expect(store.getState().sahabad.services.find((s) => s.id === 'srv-wardrobe')?.active).toBe(
      false,
    );
  });

  it('assigns technician, advances ORD-201 through the Simplified concept flow, and resets data', async () => {
    renderApp(['/bookings']);

    expect(
      screen.getByRole('heading', { level: 1, name: /Service Orders & Booking Simulator/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Simplified concept flow')).toBeInTheDocument();

    const row = screen.getByText('ORD-201').closest('tr');
    expect(row).not.toBeNull();
    if (row) {
      fireEvent.click(within(row).getByRole('button', { name: /Assign Technician/i }));
    }
    expect(screen.getByText(/Assigned .* to ORD-201/i)).toBeInTheDocument();

    const updatedRow = screen.getByText('ORD-201').closest('tr');
    expect(updatedRow).not.toBeNull();
    if (updatedRow) {
      fireEvent.click(within(updatedRow).getByRole('button', { name: /Start Service/i }));
    }
    expect(screen.getByText(/ORD-201 moved to In Progress/i)).toBeInTheDocument();

    const inProgressRow = screen.getByText('ORD-201').closest('tr');
    expect(inProgressRow).not.toBeNull();
    if (inProgressRow) {
      fireEvent.click(within(inProgressRow).getByRole('button', { name: /Mark Completed/i }));
    }
    expect(screen.getByText(/ORD-201 marked Completed/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reset Mock Data/i }));
    await waitFor(() => {
      expect(screen.getByText('Demo data reset to initial state.')).toBeInTheDocument();
    });
  });

  it('creates a new mock furniture booking on /bookings', async () => {
    const { store } = renderApp(['/bookings']);

    fireEvent.click(screen.getByRole('button', { name: /New Mock Booking/i }));

    const customerInput = await screen.findByPlaceholderText('e.g., Household G (mock)');
    fireEvent.change(customerInput, { target: { value: 'Household QA (mock)' } });
    fireEvent.change(screen.getByPlaceholderText('e.g., Master Bedroom'), {
      target: { value: 'Study Room' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create Booking' }));

    await waitFor(() => {
      expect(store.getState().sahabad.bookings.length).toBe(7);
      expect(screen.getByText(/Created mock booking ORD-207/i)).toBeInTheDocument();
    });
  });

  it('renders /roadmap with all 8 features marked Planned and qualified progress estimates', () => {
    renderApp(['/roadmap']);

    expect(
      screen.getByRole('heading', { level: 1, name: /Platform Roadmap & Scope/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/8 features marked Planned/i)).toBeInTheDocument();
    expect(screen.getAllByText(/~70%/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/~30%/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/reported by the developer/i).length).toBeGreaterThanOrEqual(2);
  });

  it('renders /case-study with architecture diagrams and tabs', async () => {
    renderApp(['/case-study']);

    expect(
      screen.getByRole('heading', { level: 1, name: /Architecture & Case Study/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Three-Application Architecture Concept' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Simplified Concept Flow — Booking to Completion' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Personas & Permissions/i }));
    await waitFor(() => {
      expect(screen.getByText('Planned Role Permissions Matrix')).toBeInTheDocument();
    });
  });

  it('toggles EN/ID language and Light/Dark theme via Redux + localStorage', async () => {
    const { store } = renderApp(['/']);

    // Switch to Bahasa Indonesia via Segmented control
    fireEvent.click(screen.getByText('ID'));
    await waitFor(() => {
      expect(store.getState().ui.locale).toBe('id');
    });
    expect(document.documentElement.getAttribute('lang')).toBe('id');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('id');
    expect(screen.getAllByText('Sedang Dikerjakan').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Alur konsep yang disederhanakan')).toBeInTheDocument();
    expect(screen.getAllByText(/dilaporkan oleh pengembang/i).length).toBeGreaterThanOrEqual(1);

    // Switch to Dark mode
    fireEvent.click(screen.getByLabelText(/Ubah ke mode gelap/i));
    await waitFor(() => {
      expect(store.getState().ui.theme).toBe('dark');
    });
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
