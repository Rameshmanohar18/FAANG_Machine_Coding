// ── Shared interfaces used across multiple problems ──

export interface Photo {
  id: number;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export interface KanbanCard {
  id: number;
  text: string;
  priority: 'high' | 'med' | 'low';
}

export interface KanbanBoard {
  [col: string]: KanbanCard[];
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  brand: string;
}

export interface FormField {
  id: number;
  label: string;
  type: 'text' | 'email' | 'number' | 'select' | 'checkbox' | 'textarea';
  required: boolean;
  minLen: number;
  options: string[];
}

export interface MetricConfig {
  key: string;
  label: string;
  unit: string;
  max: number;
  threshold: number;
  color: string;
}

export interface Notification {
  id: number;
  type: 'mention' | 'system' | 'update' | 'alert';
  title: string;
  body: string;
  read: boolean;
  time: number;
}

export interface Transaction {
  id: number;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  desc: string;
  date: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  assignee: string;
  createdAt: number;
  comments: TicketComment[];
}

export interface TicketComment {
  text: string;
  at: string;
  by: string;
}

export interface StockHolding {
  id: number;
  symbol: string;
  qty: number;
  buyPrice: number;
  currentPrice?: number;
  invested?: number;
  current?: number;
  gain?: number;
  gainPct?: number;
}
