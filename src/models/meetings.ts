/**
 * Meeting-related type definitions for the Contio Partner API
 */

export interface Meeting {
  id: string;
  title: string;
  summary_notes?: string;
  start_time?: string;
  end_time?: string;
  status: MeetingStatus;
  workspace_id: string;
  created_by_user_id: string;
  created_at: string;
  updated_at: string;
  applied_template_ids?: string[]; // IDs of templates applied to the meeting
  /**
   * Highlighted snippet from the meeting's notes explaining why a search `q`
   * matched. Only populated by `searchMeetings` when the match came from
   * notes content; omitted otherwise (e.g. title-only matches).
   */
  match_context?: string;
}

export type MeetingStatus =
  | 'draft'
  | 'scheduled'
  | 'in_progress'
  | 'ended'
  | 'completed';

export type DetailLevel =
  | 'BULLET_POINTS'
  | 'STANDARD'
  | 'VERBATIM';

export interface CreateMeetingRequest {
  title: string;
  start_time?: string;
  end_time?: string;
  template_id?: string;
  is_instant?: boolean;
  detail_level?: DetailLevel;
}

export interface UpdateMeetingRequest {
  title?: string;
  start_time?: string;
  end_time?: string;
  template_id?: string;
  detail_level?: DetailLevel;
}

export interface MeetingListParams {
  limit?: number;
  offset?: number;
  start_date?: string;
  end_date?: string;
}

export interface MeetingSearchParams {
  q?: string;
  limit?: number;
  offset?: number;
  start_time_from?: string;
  start_time_to?: string;
  status?: 'scheduled' | 'completed';
  title_contains?: string;
  participant_emails?: string;
  has_action_items?: boolean;
}

export interface MeetingListResponse {
  items: Meeting[];
  total: number;
  limit: number;
  offset: number;
}

export interface ExportMeetingTranscriptParams {
  /** Output format for the exported transcript. */
  format?: 'srt';
}
