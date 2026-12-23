/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** Bad request error for creating an action item */
export interface ActionItemCreateActionItemError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_request"
   */
  code?:
    | "invalid_request"
    | "invalid_due_date"
    | "validation_error"
    | "invalid_status"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request body"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface ActionItemCreateActionItemRequest {
  /**
   * Email of the person to assign. A workspace member's email assigns that member; any other email assigns an external person and the item is created with status delegated (unless created completed or cancelled)
   * @maxLength 255
   * @example "guest@example.com"
   */
  assigned_to_email?: string;
  /**
   * Display name of an external assignee; only valid with assigned_to_email (max 255 characters)
   * @maxLength 255
   * @example "Guest Person"
   */
  assigned_to_name?: string;
  /**
   * Workspace member to assign. Omit both assigned_to_user_id and assigned_to_email to assign the authenticated user; sending both returns 400
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  assigned_to_user_id?: string;
  /**
   * @minLength 1
   * @maxLength 1000
   * @example "Call or schedule meeting to discuss"
   */
  description?: string;
  /**
   * YYYY-MM-DD format
   * @example "2023-01-08"
   */
  due_date?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174000" */
  meeting_id: string;
  partner_context?: Record<string, unknown>;
  /** @example "needs_review" */
  status?:
    | "needs_review"
    | "accepted"
    | "in_progress"
    | "blocked"
    | "completed"
    | "cancelled";
  /**
   * @minLength 1
   * @maxLength 1000
   * @example "Follow up with client"
   */
  title: string;
}

/** Bad request error for listing action items */
export interface ActionItemGetActionItemsError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_start_date"
   */
  code?: "invalid_start_date" | "invalid_end_date";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid start_date format"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface ActionItemPartnerActionItemResponse {
  /**
   * Email of an external assignee (status delegated); set only when assigned_to_user_id is omitted
   * @example "guest@example.com"
   */
  assigned_to_email?: string;
  /**
   * Display name of an external assignee; set only when assigned_to_user_id is omitted
   * @example "Guest Person"
   */
  assigned_to_name?: string;
  /**
   * ID of the user assigned to this action item
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  assigned_to_user_id?: string;
  /**
   * Timestamp when the action item was completed
   * @example "2023-01-08T18:00:00-07:00"
   */
  completed_at?: string;
  /**
   * Timestamp when the action item was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Detailed description of the action item
   * @example "Follow up with client about proposal"
   */
  description?: string;
  /**
   * Due date in YYYY-MM-DD format
   * @example "2023-01-08"
   */
  due_date?: string;
  /**
   * Whether this action item was assigned via partner automation
   * @example true
   */
  has_partner_assignment?: boolean;
  /**
   * Unique identifier for the action item
   * @example "123e4567-e89b-12d3-a456-426614174001"
   */
  id?: string;
  /**
   * Whether the action item has been completed
   * @example false
   */
  is_completed?: boolean;
  /**
   * ID of the meeting this action item belongs to
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  meeting_id?: string;
  /** Partner-specific context data stored with the action item */
  partner_context?: Record<string, unknown>;
  /**
   * Current status (needs_review, accepted, in_progress, blocked, completed, cancelled, or delegated when assigned to someone outside the workspace)
   * @example "accepted"
   */
  status?: string;
  /**
   * Title of the action item
   * @example "Client follow-up call"
   */
  title?: string;
  /**
   * Timestamp when the action item was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
}

/** Bad request error for updating an action item */
export interface ActionItemUpdateActionItemError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_action_item_id"
   */
  code?:
    | "invalid_action_item_id"
    | "invalid_request"
    | "invalid_due_date"
    | "validation_error"
    | "invalid_status"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid action item ID format"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface ActionItemUpdateActionItemRequest {
  /**
   * Reassigns the item by email. A workspace member's email assigns that member; any other email assigns an external person and the item becomes delegated (completed and cancelled items keep their status)
   * @maxLength 255
   * @example "guest@example.com"
   */
  assigned_to_email?: string;
  /**
   * Display name of the external assignee. Sent alone it edits the current external assignee's name and "" clears it; omitted, the stored name is kept. Returns 400 on an item assigned to a workspace member
   * @maxLength 255
   * @example "Guest Person"
   */
  assigned_to_name?: string;
  /**
   * Reassigns the item to a workspace member. Omit both assigned_to_user_id and assigned_to_email to keep the current assignee; sending both, or an empty value (there is no unassign), returns 400
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  assigned_to_user_id?: string;
  /**
   * @minLength 1
   * @maxLength 1000
   * @example "Updated description"
   */
  description?: string;
  /**
   * YYYY-MM-DD format
   * @example "2023-01-08"
   */
  due_date?: string;
  /** @example true */
  is_completed?: boolean;
  partner_context?: Record<string, unknown>;
  /** @example "needs_review" */
  status?:
    | "needs_review"
    | "accepted"
    | "in_progress"
    | "blocked"
    | "completed"
    | "cancelled";
  /**
   * @minLength 1
   * @maxLength 1000
   * @example "Follow up with client"
   */
  title?: string;
}

export type AddMeetingParticipantData =
  MeetingPartnerMeetingParticipantResponse;

export type AddMeetingParticipantError = ErrorsPartnerErrorResponse;

export interface AddMeetingParticipantParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type AddTemplateNextStepData = any;

export type AddTemplateNextStepError = ErrorsPartnerErrorResponse;

export interface AddTemplateNextStepParams {
  /** Template ID */
  templateId: string;
}

export type AdminCreateToolkitData = ToolkitCreateToolkitResponse;

export type AdminCreateToolkitError = ErrorsPartnerErrorResponse;

export type AdminCreateToolkitVersionData = ToolkitCreateVersionResponse;

export type AdminCreateToolkitVersionError = ErrorsPartnerErrorResponse;

export interface AdminCreateToolkitVersionParams {
  /** Toolkit ID */
  toolkitId: string;
}

export type AdminDeleteToolkitData = any;

export type AdminDeleteToolkitError = ErrorsPartnerErrorResponse;

export interface AdminDeleteToolkitParams {
  /** Toolkit ID */
  toolkitId: string;
}

export type AdminDiscardToolkitVersionData = any;

export type AdminDiscardToolkitVersionError = ErrorsPartnerErrorResponse;

export interface AdminDiscardToolkitVersionParams {
  /** Toolkit ID */
  toolkitId: string;
  /** Version ID */
  versionId: string;
}

export type AdminExportEntitiesData = ToolkitExportResponse;

export type AdminExportEntitiesError = ErrorsPartnerErrorResponse;

export type AdminExportToolkitData = ToolkitExportResponse;

export type AdminExportToolkitError = ErrorsPartnerErrorResponse;

export interface AdminExportToolkitParams {
  /**
   * Toolkit ID
   * @format uuid
   */
  toolkitId: string;
}

export type AdminGetToolkitData = ToolkitToolkitResponse;

export type AdminGetToolkitError = ErrorsPartnerErrorResponse;

export interface AdminGetToolkitParams {
  /** Toolkit ID */
  toolkitId: string;
}

export type AdminGetToolkitVersionData = ToolkitVersionResponse;

export type AdminGetToolkitVersionError = ErrorsPartnerErrorResponse;

export interface AdminGetToolkitVersionParams {
  /** Toolkit ID */
  toolkitId: string;
  /** Version ID */
  versionId: string;
}

export type AdminListToolkitInstallationsData =
  ToolkitListInstallationsResponse;

export type AdminListToolkitInstallationsError = ErrorsPartnerErrorResponse;

export interface AdminListToolkitInstallationsParams {
  /** Maximum number of items to return (default 50, max 100) */
  limit?: number;
  /** Number of items to skip from the beginning (default 0) */
  offset?: number;
  /** Toolkit ID */
  toolkitId: string;
}

export type AdminListToolkitVersionsData = ToolkitVersionResponse[];

export type AdminListToolkitVersionsError = ErrorsPartnerErrorResponse;

export interface AdminListToolkitVersionsParams {
  /** Toolkit ID */
  toolkitId: string;
}

export type AdminListToolkitsData = SharedListResponseToolkitToolkitResponse;

export type AdminListToolkitsError = ErrorsPartnerErrorResponse;

export interface AdminListToolkitsParams {
  /**
   * Limit
   * @default 50
   */
  limit?: number;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
}

export type AdminPublishToolkitVersionData = any;

export type AdminPublishToolkitVersionError =
  | ErrorsPartnerErrorResponse
  | ToolkitManifestContentErrorResponse;

export interface AdminPublishToolkitVersionParams {
  /** Toolkit ID */
  toolkitId: string;
  /** Version ID */
  versionId: string;
}

export type AdminRepublishToolkitVersionData = any;

export type AdminRepublishToolkitVersionError =
  | ErrorsPartnerErrorResponse
  | ToolkitManifestContentErrorResponse;

export interface AdminRepublishToolkitVersionParams {
  /** Toolkit ID */
  toolkitId: string;
  /** Version ID */
  versionId: string;
}

export type AdminUpdateToolkitData = ToolkitToolkitResponse;

export type AdminUpdateToolkitError = ErrorsPartnerErrorResponse;

export interface AdminUpdateToolkitParams {
  /** Toolkit ID */
  toolkitId: string;
}

export type AdminUpdateToolkitVersionData = ToolkitVersionResponse;

export type AdminUpdateToolkitVersionError = ErrorsPartnerErrorResponse;

export interface AdminUpdateToolkitVersionParams {
  /** Toolkit ID */
  toolkitId: string;
  /** Version ID */
  versionId: string;
}

export interface AppManagementSetWebhookFilterRequest {
  /** @minItems 1 */
  events: string[];
  /** @example "include" */
  type: "include" | "exclude";
}

/** Bad request error for updating partner app */
export interface AppManagementUpdateAppError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_request_body"
   */
  code?:
    | "invalid_request"
    | "invalid_request_body"
    | "validation_error"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request body"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface AppManagementUpdateAppRequest {
  /** @example "123e4567-e89b-12d3-a456-426614174001" */
  default_toolkit_id?: string;
  /**
   * @maxLength 1000
   * @example "Updated integration description"
   */
  description?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Updated CRM Integration"
   */
  name?: string;
  /**
   * @minLength 3
   * @maxLength 63
   * @example "acme-crm"
   */
  slug?: string;
  /**
   * @maxLength 2000
   * @example "https://api.example.com/webhook"
   */
  webhook_url?: string;
}

/** Bad request error for updating partner app status */
export interface AppManagementUpdateAppStatusError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_status"
   */
  code?: "invalid_request_body" | "invalid_status" | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid status value"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface AppManagementUpdateAppStatusRequest {
  /** @example "suspended" */
  status: "active" | "suspended" | "inactive";
}

/** Bad request error for updating partner app webhook filters */
export interface AppManagementUpdateWebhookFilterError400 {
  /**
   * Unique identifier for the error type
   * @example "validation_error"
   */
  code?:
    | "invalid_request_body"
    | "validation_error"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "invalid event types: invalid.event"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
  /**
   * Valid event types that can be used in the webhook filter request
   * @example ["meeting.created","action_item.updated"]
   */
  valid_event_types?: string[];
}

export interface AppManagementUpdateWebhookStatusRequest {
  /** @example true */
  enabled: boolean;
  /** @example "abandon" */
  pending_disposition?: "deliver" | "abandon";
}

export type ApplyMeetingTemplateData = MeetingTemplateApplyTemplateResponse;

export type ApplyMeetingTemplateError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export interface ApplyMeetingTemplateParams {
  /**
   * Template ID to apply
   * @format uuid
   */
  id: string;
}

export type AssignBacklogItemData = BacklogItemAssignBacklogItemResponse;

export type AssignBacklogItemError = ErrorsPartnerErrorResponse;

export interface AssignBacklogItemParams {
  /**
   * Backlog item ID
   * @format uuid
   */
  id: string;
}

export interface AttachmentsAttachmentListResponse {
  /** Attachments for the current page, newest first */
  items?: AttachmentsAttachmentResponse[];
  /**
   * Maximum number of items per page
   * @example 25
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of attachments visible to the caller
   * @example 3
   */
  total?: number;
}

export interface AttachmentsAttachmentResponse {
  /**
   * Visibility: just_me (creator only), meeting (meeting participants), workspace (whole workspace)
   * @example "meeting"
   */
  access_level?: "just_me" | "meeting" | "workspace";
  /**
   * Timestamp when the attachment was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * ID of the user who created the attachment
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  created_by_user_id?: string;
  /**
   * URL of the linked resource; present only for link attachments
   * @example "https://drive.google.com/file/d/abc"
   */
  external_content_url?: string;
  /**
   * Original file name of the upload
   * @example "budget-q3.xlsx"
   */
  file_name?: string;
  /**
   * Unique identifier for the attachment
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Attachment kind: file (binary upload) or link (external URL)
   * @example "file"
   */
  kind?: "file" | "link";
  /**
   * ID of the meeting the attachment belongs to
   * @example "123e4567-e89b-12d3-a456-426614174001"
   */
  meeting_id?: string;
  /**
   * MIME type as supplied by the uploading client; arbitrary types are accepted
   * @example "application/vnd.ms-excel"
   */
  mime_type?: string;
  /**
   * Size of the stored file in bytes; zero for link attachments
   * @example 20481
   */
  size_bytes?: number;
  /**
   * Timestamp when the attachment was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
  /**
   * ID of the workspace that owns the attachment
   * @example "123e4567-e89b-12d3-a456-426614174002"
   */
  workspace_id?: string;
}

export type AuthorizeOauthError = ErrorsErrorResponse;

export interface AuthorizeOauthParams {
  /** OAuth client ID */
  client_id: string;
  /** PKCE code challenge */
  code_challenge?: string;
  /** PKCE code challenge method */
  code_challenge_method?: string;
  /** OAuth redirect URI */
  redirect_uri: string;
  /** OAuth response type (code) */
  response_type: string;
  /** OAuth scopes */
  scope?: string;
  /** OAuth state parameter */
  state?: string;
}

export interface AutomationAutomationResponse {
  /** Actions to execute when the automation is triggered */
  actions?: PartnerAutomationAction[];
  /**
   * Timestamp when the automation was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Optional description of what the automation does
   * @example "Sync action items to CRM"
   */
  description?: string;
  /**
   * Unique identifier for the automation
   * @example "123e4567-e89b-12d3-a456-426614174001"
   */
  id?: string;
  /**
   * Name of the automation
   * @example "CRM Integration"
   */
  name?: string;
  /**
   * ID of the partner app that owns this automation
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  partner_app_id?: string;
  /**
   * Current status (active or inactive)
   * @example "active"
   */
  status?: string;
  /**
   * Event type that triggers this automation
   * @example "action_item_created"
   */
  trigger_type?: string;
  /**
   * Timestamp when the automation was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
}

/** Bad request error for creating an automation */
export interface AutomationCreateAutomationError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_request_body"
   */
  code?:
    | "invalid_request_body"
    | "validation_error"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request body"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface AutomationCreateAutomationRequest {
  /** @minItems 1 */
  actions: PartnerAutomationAction[];
  /**
   * @maxLength 1000
   * @example "Sync action items to CRM"
   */
  description?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "CRM Integration"
   */
  name: string;
  trigger_type:
    | "action_item_created"
    | "action_item_updated"
    | "action_item_completed"
    | "meeting_ended"
    | "meeting_summary_ready";
}

/** Bad request error for updating an automation */
export interface AutomationUpdateAutomationError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_automation_id"
   */
  code?:
    | "invalid_automation_id"
    | "invalid_request_body"
    | "validation_error"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid automation ID format"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface AutomationUpdateAutomationRequest {
  /** @minItems 1 */
  actions?: PartnerAutomationAction[];
  /**
   * @maxLength 1000
   * @example "Updated description"
   */
  description?: string;
  is_active?: boolean;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Updated CRM Integration"
   */
  name?: string;
  /** @example "active" */
  status?: "active" | "inactive";
  trigger_type?:
    | "action_item_created"
    | "action_item_updated"
    | "action_item_completed"
    | "meeting_ended"
    | "meeting_summary_ready";
}

export interface BacklogItemAssignBacklogItemRequest {
  /**
   * Meeting to move the backlog item onto
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  meeting_id: string;
}

export interface BacklogItemAssignBacklogItemResponse {
  /**
   * ID of the agenda item created on the destination meeting
   * @example "123e4567-e89b-12d3-a456-426614174006"
   */
  agenda_item_id?: string;
  /**
   * ID of the backlog item that was assigned, now closed
   * @example "123e4567-e89b-12d3-a456-426614174010"
   */
  backlog_item_id?: string;
  /**
   * ID of the destination meeting
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  meeting_id?: string;
}

export interface BacklogItemCreateBacklogItemRequest {
  /**
   * @maxLength 5000
   * @example "Review the Q3 roadmap"
   */
  description?: string;
  /** @example "DISCUSSION" */
  item_type: "DISCUSSION" | "QUESTIONS_TO_ANSWER" | "BREAK" | "ADJOURN";
  /**
   * @maxItems 50
   * @example ["123e4567-e89b-12d3-a456-426614174003"]
   */
  presenters?: string[];
  /**
   * TalkingPoints is markdown. HTML is still accepted and normalised to markdown before storage.
   * @maxLength 10000
   * @example "- Budget
   * - Timeline"
   */
  talking_points?: string;
  /**
   * @min 0
   * @max 1440
   * @example 15
   */
  time_allocation_minutes?: number;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Q3 roadmap review"
   */
  title: string;
}

export interface BacklogItemPartnerBacklogItemResponse {
  /**
   * ID of the agenda item holding this backlog item's content
   * @example "123e4567-e89b-12d3-a456-426614174005"
   */
  agenda_item_id?: string;
  /**
   * Time the item was assigned to a meeting, present only on history entries
   * @example "2023-01-02T00:00:00Z"
   */
  assigned_at?: string;
  /** @example "2023-01-01T00:00:00Z" */
  deferred_at?: string;
  /**
   * ID of the user who placed the item on the backlog
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  deferrer_user_id?: string;
  /**
   * Time the item was removed from the backlog, present only on history entries
   * @example "2023-01-03T00:00:00Z"
   */
  deleted_at?: string;
  /**
   * Detailed description of the backlog item. Empty when the item has no description.
   * @example "Review the Q3 roadmap"
   */
  description?: string;
  /**
   * Agenda item created by the assignment, present only on history entries
   * @example "123e4567-e89b-12d3-a456-426614174006"
   */
  destination_agenda_item_id?: string;
  /**
   * Meeting the item was assigned to, present only on history entries
   * @example "123e4567-e89b-12d3-a456-426614174001"
   */
  destination_meeting_id?: string;
  /**
   * Unique identifier of the backlog item (the deferral ID)
   * @example "123e4567-e89b-12d3-a456-426614174010"
   */
  id?: string;
  /** @example "DISCUSSION" */
  item_type?: "DISCUSSION" | "QUESTIONS_TO_ANSWER" | "BREAK" | "ADJOURN";
  /**
   * ID of the meeting the item was deferred from, absent for items created directly on the backlog
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  origin_meeting_id?: string;
  /**
   * Title of the meeting the item was deferred from, when still available
   * @example "Weekly Team Sync"
   */
  origin_meeting_title?: string;
  /**
   * How the item reached the backlog: MANUAL for items created directly on the backlog, MEETING or SMS for deferred items
   * @example "MANUAL"
   */
  origin_type?: "MANUAL" | "MEETING" | "SMS";
  /**
   * IDs of the users presenting this backlog item
   * @example ["123e4567-e89b-12d3-a456-426614174003"]
   */
  presenters?: string[];
  /**
   * Private talking points of the authenticated user on this backlog item, as markdown. Only returned when the user has talking points. Notes last saved before the markdown migration may still be returned as HTML until they are re-saved.
   * @example "- Budget
   * - Timeline"
   */
  talking_points?: string;
  /** @example 15 */
  time_allocation_minutes?: number;
  /** @example "Q3 roadmap review" */
  title?: string;
}

