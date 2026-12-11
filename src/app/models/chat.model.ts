// The customer <-> store chat (GET/POST /chat...)

export interface ChatMessage {
  id: number;
  conversation_id: number;
  body: string; // plain text: always shown as text, never as HTML
  sender_role: 'customer' | 'staff';
  sender_name?: string | null;
  read: boolean; // the OTHER side has read it
  read_at: string | null;
  created_at: string;
}

export interface ChatConversation {
  id: number;
  status: 'open' | 'closed';
  last_message_at: string | null;
  closed_at: string | null;
  created_at: string;
}

// GET /chat
export interface ChatSummary {
  conversation: ChatConversation | null;
  unread_count: number;
}

// GET /chat/messages: oldest first
export interface ChatMessagePage {
  data: ChatMessage[];
  meta: { conversation_id: number | null; has_more: boolean };
}

// POST /chat/messages
export interface ChatSendResponse {
  data: ChatMessage;
  conversation: ChatConversation;
}

// ---- Live events from Reverb (the names the API gives in broadcastAs) ----

// ".chat.message"
export interface ChatMessageEvent {
  conversation_id: number;
  message: ChatMessage;
}

// ".chat.read": every message from the other side up to up_to_id is now read
export interface ChatReadEvent {
  conversation_id: number;
  reader: 'customer' | 'staff';
  up_to_id: number;
}

// ".chat.conversation": the chat changed (status, owner, unread count...)
export interface ChatConversationEvent {
  conversation: { id: number; status: 'open' | 'closed'; [key: string]: unknown };
}

// ---- Staff side (GET /admin/chat/...) ----

// One row of the support list
export interface AdminConversation {
  id: number;
  status: 'open' | 'closed';
  customer: { id: number; name: string; email: string };
  assigned_to: { id: number; name: string } | null;
  unread_count: number; // customer messages staff have not read
  last_message: { body: string; sender_role: 'customer' | 'staff'; created_at: string } | null;
  last_message_at: string | null;
  closed_at: string | null;
  created_at: string;
}

export interface AdminConversationPage {
  data: AdminConversation[];
  meta: { current_page: number; last_page: number; per_page: number; total: number; unread_total: number };
}

export interface AdminChatFilters {
  status: 'open' | 'closed' | '';
  assigned: 'me' | 'unassigned' | 'all';
  search: string;
}

// Someone a chat can be given to (active staff with chat.reply)
export interface ChatAgent {
  id: number;
  name: string;
}

// ".chat.conversation" on the staff channel carries a full support-list row
export interface AdminConversationEvent {
  conversation: AdminConversation;
}
