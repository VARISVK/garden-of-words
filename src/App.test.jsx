// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App.jsx';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));
  vi.stubGlobal('alert', vi.fn());
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const openSignIn = () =>
  fireEvent.click(screen.getByRole('button', { name: /already have an account/i }));

test('the landing page link opens the sign-in screen', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  render(<App />);

  openSignIn();

  expect(screen.getByRole('heading', { name: 'Welcome Back' })).toBeTruthy();
});

test('submitting credentials never writes them to the console', () => {
  const spies = ['log', 'info', 'debug', 'warn', 'error'].map((level) =>
    vi.spyOn(console, level).mockImplementation(() => {}),
  );
  const { container } = render(<App />);
  openSignIn();

  fireEvent.change(container.querySelector('[name="mobile"]'), { target: { value: '5550100' } });
  fireEvent.change(container.querySelector('[name="password"]'), {
    target: { value: 'hunter2-secret' },
  });
  fireEvent.submit(container.querySelector('form'));

  expect(alert).toHaveBeenCalledWith('Sign In successful (Mock)');
  const logged = JSON.stringify(spies.flatMap((spy) => spy.mock.calls));
  expect(logged).not.toContain('hunter2-secret');
  expect(logged).not.toContain('5550100');
});
