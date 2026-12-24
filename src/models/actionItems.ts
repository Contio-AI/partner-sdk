/**
 * Action item-related type definitions for the Contio Partner API
 */

/**
 * Action item statuses accepted when creating or updating an action item.
 * `'delegated'` is response-only and cannot be sent in write requests.
 */
export type WritableActionItemStatus =
  | 'needs_review'
  | 'accepted'
  | 'in_progress'
  | 'blocked'
  | 'completed'
  | 'cancelled';

/**
 * Status of an action item returned by the Partner API.
 * Includes `'delegated'` when assigned to someone outside the workspace.
 */
export type ActionItemStatus = WritableActionItemStatus | 'delegated';

export interface ActionItem {
  id: string;
  meeting_id: string;
  assigned_to_user_id?: string;
  /** Email of an external assignee (status `'delegated'`); set only when `assigned_to_user_id` is omitted. */
  assigned_to_email?: string;
  /** Display name of an external assignee; set only when `assigned_to_user_id` is omitted. */
  assigned_to_name?: string;
  title: string;
  description?: string;
  status: ActionItemStatus;
  is_completed: boolean;
  due_date?: string;
  completed_at?: string;
  has_partner_assignment: boolean;
  partner_context?: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface CreateActionItemRequest {
  meeting_id: string;
  title: string;
  description?: string;
  /** Initial status. `'delegated'` is response-only and rejected by the API. */
  status?: WritableActionItemStatus;
  due_date?: string;
  /** Workspace member to assign. Omit both `assigned_to_user_id` and `assigned_to_email` to assign the authenticated user; sending both returns 400. */
  assigned_to_user_id?: string;
  /** Email of the person to assign. A workspace member's email assigns that member; any other email assigns an external person with status `'delegated'` (unless created `'completed'` or `'cancelled'`). */
  assigned_to_email?: string;
  /** Display name of an external assignee; only valid with `assigned_to_email` (max 255 characters). */
  assigned_to_name?: string;
  partner_context?: Record<string, unknown>;
}

export interface UpdateActionItemRequest {
  title?: string;
  description?: string;
  /** Updated status. `'delegated'` is response-only and rejected by the API; omit `status` to preserve a delegated item's status. */
  status?: WritableActionItemStatus;
  is_completed?: boolean;
  due_date?: string;
  /** Reassigns the item to a workspace member. Omit both `assigned_to_user_id` and `assigned_to_email` to keep the current assignee; sending both, or an empty value, returns 400. */
  assigned_to_user_id?: string;
  /** Reassigns the item by email. A workspace member's email assigns that member; any other email assigns an external person and the item becomes `'delegated'` (`'completed'` and `'cancelled'` items keep their status). */
  assigned_to_email?: string;
  /** Display name of the external assignee. Sent alone it edits the current external assignee's name and `""` clears it; omitted, the stored name is kept. Returns 400 on an item assigned to a workspace member. */
  assigned_to_name?: string;
  partner_context?: Record<string, unknown>;
}

export interface ActionItemListParams {
  limit?: number;
  offset?: number;
  meeting_id?: string;
  is_completed?: boolean;
  has_partner_assignment?: boolean;
  /** Filter action items from this date/time onward (ISO 8601 format) */
  start_date?: string;
  /** Filter action items up to this date/time (ISO 8601 format) */
  end_date?: string;
}

export interface ActionItemListResponse {
  items: ActionItem[];
  total: number;
  limit: number;
  offset: number;
}
