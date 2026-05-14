const API_BASE = '/api';

interface Report {
  id: string;
  title: string;
  framework: string;
  period: string;
  status: string;
  metrics: Metric[];
  fieldMappings: FieldMapping[];
}

interface Metric {
  id: string;
  code: string;
  name: string;
  description: string | null;
  unit: string;
  category: string;
  value: number | null;
  dataType: string;
  status: string;
  source: string | null;
  isManualOverride: boolean;
}

interface FieldMapping {
  id: string;
  sourceField: string;
  targetField: string;
  matchStatus: string;
  confidence: number;
  dataType: string | null;
}

interface ChatMessage {
  id: string;
  sessionId: string;
  role: string;
  content: string;
}

export async function getReports(): Promise<Report[]> {
  const res = await fetch(`${API_BASE}/reports`);
  if (!res.ok) throw new Error('Failed to fetch reports');
  return res.json();
}

export async function getReport(id: string): Promise<Report> {
  const res = await fetch(`${API_BASE}/reports/${id}`);
  if (!res.ok) throw new Error('Failed to fetch report');
  return res.json();
}

export async function createReport(data: Partial<Report>): Promise<Report> {
  const res = await fetch(`${API_BASE}/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create report');
  return res.json();
}

export async function updateReport(id: string, data: Partial<Report>): Promise<Report> {
  const res = await fetch(`${API_BASE}/reports/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update report');
  return res.json();
}

export async function getMetrics(): Promise<Metric[]> {
  const res = await fetch(`${API_BASE}/metrics`);
  if (!res.ok) throw new Error('Failed to fetch metrics');
  return res.json();
}

export async function updateMetric(id: string, data: Partial<Metric>): Promise<Metric> {
  const res = await fetch(`${API_BASE}/metrics/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update metric');
  return res.json();
}

export async function getMappings(): Promise<FieldMapping[]> {
  const res = await fetch(`${API_BASE}/mappings`);
  if (!res.ok) throw new Error('Failed to fetch mappings');
  return res.json();
}

export async function updateMapping(id: string, data: Partial<FieldMapping>): Promise<FieldMapping> {
  const res = await fetch(`${API_BASE}/mappings/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update mapping');
  return res.json();
}

export async function createMapping(data: Partial<FieldMapping>): Promise<FieldMapping> {
  const res = await fetch(`${API_BASE}/mappings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create mapping');
  return res.json();
}

export async function getChatMessages(sessionId: string): Promise<ChatMessage[]> {
  const res = await fetch(`${API_BASE}/chat/${sessionId}`);
  if (!res.ok) throw new Error('Failed to fetch messages');
  return res.json();
}

export async function sendChatMessage(data: { sessionId: string; role: string; content: string }): Promise<ChatMessage> {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to send message');
  return res.json();
}

export type { Report, Metric, FieldMapping, ChatMessage };