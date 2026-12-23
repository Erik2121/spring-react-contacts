import '@testing-library/jest-dom';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import axios from 'axios';
import App from './App';

jest.mock('axios');

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

test('does not submit an empty form', async () => {
  renderAt('/');
  userEvent.click(screen.getByRole('button', { name: 'Submit' }));
  expect(await screen.findByText(/firstName is a required field/)).toBeInTheDocument();
  expect(axios.post).not.toHaveBeenCalled();
});

test('lists the contacts returned by the API', async () => {
  axios.get.mockResolvedValue({
    data: [{ id: 1, firstName: 'Ada', lastName: 'Lovelace', mess: 'Hello' }],
  });
  renderAt('/pages/ContactList/ContactList');
  expect(await screen.findByText('Lovelace')).toBeInTheDocument();
});
