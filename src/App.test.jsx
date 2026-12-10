import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const open = (path) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
const click = (role, name) => fireEvent.click(screen.getByRole(role, { name }));

test('navigates, filters and opens a detail page', () => {
  open('/');
  click('link', 'Projects');
  click('button', 'JavaScript');
  expect(screen.getAllByRole('article')).toHaveLength(1);
  click('link', 'Joke Fetcher');
  expect(screen.getByRole('heading', { name: 'Joke Fetcher' })).toBeInTheDocument();
});

test('logs the contact form and returns home', () => {
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  open('/contact');
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'A' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@b.co' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hi' } });
  click('button', 'Send');
  expect(log).toHaveBeenCalledWith({ name: 'A', email: 'a@b.co', message: 'Hi' });
  expect(screen.getByText("Hi, I'm Yorqin.")).toBeInTheDocument();
  log.mockRestore();
});
