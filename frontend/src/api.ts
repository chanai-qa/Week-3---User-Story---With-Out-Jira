import { GenerateRequest, GenerateResponse } from './types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081/api';

export async function generateTests(request: GenerateRequest): Promise<GenerateResponse> {
  const response = await fetch(`${API_BASE_URL}/generate-tests`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      ...request,
      categories: request.categories || []
    })
  });
  if (!response.ok) {
    let errorData: any = { error: 'Unknown error' };
    try {
      errorData = await response.json();
    } catch {}
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }
  const data: GenerateResponse = await response.json();
  return data;
}