export interface Env {
  DB: D1Database;
  WHATSAPP_API_KEY?: string;
  WHATSAPP_FROM?: string;
  ENVIRONMENT?: string;
}

export interface Expense {
  id?: number;
  amount: number;
  category: string;
  description?: string;
  date: string;
  created_at?: string;
}

export interface WhatsAppMessage {
  from: string;
  text: string;
  timestamp: string;
}

export interface ParsedExpense {
  amount: number;
  category: string;
  description: string;
}
