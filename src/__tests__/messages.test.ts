import { AxiosError } from 'axios';
import { getApiErrorMessage } from '../utils/messages';

test('uses API validation details for form errors', () => {
  const error = Object.assign(new AxiosError('Request failed'), {
    response: { status: 400, data: { errors: { Email: ['Enter a valid email.'] } } },
  });

  expect(getApiErrorMessage(error)).toBe('Enter a valid email.');
});

test('explains unavailable backend responses without a generic error', () => {
  const error = Object.assign(new AxiosError('Request failed'), {
    response: { status: 500, data: { title: 'An error occurred while processing your request.' } },
  });

  expect(getApiErrorMessage(error)).toBe('The service is temporarily unavailable. Please try again shortly.');
});