export interface BacklogItemUpdateBacklogItemRequest {
  /**
   * @maxLength 5000
   * @example "Review the roadmap"
   */
  description?: string;
  /** @example "DISCUSSION" */
  item_type?: "DISCUSSION" | "QUESTIONS_TO_ANSWER" | "BREAK" | "ADJOURN";
  /**
   * @maxItems 50
   * @example ["123e4567-e89b-12d3-a456-426614174003"]
   */
  presenters?: string[];
  /**
   * TalkingPoints is markdown. HTML is still accepted and normalised to markdown before storage.
   * @maxLength 10000
   * @example "- Budget
   * - Timeline"
   */
  talking_points?: string;
  /**
   * @min 0
   * @max 1440
   * @example 20
   */
  time_allocation_minutes?: number;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Q3 roadmap review"
   */
  title?: string;
}

/** Bad request error for creating a meeting from a calendar event */
export interface CalendarCreateMeetingFromCalendarEventError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_calendar_event_id"
   */
  code?:
    | "invalid_calendar_event_id"
    | "invalid_request"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid calendar event ID format"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

/** Bad request error for listing calendar events */
export interface CalendarGetCalendarEventsError400 {
  /**
   * Error code identifying the specific type of error
   * @example "invalid_start_date"
   */
  code?:
    | "invalid_query_parameters"
    | "missing_start_date"
    | "missing_end_date"
    | "invalid_start_date"
    | "invalid_end_date";
  /**
   * Human-readable error message
   * @example "Invalid start_date format"
   */
  error?: string;
  /**
   * Request identifier for tracing
   * @example "abc123xyz"
   */
  request_id?: string;
}

/** Bad request error for linking a calendar event to a meeting */
export interface CalendarLinkCalendarEventError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_meeting_id"
   */
  code?:
    | "invalid_meeting_id"
    | "invalid_request_body"
    | "calendar_event_already_linked"
    | "meeting_already_linked"
    | "calendar_workspace_mismatch"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid meeting ID format"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface CalendarLinkCalendarEventResponse {
  /**
   * Human-readable message describing the result
   * @example "Meeting linked to calendar event successfully"
   */
  message?: string;
  /**
   * Whether the operation was successful
   * @example true
   */
  success?: boolean;
}

export interface CalendarPartnerCalendarEventAttendee {
  /**
   * Email address of the attendee
   * @example "john.doe@example.com"
   */
  email?: string;
  /**
   * Display name of the attendee
   * @example "John Doe"
   */
  name?: string;
  /**
   * RSVP status (accepted, declined, tentative, needs_action)
   * @example "accepted"
   */
  status?: string;
  /**
   * Attendee type (required, optional, resource)
   * @example "required"
   */
  type?: string;
}

export interface CalendarPartnerCalendarEventResponse {
  /** List of attendees for the calendar event */
  attendees?: CalendarPartnerCalendarEventAttendee[];
  /**
   * Description or body of the calendar event
   * @example "Discuss project updates"
   */
  description?: string;
  /**
   * End time of the event in RFC3339 format
   * @example "2023-01-01T11:00:00-07:00"
   */
  end_time?: string;
  /**
   * Unique identifier for the calendar event
   * @example "123e4567-e89b-12d3-a456-426614174006"
   */
  id?: string;
  /**
   * IDs of all linked Contio meetings, sorted by creation date (oldest first)
   * @example ["[\"123e4567-e89b-12d3-a456-426614174000\"]"]
   */
  linked_meetings?: string[];
  /**
   * Location of the event (physical or virtual)
   * @example "Conference Room A"
   */
  location?: string;
  /**
   * Deprecated: Use linked_meetings instead. ID of the first (oldest) linked Contio meeting.
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  meeting_id?: string;
  /** Organizer of the calendar event */
  organizer?: CalendarPartnerCalendarEventAttendee;
  /**
   * Start time of the event in RFC3339 format
   * @example "2023-01-01T10:00:00-07:00"
   */
  start_time?: string;
  /**
   * Title of the calendar event
   * @example "Weekly Team Sync"
   */
  title?: string;
}

export interface CalendarPartnerCreateMeetingFromCalendarEventResponse {
  /**
   * Whether a new meeting was created (false if existing meeting was returned)
   * @example true
   */
  created?: boolean;
  /** The created or existing meeting */
  meeting?: SharedPartnerMeetingResponse;
  /**
   * Human-readable message describing the result
   * @example "Meeting created successfully from calendar event"
   */
  message?: string;
}

export interface CalendarPartnerLinkCalendarEventRequest {
  /**
   * @maxLength 255
   * @example "123e4567-e89b-12d3-a456-426614174006"
   */
  calendar_event_id: string;
}

export interface CanvasCanvasContentResponse {
  /**
   * Canvas body as Markdown
   * @example "# Q3 planning
   *
   * - Hiring"
   */
  content?: string;
  /**
   * Strong ETag of the body. Echo it in If-Match on PUT /content; also sent as the ETag response header.
   * @example ""9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08""
   */
  etag?: string;
  /**
   * Unique identifier of the canvas
   * @example "019abc12-def3-7000-8000-000000000010"
   */
  id?: string;
}

export interface CanvasCanvasResponse {
  /**
   * Markdown body; the same body /content returns. Read /content for its ETag.
   * @example "# Q3 planning
   *
   * - Hiring"
   */
  content?: string;
  /**
   * ID of the user whose edit last wrote the body, if known
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  content_last_edited_by?: string;
  /**
   * Number of times the body has been written. Not a concurrency token; use the ETag from /content.
   * @example 3
   */
  content_version?: number;
  /** @example "2026-01-01T00:00:00Z" */
  created_at?: string;
  /**
   * ID of the user who created the canvas
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  created_by_user_id?: string;
  /**
   * Unique identifier of the canvas
   * @example "019abc12-def3-7000-8000-000000000010"
   */
  id?: string;
  /**
   * ID of the user who owns the canvas
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  owned_by_user_id?: string;
  /**
   * Caller's effective role on the canvas: EDITOR or VIEWER
   * @example "EDITOR"
   */
  role?: "EDITOR" | "VIEWER";
  /**
   * Template the canvas was created from or last had applied, if any
   * @example "019abc12-def3-7000-8000-000000000020"
   */
  template_id?: string;
  /** @example "Q3 planning" */
  title?: string;
  /** @example "2026-01-02T00:00:00Z" */
  updated_at?: string;
  /**
   * Access granted to every workspace member who is not an explicit collaborator: VIEWER or NOACCESS
   * @example "NOACCESS"
   */
  workspace_canvas_role?: "VIEWER" | "NOACCESS";
  /** @example "019abc12-def3-7000-8000-000000000001" */
  workspace_id?: string;
}

export interface CanvasCanvasSummaryResponse {
  /**
   * Caller's access to the canvas: editor (owner or EDITOR collaborator) or viewer
   * @example "editor"
   */
  access_level?: "editor" | "viewer";
  /** @example "2026-01-01T00:00:00Z" */
  created_at?: string;
  /**
   * Unique identifier of the canvas
   * @example "019abc12-def3-7000-8000-000000000010"
   */
  id?: string;
  /**
   * Whether the authenticated user owns the canvas
   * @example true
   */
  is_owner?: boolean;
  /**
   * Snippet of the body around the search match; only present when q was supplied and the body matched
   * @example "...the <b>roadmap</b> for Q3..."
   */
  match_context?: string;
  /**
   * ID of the user who owns the canvas
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  owned_by_user_id?: string;
  /** @example "Q3 planning" */
  title?: string;
  /** @example "2026-01-02T00:00:00Z" */
  updated_at?: string;
}

export interface CanvasCreateCanvasRequest {
  /**
   * Initial body in Markdown.
   * @maxLength 1000000
   * @example "# Q3 planning"
   */
  content?: string;
  /**
   * Canvas title (1-255 characters)
   * @minLength 1
   * @maxLength 255
   * @example "Q3 planning"
   */
  title: string;
  /**
   * Access for workspace members who are not explicit collaborators: VIEWER or NOACCESS (default NOACCESS)
   * @example "NOACCESS"
   */
  workspace_canvas_role?: "VIEWER" | "NOACCESS";
}

export interface CanvasCreateCanvasResponse {
  /**
   * Markdown body; the same body /content returns. Read /content for its ETag.
   * @example "# Q3 planning
   *
   * - Hiring"
   */
  content?: string;
  /**
   * ID of the user whose edit last wrote the body, if known
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  content_last_edited_by?: string;
  /**
   * Number of times the body has been written. Not a concurrency token; use the ETag from /content.
   * @example 3
   */
  content_version?: number;
  /** @example "2026-01-01T00:00:00Z" */
  created_at?: string;
  /**
   * ID of the user who created the canvas
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  created_by_user_id?: string;
  /**
   * Strong ETag of the initial body; also sent as the ETag response header
   * @example ""9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08""
   */
  etag?: string;
  /**
   * Unique identifier of the canvas
   * @example "019abc12-def3-7000-8000-000000000010"
   */
  id?: string;
  /**
   * ID of the user who owns the canvas
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  owned_by_user_id?: string;
  /**
   * Caller's effective role on the canvas: EDITOR or VIEWER
   * @example "EDITOR"
   */
  role?: "EDITOR" | "VIEWER";
  /**
   * Template the canvas was created from or last had applied, if any
   * @example "019abc12-def3-7000-8000-000000000020"
   */
  template_id?: string;
  /** @example "Q3 planning" */
  title?: string;
  /** @example "2026-01-02T00:00:00Z" */
  updated_at?: string;
  /**
   * Access granted to every workspace member who is not an explicit collaborator: VIEWER or NOACCESS
   * @example "NOACCESS"
   */
  workspace_canvas_role?: "VIEWER" | "NOACCESS";
  /** @example "019abc12-def3-7000-8000-000000000001" */
  workspace_id?: string;
}

export interface CanvasReplaceCanvasContentRequest {
  /**
   * Full replacement body in Markdown. Must not be empty; use DELETE to remove a canvas.
   * @maxLength 1000000
   * @example "# Q3 planning
   *
   * - Hiring
   * - Budget"
   */
  content: string;
}

export interface CanvasReplaceCanvasContentResponse {
  /**
   * Markdown body; the same body /content returns. Read /content for its ETag.
   * @example "# Q3 planning
   *
   * - Hiring"
   */
  content?: string;
  /**
   * ID of the user whose edit last wrote the body, if known
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  content_last_edited_by?: string;
  /**
   * Number of times the body has been written. Not a concurrency token; use the ETag from /content.
   * @example 3
   */
  content_version?: number;
  /** @example "2026-01-01T00:00:00Z" */
  created_at?: string;
  /**
   * ID of the user who created the canvas
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  created_by_user_id?: string;
  /**
   * Strong ETag of the body as now stored, for the next PUT; also sent as the ETag response header
   * @example ""9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08""
   */
  etag?: string;
  /**
   * Unique identifier of the canvas
   * @example "019abc12-def3-7000-8000-000000000010"
   */
  id?: string;
  /**
   * ID of the user who owns the canvas
   * @example "019abc12-def3-7000-8000-000000000003"
   */
  owned_by_user_id?: string;
  /**
   * Caller's effective role on the canvas: EDITOR or VIEWER
   * @example "EDITOR"
   */
  role?: "EDITOR" | "VIEWER";
  /**
   * Template the canvas was created from or last had applied, if any
   * @example "019abc12-def3-7000-8000-000000000020"
   */
  template_id?: string;
  /** @example "Q3 planning" */
  title?: string;
  /** @example "2026-01-02T00:00:00Z" */
  updated_at?: string;
  /**
   * Access granted to every workspace member who is not an explicit collaborator: VIEWER or NOACCESS
   * @example "NOACCESS"
   */
  workspace_canvas_role?: "VIEWER" | "NOACCESS";
  /** @example "019abc12-def3-7000-8000-000000000001" */
  workspace_id?: string;
}

export interface CanvasUpdateCanvasRequest {
  /**
   * New title (1-255 characters)
   * @minLength 1
   * @maxLength 255
   * @example "Q3 planning (final)"
   */
  title?: string;
  /**
   * Access for workspace members who are not explicit collaborators: VIEWER or NOACCESS
   * @example "VIEWER"
   */
  workspace_canvas_role?: "VIEWER" | "NOACCESS";
}

export type CheckIdpDomainVerificationData = IdpDomainVerificationResponse;

export type CheckIdpDomainVerificationError =
  | IdpDomainVerificationError400
  | ErrorsPartnerErrorResponse;

export interface CheckIdpDomainVerificationParams {
  /** Exact domain (e.g. acme.com) */
  domain: string;
}

export type CheckOauthConsentData = OauthOAuthConsentCheckResponse;

export type CheckOauthConsentError =
  | ErrorsErrorResponse
  | ErrorsPartnerErrorResponse;

export type CompleteOauthAuthorizationData = OauthOAuthConsentResponse;

export type CompleteOauthAuthorizationError =
  | ErrorsPartnerErrorResponse
  | Record<string, unknown>;

export interface ConnectionUserConnectionResponse {
  /**
   * Timestamp when the connection was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * When the partner feature was activated for this user
   * @example "2023-01-01T00:00:00Z"
   */
  feature_activated_at?: string;
  /**
   * Unique identifier for the user connection
   * @example "123e4567-e89b-12d3-a456-426614174002"
   */
  id?: string;
  /**
   * When the user last used the partner integration
   * @example "2023-01-15T10:30:00Z"
   */
  last_used_at?: string;
  /**
   * Expiration time of the OAuth token
   * @example "2023-12-31T23:59:59Z"
   */
  oauth_expires_at?: string;
  /**
   * OAuth scopes granted by the user
   * @example ["['openid'"," 'profile'"," 'meetings:read']"]
   */
  oauth_scopes?: string[];
  /**
   * Current status of the connection (active, inactive, revoked)
   * @example "active"
   */
  status?: string;
  /**
   * Timestamp when the connection was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
  /**
   * Email address of the connected user
   * @example "john.doe@example.com"
   */
  user_email?: string;
  /**
   * ID of the connected user
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  user_id?: string;
  /**
   * Display name of the connected user
   * @example "John Doe"
   */
  user_name?: string;
}

export interface ContextMeetingContextListResponse {
  items?: ContextMeetingContextResponse[];
  limit?: number;
  offset?: number;
  total?: number;
}

export interface ContextMeetingContextResponse {
  context_type?: string;
  created_at?: string;
  created_by_user_id?: string;
  deleted_at?: string;
  file_status?: string;
  id?: string;
  meeting_id?: string;
  model_id?: string;
  /** PartnerAppID is a deprecated alias of SourceID retained for backward compatibility. */
  partner_app_id?: string;
  platform_name?: string;
  source_format?: string;
  /** SourceID identifies the uploading source; omitted for first-party user uploads. */
  source_id?: string;
  /** SourceName is the display name of the uploading source, when resolvable. */
  source_name?: string;
  title?: string;
  updated_at?: string;
  workspace_id?: string;
}

export type CreateActionItemData = ActionItemPartnerActionItemResponse;

export type CreateActionItemError =
  | ActionItemCreateActionItemError400
  | ErrorsPartnerErrorResponse;

export type CreateAutomationData = AutomationAutomationResponse;

export type CreateAutomationError =
  | AutomationCreateAutomationError400
  | ErrorsPartnerErrorResponse;

export type CreateBacklogItemData = BacklogItemPartnerBacklogItemResponse;

export type CreateBacklogItemError = ErrorsPartnerErrorResponse;

export type CreateCalendarEventMeetingData =
  CalendarPartnerCreateMeetingFromCalendarEventResponse;

export type CreateCalendarEventMeetingError =
  | CalendarCreateMeetingFromCalendarEventError400
  | ErrorsPartnerErrorResponse;

export interface CreateCalendarEventMeetingParams {
  /**
   * Calendar Event ID
   * @example ""123e4567-e89b-12d3-a456-426614174006""
   */
  calendarEventId: string;
}

export type CreateCanvasData = CanvasCreateCanvasResponse;

export type CreateCanvasError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export type CreateIdpConfigData = IdpIdPConfigResponse;

export type CreateIdpConfigError =
  | IdpCreateIdPConfigError400
  | ErrorsPartnerErrorResponse;

export type CreateMeetingAgendaItemData = MeetingPartnerAgendaItemResponse;

export type CreateMeetingAgendaItemError = ErrorsPartnerErrorResponse;

export interface CreateMeetingAgendaItemParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type CreateMeetingAttachmentData = AttachmentsAttachmentResponse;

export type CreateMeetingAttachmentError = ErrorsPartnerErrorResponse;

export interface CreateMeetingAttachmentParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export interface CreateMeetingAttachmentPayload {
  /**
   * Who may see the attachment
   * @default "just_me"
   */
  access_level?: "just_me" | "meeting" | "workspace";
  /** File to attach (any MIME type, up to 50MB) */
  file: File;
  /**
   * Attachment kind. Only file is currently creatable
   * @default "file"
   */
  kind?: "file";
}

export type CreateMeetingData = SharedPartnerMeetingResponse;

export type CreateMeetingError =
  | MeetingCreateMeetingError400
  | ErrorsPartnerErrorResponse;

export type CreateSessionData = SessionCreateSessionResponse;

export type CreateSessionError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export type CreateTemplateData = TemplateTemplateResponse;

export type CreateTemplateError = ErrorsPartnerErrorResponse;

export interface CredentialCredentialHistoryEvent {
  /**
   * Action performed (rotated, accessed, rollback, disabled, enabled, viewed, tested)
   * @example "rotated"
   */
  action?: string;
  /**
   * When the event occurred
   * @example "2024-01-15T10:30:00Z"
   */
  created_at?: string;
  /**
   * Type of credential (api_key, webhook_secret, client_secret)
   * @example "api_key"
   */
  credential_type?: string;
  /**
   * Unique identifier for the audit event
   * @example "evt_abc123"
   */
  id?: string;
  /**
   * Who initiated the action (partner, internal, system)
   * @example "partner"
   */
  initiated_by?: string;
  /**
   * IP address of the request that triggered the event
   * @example "192.168.1.1"
   */
  ip_address?: string;
  /** Additional metadata about the event */
  metadata?: Record<string, unknown>;
  /**
   * Partner app that owns the credential
   * @example "01234567-89ab-cdef-0123-456789abcdef"
   */
  partner_app_id?: string;
  /**
   * Reason for the credential action
   * @example "Scheduled rotation"
   */
  reason?: string;
  /**
   * User agent of the request that triggered the event
   * @example "Mozilla/5.0"
   */
  user_agent?: string;
}

