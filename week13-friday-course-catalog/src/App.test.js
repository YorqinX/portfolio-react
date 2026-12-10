import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);

test('lists five courses and opens one', () => {
  open('/courses');
  expect(screen.getAllByRole('listitem')).toHaveLength(5);
  fireEvent.click(screen.getByRole('link', { name: 'Database Systems' }));
  expect(screen.getByText('Instructor: Dr. Kim')).toBeInTheDocument();
});

test('shows 404 for unknown pages and courses', () => {
  open('/nope');
  expect(screen.getByText('404: Page not found')).toBeInTheDocument();
});
