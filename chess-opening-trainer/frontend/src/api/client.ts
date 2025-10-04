import type { CreateSessionRequest, CreateSessionResponse, MoveResponse, PlayerColor } from './types';

const API_BASE = import.meta.env.VITE_API_BASE ?? '/api';

const headers = {
  'Content-Type': 'application/json'
};

async function request<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function createSession(color: PlayerColor): Promise<CreateSessionResponse> {
  const body: CreateSessionRequest = { color };
  return request<CreateSessionResponse>(`${API_BASE}/sessions`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body)
  });
}

export async function submitMove(sessionId: string, move: string): Promise<MoveResponse> {
  return request<MoveResponse>(`${API_BASE}/sessions/${sessionId}/move`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ move })
  });
}

export async function skipSession(sessionId: string): Promise<MoveResponse> {
  return request<MoveResponse>(`${API_BASE}/sessions/${sessionId}/skip`, {
    method: 'POST'
  });
}
