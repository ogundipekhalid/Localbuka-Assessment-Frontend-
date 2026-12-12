import axios from 'axios';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function getApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) return 'The request could not be completed. Please try again.';
  if (!error.response) return 'Cannot reach the LocalBuka server. Check your connection.';

  const data = isRecord(error.response.data) ? error.response.data : {};
  const errors = data.errors;
  if (isRecord(errors)) {
    const messages = Object.values(errors).flatMap(value =>
      Array.isArray(value) ? value.filter((message): message is string => typeof message === 'string') : []);
    if (messages.length) return messages.join('\n');
  }

  if (typeof data.detail === 'string' && data.detail) return data.detail;
  if (error.response.status === 404) return 'This restaurant is no longer available.';
  if (error.response.status >= 500) return 'The service is temporarily unavailable. Please try again shortly.';
  return 'The request could not be completed. Please try again.';
}
