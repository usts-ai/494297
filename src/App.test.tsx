import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders SOLEA brand', () => {
  const { getAllByText } = render(<App />);
  expect(getAllByText(/SOLEA/i).length).toBeGreaterThan(0);
});