export interface CredentialCredentialHistoryPagination {
  /**
   * Number of events returned in this response
   * @example 5
   */
  count?: number;
  /**
   * Maximum number of events requested
   * @example 20
   */
  limit?: number;
  /**
   * Number of events skipped
   * @example 0
   */
  offset?: number;
}

export interface CredentialCredentialHistoryResponse {
  /** List of credential audit events */
  events?: CredentialCredentialHistoryEvent[];
  /** Pagination metadata */
  pagination?: CredentialCredentialHistoryPagination;
}

export interface CredentialCredentialRollbackRequest {
  /** @example "Detected issues" */
  reason?: string;
  /** @example "rollback_token_xyz..." */
  rollback_token: string;
}

export interface CredentialCredentialRotationRequest {
  /** @example "confirm-rotation-12345" */
  confirmation_token: string;
  /** @example 48 */
  grace_period_hours?: number;
  /** @example "Scheduled rotation" */
  reason?: string;
}

export interface CredentialCredentialRotationResponse {
  /**
   * Type of credential that was rotated (api_key or client_secret)
   * @example "api_key"
   */
  credential_type?: string;
  /**
   * When the grace period ends and old credential stops working
   * @example "2024-01-15T10:30:00Z"
   */
  grace_period_ends_at?: string;
  /**
   * The newly generated credential value (only shown once)
   * @example "pk_live_abc123..."
   */
  new_credential?: string;
  /**
   * When the rollback token expires
   * @example "2024-01-14T10:30:00Z"
   */
  rollback_expires_at?: string;
  /**
   * Token to use if you need to rollback to the previous credential
   * @example "rollback_token_xyz..."
   */
  rollback_token?: string;
}

export interface CredentialCredentialStatusResponse {
  /**
   * Age of the credential in days
   * @example 5
   */
  age_days?: number;
  /**
   * When the credential was created
   * @example "2024-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Type of credential (api_key or client_secret)
   * @example "api_key"
   */
  credential_type?: string;
  /**
   * When the grace period ends (if in pending_rotation status)
   * @example "2024-01-12T10:30:00Z"
   */
  grace_period_ends_at?: string;
  /**
   * When the credential was last rotated
   * @example "2024-01-10T10:30:00Z"
   */
  last_rotated_at?: string;
  /**
   * When the credential was last used for authentication
   * @example "2024-01-20T10:30:00Z"
   */
  last_used_at?: string;
  /**
   * Recommended action (ok, rotate_soon, rotate_now)
   * @example "ok"
   */
  recommended_action?: string;
  /**
   * Current status (active, pending_rotation, expired)
   * @example "active"
   */
  status?: string;
}

