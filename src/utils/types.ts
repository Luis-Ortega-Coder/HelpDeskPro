
export type Role = "client" | "agent" | "admin";

export interface IUser {
  id?: number;
  name: string;
  email: string;
  role: Role;
  createdAt?: string;
}



export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type Priority = "low" | "medium" | "high";

export interface ITicket {
  id?: number;
  title: string;
  description: string;
  createdBy: number;
  assignedTo?: number | null;
  status: TicketStatus;
  priority: Priority;
  createdAt?: string;
  updatedAt?: string;
}

export interface IComment {
  id?: number;
  ticketId: number;
  authorId: number;
  message: string;
  authorName?: string;
  createdAt?: string;
}
