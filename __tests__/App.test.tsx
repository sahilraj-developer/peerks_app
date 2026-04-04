/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import axios from 'axios';
import App from '../App';

jest.mock('axios');

const mockedAxios = axios as jest.Mocked<typeof axios>;
const flushPromises = () => new Promise<void>((resolve) => setImmediate(() => resolve()));

beforeEach(() => {
  mockedAxios.get.mockResolvedValue({ data: [] });
});

test('renders correctly', async () => {
  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(<App />);
    await flushPromises();
  });
});
