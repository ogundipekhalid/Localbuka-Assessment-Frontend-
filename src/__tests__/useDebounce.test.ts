import { act, renderHook } from '@testing-library/react-native';
import { useDebounce } from '../hooks/useDebounce';

test('updates only after typing pauses for 300ms', async () => {
  jest.useFakeTimers();
  const hook = await renderHook(({ v }: { v: string }) => useDebounce(v), { initialProps: { v: 'a' } });
  await hook.rerender({ v: 'am' });
  await act(() => { jest.advanceTimersByTime(299); });
  expect(hook.result.current).toBe('a');
  await act(() => { jest.advanceTimersByTime(1); });
  expect(hook.result.current).toBe('am');
});
