import { afterEach, expect, test, vi } from 'vitest';
import { getWeather } from './weatherApi';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('returns the current weather', async () => {
  const current_weather = { temperature: 12 };
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok: true, json: async () => ({ current_weather }) }),
  );

  expect(await getWeather(1, 2)).toEqual(current_weather);
});

test('returns null when the request fails', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));

  expect(await getWeather(1, 2)).toBeNull();
});