/** Bad request error for rotating API key */
export interface CredentialRotateAPIKeyError400 {
  /**
   * Unique identifier for the error type
   * @example "bad_request"
   */
  code?: "bad_request" | "rate_limit_exceeded" | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

/** Bad request error for rotating client secret */
export interface CredentialRotateClientSecretError400 {
  /**
   * Unique identifier for the error type
   * @example "bad_request"
   */
  code?: "bad_request" | "rate_limit_exceeded" | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

/** Bad request error for rotating webhook secret */
export interface CredentialRotateWebhookSecretError400 {
  /**
   * Unique identifier for the error type
   * @example "bad_request"
   */
  code?: "bad_request" | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export type DeleteActionItemData = any;

export type DeleteActionItemError = ErrorsPartnerErrorResponse;

export interface DeleteActionItemParams {
  /** Action Item ID */
  id: string;
}

export type DeleteAutomationData = any;

export type DeleteAutomationError = ErrorsPartnerErrorResponse;

export interface DeleteAutomationParams {
  /** Automation ID */
  automationId: string;
}

export type DeleteBacklogItemData = any;

export type DeleteBacklogItemError = ErrorsPartnerErrorResponse;

export interface DeleteBacklogItemParams {
  /**
   * Backlog item ID
   * @format uuid
   */
  id: string;
}

export type DeleteCanvasData = any;

export type DeleteCanvasError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export interface DeleteCanvasParams {
  /**
   * Canvas ID
   * @format uuid
   */
  id: string;
}

export type DeleteIdpConfigData = any;

export type DeleteIdpConfigError = ErrorsPartnerErrorResponse;

export type DeleteMeetingAgendaItemData = any;

export type DeleteMeetingAgendaItemError = ErrorsPartnerErrorResponse;

export interface DeleteMeetingAgendaItemParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
  /**
   * Agenda Item ID
   * @format uuid
   */
  itemId: string;
}

export type DeleteMeetingAttachmentData = any;

export type DeleteMeetingAttachmentError = ErrorsPartnerErrorResponse;

export interface DeleteMeetingAttachmentParams {
  /**
   * Attachment ID
   * @format uuid
   */
  attachmentId: string;
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type DeleteMeetingContextData = any;

export type DeleteMeetingContextError = ErrorsPartnerErrorResponse;

export interface DeleteMeetingContextParams {
  /**
   * Context ID
   * @format uuid
   */
  contextId: string;
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type DeleteTemplateData = any;

export type DeleteTemplateError = ErrorsPartnerErrorResponse;

export interface DeleteTemplateParams {
  /** Template ID */
  templateId: string;
}

export type DeleteWebhookFilterData = SharedPartnerAppResponse;

export type DeleteWebhookFilterError = ErrorsPartnerErrorResponse;

/** @format binary */
export type DownloadMeetingAttachmentData = File;

export type DownloadMeetingAttachmentError = ErrorsPartnerErrorResponse;

export interface DownloadMeetingAttachmentParams {
  /**
   * Attachment ID
   * @format uuid
   */
  attachmentId: string;
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

/** @format binary */
export type DownloadMeetingContextContentData = File;

export type DownloadMeetingContextContentError = ErrorsPartnerErrorResponse;

export interface DownloadMeetingContextContentParams {
  /**
   * Context ID
   * @format uuid
   */
  contextId: string;
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

/** Standard error response format used across all API endpoints. All error responses follow this consistent structure for predictable error handling. */
export interface ErrorsErrorResponse {
  /**
   * Unique identifier for the error type, useful for programmatic error handling
   * @example "not_found"
   */
  code?:
    | "not_found"
    | "note_not_found"
    | "bad_request"
    | "validation_error"
    | "next_step_prompt_rejected"
    | "next_step_no_meeting_content"
    | "unauthorized"
    | "forbidden"
    | "conflict"
    | "content_conflict"
    | "work_item_open"
    | "case_run_active"
    | "model_role_not_allowed"
    | "range_too_large"
    | "case_context_link_not_canvas"
    | "case_context_link_not_case_file"
    | "case_owner_not_removable"
    | "case_request_evidence_invalid"
    | "case_request_not_routable"
    | "case_role_requires_editor"
    | "case_role_requires_membership"
    | "case_role_unknown"
    | "case_route_recipient_is_caller"
    | "case_route_recipient_is_originator"
    | "case_route_recipient_no_access"
    | "case_terminal"
    | "case_email_attachment_unavailable"
    | "case_thread_read_only"
    | "case_thread_unavailable"
    | "case_user_not_workspace_member"
    | "confirmation_required"
    | "no_mailbox_connection"
    | "no_document_connection"
    | "case_context_source_unavailable"
    | "idempotency_key_mismatch"
    | "idempotency_in_flight"
    | "idempotency_key_invalid"
    | "meeting_not_mutable"
    | "meeting_is_template"
    | "canvas_is_template"
    | "selection_mismatch"
    | "location_not_supported"
    | "resource_already_exists"
    | "too_many_requests"
    | "rate_limit_exceeded"
    | "internal_server_error"
    | "toolkit_slug_collision"
    | "manifest_validation_failed"
    | "toolkit_requires_annual"
    | "product_has_no_purchasable_plans"
    | "client_refresh_required"
    | "case_workflow_not_ga"
    | "case_workflow_requires_start"
    | "workflow_not_offered"
    | "invalid_item_ref"
    | "worker_paused"
    | "item_in_progress"
    | "item_not_assigned_to_you"
    | "no_salesforce_connection"
    | "worker_start_disabled"
    | "service_unavailable"
    | "case_publications_disabled"
    | "publications_unavailable"
    | "web_artifact_rejected"
    | "web_artifact_not_found"
    | "companion_pdf_missing"
    | "personal_data_check_blocked"
    | "preview_required"
    | "invalid_expiry"
    | "publication_candidate_expired"
    | "publication_capacity_reached"
    | "named_contact_exists"
    | "named_contact_capacity_reached"
    | "card_not_yours"
    | "card_not_found"
    | "request_pending"
    | "user_in_control"
    | "browser_stopped"
    | "card_owned"
    | "card_open_elsewhere"
    | "card_busy"
    | "card_changed"
    | "control_conflict"
    | "card_ended"
    | "card_expired"
    | "use_saved_login"
    | "off_card_domain"
    | "signing_in"
    | "too_many_redirect_domains"
    | "browser_unavailable"
    | "site_blocked";
  /**
   * User who wrote the current version: null when the row records no
   * editor, omitted unless current_updated_at is present.
   */
  current_last_edited_by?: string | null;
  /**
   * Channel the current version was written through: browser (web or
   * desktop client), mcp (an agent, acting for current_last_edited_by) or
   * api (an external API caller). Omitted when the head records none.
   * @example "mcp"
   */
  current_last_edited_via?: "browser" | "mcp" | "api";
  /**
   * When the current version was written; accompanies a content_conflict
   * whose head could be read.
   */
  current_updated_at?: string;
  /** Current version of content when a guarded write conflicts */
  current_version?: number;
  /** Bulk-write item that aborted the request */
  item_id?: string;
  /**
   * User-friendly description of what went wrong
   * @example "The requested resource could not be found"
   */
  message?: string;
  /**
   * Lowest accepted client build; set only with code "client_refresh_required"
   * @example "v1.87.0"
   */
  min_client_build?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
  status?: string;
  /**
   * Surface / Status describe a lifecycle-gate rejection: they accompany
   * code "meeting_not_mutable" (spec §4.3 / §5.2 envelope) and are omitted
   * for every other error code.
   */
  surface?: string;
}

/** Error response for workspace conflict (409). Includes the user's current workspace_id. */
export interface ErrorsPartnerConflictErrorResponse {
  /**
   * Unique identifier for the error type, useful for programmatic error handling
   * @example "workspace_conflict"
   */
  code?: string;
  /**
   * User-friendly description of what went wrong
   * @example "User already belongs to a different workspace"
   */
  error?: string;
  /**
   * Deprecated: Use 'error' field instead. Will be removed in v2.0
   * @example "User already belongs to a different workspace"
   */
  message?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
  /**
   * The workspace ID the user currently belongs to
   * @example "550e8400-e29b-41d4-a716-446655440000"
   */
  workspace_id?: string;
}

/** Standard error response format used across Contio's versioned public API endpoints. This shape is shared by the Partner API and the first-party /v1 User/Workspace API for consistency. DEPRECATION NOTICE (v2.0): The 'message' field will be removed in the next major release. Clients should migrate to using the 'error' field instead. */
export interface ErrorsPartnerErrorResponse {
  /**
   * Unique identifier for the error type, useful for programmatic error handling
   * @example "invalid_request"
   */
  code?: string;
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request"
   */
  error?: string;
  /**
   * Deprecated: Use 'error' field instead. Will be removed in v2.0
   * @example "Invalid request"
   */
  message?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export type ExchangeOauthTokenData = OauthTokenResponse;

export type ExchangeOauthTokenError = ErrorsErrorResponse;

export interface ExchangeOauthTokenPayload {
  /** OAuth client ID */
  client_id: string;
  /** OAuth client secret */
  client_secret?: string;
  /** Authorization code */
  code: string;
  /** PKCE code verifier */
  code_verifier?: string;
  /** OAuth grant type (authorization_code) */
  grant_type: string;
  /** OAuth redirect URI */
  redirect_uri: string;
}

export type ExecuteMeetingNextStepData = SharedExecuteNextStepResponse;

export type ExecuteMeetingNextStepError = ErrorsPartnerErrorResponse;

export interface ExecuteMeetingNextStepParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
  /**
   * Next Step ID
   * @format uuid
   */
  nextStepId: string;
}

export type ExportMeetingTranscriptData = string;

export type ExportMeetingTranscriptError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export interface ExportMeetingTranscriptParams {
  /** Output format (default: srt) */
  format?: "srt";
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export interface GatingFeatureNotAvailableResponse {
  code?: string;
  current_plan?: string;
  feature?: string;
  message?: string;
  required_plan?: string;
}

export type GetActionItemData = ActionItemPartnerActionItemResponse;

export type GetActionItemError = ErrorsPartnerErrorResponse;

export interface GetActionItemParams {
  /** Action Item ID */
  id: string;
}

export type GetAppData = SharedPartnerAppResponse;

export type GetAppError = ErrorsPartnerErrorResponse;

export type GetAudioTranscriptImportData =
  AudioTranscriptImportStatusResponse;

export type GetAudioTranscriptImportError = ErrorsPartnerErrorResponse;

export interface GetAudioTranscriptImportParams {
  /**
   * Audio import job ID
   * @format uuid
   */
  jobId: string;
}

export type GetAutomationData = AutomationAutomationResponse;

export type GetAutomationError = ErrorsPartnerErrorResponse;

export interface GetAutomationParams {
  /** Automation ID */
  automationId: string;
}

export type GetBacklogItemData = BacklogItemPartnerBacklogItemResponse;

export type GetBacklogItemError = ErrorsPartnerErrorResponse;

export interface GetBacklogItemParams {
  /**
   * Backlog item ID
   * @format uuid
   */
  id: string;
}

export type GetCalendarEventData = CalendarPartnerCalendarEventResponse;

export type GetCalendarEventError = ErrorsPartnerErrorResponse;

export interface GetCalendarEventParams {
  /**
   * Calendar Event ID
   * @example ""123e4567-e89b-12d3-a456-426614174006""
   */
  calendarEventId: string;
}

export type GetCanvasContentData = CanvasCanvasContentResponse;

export type GetCanvasContentError = ErrorsPartnerErrorResponse;

export interface GetCanvasContentParams {
  /**
   * Canvas ID
   * @format uuid
   */
  id: string;
}

export type GetCanvasData = CanvasCanvasResponse;

export type GetCanvasError = ErrorsPartnerErrorResponse;

export interface GetCanvasParams {
  /**
   * Canvas ID
   * @format uuid
   */
  id: string;
}

export type GetConnectionData = ConnectionUserConnectionResponse;

export type GetConnectionError = ErrorsPartnerErrorResponse;

export interface GetConnectionParams {
  /** Connection ID */
  connectionId: string;
}

export type GetCredentialStatusData = Record<
  string,
  CredentialCredentialStatusResponse
>;

export type GetCredentialStatusError = ErrorsPartnerErrorResponse;

export type GetIdpConfigData = IdpIdPConfigResponse;

export type GetIdpConfigError = ErrorsPartnerErrorResponse;

export type GetIdpDomainVerificationData = IdpDomainVerificationResponse;

export type GetIdpDomainVerificationError =
  | IdpDomainVerificationError400
  | ErrorsPartnerErrorResponse;

export interface GetIdpDomainVerificationParams {
  /** Exact domain (e.g. acme.com) */
  domain: string;
}

export type GetMeetingAttachmentData = AttachmentsAttachmentResponse;

export type GetMeetingAttachmentError = ErrorsPartnerErrorResponse;

export interface GetMeetingAttachmentParams {
  /**
   * Attachment ID
   * @format uuid
   */
  attachmentId: string;
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type GetMeetingContextData = ContextMeetingContextResponse;

export type GetMeetingContextError = ErrorsPartnerErrorResponse;

export interface GetMeetingContextParams {
  /**
   * Context ID
   * @format uuid
   */
  contextId: string;
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type GetMeetingData = SharedPartnerMeetingResponse;

export type GetMeetingError = ErrorsPartnerErrorResponse;

export interface GetMeetingParams {
  /** Meeting ID */
  id: string;
}

export type GetMeetingTemplateData =
  MeetingTemplatePartnerMeetingTemplateDetailResponse;

export type GetMeetingTemplateError = ErrorsPartnerErrorResponse;

export interface GetMeetingTemplateParams {
  /**
   * Meeting template ID
   * @format uuid
   */
  id: string;
}

export type GetNextStepResultData = NextStepResultNextStepResultResponse;

export type GetNextStepResultError = ErrorsPartnerErrorResponse;

export interface GetNextStepResultParams {
  /**
   * Result ID
   * @format uuid
   */
  resultId: string;
}

export type GetOauthHealthData = OauthHealthResponse;

export type GetOauthHealthError = ErrorsErrorResponse;

export type GetOauthJwksData = OauthJWKSResponse;

export type GetOauthJwksError = ErrorsErrorResponse;

export type GetOauthUserInfoData = OauthUserInfo;

export type GetOauthUserInfoError = ErrorsErrorResponse;

export type GetOpenidConfigurationData = OauthDiscoveryDocument;

export type GetOpenidConfigurationError = ErrorsErrorResponse;

export type GetProfileData = ProfileUserProfileResponse;

export type GetProfileError = ErrorsPartnerErrorResponse;

export type GetPublicPartnerInfoData = OauthPartnerInfoResponse;

export type GetPublicPartnerInfoError = ErrorsErrorResponse;

export interface GetPublicPartnerInfoParams {
  /** Partner Client ID */
  clientId: string;
}

export type GetSessionData = SessionGetSessionResponse;

export type GetSessionError = ErrorsPartnerErrorResponse;

export interface GetSessionParams {
  /**
   * Session ID
   * @format uuid
   * @example "f7e6d5c4-b3a2-1098-7654-321fedcba098"
   */
  id: string;
  /**
   * Maximum turns to return (1-200, default: 50)
   * @min 1
   * @max 200
   */
  turn_limit?: number;
  /**
   * Pagination offset for turns
   * @min 0
   */
  turn_offset?: number;
}

export type GetSessionTurnData = SessionGetTurnResponse;

export type GetSessionTurnError = ErrorsPartnerErrorResponse;

export interface GetSessionTurnParams {
  /**
   * Session ID
   * @format uuid
   * @example "f7e6d5c4-b3a2-1098-7654-321fedcba098"
   */
  id: string;
  /**
   * Turn ID
   * @format uuid
   * @example "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
   */
  turnId: string;
}

export type GetSsoInfoData = SsoPartnerSSOInfoResponse;

export type GetSsoInfoError = SsoErrorResponse;

export interface GetSsoInfoParams {
  /** Partner slug */
  slug: string;
}

export type GetSsoSessionData = SsoSessionStatusResponse;

export type GetSsoSessionError =
  | ErrorsPartnerErrorResponse
  | Record<string, unknown>;

export interface GetSsoSessionParams {
  /** Session ID */
  sessionId: string;
}

export type GetTemplateData = TemplateTemplateResponse;

export type GetTemplateError = ErrorsPartnerErrorResponse;

export interface GetTemplateParams {
  /** Template ID */
  templateId: string;
}

export type GetWebhookDeliveryData = WebhookWebhookDeliveryResponse;

export type GetWebhookDeliveryError = ErrorsPartnerErrorResponse;

export interface GetWebhookDeliveryParams {
  /** Webhook Delivery ID */
  deliveryId: string;
}

/** Bad request error for creating IdP configuration */
export interface IdpCreateIdPConfigError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_request_body"
   */
  code?:
    | "invalid_request_body"
    | "invalid_idp_credentials"
    | "invalid_idp"
    | "domain_is_generic"
    | "domain_already_claimed"
    | "domain_reserved"
    | "domain_not_verified"
    | "invalid_domain"
    | "strict_mode_requires_domains"
    | "discovery_fetch_failed"
    | "idp_config_exists"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request body"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface IdpCreateIdPConfigRequest {
  /**
   * Email domains allowed for SSO (required for strict mode). Users with other domains will be rejected.
   * @example ["company.com","subsidiary.com"]
   */
  allowed_email_domains?: string[];
  /** Maps Contio user fields to IdP claim names. Defaults to {"email": "email", "name": "name"}. Only change if your IdP uses non-standard claim names. */
  claim_mappings?: Record<string, string>;
  /**
   * OIDC discovery endpoint URL from your Identity Provider (must end with /.well-known/openid-configuration)
   * @example "https://company.okta.com/.well-known/openid-configuration"
   */
  discovery_url: string;
  /**
   * OAuth Client ID from your Identity Provider's OIDC application. This is NOT your Contio Partner client_id.
   * @minLength 1
   * @example "0oa1234567890abcdef"
   */
  idp_client_id: string;
  /**
   * OAuth Client Secret from your Identity Provider's OIDC application. This is NOT your Contio Partner client_secret. Stored encrypted at rest.
   * @minLength 1
   * @example "IdP-secret-from-okta-or-azure"
   */
  idp_client_secret: string;
  /**
   * Domain validation mode: "strict" requires allowed_email_domains, "partner_managed" trusts your IdP's user base
   * @example "strict"
   */
  mode: "strict" | "partner_managed";
  /**
   * Display name for this IdP configuration
   * @minLength 1
   * @maxLength 255
   * @example "Okta SSO"
   */
  name: string;
  /**
   * OIDC scopes to request during authentication. Defaults to ["openid", "email", "profile"]
   * @example ["openid","email","profile"]
   */
  scopes?: string[];
}

/** Bad request error for domain ownership verification */
export interface IdpDomainVerificationError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_domain"
   */
  code?: "invalid_domain" | "domain_reserved" | "domain_is_generic";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid domain"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface IdpDomainVerificationResponse {
  /**
   * DNS TXT record name the partner must create
   * @example "_contio-challenge.acme.com"
   */
  dns_record_name?: string;
  /**
   * Full DNS TXT record value the partner must publish (contio-domain-verify=<token>)
   * @example "contio-domain-verify=abc123"
   */
  dns_record_value?: string;
  /**
   * Normalized (lowercase, punycode) domain being verified
   * @example "acme.com"
   */
  domain?: string;
  /**
   * When the pending challenge token expires (RFC3339). Absent once verified.
   * @example "2026-01-08T00:00:00Z"
   */
  expires_at?: string;
  /**
   * Verification status: pending, verified, or expired
   * @example "pending"
   */
  status?: string;
  /**
   * When the domain was verified (RFC3339). Present only when status is verified.
   * @example "2026-01-02T00:00:00Z"
   */
  verified_at?: string;
}

export interface IdpIdPConfigResponse {
  /**
   * Email domains allowed for SSO
   * @example ["company.com","subsidiary.com"]
   */
  allowed_email_domains?: string[];
  /**
   * Discovered OIDC authorization endpoint
   * @example "https://company.okta.com/authorize"
   */
  authorization_endpoint?: string;
  /** Maps Contio user fields to IdP claim names */
  claim_mappings?: Record<string, string>;
  /** @example "2024-01-01T00:00:00Z" */
  created_at?: string;
  /**
   * When the OIDC discovery document was last fetched
   * @example "2024-01-01T00:00:00Z"
   */
  discovery_last_fetched_at?: string;
  /**
   * OIDC discovery endpoint URL
   * @example "https://company.okta.com/.well-known/openid-configuration"
   */
  discovery_url?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174000" */
  id?: string;
  /**
   * OAuth Client ID from your Identity Provider (secret is never returned)
   * @example "0oa1234567890abcdef"
   */
  idp_client_id?: string;
  /**
   * Whether this IdP configuration is active
   * @example true
   */
  is_active?: boolean;
  /**
   * Discovered OIDC issuer
   * @example "https://company.okta.com"
   */
  issuer?: string;
  /**
   * Discovered OIDC JWKS URI
   * @example "https://company.okta.com/jwks"
   */
  jwks_uri?: string;
  /**
   * Domain validation mode
   * @example "strict"
   */
  mode?: string;
  /**
   * Display name for this IdP configuration
   * @example "Okta SSO"
   */
  name?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174001" */
  partner_app_id?: string;
  /**
   * OIDC scopes requested during authentication
   * @example ["openid","email","profile"]
   */
  scopes?: string[];
  /**
   * Discovered OIDC token endpoint
   * @example "https://company.okta.com/token"
   */
  token_endpoint?: string;
  /**
   * IdP type (always "oidc")
   * @example "oidc"
   */
  type?: string;
  /** @example "2024-01-01T00:00:00Z" */
  updated_at?: string;
  /**
   * Discovered OIDC userinfo endpoint
   * @example "https://company.okta.com/userinfo"
   */
  userinfo_endpoint?: string;
}

/** Bad request error for updating IdP configuration */
export interface IdpUpdateIdPConfigError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_request_body"
   */
  code?:
    | "invalid_request_body"
    | "invalid_idp_credentials"
    | "invalid_idp"
    | "domain_is_generic"
    | "domain_already_claimed"
    | "domain_reserved"
    | "domain_not_verified"
    | "invalid_domain"
    | "strict_mode_requires_domains"
    | "discovery_fetch_failed"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid request body"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface IdpUpdateIdPConfigRequest {
  /** Email domains allowed for SSO (required for strict mode) */
  allowed_email_domains?: string[];
  /** Maps Contio user fields to IdP claim names */
  claim_mappings?: Record<string, string>;
  /**
   * OIDC discovery endpoint URL from your Identity Provider
   * @example "https://company.okta.com/.well-known/openid-configuration"
   */
  discovery_url?: string;
  /**
   * OAuth Client ID from your Identity Provider's OIDC application. This is NOT your Contio Partner client_id.
   * @minLength 1
   * @example "0oa1234567890abcdef"
   */
  idp_client_id?: string;
  /**
   * OAuth Client Secret from your Identity Provider's OIDC application. This is NOT your Contio Partner client_secret. Stored encrypted at rest.
   * @minLength 1
   * @example "new-IdP-secret"
   */
  idp_client_secret?: string;
  /**
   * Enable or disable this IdP configuration
   * @example true
   */
  is_active?: boolean;
  /**
   * Domain validation mode: "strict" or "partner_managed"
   * @example "partner_managed"
   */
  mode?: "strict" | "partner_managed";
  /**
   * Display name for this IdP configuration
   * @minLength 1
   * @maxLength 255
   * @example "Updated Okta SSO"
   */
  name?: string;
  /** OIDC scopes to request during authentication */
  scopes?: string[];
}

export type ImportMeetingTranscriptData =
  TranscriptImportResponse;

export type ImportMeetingTranscriptError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export interface ImportMeetingTranscriptParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export interface ImportMeetingTranscriptPayload {
  /** Transcript or audio file */
  file: File;
}

export type ImportTranscriptData = TranscriptImportResponse;

export type ImportTranscriptError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export interface ImportTranscriptPayload {
  /** Calendar event ID for audio binding */
  calendar_event_id?: string;
  /** Meeting duration in seconds */
  duration_seconds?: number;
  /** Transcript or audio file */
  file: File;
  /**
   * Existing meeting ID
   * @format uuid
   */
  meeting_id?: string;
  /** Meeting participants */
  participants?: string[];
  /** Meeting start time in RFC3339 */
  starts_at?: string;
  /** Meeting title for unbound imports */
  title?: string;
}

export type InitiateIdpDomainVerificationData = IdpDomainVerificationResponse;

export type InitiateIdpDomainVerificationError =
  | IdpDomainVerificationError400
  | ErrorsPartnerErrorResponse;

export interface InitiateIdpDomainVerificationParams {
  /** Exact domain to verify (e.g. acme.com). Subdomains must be verified independently. */
  domain: string;
}

export type InitiatePartnerAuthData = OauthPartnerAuthInitiateResponse;

export type InitiatePartnerAuthError =
  | ErrorsErrorResponse
  | ErrorsPartnerErrorResponse
  | ErrorsPartnerConflictErrorResponse;

export type InitiateSsoData = SsoInitiateResponse;

export type InitiateSsoError =
  | string
  | ErrorsPartnerErrorResponse
  | Record<string, unknown>;

export interface InitiateSsoParams {
  /** Auto-redirect to authorization URL */
  auto?: boolean;
  /** Partner app slug */
  slug: string;
  /** Target platform: web (default), desktop, backlog, or meeting:{id} */
  target?: "web" | "desktop" | "backlog";
}

export type InstallToolkitData = ToolkitInstallationResponse;

export type InstallToolkitError = ErrorsPartnerErrorResponse;

export interface InstallToolkitParams {
  /**
   * Toolkit ID
   * @format uuid
   */
  toolkitId: string;
}

export type IntrospectOauthTokenData = OauthTokenIntrospection;

export type IntrospectOauthTokenError = ErrorsErrorResponse;

export interface IntrospectOauthTokenPayload {
  /** Access token to introspect */
  token: string;
}

export type LinkCalendarEventData = CalendarLinkCalendarEventResponse;

export type LinkCalendarEventError =
  | CalendarLinkCalendarEventError400
  | ErrorsPartnerErrorResponse;

export interface LinkCalendarEventParams {
  /**
   * Meeting ID
   * @example ""123e4567-e89b-12d3-a456-426614174000""
   */
  id: string;
}

export type ListActionItemsData =
  SharedListResponseActionItemPartnerActionItemResponse;

export type ListActionItemsError =
  | ActionItemGetActionItemsError400
  | ErrorsPartnerErrorResponse;

export interface ListActionItemsParams {
  /**
   * Filter by end date (ISO 8601)
   * @example ""2023-12-31T23:59:59Z""
   */
  end_date?: string;
  /** Filter by partner assignment */
  has_partner_assignment?: boolean;
  /** Filter by completion status */
  is_completed?: boolean;
  /**
   * Limit
   * @default 25
   */
  limit?: number;
  /**
   * Filter by meeting ID
   * @example ""123e4567-e89b-12d3-a456-426614174000""
   */
  meeting_id?: string;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
  /**
   * Filter by start date (ISO 8601)
   * @example ""2023-01-01T00:00:00Z""
   */
  start_date?: string;
}

export type ListAutomationsData =
  SharedListResponseAutomationAutomationResponse;

export type ListAutomationsError = ErrorsPartnerErrorResponse;

export interface ListAutomationsParams {
  /**
   * Limit
   * @default 50
   */
  limit?: number;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
}

export type ListBacklogItemHistoryData =
  SharedListResponseBacklogItemPartnerBacklogItemResponse;

export type ListBacklogItemHistoryError = ErrorsPartnerErrorResponse;

export interface ListBacklogItemHistoryParams {
  /**
   * Maximum items per page (1-100)
   * @default 25
   */
  limit?: number;
  /**
   * Number of items to skip
   * @default 0
   */
  offset?: number;
  /**
   * Sort direction on the time the item left the backlog
   * @default "desc"
   */
  sort_order?: "asc" | "desc";
}

export type ListBacklogItemsData =
  SharedListResponseBacklogItemPartnerBacklogItemResponse;

export type ListBacklogItemsError = ErrorsPartnerErrorResponse;

export interface ListBacklogItemsParams {
  /**
   * Maximum items per page (1-100)
   * @default 25
   */
  limit?: number;
  /**
   * Number of items to skip
   * @default 0
   */
  offset?: number;
  /**
   * Sort direction on the time the item reached the backlog
   * @default "desc"
   */
  sort_order?: "asc" | "desc";
}

export type ListCalendarEventsData =
  SharedListResponseCalendarPartnerCalendarEventResponse;

export type ListCalendarEventsError =
  | CalendarGetCalendarEventsError400
  | ErrorsPartnerErrorResponse;

export interface ListCalendarEventsParams {
  /** Sort direction: asc or desc (default: asc) */
  direction?: string;
  /**
   * Deprecated: Use end_date instead
   * @example ""2023-01-31T23:59:59Z""
   */
  end?: string;
  /**
   * End time in RFC3339 format (preferred)
   * @example ""2023-01-31T23:59:59Z""
   */
  end_date?: string;
  /** Number of results per page (default 25, max 100) */
  limit?: number;
  /** Pagination offset (default 0) */
  offset?: number;
  /**
   * Deprecated: Use start_date instead
   * @example ""2023-01-01T00:00:00Z""
   */
  start?: string;
  /**
   * Start time in RFC3339 format (preferred)
   * @example ""2023-01-01T00:00:00Z""
   */
  start_date?: string;
}

export type ListCanvasesData = SharedListResponseCanvasCanvasSummaryResponse;

export type ListCanvasesError = ErrorsPartnerErrorResponse;

export interface ListCanvasesParams {
  /**
   * Maximum items per page (1-100)
   * @default 20
   */
  limit?: number;
  /**
   * Number of items to skip
   * @default 0
   */
  offset?: number;
  /** Search query over title and body (max 500 characters) */
  q?: string;
}

export type ListConnectionsData =
  SharedListResponseConnectionUserConnectionResponse;

export type ListConnectionsError = ErrorsPartnerErrorResponse;

export interface ListConnectionsParams {
  /**
   * Limit
   * @default 50
   */
  limit?: number;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
  /** Filter by connection status */
  status?: "active" | "revoked" | "expired";
  /**
   * Filter by user ID
   * @example ""123e4567-e89b-12d3-a456-426614174000""
   */
  user_id?: string;
}

export type ListCredentialHistoryData = CredentialCredentialHistoryResponse;

export type ListCredentialHistoryError = ErrorsPartnerErrorResponse;

export interface ListCredentialHistoryParams {
  /** Filter by credential type */
  credential_type?: string;
  /**
   * Number of events to return
   * @default 20
   */
  limit?: number;
  /**
   * Number of events to skip
   * @default 0
   */
  offset?: number;
}

export type ListInstalledToolkitsData =
  SharedListResponseToolkitToolkitWithInstallationResponse;

export type ListInstalledToolkitsError = ErrorsPartnerErrorResponse;

export interface ListInstalledToolkitsParams {
  /**
   * Workspace ID (must be the authenticated user's workspace)
   * @format uuid
   */
  workspaceId: string;
}

export type ListMeetingActionButtonsData =
  SharedListResponseSharedActionButtonResponse;

export type ListMeetingActionButtonsError = ErrorsPartnerErrorResponse;

export interface ListMeetingActionButtonsParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type ListMeetingAgendaItemsData =
  SharedListResponseMeetingPartnerAgendaItemResponse;

export type ListMeetingAgendaItemsError = ErrorsPartnerErrorResponse;

export interface ListMeetingAgendaItemsParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type ListMeetingAttachmentsData = AttachmentsAttachmentListResponse;

export type ListMeetingAttachmentsError = ErrorsPartnerErrorResponse;

export interface ListMeetingAttachmentsParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
  /**
   * Limit
   * @default 25
   */
  limit?: number;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
}

export type ListMeetingContextsData = ContextMeetingContextListResponse;

export type ListMeetingContextsError = ErrorsPartnerErrorResponse;

export interface ListMeetingContextsParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
  /**
   * Limit
   * @default 25
   */
  limit?: number;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
}

export type ListMeetingNextStepsData = SharedListResponseSharedNextStepResponse;

export type ListMeetingNextStepsError = ErrorsPartnerErrorResponse;

export interface ListMeetingNextStepsParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type ListMeetingParticipantsData =
  SharedListResponseMeetingPartnerMeetingParticipantResponse;

export type ListMeetingParticipantsError = ErrorsPartnerErrorResponse;

export interface ListMeetingParticipantsParams {
  /** Meeting ID */
  id: string;
}

export type ListMeetingTemplateNextStepsData =
  SharedListResponseMeetingTemplateTemplateNextStepResponse;

export type ListMeetingTemplateNextStepsError = ErrorsPartnerErrorResponse;

export interface ListMeetingTemplateNextStepsParams {
  /**
   * Meeting template ID
   * @format uuid
   */
  id: string;
}

export type ListMeetingTemplatesData =
  SharedListResponseMeetingTemplatePartnerMeetingTemplateResponse;

export type ListMeetingTemplatesError = ErrorsPartnerErrorResponse;

export interface ListMeetingTemplatesParams {
  /**
   * Maximum number of items per page
   * @min 1
   * @max 100
   * @default 25
   */
  limit?: number;
  /**
   * Number of items to skip
   * @min 0
   * @default 0
   */
  offset?: number;
}

export type ListMeetingsData = SharedListResponseSharedPartnerMeetingResponse;

export type ListMeetingsError =
  | MeetingGetMeetingsError400
  | ErrorsPartnerErrorResponse;

export interface ListMeetingsParams {
  /**
   * End date filter (ISO 8601)
   * @example ""2023-12-31T23:59:59Z""
   */
  end_date?: string;
  /**
   * Limit
   * @default 25
   */
  limit?: number;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
  /**
   * Start date filter (ISO 8601)
   * @example ""2023-01-01T00:00:00Z""
   */
  start_date?: string;
}

export type ListOauthScopesData = OauthScopesResponse;

export type ListOauthScopesError = ErrorsErrorResponse;

export type ListSessionsData =
  SharedListResponseSessionPartnerChatSessionResponse;

export type ListSessionsError = ErrorsPartnerErrorResponse;

export interface ListSessionsParams {
  /**
   * Maximum sessions to return (1-100, default: 25)
   * @min 1
   * @max 100
   */
  limit?: number;
  /**
   * Filter by meeting ID
   * @format uuid
   */
  meeting_id?: string;
  /**
   * Number of sessions to skip (0-based, default: 0)
   * @min 0
   */
  offset?: number;
}

export type ListTemplateNextStepsData =
  SharedListResponseTemplateTemplateNextStepResponse;

export type ListTemplateNextStepsError = ErrorsPartnerErrorResponse;

export interface ListTemplateNextStepsParams {
  /** Template ID */
  templateId: string;
}

export type ListTemplatesData = SharedListResponseTemplateTemplateResponse;

export type ListTemplatesError = ErrorsPartnerErrorResponse;

export interface ListTemplatesParams {
  /**
   * Limit
   * @default 50
   */
  limit?: number;
  /**
   * Offset
   * @default 0
   */
  offset?: number;
}

export type ListToolkitsData = SharedListResponseToolkitPartnerToolkitResponse;

export type ListToolkitsError = ErrorsPartnerErrorResponse;

export interface ListToolkitsParams {
  /**
   * Maximum number of items per page
   * @min 1
   * @max 100
   * @default 25
   */
  limit?: number;
  /**
   * Number of items to skip
   * @min 0
   * @default 0
   */
  offset?: number;
}

export type ListWebhookDeliveriesData = WebhookWebhookDeliveriesResponse;

export type ListWebhookDeliveriesError = ErrorsPartnerErrorResponse;

export interface ListWebhookDeliveriesParams {
  /** Filter by event type (e.g., meeting.created, automation.assignment.created) */
  event_type?: string;
  /** Maximum number of results to return (default 50, max 100) */
  limit?: number;
  /** Number of results to skip (default 0) */
  offset?: number;
  /** Filter by delivery status */
  status?:
    | "pending"
    | "processing"
    | "parked"
    | "delivered"
    | "failed"
    | "abandoned"
    | "expired"
    | "filtered";
}

export interface MeetingAddParticipantRequest {
  /** @example "john.doe@example.com" */
  email: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "John Doe"
   */
  name: string;
  /** @example "EDITOR" */
  role: "EDITOR" | "VIEWER";
}

export interface MeetingCreateAgendaItemRequest {
  /**
   * @maxLength 5000
   * @example "Review and discuss Q1 objectives"
   */
  description?: string;
  /** @example "DISCUSSION" */
  item_type: "DISCUSSION" | "QUESTIONS_TO_ANSWER" | "BREAK" | "ADJOURN";
  /** @example ["123e4567-e89b-12d3-a456-426614174003"] */
  presenters?: string[];
  /**
   * @maxLength 255
   * @example "300"
   */
  sequence?: string;
  /**
   * TalkingPoints is markdown. HTML is still accepted and normalised to markdown before storage.
   * @maxLength 10000
   * @example "- My private notes for this item"
   */
  talking_points?: string;
  /**
   * @min 0
   * @max 1440
   * @example 15
   */
  time_allocation_minutes?: number;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Q1 Planning Discussion"
   */
  title: string;
}

/** Bad request error for creating a meeting */
export interface MeetingCreateMeetingError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_start_time"
   */
  code?:
    | "invalid_request"
    | "invalid_start_time"
    | "invalid_end_time"
    | "invalid_time_range"
    | "invalid_start_date"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid start time format"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

/** Bad request error for listing meetings */
export interface MeetingGetMeetingsError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_start_date"
   */
  code?: "invalid_start_date" | "invalid_end_date";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid start_date format"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface MeetingPartnerAgendaItemResponse {
  /**
   * Timestamp when the agenda item was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Detailed description of the agenda item
   * @example "Review and discuss Q1 objectives"
   */
  description?: string;
  /**
   * Unique identifier for the agenda item
   * @example "123e4567-e89b-12d3-a456-426614174005"
   */
  id?: string;
  /**
   * Type of agenda item (DISCUSSION, QUESTIONS_TO_ANSWER, BREAK, ADJOURN)
   * @example "DISCUSSION"
   */
  item_type?: string;
  /**
   * ID of the meeting this agenda item belongs to
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  meeting_id?: string;
  /**
   * Presenters for this agenda item, enriched with name and email when the user
   * record is available and belongs to the authenticated user's workspace.
   * Entries that cannot be resolved, or that name a user outside that
   * workspace, carry only user_id.
   */
  presenter_details?: SharedV1UserRef[];
  /**
   * User IDs of the presenters for this agenda item.
   *
   * Deprecated: use presenter_details, which carries the same IDs alongside the
   * presenter's name and email.
   * @example ["123e4567-e89b-12d3-a456-426614174003"]
   */
  presenters?: string[];
  /**
   * Order sequence of the agenda item
   * @example "1"
   */
  sequence?: string;
  /**
   * Current status (pending, in_progress, completed)
   * @example "pending"
   */
  status?: string;
  /**
   * Private talking points for the authenticated user on this agenda item, as markdown. Only returned if the user has talking points. Notes last saved before the markdown migration may still be returned as HTML until they are re-saved.
   * @example "- Budget allocation
   * - Timeline"
   */
  talking_points?: string;
  /**
   * Allocated time for this agenda item in minutes
   * @example 15
   */
  time_allocation_minutes?: number;
  /**
   * Title of the agenda item
   * @example "Q1 Planning Discussion"
   */
  title?: string;
  /**
   * Timestamp when the agenda item was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
}

export interface MeetingPartnerCreateMeetingRequest {
  /** @example "STANDARD" */
  detail_level?: "BULLET_POINTS" | "STANDARD" | "VERBATIM";
  /** @example "2023-01-01T11:00:00Z" */
  end_time?: string;
  /** @example false */
  is_instant?: boolean;
  /** @example "2023-01-01T10:00:00Z" */
  start_time?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174004" */
  template_id?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Weekly Team Sync"
   */
  title: string;
}

export interface MeetingPartnerMeetingParticipantResponse {
  /**
   * Timestamp when the participant was added
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Participant's email address
   * @example "john.doe@example.com"
   */
  email?: string;
  /**
   * Unique identifier for the participant record
   * @example "123e4567-e89b-12d3-a456-426614174004"
   */
  id?: string;
  /**
   * Whether the participant attended the meeting
   * @example true
   */
  is_attended?: boolean;
  /**
   * ID of the meeting this participant belongs to
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  meeting_id?: string;
  /**
   * Participant's display name
   * @example "John Doe"
   */
  name?: string;
  /**
   * Participant's role in the meeting (EDITOR or VIEWER)
   * @example "EDITOR"
   */
  role?: string;
  /**
   * Timestamp when the participant record was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
  /**
   * ID of the user if they have a Contio account
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  user_id?: string;
}

export interface MeetingPartnerUpdateMeetingRequest {
  /** @example "STANDARD" */
  detail_level?: "BULLET_POINTS" | "STANDARD" | "VERBATIM";
  /** @example "2023-01-01T11:00:00Z" */
  end_time?: string;
  /** @example "2023-01-01T10:00:00Z" */
  start_time?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174004" */
  template_id?: string;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Updated Team Sync"
   */
  title?: string;
}

/** Bad request error for searching meetings */
export interface MeetingSearchMeetingsError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_query_parameters"
   */
  code?: "invalid_query_parameters" | "invalid_start_date" | "invalid_end_date";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid search parameters"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface MeetingTemplateAppliedItemsCountsResponse {
  /**
   * Number of agenda items applied
   * @example 5
   */
  agenda_items?: number;
  /**
   * Number of documents applied
   * @example 2
   */
  documents?: number;
  /**
   * Number of participants applied
   * @example 3
   */
  participants?: number;
}

export interface MeetingTemplateApplyTemplateRequest {
  /**
   * ID of the meeting to apply the template to
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  meeting_id: string;
}

export interface MeetingTemplateApplyTemplateResponse {
  /**
   * Unique identifier for the application record
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  application_id?: string;
  /** Counts of items applied from the template */
  applied_items?: MeetingTemplateAppliedItemsCountsResponse;
  /**
   * Whether the operation was successful
   * @example true
   */
  success?: boolean;
}

export interface MeetingTemplatePartnerMeetingTemplateDetailResponse {
  /**
   * Number of agenda items in the template
   * @example 5
   */
  agenda_item_count?: number;
  /**
   * Whether the current user can edit this template. Always false for inactive
   * templates and for protected templates (Contio's, another partner's, or
   * installed from such a toolkit), which must be duplicated to customize.
   * @example true
   */
  can_edit?: boolean;
  /**
   * Timestamp when the template was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Description of the template
   * @example "Standard agenda for weekly team meetings"
   */
  description?: string;
  /**
   * Number of documents in the template
   * @example 2
   */
  document_count?: number;
  /**
   * Unique identifier for the meeting template
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Whether the template is active
   * @example true
   */
  is_active?: boolean;
  /**
   * Name of the template
   * @example "Weekly Team Sync Template"
   */
  name?: string;
  /**
   * Ownership level of the template (SYSTEM, VERTICAL, WORKSPACE, USER, PARTNER)
   * @example "WORKSPACE"
   */
  ownership_type?: "SYSTEM" | "VERTICAL" | "WORKSPACE" | "USER" | "PARTNER";
  /**
   * Number of participants in the template
   * @example 3
   */
  participant_count?: number;
  /**
   * Timestamp when the template was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
}

export interface MeetingTemplatePartnerMeetingTemplateResponse {
  /**
   * Timestamp when the template was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Description of the template
   * @example "Standard agenda for weekly team meetings"
   */
  description?: string;
  /**
   * Unique identifier for the meeting template
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Whether the template is active
   * @example true
   */
  is_active?: boolean;
  /**
   * Name of the template
   * @example "Weekly Team Sync Template"
   */
  name?: string;
  /**
   * Ownership level of the template (SYSTEM, VERTICAL, WORKSPACE, USER, PARTNER)
   * @example "WORKSPACE"
   */
  ownership_type?: "SYSTEM" | "VERTICAL" | "WORKSPACE" | "USER" | "PARTNER";
  /**
   * Timestamp when the template was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
}

export interface MeetingTemplateTemplateNextStepResponse {
  /**
   * Whether autopilot is enabled for this next step on the template
   * @example true
   */
  autopilot?: boolean;
  /**
   * Color of the next step
   * @example "#4F46E5"
   */
  color?: string;
  /**
   * Description of the next step
   * @example "AI-powered summary generation"
   */
  description?: string;
  /**
   * Icon name for the next step
   * @example "document-text"
   */
  icon_name?: string;
  /**
   * Unique identifier for the next step
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Name of the next step
   * @example "Generate Meeting Summary"
   */
  name?: string;
  /**
   * Sort order of the next step
   * @example 1
   */
  sort_order?: number;
}

export interface MeetingUpdateAgendaItemRequest {
  /**
   * @maxLength 5000
   * @example "Updated description"
   */
  description?: string;
  /** @example "DISCUSSION" */
  item_type?: "DISCUSSION" | "QUESTIONS_TO_ANSWER" | "BREAK" | "ADJOURN";
  /** @example ["123e4567-e89b-12d3-a456-426614174003"] */
  presenters?: string[];
  /**
   * @maxLength 255
   * @example "150"
   */
  sequence?: string;
  /** @example "in_progress" */
  status?: "pending" | "in_progress" | "completed";
  /**
   * TalkingPoints is markdown. HTML is still accepted and normalised to markdown before storage.
   * @maxLength 10000
   * @example "- Updated private notes"
   */
  talking_points?: string;
  /**
   * @min 0
   * @max 1440
   * @example 20
   */
  time_allocation_minutes?: number;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Updated Discussion"
   */
  title?: string;
}

/** Bad request error for updating a meeting */
export interface MeetingUpdateMeetingError400 {
  /**
   * Unique identifier for the error type
   * @example "invalid_meeting_id"
   */
  code?:
    | "invalid_meeting_id"
    | "invalid_request"
    | "invalid_start_time"
    | "invalid_end_time"
    | "invalid_time_range"
    | "idempotency_key_invalid";
  /**
   * User-friendly description of what went wrong
   * @example "Invalid meeting ID format"
   */
  error?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
}

export interface NextStepResultNextStepResultResponse {
  /**
   * The format of the generated content
   * @example "markdown"
   */
  content_format?: string;
  /**
   * When the result was created
   * @example "2026-03-25T10:00:00Z"
   */
  created_at?: string;
  /**
   * The execution log ID that produced this result
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  execution_log_id?: string;
  /**
   * When the result expires
   * @example "2026-04-01T10:00:00Z"
   */
  expires_at?: string;
  /**
   * The AI-generated text content
   * @example "# Meeting Summary
   *
   * Key discussion points..."
   */
  generated_text?: string;
  /**
   * Unique identifier for the result
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
}

export interface OauthDiscoveryDocument {
  /** @example "https://auth.contio.io/oauth2/authorize" */
  authorization_endpoint?: string;
  claims_supported?: string[];
  id_token_signing_alg_values_supported?: string[];
  /** @example "https://auth.contio.io/oauth2/introspect" */
  introspection_endpoint?: string;
  /** @example "https://auth.contio.io" */
  issuer?: string;
  /** @example "https://auth.contio.io/.well-known/jwks.json" */
  jwks_uri?: string;
  response_types_supported?: string[];
  /** @example "https://auth.contio.io/oauth2/revoke" */
  revocation_endpoint?: string;
  scopes_supported?: string[];
  subject_types_supported?: string[];
  /** @example "https://auth.contio.io/oauth2/token" */
  token_endpoint?: string;
  token_endpoint_auth_methods_supported?: string[];
  /** @example "https://auth.contio.io/oauth2/userInfo" */
  userinfo_endpoint?: string;
}

export interface OauthHealthResponse {
  checks?: Record<string, unknown>;
  /** @example "partner-oauth" */
  service?: string;
  /** @example "healthy" */
  status?: string;
  /** @example "2024-01-14T10:00:00Z" */
  timestamp?: string;
}

export interface OauthJWK {
  /** @example "RS256" */
  alg?: string;
  /**
   * For ECDSA keys
   * @example "P-256"
   */
  crv?: string;
  /** For RSA and ECDSA private keys (optional) */
  d?: string;
  /** @example "AQAB" */
  e?: string;
  /** @example "key-id-1" */
  kid?: string;
  /** @example "RSA" */
  kty?: string;
  /** @example "0vx7agoebGcQSuuPiLJXZptN9nndrQmbXEps2aiAFbWhM78LhWx4cbbfAAtVT86zwu1RK7aPFFxuhDR1L6tSoc_BJECPebWKRXjBZCiFV4n3oknjhMstn64tZ_2W-5JsGY4Hc5n9yBXArwl93lqt7_RN5w6Cf0h4QyQ5v-65YGjQR0_FDW2QvzqY368QQMicAtaSqzs8KJZgnYb9c7d0zgdAZHzu6qMQvRL5hajrn1n91CbOpbISD08qNLyrdkt-bFTWhAI4vMQFh6WeZu0fM4lFd2NcRwr3XPksINHaQ-G_xBniIqbw0Ls1jF44-csFCur-kEgU8awapJzKnqDKgw" */
  n?: string;
  /** @example "sig" */
  use?: string;
  x?: string;
  y?: string;
}

export interface OauthJWKSResponse {
  keys?: OauthJWK[];
}

export interface OauthOAuthConsentCheckRequest {
  /** @example "partner_abc123" */
  client_id: string;
  /** @example "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM" */
  code_challenge?: string;
  /** @example "S256" */
  code_challenge_method?: string;
  /**
   * Email is ignored; the user is always taken from login_txn. Deprecated: removed in v2.
   * @example "user@example.com"
   */
  email?: string;
  /**
   * LoginTxn is the single-use login_txn returned by /auth/verify. The user is taken
   * from it and email is ignored. It is read here, not spent.
   * @example "Zm9vYmFyYmF6..."
   */
  login_txn: string;
  /** @example "https://partner.example.com/callback" */
  redirect_uri?: string;
  /** @example "code" */
  response_type?: string;
  /** @example ["openid","profile","email"] */
  scopes?: string[];
  /** @example "abc123state" */
  state?: string;
}

export interface OauthOAuthConsentCheckResponse {
  /** @example true */
  has_consent?: boolean;
  /** @example "https://partner.example.com/callback?code=abc123" */
  redirect_url?: string;
  /** @example false */
  requires_consent?: boolean;
  /** @example true */
  session_valid?: boolean;
}

export interface OauthOAuthConsentRequest {
  /** @example "partner_abc123" */
  client_id: string;
  /** @example "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM" */
  code_challenge?: string;
  /** @example "S256" */
  code_challenge_method?: string;
  /**
   * Consent is true when the user granted access and false when the user denied it.
   * @example true
   */
  consent: boolean;
  /**
   * Email is ignored; the user is always taken from login_txn. Deprecated: removed in v2.
   * @example "user@example.com"
   */
  email?: string;
  /**
   * LoginTxn is the single-use login_txn returned by /auth/verify. The user is taken
   * from it and email is ignored. It is spent by this call, including on deny.
   * @example "Zm9vYmFyYmF6..."
   */
  login_txn: string;
  /** @example "https://partner.example.com/callback" */
  redirect_uri: string;
  /** @example "code" */
  response_type: string;
  /** @example "openid profile email" */
  scope?: string;
  /** @example "abc123state" */
  state?: string;
}

export interface OauthOAuthConsentResponse {
  /** @example "auth_code_abc123" */
  code?: string;
  /** @example "https://partner.example.com/callback?code=auth_code_abc123&state=abc123state" */
  redirect_url?: string;
  /** @example "abc123state" */
  state?: string;
}

export interface OauthPartnerAuthInitiateRequest {
  /** @example "partner_abc123" */
  client_id: string;
  /** @example "user@example.com" */
  email: string;
  /** @example false */
  is_admin?: boolean;
  /** @example "John Doe" */
  name?: string;
  /** @example "550e8400-e29b-41d4-a716-446655440000" */
  workspace_id?: string;
}

export interface OauthPartnerAuthInitiateResponse {
  /** @example "CUSTOM_CHALLENGE" */
  challenge_name?: string;
  challenge_params?: Record<string, string>;
  /** @example "AYABeExample..." */
  session?: string;
  /**
   * Indicates if user was newly created
   * @example false
   */
  user_provisioned?: boolean;
}

export interface OauthPartnerAuthResponse {
  /**
   * LoginTxn is a single-use login transaction, valid for 30 minutes, to send as
   * login_txn on /oauth2/check-consent and /oauth2/authorize. It is a bearer
   * credential: keep it out of URLs and logs.
   * @example "Zm9vYmFyYmF6..."
   */
  login_txn?: string;
  /** @example "Authentication successful" */
  message?: string;
  /** @example "https://app.example.com/dashboard" */
  redirect?: string;
  /** @example true */
  success?: boolean;
}

export interface OauthPartnerAuthVerifyRequest {
  /** @example "partner_abc123" */
  client_id: string;
  /** @example "123456" */
  code: string;
  /** @example "user@example.com" */
  email: string;
  /** @example "AYABeExample..." */
  session: string;
}

export interface OauthPartnerInfoResponse {
  /** @example "partner_abc123" */
  client_id?: string;
  /** @example "Powered by Contio" */
  co_brand_name?: string;
  /** @example "Acme Corporation" */
  company_name?: string;
  /** @example "Acme CRM" */
  name?: string;
}

export interface OauthScopesResponse {
  scopes?: string[];
}

export interface OauthTokenIntrospection {
  /** @example true */
  active?: boolean;
  aud?: string[];
  /** @example "partner_abc123" */
  client_id?: string;
  /** @example 1704110400 */
  exp?: number;
  ext?: Record<string, unknown>;
  /** @example 1704106800 */
  iat?: number;
  /** @example "https://auth.contio.io" */
  iss?: string;
  /** @example 1704106800 */
  nbf?: number;
  /** @example "openid profile email" */
  scope?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174000" */
  sub?: string;
  /** @example "Bearer" */
  token_type?: string;
  /** @example "user@example.com" */
  username?: string;
}

export interface OauthTokenResponse {
  /** @example "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..." */
  access_token?: string;
  /** @example 3600 */
  expires_in?: number;
  /** @example "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..." */
  id_token?: string;
  /** @example "eyJjdHkiOiJKV1QiLCJlbmMiOiJBMjU2R0NNIn0..." */
  refresh_token?: string;
  /** @example "openid profile email" */
  scope?: string;
  /** @example "Bearer" */
  token_type?: string;
}

export interface OauthUserInfo {
  /** @example "user@example.com" */
  email?: string;
  /** @example true */
  email_verified?: boolean;
  /** @example "Doe" */
  family_name?: string;
  /** @example "John" */
  given_name?: string;
  /** @example "en-US" */
  locale?: string;
  /** @example "John Doe" */
  name?: string;
  /** @example "+1234567890" */
  phone_number?: string;
  /** @example false */
  phone_number_verified?: boolean;
  /** @example "https://example.com/avatar.jpg" */
  picture?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174000" */
  sub?: string;
}

export interface PartnerAutomationAction {
  /** @example {"url":"https://api.example.com/webhook"} */
  config?: Record<string, string>;
  /** @example "webhook" */
  type: string;
}

export type PatchActionItemData = ActionItemPartnerActionItemResponse;

export type PatchActionItemError =
  | ActionItemUpdateActionItemError400
  | ErrorsPartnerErrorResponse;

export interface PatchActionItemParams {
  /** Action Item ID */
  id: string;
}

export type PatchMeetingAgendaItemData = MeetingPartnerAgendaItemResponse;

export type PatchMeetingAgendaItemError = ErrorsPartnerErrorResponse;

export interface PatchMeetingAgendaItemParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
  /**
   * Agenda Item ID
   * @format uuid
   */
  itemId: string;
}

export interface ProfileUserProfileResponse {
  /**
   * Timestamp when the user account was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * User's display name
   * @example "John Doe"
   */
  display_name?: string;
  /**
   * User's email address
   * @example "john.doe@example.com"
   */
  email?: string;
  /**
   * Unique identifier for the user
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  id?: string;
  /**
   * Workspace billing plan (FREE, PRO, ELITE, ENT, UNLIMITED)
   * @example "FREE"
   */
  plan_type?: string;
  /**
   * IANA timezone identifier for the user, if known
   * @example "America/Los_Angeles"
   */
  timezone?: string;
  /**
   * ID of the workspace the user belongs to
   * @example "123e4567-e89b-12d3-a456-426614174002"
   */
  workspace_id?: string;
  /**
   * Name of the workspace the user belongs to
   * @example "Acme Corp"
   */
  workspace_name?: string;
  /**
   * User's role in the workspace (e.g., WORKSPACE_OWNER, WORKSPACE_ADMIN, WORKSPACE_MEMBER)
   * @example "WORKSPACE_MEMBER"
   */
  workspace_role?: string;
}

export type RemoveMeetingParticipantByEmailData = any;

export type RemoveMeetingParticipantByEmailError = ErrorsPartnerErrorResponse;

export interface RemoveMeetingParticipantByEmailParams {
  /**
   * Participant email
   * @format email
   */
  email: string;
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export type RemoveMeetingParticipantData = any;

export type RemoveMeetingParticipantError = ErrorsPartnerErrorResponse;

export interface RemoveMeetingParticipantParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
  /**
   * Participant ID
   * @format uuid
   */
  participantId: string;
}

export type RemoveTemplateNextStepData = any;

export type RemoveTemplateNextStepError = ErrorsPartnerErrorResponse;

export interface RemoveTemplateNextStepParams {
  /** Next Step ID */
  nextStepId: string;
  /** Template ID */
  templateId: string;
}

export type ReplaceAppData = SharedPartnerAppResponse;

export type ReplaceAppError =
  | AppManagementUpdateAppError400
  | ErrorsPartnerErrorResponse;

export type ReplaceAppStatusData = SharedPartnerAppResponse;

export type ReplaceAppStatusError =
  | AppManagementUpdateAppStatusError400
  | ErrorsPartnerErrorResponse;

export type ReplaceAutomationData = AutomationAutomationResponse;

export type ReplaceAutomationError =
  | AutomationUpdateAutomationError400
  | ErrorsPartnerErrorResponse;

export interface ReplaceAutomationParams {
  /** Automation ID */
  automationId: string;
}

export type ReplaceCanvasContentData = CanvasReplaceCanvasContentResponse;

export type ReplaceCanvasContentError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export interface ReplaceCanvasContentParams {
  /**
   * Canvas ID
   * @format uuid
   */
  id: string;
}

export type ReplaceIdpConfigData = IdpIdPConfigResponse;

export type ReplaceIdpConfigError =
  | IdpUpdateIdPConfigError400
  | ErrorsPartnerErrorResponse;

export type ReplaceTemplateData = TemplateTemplateResponse;

export type ReplaceTemplateError = ErrorsPartnerErrorResponse;

export type ReplaceTemplateNextStepData = any;

export type ReplaceTemplateNextStepError = ErrorsPartnerErrorResponse;

export interface ReplaceTemplateNextStepParams {
  /** Next Step ID */
  nextStepId: string;
  /** Template ID */
  templateId: string;
}

export interface ReplaceTemplateParams {
  /** Template ID */
  templateId: string;
}

export type ReplaceWebhookFilterData = SharedPartnerAppResponse;

export type ReplaceWebhookFilterError =
  | AppManagementUpdateWebhookFilterError400
  | ErrorsPartnerErrorResponse;

export type ReplaceWebhookStatusData = SharedPartnerAppResponse;

export type ReplaceWebhookStatusError = ErrorsPartnerErrorResponse;

export type RetryWebhookDeliveryData = WebhookWebhookRetryResponse;

export type RetryWebhookDeliveryError = ErrorsPartnerErrorResponse;

export interface RetryWebhookDeliveryParams {
  /** Webhook Delivery ID */
  deliveryId: string;
}

export type RevokeConnectionData = any;

export type RevokeConnectionError = ErrorsPartnerErrorResponse;

export interface RevokeConnectionParams {
  /** Connection ID */
  connectionId: string;
}

export type RevokeOauthTokenData = any;

export type RevokeOauthTokenError =
  | ErrorsErrorResponse
  | ErrorsPartnerErrorResponse;

export interface RevokeOauthTokenPayload {
  /** Token to revoke */
  token: string;
  /** Hint about token type (access_token or refresh_token) */
  token_type_hint?: string;
}

export type RollbackApiKeyData = any;

export type RollbackApiKeyError = ErrorsPartnerErrorResponse;

export type RollbackClientSecretData = any;

export type RollbackClientSecretError = ErrorsPartnerErrorResponse;

export type RotateApiKeyData = CredentialCredentialRotationResponse;

export type RotateApiKeyError =
  | CredentialRotateAPIKeyError400
  | ErrorsPartnerErrorResponse;

export type RotateClientSecretData = CredentialCredentialRotationResponse;

export type RotateClientSecretError =
  | CredentialRotateClientSecretError400
  | ErrorsPartnerErrorResponse;

export type RotateWebhookSecretData = CredentialCredentialRotationResponse;

export type RotateWebhookSecretError =
  | CredentialRotateWebhookSecretError400
  | ErrorsPartnerErrorResponse;

export type SearchMeetingsData = SharedListResponseSharedPartnerMeetingResponse;

export type SearchMeetingsError =
  | MeetingSearchMeetingsError400
  | ErrorsPartnerErrorResponse;

export interface SearchMeetingsParams {
  /** Restrict to meetings that do (true) or do not (false) have action items */
  has_action_items?: boolean;
  /**
   * Maximum items per page (1-100)
   * @default 25
   */
  limit?: number;
  /**
   * Number of items to skip
   * @default 0
   */
  offset?: number;
  /**
   * Comma-separated participant email addresses to filter by
   * @maxLength 500
   */
  participant_emails?: string;
  /**
   * Free-text query matched against the meeting title and email alias (case-insensitive substring) and full-text against the meeting title, summary, and notes. Supports quoted phrases and -exclusions.
   * @maxLength 255
   */
  q?: string;
  /**
   * Inclusive lower bound on start time (ISO 8601 with timezone)
   * @format date-time
   */
  start_time_from?: string;
  /**
   * Inclusive upper bound on start time (ISO 8601 with timezone)
   * @format date-time
   */
  start_time_to?: string;
  /** Filter by meeting status */
  status?: "scheduled" | "completed";
  /**
   * Case-insensitive substring match against the meeting title
   * @maxLength 255
   */
  title_contains?: string;
}

export type SendSessionMessageData = SessionSendMessageResponse;

export type SendSessionMessageError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export interface SendSessionMessageParams {
  /** Session ID */
  id: string;
}

export interface SessionCreateSessionRequest {
  /**
   * Optional context document IDs to prime the agent with specific documents
   * @example ["d4e5f6a7-b8c9-0123-4567-890abcdef012"]
   */
  context_document_ids?: string[];
  /**
   * Optional ID of the meeting to associate this session with (user must be a participant)
   * @example "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
   */
  meeting_id?: string;
  /**
   * First user message to start the conversation (1-10,000 characters)
   * @minLength 1
   * @maxLength 10000
   * @example "Summarize the key decisions from this meeting"
   */
  message: string;
  /** Partner-supplied metadata for tracking (max 10 keys, 256 char keys, 1024 char values) */
  metadata?: Record<string, string>;
}

export interface SessionCreateSessionResponse {
  /**
   * Timestamp when the session was created
   * @example "2026-03-16T14:30:00Z"
   */
  created_at?: string;
  /**
   * Unique identifier for the session
   * @example "f7e6d5c4-b3a2-1098-7654-321fedcba098"
   */
  id?: string;
  /** Initial turn if message was provided */
  initial_turn?: SessionPartnerTurnResponse;
  /**
   * ID of the associated meeting
   * @example "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
   */
  meeting_id?: string;
  /** Partner-supplied metadata */
  metadata?: Record<string, string>;
  /**
   * Current session status: active, closed, or expired
   * @example "active"
   */
  status?: "active" | "closed" | "expired";
}

export interface SessionGetSessionResponse {
  /** Session details */
  session?: SessionPartnerChatSessionResponse;
  /** Pagination info for turns */
  turn_pagination?: SessionTurnPaginationResponse;
  /** Turns in this session (based on turn_limit parameter) */
  turns?: SessionPartnerTurnResponse[];
}

export interface SessionGetTurnResponse {
  /** The requested turn details */
  turn?: SessionPartnerTurnResponse;
}

export interface SessionPartnerAgentMetadataResponse {
  /** Context document IDs the agent referenced */
  referenced_documents?: string[];
  /** Token usage statistics */
  token_usage?: SessionPartnerTokenUsageResponse;
  /** Tools the agent invoked during this turn */
  tool_calls?: SessionPartnerToolCallResponse[];
}

export interface SessionPartnerChatSessionResponse {
  /**
   * Timestamp when the session was created
   * @example "2026-03-16T14:30:00Z"
   */
  created_at?: string;
  /**
   * Unique identifier for the session
   * @example "f7e6d5c4-b3a2-1098-7654-321fedcba098"
   */
  id?: string;
  /**
   * ID of the associated meeting (if any)
   * @example "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
   */
  meeting_id?: string;
  /** Partner-supplied metadata */
  metadata?: Record<string, string>;
  /**
   * Current session status: active, closed, or expired
   * @example "active"
   */
  status?: "active" | "closed" | "expired";
  /**
   * Session title (if any)
   * @example "Quarterly Product Review Planning"
   */
  title?: string;
  /**
   * Total number of turns in this session (user + agent messages)
   * @example 4
   */
  turn_count?: number;
  /**
   * Timestamp when the session was last updated
   * @example "2026-03-16T14:35:12Z"
   */
  updated_at?: string;
}

export interface SessionPartnerTokenUsageResponse {
  /**
   * Number of output tokens
   * @example 200
   */
  completion_tokens?: number;
  /**
   * Number of input tokens
   * @example 150
   */
  prompt_tokens?: number;
  /**
   * Total tokens used
   * @example 350
   */
  total_tokens?: number;
}

export interface SessionPartnerToolCallResponse {
  /**
   * Name of the tool
   * @example "search_meeting_notes"
   */
  name?: string;
  /**
   * Execution status
   * @example "success"
   */
  status?: "success" | "failure";
}

export interface SessionPartnerTurnErrorResponse {
  /**
   * Error code
   * @example "agent_error"
   */
  code?: string;
  /**
   * Human-readable error message
   * @example "Agent processing failed"
   */
  message?: string;
}

export interface SessionPartnerTurnResponse {
  /** Agent execution metadata (present only for role=agent turns) */
  agent_metadata?: SessionPartnerAgentMetadataResponse;
  /**
   * Timestamp when the turn finished processing (null if not completed)
   * @example "2026-03-16T14:30:15Z"
   */
  completed_at?: string;
  /**
   * Message text content
   * @example "Summarize the key decisions from this meeting"
   */
  content?: string;
  /**
   * Timestamp when the turn was created/enqueued
   * @example "2026-03-16T14:30:00Z"
   */
  created_at?: string;
  /** Error details when status=failed */
  error?: SessionPartnerTurnErrorResponse;
  /**
   * Unique identifier for the turn (message ID)
   * @example "turn-uuid-1234"
   */
  id?: string;
  /**
   * Role of the message author: user or agent
   * @example "user"
   */
  role?: "user" | "agent";
  /**
   * Sequence number in the conversation
   * @example 1
   */
  sequence_number?: number;
  /**
   * ID of the session this turn belongs to
   * @example "f7e6d5c4-b3a2-1098-7654-321fedcba098"
   */
  session_id?: string;
  /**
   * Turn processing status: queued, processing, completed, or failed
   * @example "completed"
   */
  status?: "queued" | "processing" | "completed" | "failed";
}

export interface SessionSendMessageRequest {
  /**
   * Optional ID of the meeting to associate this session with (user must be a participant)
   * @example "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
   */
  meeting_id?: string;
  /**
   * User message to add to the conversation (1-10,000 characters)
   * @minLength 1
   * @maxLength 10000
   * @example "Can you create action items from those decisions?"
   */
  message: string;
}

export interface SessionSendMessageResponse {
  /** The created user turn */
  turn?: SessionPartnerTurnResponse;
}

export interface SessionTurnPaginationResponse {
  /**
   * Whether there are more turns
   * @example false
   */
  has_more?: boolean;
  /**
   * Limit used
   * @example 50
   */
  limit?: number;
  /**
   * Current offset
   * @example 0
   */
  offset?: number;
  /**
   * Total turns in the session
   * @example 12
   */
  total?: number;
}

export interface SharedActionButtonResponse {
  /**
   * Icon name from the vocabulary
   * @example "share"
   */
  icon_name?: string;
  /**
   * Unique identifier for the action button
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Whether this is the default action button
   * @example false
   */
  is_default?: boolean;
  /**
   * Name of the action button
   * @example "Send Email"
   */
  name?: string;
}

export interface SharedExecuteNextStepRequest {
  /**
   * Action button ID if triggered via a specific action button
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  action_button_id?: string;
}

export interface SharedExecuteNextStepResponse {
  /**
   * Content format of the generated text
   * @example "markdown"
   */
  content_format?: string;
  /**
   * Unique identifier for the execution log entry
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  execution_log_id?: string;
  /**
   * Generated text content (only included for sync execution of AI-type)
   * @example "# Meeting Summary
   *
   * Key points discussed..."
   */
  generated_text?: string;
  /**
   * Redirect URL for redirect-type next steps
   * @example "https://partner.example.com/invoice?meeting_id=abc"
   */
  redirect_url?: string;
  /**
   * Result ID for AI-type next steps (use to retrieve generated content)
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  result_id?: string;
  /**
   * Execution status
   * @example "completed"
   */
  status?: string;
}

export interface SharedListResponseActionItemPartnerActionItemResponse {
  /** Array of items for the current page */
  items?: ActionItemPartnerActionItemResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseAutomationAutomationResponse {
  /** Array of items for the current page */
  items?: AutomationAutomationResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseBacklogItemPartnerBacklogItemResponse {
  /** Array of items for the current page */
  items?: BacklogItemPartnerBacklogItemResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseCalendarPartnerCalendarEventResponse {
  /** Array of items for the current page */
  items?: CalendarPartnerCalendarEventResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseCanvasCanvasSummaryResponse {
  /** Array of items for the current page */
  items?: CanvasCanvasSummaryResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseConnectionUserConnectionResponse {
  /** Array of items for the current page */
  items?: ConnectionUserConnectionResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseMeetingPartnerAgendaItemResponse {
  /** Array of items for the current page */
  items?: MeetingPartnerAgendaItemResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseMeetingPartnerMeetingParticipantResponse {
  /** Array of items for the current page */
  items?: MeetingPartnerMeetingParticipantResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseMeetingTemplatePartnerMeetingTemplateResponse {
  /** Array of items for the current page */
  items?: MeetingTemplatePartnerMeetingTemplateResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseMeetingTemplateTemplateNextStepResponse {
  /** Array of items for the current page */
  items?: MeetingTemplateTemplateNextStepResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseSessionPartnerChatSessionResponse {
  /** Array of items for the current page */
  items?: SessionPartnerChatSessionResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseSharedActionButtonResponse {
  /** Array of items for the current page */
  items?: SharedActionButtonResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseSharedNextStepResponse {
  /** Array of items for the current page */
  items?: SharedNextStepResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseSharedPartnerMeetingResponse {
  /** Array of items for the current page */
  items?: SharedPartnerMeetingResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseTemplateTemplateNextStepResponse {
  /** Array of items for the current page */
  items?: TemplateTemplateNextStepResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseTemplateTemplateResponse {
  /** Array of items for the current page */
  items?: TemplateTemplateResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseToolkitPartnerToolkitResponse {
  /** Array of items for the current page */
  items?: ToolkitPartnerToolkitResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseToolkitToolkitResponse {
  /** Array of items for the current page */
  items?: ToolkitToolkitResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedListResponseToolkitToolkitWithInstallationResponse {
  /** Array of items for the current page */
  items?: ToolkitToolkitWithInstallationResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of items across all pages
   * @example 100
   */
  total?: number;
}

export interface SharedNextStepResponse {
  /** Action buttons associated with this next step */
  action_buttons?: SharedActionButtonResponse[];
  /**
   * Color for the next step
   * @example "#FF5733"
   */
  color?: string;
  /**
   * Description of the next step
   * @example "Generates an invoice from meeting action items"
   */
  description?: string;
  /**
   * Icon name for the next step
   * @example "receipt"
   */
  icon_name?: string;
  /**
   * Unique identifier for the next step
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Name of the next step
   * @example "Generate Invoice"
   */
  name?: string;
  /**
   * Redirect URL for redirect type next steps
   * @example "https://partner.example.com/invoice"
   */
  redirect_url?: string;
  /**
   * Display order for sorting
   * @example 1
   */
  sort_order?: number;
  /**
   * Type of next step: "ai" or "redirect"
   * @example "ai"
   */
  type?: string;
}

export interface SharedPartnerAppResponse {
  /**
   * OAuth client ID for this partner app
   * @example "partner_1234567890_abcdef123456"
   */
  client_id?: string;
  /**
   * Name of the company that owns this partner app
   * @example "Acme Corp"
   */
  company_name?: string;
  /**
   * Timestamp when the partner app was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Default toolkit ID to auto-install when a workspace is provisioned via this partner app
   * @example "123e4567-e89b-12d3-a456-426614174001"
   */
  default_toolkit_id?: string;
  /**
   * Optional description of the partner app
   * @example "Integrates with our CRM system"
   */
  description?: string;
  /**
   * Unique identifier for the partner app
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Display name of the partner app
   * @example "CRM Integration"
   */
  name?: string;
  /**
   * Primary contact email for this partner app
   * @example "contact@example.com"
   */
  primary_contact_email?: string;
  /**
   * URL-friendly slug for the partner app
   * @example "acme-crm"
   */
  slug?: string;
  /**
   * Current status (active, inactive, suspended)
   * @example "active"
   */
  status?: string;
  /**
   * Timestamp when the partner app was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
  /**
   * Whether webhook delivery is enabled for this partner app
   * @example true
   */
  webhook_enabled?: boolean;
  /** Optional webhook event filter configuration for this partner app */
  webhook_filter?: SharedWebhookFilterResponse;
  /**
   * Webhook URL for receiving event notifications
   * @example "https://api.example.com/webhook"
   */
  webhook_url?: string;
}

export interface SharedPartnerMeetingResponse {
  /**
   * IDs of the meeting templates applied to this meeting
   * @example ["123e4567-e89b-12d3-a456-426614174004"]
   */
  applied_template_ids?: string[];
  /**
   * ID of the linked calendar event, if any
   * @example "123e4567-e89b-12d3-a456-426614174006"
   */
  calendar_event_id?: string;
  /**
   * Timestamp when the meeting was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * ID of the user who created the meeting
   * @example "123e4567-e89b-12d3-a456-426614174003"
   */
  created_by_user_id?: string;
  /**
   * Scheduled end time in RFC3339 format
   * @example "2023-01-01T11:00:00-07:00"
   */
  end_time?: string;
  /**
   * Unique identifier for the meeting
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * A highlighted snippet from the meeting's notes explaining why a `q` search matched. Only populated by search endpoints when a query is provided and the match came from notes content; omitted otherwise (e.g. title-only matches).
   * @example "…ship the **xerographic** sidebar redesign…"
   */
  match_context?: string;
  /**
   * Scheduled start time in RFC3339 format
   * @example "2023-01-01T10:00:00-07:00"
   */
  start_time?: string;
  /**
   * Current status of the meeting
   * @example "completed"
   */
  status?: "draft" | "scheduled" | "in_progress" | "ended" | "completed";
  /**
   * AI-generated summary notes from the meeting
   * @example "Post-Meeting Summarization ..."
   */
  summary_notes?: string;
  /**
   * Title of the meeting
   * @example "Weekly Team Sync"
   */
  title?: string;
  /**
   * Timestamp when the meeting was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
  /**
   * ID of the workspace this meeting belongs to
   * @example "123e4567-e89b-12d3-a456-426614174002"
   */
  workspace_id?: string;
}

export interface SharedTriggerActionButtonRequest {
  /**
   * AddressingValues are submitted form values for integration-mechanism action buttons
   * (e.g. {"object_type":"Account","record_id":"0014X..."} for Salesforce). Persisted
   * verbatim on the action_button_invocation row.
   */
  addressing_values?: Record<string, string>;
  /**
   * Content is the (possibly user-edited) draft body submitted at trigger time.
   * When provided alongside ResultID and the body differs from the stored result,
   * a new next_step_execution_log + next_step_result pair is persisted with
   * execution_mode=MANUAL_EDIT before delivery.
   * @example "Updated meeting summary..."
   */
  content?: string;
  /**
   * ContentFormat is the format of Content (e.g. "markdown"). Defaults to markdown
   * when omitted. Ignored when Content is nil.
   * @example "markdown"
   */
  content_format?: string;
  /**
   * Next step ID if triggered in the context of a next step
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  next_step_id?: string;
  /**
   * Result ID if triggered in the context of a next step result
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  result_id?: string;
}

export interface SharedTriggerActionButtonResponse {
  /**
   * InvocationID is the persisted action_button_invocation row ID created at trigger time.
   * @example "019ddf5f-2e7c-7e0e-8f9e-12d3a4567ab0"
   */
  invocation_id?: string;
  /**
   * Success message
   * @example "Action button triggered successfully"
   */
  message?: string;
}

export interface SharedV1UserRef {
  /** @example "john.doe@example.com" */
  email?: string;
  /** @example "John Doe" */
  name?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174003" */
  user_id?: string;
}

export interface SharedWebhookFilterResponse {
  /**
   * Event types included in the filter configuration
   * @example ["meeting.created","action_item.updated"]
   */
  events?: string[];
  /**
   * Filter mode controlling how events are matched
   * @example "include"
   */
  type?: string;
}

export interface SsoErrorResponse {
  /** @example "sso_authentication_failed" */
  code?: string;
  /** @example "Authentication failed" */
  message?: string;
}

export interface SsoInitiateResponse {
  /** @example "https://idp.example.com/authorize?client_id=abc123&..." */
  authorization_url?: string;
  /** @example "sess_abc123def456" */
  session_id?: string;
}

export interface SsoPartnerSSOInfoResponse {
  /** @example "https://cdn.example.com/logos/acme.png" */
  co_brand_logo_url?: string;
  /** @example "Powered by Contio" */
  co_brand_name?: string;
  /** @example true */
  has_idp_config?: boolean;
  /** @example true */
  is_active?: boolean;
  /** @example "Acme CRM" */
  name?: string;
  /** @example "acme-crm" */
  slug?: string;
}

export interface SsoSessionStatusResponse {
  /** @example "Session expired" */
  error?: string;
  /** @example "pending" */
  status?: string;
  /** @example "web" */
  target?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174000" */
  user_id?: string;
}

export interface TemplateAddToTemplateRequest {
  /** @example false */
  autopilot?: boolean;
  /** @example "123e4567-e89b-12d3-a456-426614174000" */
  next_step_id: string;
  /** @example 1 */
  sort_order?: number;
}

export interface TemplateCreateTemplateRequest {
  /**
   * Optional ID of an existing meeting to use as the source for the template's content.
   * The meeting's agenda items, participants, and talking points will be copied to the new template.
   * The partner must have access to the workspace containing the meeting.
   * @example "123e4567-e89b-12d3-a456-426614174002"
   */
  backing_meeting_id?: string;
  /**
   * Optional description of the template
   * @maxLength 1000
   * @example "Invoice template for new clients"
   */
  description?: string;
  /**
   * Name of the template
   * @minLength 1
   * @maxLength 255
   * @example "Invoice Template"
   */
  name: string;
}

export interface TemplateTemplateNextStepResponse {
  /**
   * Whether autopilot is enabled for this next step on the template
   * @example true
   */
  autopilot?: boolean;
  /**
   * Unique identifier for the next step
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Name of the next step
   * @example "Generate Invoice"
   */
  name?: string;
  /**
   * Sort order of the next step
   * @example 1
   */
  sort_order?: number;
}

export interface TemplateTemplateResponse {
  /**
   * BackingMeetingID is the ID of the meeting this template was created from, if any
   * @example "123e4567-e89b-12d3-a456-426614174002"
   */
  backing_meeting_id?: string;
  /**
   * Timestamp when the template was created
   * @example "2024-01-01T00:00:00Z"
   */
  created_at?: string;
  /** @example "Invoice template for new clients" */
  description?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174001" */
  id?: string;
  /** @example "Invoice Template" */
  name?: string;
  /**
   * Timestamp when the template was last updated
   * @example "2024-01-01T00:00:00Z"
   */
  updated_at?: string;
}

export interface TemplateUpdateTemplateNextStepRequest {
  /** @example true */
  autopilot?: boolean;
}

export interface TemplateUpdateTemplateRequest {
  /**
   * Optional description of the template
   * @maxLength 1000
   * @example "Updated invoice template for new clients"
   */
  description?: string;
  /**
   * Name of the template
   * @minLength 1
   * @maxLength 255
   * @example "Updated Invoice Template"
   */
  name?: string;
}

export interface ToolkitConflictInfoResponse {
  /** @example "name_collision" */
  conflict_type?: string;
  /** @example "Generate Invoice" */
  entity_name?: string;
  /** @example "next_step" */
  entity_type?: string;
  /** @example "abc-123" */
  existing_entity_id?: string;
  /**
   * separated due to formatting for long example
   * @example "A next step with this name already exists for this partner app"
   */
  message?: string;
  /** @example "informational" */
  resolution?: string;
}

export interface ToolkitCreateToolkitRequest {
  /**
   * @maxLength 1000
   * @example "Complete sales workflow toolkit"
   */
  description?: string;
  /** DryRun validates the manifest without creating the toolkit */
  dry_run?: boolean;
  manifest: ToolkitToolkitManifestRequest;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Sales Pipeline Toolkit"
   */
  name: string;
  /**
   * @minLength 1
   * @maxLength 100
   * @example "sales-pipeline"
   */
  slug: string;
  /** @example "1.0.0" */
  version: string;
}

export interface ToolkitCreateToolkitResponse {
  conflicts?: ToolkitConflictInfoResponse[];
  summary?: ToolkitManifestSummaryResponse;
  toolkit?: ToolkitToolkitResponse;
  validation?: ToolkitValidationResultResponse;
}

export interface ToolkitCreateVersionRequest {
  /**
   * Changelog describes the changes in this version
   * @maxLength 5000
   * @example "Added new action button for CRM sync"
   */
  changelog?: string;
  /** DryRun validates the manifest without creating the version */
  dry_run?: boolean;
  /** Manifest is the toolkit manifest for this version */
  manifest: ToolkitToolkitManifestRequest;
  /**
   * VersionLabel is a human-readable label for this version (e.g., "2.0.0")
   * @minLength 1
   * @maxLength 50
   * @example "2.0.0"
   */
  version_label: string;
}

export interface ToolkitCreateVersionResponse {
  conflicts?: ToolkitConflictInfoResponse[];
  summary?: ToolkitManifestSummaryResponse;
  validation?: ToolkitValidationResultResponse;
  version?: ToolkitVersionResponse;
}

export interface ToolkitEntityMapResponse {
  /** Action button RefID → database UUID mappings */
  action_buttons?: Record<string, string>;
  /** Next step RefID → database UUID mappings */
  next_steps?: Record<string, string>;
  /** Shortcut RefID → database UUID mappings */
  shortcuts?: Record<string, string>;
  /** Template RefID → database UUID mappings */
  templates?: Record<string, string>;
}

export interface ToolkitExportEntitiesRequest {
  /** ActionButtonIDs lists standalone action button IDs to include */
  action_button_ids?: string[];
  /**
   * Description is an optional description for the exported manifest metadata
   * @maxLength 1000
   */
  description?: string;
  /**
   * Name is an optional name for the exported manifest metadata
   * @maxLength 255
   */
  name?: string;
  /** NextStepIDs lists next step IDs to include (auto-discovers action buttons) */
  next_step_ids?: string[];
  /** ShortcutIDs lists shortcut IDs to include */
  shortcut_ids?: string[];
  /** TemplateIDs lists meeting template IDs to include (auto-discovers next steps and action buttons) */
  template_ids?: string[];
}

export interface ToolkitExportMetadataResponse {
  description?: string;
  name?: string;
  slug?: string;
  version?: string;
}

export interface ToolkitExportResponse {
  manifest?: ToolkitToolkitManifestRequest;
  metadata?: ToolkitExportMetadataResponse;
  summary?: ToolkitExportSummaryResponse;
  warnings?: ToolkitExportWarningResponse[];
}

export interface ToolkitExportSummaryResponse {
  action_buttons?: number;
  next_steps?: number;
  shortcuts?: number;
  templates?: number;
}

export interface ToolkitExportWarningResponse {
  code?: string;
  entity_name?: string;
  entity_type?: string;
  message?: string;
}

export interface ToolkitInstallationResponse {
  /** Mapping of manifest $id values to database UUIDs for entities created during installation */
  entities?: ToolkitEntityMapResponse;
  /**
   * Unique identifier for the installation
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Timestamp when the toolkit was installed
   * @example "2023-01-01T00:00:00Z"
   */
  installed_at?: string;
  /**
   * ID of the user who installed the toolkit
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  installed_by?: string;
  /**
   * ID of the installed toolkit
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  toolkit_id?: string;
  /**
   * ID of the workspace where the toolkit is installed
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  workspace_id?: string;
}

export interface ToolkitListInstallationsResponse {
  /** Installations on the current page */
  items?: ToolkitToolkitInstallationItemResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /** Aggregate counts across all partner workspaces (active, opted_out, never_installed) */
  summary?: ToolkitToolkitInstallationSummaryResponse;
  /**
   * Total number of workspaces connected to the partner app
   * @example 162
   */
  total_connected_workspaces?: number;
}

export interface ToolkitManifestActionButton {
  /**
   * ID references an existing action button (mutually exclusive with Spec)
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /** Spec defines a new action button to create on installation (mutually exclusive with ID) */
  spec?: ToolkitManifestActionButtonSpec;
}

export interface ToolkitManifestActionButtonSpec {
  /**
   * RefID is the manifest-internal identifier for this entity (used by $ref in other entries)
   * @maxLength 100
   * @example "my-action-button"
   */
  $id?: string;
  /**
   * Content format: rich_text, markdown, plain_text, html
   * @example "plain_text"
   */
  content_format: "rich_text" | "markdown" | "plain_text" | "html";
  /**
   * Delivery mechanism: clipboard, email, os_email_client, file_download, integration, webhook, redirect, canvas
   * @example "webhook"
   */
  delivery_mechanism:
    | "clipboard"
    | "email"
    | "os_email_client"
    | "file_download"
    | "integration"
    | "webhook"
    | "redirect"
    | "canvas";
  /**
   * File format for file delivery
   * @maxLength 50
   * @example "pdf"
   */
  file_format?: string;
  /**
   * Icon name from the vocabulary
   * @maxLength 100
   * @example "share"
   */
  icon_name?: string;
  /**
   * Integration type
   * @maxLength 100
   * @example "salesforce"
   */
  integration_type?: string;
  /**
   * Whether this is the default action for a next step
   * @example false
   */
  is_default_for_next_step?: boolean;
  /**
   * Name of the action button
   * @minLength 1
   * @maxLength 255
   * @example "Send to CRM"
   */
  name: string;
  /**
   * Redirect URL for redirect delivery
   * @maxLength 2000
   * @example "https://app.example.com/action"
   */
  redirect_url?: string;
  /**
   * Whether this action requires a connected integration
   * @example false
   */
  requires_connected_integration?: boolean;
  /**
   * Slug is a human-readable URL-safe identifier. Declaring a slug that matches an
   * active SYSTEM action button binds to that button by reference instead of creating
   * a workspace-owned copy (CON-6666).
   * @maxLength 63
   * @example "save-as-canvas"
   */
  slug?: string;
  /**
   * Sort order for display
   * @example 1
   */
  sort_order?: number;
  /**
   * Webhook URL for webhook delivery
   * @maxLength 2000
   * @example "https://api.example.com/webhook"
   */
  webhook_url?: string;
}

export interface ToolkitManifestAgendaItemSpec {
  /** Content is the rich text body content (markdown) for DISCUSSION-type items */
  content?: string;
  /**
   * Description is an optional short description/subtitle
   * @maxLength 1000
   * @example "Review current quarter pipeline status"
   */
  description?: string;
  /**
   * ItemType is the agenda item type (DISCUSSION, ACTION_ITEM_RECAP, BREAK, ADJOURN, etc.)
   * @example "DISCUSSION"
   */
  item_type: string;
  /**
   * Sequence controls the display order. Decimal fractional index.
   * @maxLength 255
   * @example "100"
   */
  sequence?: string;
  /**
   * TimeAllocationMinutes is the suggested time allocation in minutes
   * @example 15
   */
  time_allocation_minutes?: number;
  /**
   * Title is the agenda item's title
   * @minLength 1
   * @maxLength 255
   * @example "Pipeline Review"
   */
  title: string;
}

/** Error response for rejected canvas template content (422). Includes one entry per violation. */
export interface ToolkitManifestContentErrorResponse {
  /**
   * Unique identifier for the error type, useful for programmatic error handling
   * @example "toolkit_manifest_content_unsupported"
   */
  code?: string;
  /**
   * User-friendly description of what went wrong
   * @example "toolkit manifest content is not supported: canvas template content must stay within the canvas Markdown subset (no images, attachment references or raw HTML): canvas template "kickoff": line 3: image source must be rome-att://<canvasId>/<attachmentId> (unsupported_image_source)"
   */
  error?: string;
  /** Deprecated: use error. Set on the idempotency_key_reuse 422, which shares this status. */
  message?: string;
  /**
   * Request identifier to correlate errors with logs
   * @example "abc123xyz"
   */
  request_id?: string;
  /** One entry per rejected canvas template field, at most 50; set only on content rejections */
  violations?: ToolkitManifestValidationErrorResponse[];
}

export interface ToolkitManifestNextStep {
  /** ActionButtons defines the action buttons to attach to this next step with junction fields */
  action_buttons?: ToolkitNextStepActionButtonRelation[];
  /** DefaultActionButton specifies the default action button for this next step (by $ref or $id) */
  default_action_button?: ToolkitManifestRef;
  /**
   * ID references an existing next step (mutually exclusive with Spec)
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /** Spec defines a new next step to create on installation (mutually exclusive with ID) */
  spec?: ToolkitManifestNextStepSpec;
}

export interface ToolkitManifestNextStepSpec {
  /**
   * RefID is the manifest-internal identifier for this entity (used by $ref in other entries)
   * @maxLength 100
   * @example "my-next-step"
   */
  $id?: string;
  /**
   * AI prompt for AI-type next steps
   * @example "Generate an invoice..."
   */
  ai_prompt?: string;
  /**
   * Color for display
   * @maxLength 50
   * @example "#FF5733"
   */
  color?: string;
  /**
   * Description of the next step
   * @maxLength 1000
   * @example "Generates an invoice from meeting notes"
   */
  description?: string;
  /**
   * Icon name for display
   * @maxLength 100
   * @example "receipt"
   */
  icon_name?: string;
  /**
   * Name of the next step
   * @minLength 1
   * @maxLength 255
   * @example "Generate Invoice"
   */
  name: string;
  /**
   * Redirect URL for redirect-type next steps
   * @maxLength 2000
   * @example "https://partner.example.com/invoice"
   */
  redirect_url?: string;
  /**
   * Sort order for display
   * @example 1
   */
  sort_order?: number;
  /**
   * Type of next step: "ai" or "redirect"
   * @example "ai"
   */
  type: "ai" | "redirect";
}

export interface ToolkitManifestParticipantSpec {
  /**
   * Email is the participant's email address
   * @example "sarah@acme.com"
   */
  email: string;
  /**
   * Name is the participant's display name
   * @minLength 1
   * @maxLength 255
   * @example "Sarah Chen"
   */
  name: string;
  /**
   * Role is the participant's meeting role (EDITOR or VIEWER)
   * @example "EDITOR"
   */
  role: "EDITOR" | "VIEWER";
}

export interface ToolkitManifestRef {
  /**
   * ID references an existing entity by its database ID
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  $id?: string;
  /**
   * Ref references an entity defined in the same manifest via its $id value
   * @example "my-next-step"
   */
  $ref?: string;
}

export interface ToolkitManifestShortcut {
  /**
   * ID references an existing shortcut (mutually exclusive with Spec)
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /** Spec defines a new shortcut to create on installation (mutually exclusive with ID) */
  spec?: ToolkitManifestShortcutSpec;
}

export interface ToolkitManifestShortcutSpec {
  /**
   * RefID is the manifest-internal identifier for this entity (used by $ref in other entries)
   * @maxLength 100
   * @example "my-shortcut"
   */
  $id?: string;
  /**
   * Color for display
   * @maxLength 50
   * @example "#4F46E5"
   */
  color?: string;
  /**
   * Description of the shortcut
   * @maxLength 1000
   * @example "Generates a concise meeting summary"
   */
  description?: string;
  /**
   * IconName specifies which FontAwesome icon to display (e.g., "faLightbulb", "faBolt")
   * @maxLength 100
   * @example "faLightbulb"
   */
  icon_name?: string;
  /**
   * Name of the shortcut
   * @minLength 1
   * @maxLength 255
   * @example "Summarize Meeting"
   */
  name: string;
  /**
   * AI prompt template
   * @example "Summarize the key points discussed in this meeting."
   */
  prompt: string;
  /**
   * Surfaces defines which UI surfaces this shortcut should appear on
   * @maxItems 5
   */
  surfaces?: ToolkitManifestShortcutSurfaceInput[];
}

export interface ToolkitManifestShortcutSurfaceInput {
  /**
   * Position on the surface (1-10)
   * @min 1
   * @max 10
   * @example 1
   */
  position: number;
  /**
   * Surface name (HOME, MEETING_PREPARE, MEETING_RUN, MEETING_REVIEW, CANVAS)
   * @example "HOME"
   */
  surface: string;
}

export interface ToolkitManifestSummaryResponse {
  action_buttons?: number;
  next_steps?: number;
  shortcuts?: number;
  templates?: number;
}

export interface ToolkitManifestTemplate {
  /**
   * ID references an existing template (mutually exclusive with Spec)
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /** NextSteps defines the next steps to attach to this template with junction fields */
  next_steps?: ToolkitTemplateNextStepRelation[];
  /** Spec defines a new template to create on installation (mutually exclusive with ID) */
  spec?: ToolkitManifestTemplateSpec;
}

export interface ToolkitManifestTemplateSpec {
  /**
   * RefID is the manifest-internal identifier for this entity (used by $ref in other entries)
   * @maxLength 100
   * @example "my-template"
   */
  $id?: string;
  /**
   * ActionItemsPrompt is a custom AI recap prompt used when generating action items
   * @example "Include an owner for each item"
   */
  action_items_prompt?: string;
  /** AgendaItems defines the template's agenda items */
  agenda_items?: ToolkitManifestAgendaItemSpec[];
  /**
   * BackingMeetingID references an existing meeting to use as the content source for this template.
   * Mutually exclusive with inline content fields.
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  backing_meeting_id?: string;
  /**
   * Description of the template
   * @maxLength 1000
   * @example "Template for sales meetings"
   */
  description?: string;
  /**
   * DetailLevel controls the granularity of meeting notes
   * @example "STANDARD"
   */
  detail_level?: "BULLET_POINTS" | "STANDARD" | "VERBATIM";
  /**
   * MeetingDurationSeconds is the default meeting duration in seconds
   * @example 3600
   */
  meeting_duration_seconds?: number;
  /**
   * Name of the template
   * @minLength 1
   * @maxLength 255
   * @example "Sales Meeting Template"
   */
  name: string;
  /**
   * NotesPrompt is a custom AI recap prompt used when generating notes
   * @example "Summarize decisions only"
   */
  notes_prompt?: string;
  /** Participants defines the template's default participants */
  participants?: ToolkitManifestParticipantSpec[];
  /**
   * StartTimeOffsetSeconds is the default start time as seconds from UTC midnight (-1 means untimed)
   * @example 36000
   */
  start_time_offset_seconds?: number;
  /**
   * --- Inline meeting content (portable) ---
   * Title is the meeting title for the template
   * @maxLength 255
   * @example "Weekly Sales Standup"
   */
  title?: string;
}

export interface ToolkitManifestValidationErrorResponse {
  /** @example "MISSING_REQUIRED" */
  code?: string;
  /** @example "name is required" */
  message?: string;
  /** @example "next_steps[0]" */
  path?: string;
}

export interface ToolkitNextStepActionButtonRelation {
  /** ActionButton is the reference to the action button entity ($ref or $id) */
  action_button: ToolkitManifestRef;
  /**
   * SortOrder is the display order of the action button within the next step
   * @example 1
   */
  sort_order?: number;
}

export interface ToolkitPartnerToolkitResponse {
  /**
   * Number of action buttons in the toolkit
   * @example 2
   */
  action_buttons_count?: number;
  /**
   * Timestamp when the toolkit was created
   * @example "2023-01-01T00:00:00Z"
   */
  created_at?: string;
  /**
   * Description of the toolkit
   * @example "A comprehensive toolkit for sales meetings"
   */
  description?: string;
  /**
   * Unique identifier for the toolkit
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
  /**
   * Whether the toolkit is active
   * @example true
   */
  is_active?: boolean;
  /**
   * Name of the toolkit
   * @example "Sales Meeting Toolkit"
   */
  name?: string;
  /**
   * Number of next steps in the toolkit
   * @example 5
   */
  next_steps_count?: number;
  /**
   * Ownership type of the toolkit
   * @example "PARTNER"
   */
  ownership_type?: "SYSTEM" | "PARTNER";
  /**
   * URL-friendly slug for the toolkit
   * @example "sales-meeting-toolkit"
   */
  slug?: string;
  /**
   * Number of templates in the toolkit
   * @example 3
   */
  templates_count?: number;
  /**
   * Timestamp when the toolkit was last updated
   * @example "2023-01-01T00:00:00Z"
   */
  updated_at?: string;
  /**
   * Version of the toolkit
   * @example "1.0.0"
   */
  version?: string;
}

export interface ToolkitTemplateNextStepRelation {
  /**
   * Autopilot indicates if the next step should auto-execute when the meeting is finalized
   * @example false
   */
  autopilot?: boolean;
  /** NextStep is the reference to the next step entity ($ref or $id) */
  next_step: ToolkitManifestRef;
  /**
   * SortOrder is the display order of the next step within the template
   * @example 1
   */
  sort_order?: number;
}

export interface ToolkitToolkitInstallationItemResponse {
  /**
   * Timestamp when the installation was created (active installations only)
   * @example "2026-04-15T10:30:00Z"
   */
  installed_at?: string;
  /**
   * Installation status: "active" or "opted_out"
   * @example "active"
   */
  status?: "active" | "opted_out";
  /**
   * Timestamp when the workspace opted out (opted_out installations only)
   * @example "2026-05-01T14:00:00Z"
   */
  uninstalled_at?: string;
  /**
   * Human-readable version label of the installed toolkit version (active installations only)
   * @example "1.2.0"
   */
  version_label?: string;
  /**
   * ID of the workspace where the toolkit is (or was) installed
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  workspace_id?: string;
  /**
   * Display name of the workspace
   * @example "Acme Corp"
   */
  workspace_name?: string;
}

export type ToolkitToolkitInstallationStatus = "active" | "opted_out";

export interface ToolkitToolkitInstallationSummaryResponse {
  /**
   * Number of workspaces with the toolkit currently installed
   * @example 142
   */
  active?: number;
  /**
   * Number of partner workspaces that have never installed the toolkit
   * @example 12
   */
  never_installed?: number;
  /**
   * Number of workspaces that have opted out of the toolkit
   * @example 8
   */
  opted_out?: number;
}

export interface ToolkitToolkitManifestRequest {
  /**
   * Action buttons included in the toolkit
   * Note: No omitempty - empty slices should serialize as [] for API consistency
   */
  action_buttons?: ToolkitManifestActionButton[];
  /**
   * Next steps included in the toolkit
   * Note: No omitempty - empty slices should serialize as [] for API consistency
   */
  next_steps?: ToolkitManifestNextStep[];
  /**
   * Shortcuts included in the toolkit
   * Note: No omitempty - empty slices should serialize as [] for API consistency
   */
  shortcuts?: ToolkitManifestShortcut[];
  /**
   * Templates included in the toolkit
   * Note: No omitempty - empty slices should serialize as [] for API consistency
   */
  templates?: ToolkitManifestTemplate[];
  /** Default AI persona/behavioral instructions for the toolkit */
  toolkit_prompt?: string;
}

export interface ToolkitToolkitResponse {
  /** @example true */
  auto_install_on_new_workspaces?: boolean;
  /** @example true */
  auto_propagate?: boolean;
  /** @example "2023-01-01T00:00:00Z" */
  created_at?: string;
  /** @example "Complete sales workflow toolkit" */
  description?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174000" */
  id?: string;
  /** @example true */
  is_active?: boolean;
  manifest?: ToolkitToolkitManifestRequest;
  /** @example "Sales Pipeline Toolkit" */
  name?: string;
  /** @example "PARTNER" */
  ownership_type?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174001" */
  partner_app_id?: string;
  /** @example "sales-pipeline" */
  slug?: string;
  /** @example "2023-01-01T00:00:00Z" */
  updated_at?: string;
  /** @example "1.0.0" */
  version?: string;
}

export interface ToolkitToolkitWithInstallationResponse {
  /** Installation details (nil if not installed) */
  installation?: ToolkitInstallationResponse;
  /** Toolkit details */
  toolkit?: ToolkitPartnerToolkitResponse;
}

export interface ToolkitUpdateToolkitRequest {
  /**
   * AutoInstallOnNewWorkspaces, when set, controls whether the toolkit is automatically
   * installed on newly provisioned partner workspaces. Pointer semantics preserve
   * true PATCH behavior — only provided fields are updated.
   * @example true
   */
  auto_install_on_new_workspaces?: boolean;
  /**
   * AutoPropagate, when set, controls whether newly published toolkit versions are
   * automatically propagated to existing installations. Pointer semantics preserve
   * true PATCH behavior — only provided fields are updated.
   * @example true
   */
  auto_propagate?: boolean;
  /**
   * @maxLength 1000
   * @example "Updated description"
   */
  description?: string;
  is_active?: boolean;
  /**
   * Deprecated: Manifest is no longer accepted via this endpoint. Use the toolkit versioning
   * API instead: POST /v1/partner/admin/toolkits/{toolkitId}/versions to create a draft,
   * then POST /v1/partner/admin/toolkits/{toolkitId}/versions/{versionId}/publish to publish it.
   * Providing this field will return HTTP 409 Conflict.
   */
  manifest?: ToolkitToolkitManifestRequest;
  /**
   * @minLength 1
   * @maxLength 255
   * @example "Updated Toolkit Name"
   */
  name?: string;
  /**
   * Deprecated: Version is no longer accepted via this endpoint. Use the toolkit versioning
   * API instead: POST /v1/partner/admin/toolkits/{toolkitId}/versions to create a draft,
   * then POST /v1/partner/admin/toolkits/{toolkitId}/versions/{versionId}/publish to publish it.
   * Providing this field will return HTTP 409 Conflict.
   * @example "1.1.0"
   */
  version?: string;
}

export interface ToolkitUpdateVersionRequest {
  /**
   * Changelog describes the changes in this version
   * @maxLength 5000
   * @example "Bug fixes and improvements"
   */
  changelog?: string;
  /** Manifest is the toolkit manifest for this version */
  manifest?: ToolkitToolkitManifestRequest;
  /**
   * VersionLabel is a human-readable label for this version
   * @minLength 1
   * @maxLength 50
   * @example "2.0.1"
   */
  version_label?: string;
}

export interface ToolkitValidationResultResponse {
  errors?: ToolkitManifestValidationErrorResponse[];
  valid?: boolean;
  warnings?: ToolkitManifestValidationErrorResponse[];
}

export interface ToolkitVersionResponse {
  /** @example "Added new features" */
  changelog?: string;
  /** @example "2023-01-01T00:00:00Z" */
  created_at?: string;
  /** @example "user-123" */
  created_by?: string;
  /** @example "2023-06-01T00:00:00Z" */
  deprecated_at?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174000" */
  id?: string;
  manifest?: ToolkitToolkitManifestRequest;
  /** @example "2023-01-01T00:00:00Z" */
  published_at?: string;
  /** @example "DRAFT" */
  status?: string;
  /** @example "123e4567-e89b-12d3-a456-426614174001" */
  toolkit_id?: string;
  /** @example "2023-01-01T00:00:00Z" */
  updated_at?: string;
  /** @example "2.0.0" */
  version_label?: string;
  /** @example 2 */
  version_number?: number;
}

export interface AudioTranscriptImportStatusResponse {
  completed_at?: string;
  created_at?: string;
  failure_code?: string;
  job_id?: string;
  kind?: string;
  meeting_id?: string;
  state?: string;
  transcript_id?: string;
  updated_at?: string;
}

export interface TranscriptImportResponse {
  duration_seconds?: number;
  ended_at?: string;
  kind?: string;
  meeting_id?: string;
  segments_count?: number;
  started_at?: string;
  transcript_id?: string;
}

export type TriggerMeetingActionButtonData = SharedTriggerActionButtonResponse;

export type TriggerMeetingActionButtonError = ErrorsPartnerErrorResponse;

export interface TriggerMeetingActionButtonParams {
  /** Action Button ID */
  buttonId: string;
  /** Meeting ID */
  id: string;
}

export type UninstallToolkitData = any;

export type UninstallToolkitError = ErrorsPartnerErrorResponse;

export interface UninstallToolkitParams {
  /**
   * Toolkit ID
   * @format uuid
   */
  toolkitId: string;
  /**
   * Workspace ID (must be the authenticated user's workspace)
   * @format uuid
   */
  workspaceId: string;
}

export type UnlinkCalendarEventData = CalendarLinkCalendarEventResponse;

export type UnlinkCalendarEventError = ErrorsPartnerErrorResponse;

export interface UnlinkCalendarEventParams {
  /**
   * Meeting ID
   * @example ""123e4567-e89b-12d3-a456-426614174000""
   */
  id: string;
}

export type UpdateActionItemData = ActionItemPartnerActionItemResponse;

export type UpdateActionItemError =
  | ActionItemUpdateActionItemError400
  | ErrorsPartnerErrorResponse;

export interface UpdateActionItemParams {
  /** Action Item ID */
  id: string;
}

export type UpdateAppData = SharedPartnerAppResponse;

export type UpdateAppError =
  | AppManagementUpdateAppError400
  | ErrorsPartnerErrorResponse;

export type UpdateAutomationData = AutomationAutomationResponse;

export type UpdateAutomationError =
  | AutomationUpdateAutomationError400
  | ErrorsPartnerErrorResponse;

export interface UpdateAutomationParams {
  /** Automation ID */
  automationId: string;
}

export type UpdateBacklogItemData = BacklogItemPartnerBacklogItemResponse;

export type UpdateBacklogItemError = ErrorsPartnerErrorResponse;

export interface UpdateBacklogItemParams {
  /**
   * Backlog item ID
   * @format uuid
   */
  id: string;
}

export type UpdateCanvasData = CanvasCanvasResponse;

export type UpdateCanvasError =
  | ErrorsPartnerErrorResponse
  | GatingFeatureNotAvailableResponse;

export interface UpdateCanvasParams {
  /**
   * Canvas ID
   * @format uuid
   */
  id: string;
}

export type UpdateIdpConfigData = IdpIdPConfigResponse;

export type UpdateIdpConfigError =
  | IdpUpdateIdPConfigError400
  | ErrorsPartnerErrorResponse;

export type UpdateMeetingAgendaItemData = MeetingPartnerAgendaItemResponse;

export type UpdateMeetingAgendaItemError = ErrorsPartnerErrorResponse;

export interface UpdateMeetingAgendaItemParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
  /**
   * Agenda Item ID
   * @format uuid
   */
  itemId: string;
}

export type UpdateMeetingData = SharedPartnerMeetingResponse;

export type UpdateMeetingError =
  | MeetingUpdateMeetingError400
  | ErrorsPartnerErrorResponse;

export interface UpdateMeetingParams {
  /** Meeting ID */
  id: string;
}

export type UpdateTemplateData = TemplateTemplateResponse;

export type UpdateTemplateError = ErrorsPartnerErrorResponse;

export interface UpdateTemplateParams {
  /** Template ID */
  templateId: string;
}

export type UploadMeetingContextData = ContextMeetingContextResponse;

export type UploadMeetingContextError = ErrorsPartnerErrorResponse;

export interface UploadMeetingContextParams {
  /**
   * Meeting ID
   * @format uuid
   */
  id: string;
}

export interface UploadMeetingContextPayload {
  /** Logical context type */
  context_type?: string;
  /** Context file */
  file: File;
  /** Source format (json,csv,tsv,xml,html,yaml,md,txt) */
  source_format: string;
  /** Context title */
  title?: string;
}

export type VerifyPartnerAuthData = OauthPartnerAuthResponse;

export type VerifyPartnerAuthError = ErrorsErrorResponse;

export type VerifySsoCallbackError = string | Record<string, unknown>;

export interface VerifySsoCallbackParams {
  /** Authorization code from IdP */
  code?: string;
  /** Error code if authentication failed */
  error?: string;
  /** Error description if authentication failed */
  error_description?: string;
  /** State parameter for session validation */
  state: string;
}

export interface WebhookWebhookDeliveriesResponse {
  /** Array of webhook delivery records */
  deliveries?: WebhookWebhookDeliveryResponse[];
  /**
   * Maximum number of items per page
   * @example 50
   */
  limit?: number;
  /**
   * Number of items skipped from the beginning
   * @example 0
   */
  offset?: number;
  /**
   * Total number of deliveries matching the filter
   * @example 25
   */
  total?: number;
}

export interface WebhookWebhookDeliveryResponse {
  /**
   * Timestamp when the delivery was created
   * @example "2024-01-14T10:00:00Z"
   */
  created_at?: string;
  /**
   * When the webhook was successfully delivered
   * @example "2024-01-14T10:30:00Z"
   */
  delivered_at?: string;
  /**
   * Current delivery status (pending, delivered, failed, abandoned)
   * @example "delivered"
   */
  delivery_status?: string;
  /**
   * Error message if delivery failed
   * @example ""
   */
  error_message?: string;
  /**
   * ID of the event that triggered this delivery
   * @example "123e4567-e89b-12d3-a456-426614174006"
   */
  event_id?: string;
  /**
   * Type of event that triggered this webhook
   * @example "action_item_created"
   */
  event_type?: string;
  /**
   * HTTP status code returned by the webhook endpoint
   * @example 200
   */
  http_status_code?: number;
  /**
   * Unique identifier for the webhook delivery
   * @example "123e4567-e89b-12d3-a456-426614174005"
   */
  id?: string;
  /**
   * When the next retry attempt will be made (if applicable)
   * @example "2024-01-15T10:30:00Z"
   */
  next_retry_at?: string;
  /**
   * ID of the partner app this delivery belongs to
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  partner_app_id?: string;
  /**
   * Number of retry attempts made
   * @example 0
   */
  retry_count?: number;
}

export interface WebhookWebhookRetryResponse {
  /**
   * ID of the webhook delivery that was retried
   * @example "123e4567-e89b-12d3-a456-426614174005"
   */
  delivery_id?: string;
  /**
   * Human-readable status message
   * @example "Webhook delivery retry scheduled successfully"
   */
  message?: string;
  /**
   * When the next retry attempt will be made (null when not scheduled)
   * @example "2024-01-15T10:30:00Z"
   */
  next_retry_at?: string;
  /**
   * Number of retry attempts made so far
   * @example 1
   */
  retry_count?: number;
  /**
   * Whether a retry has been scheduled
   * @example true
   */
  retry_scheduled?: boolean;
}
