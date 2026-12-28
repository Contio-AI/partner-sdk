# Changelog

All notable changes to the Contio Partner SDK will be documented in this file.
Versions prior to v1.3.0 were maintained in a private repository (history unavilable).

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.1.0] - 2026-12-28

### Changed

- Updated `OAuthClient.verifyPartnerAuth()` to align with the Partner API `POST /auth/verify` (`OauthPartnerAuthResponse`) contract:
  - Maps the API's snake_case response (`success`, `message`, `redirect`, `login_txn`) to `VerifyPartnerAuthResult` (`success`, `loginTxn`, optional `message`, optional `redirect`), replacing the unmapped `{ redirectUrl?: string }` return type.
  - Exposes `loginTxn` so callers can pass it directly to `checkConsent()` and `POST /oauth2/authorize`.
- Exported `VerifyPartnerAuthResult` type from `@contio/partner-sdk` and `@contio/partner-sdk/auth`.
- Bumped `SDK_VERSION` in `src/client/base.ts` to `2.1.0`.
- Bumped `package.json` version to `2.1.0`.

## [2.0.0] - 2026-12-24

### Removed

- **BREAKING**: Removed client methods targeting retired legacy DAG workflow endpoints (removed from the Partner API in v1.14):
  - `PartnerAdminClient`: `listWorkflowTemplates`, `getWorkflowTemplate`
  - `PartnerUserClient`: `listWorkflowRuns`, `createWorkflowRun`, `getWorkflowRun`
- **BREAKING**: Removed the corresponding workflow model types (`src/models/workflows.ts`):
  - `WorkflowTemplate`, `WorkflowTemplateSummary`, `WorkflowTemplateListResponse`, `WorkflowTemplateListParams`
  - `WorkflowRun`, `WorkflowRunListResponse`, `WorkflowRunListParams`, `CreateWorkflowRunRequest`
  - `WorkflowRunStatus`, `WorkflowRunOriginatingType`, `WorkflowRunTriggerType`

### Changed

- Moved `ExportMeetingTranscriptParams` from `src/models/workflows.ts` to `src/models/meetings.ts` (remains re-exported from `@contio/partner-sdk` and `@contio/partner-sdk/models` with no breaking change).
- Bumped `SDK_VERSION` in `src/client/base.ts` to `2.0.0`.
- Bumped `package.json` version to `2.0.0`.

## [1.16.0] - 2026-12-23

### Changed

- **Breaking:** Updated `OAuthClient.checkConsent()` to match the Partner API
  v1.17.0 `POST /oauth2/check-consent` contract:
  - Signature changed from `checkConsent(email: string)` to
    `checkConsent(loginTxn: string, options?: CheckConsentOptions)`. Because
    the first parameter remains a `string`, existing callers passing an email
    address still compile and will fail with HTTP 401 at runtime — pass the
    `login_txn` returned by `/auth/verify` instead.
  - Request body now sends `login_txn`, `redirect_uri` (defaulting to
    `config.redirectUri`), and `scopes` as a `string[]` (replacing the legacy
    `email` and space-separated `scope` string), plus optional OAuth/PKCE
    fields (`response_type`, `state`, `code_challenge`,
    `code_challenge_method`).
  - Response now maps the API's snake_case payload (`has_consent`,
    `requires_consent`, `session_valid`, optional `redirect_url`) to
    `CheckConsentResult` (`hasConsent`, `requiresConsent`, `sessionValid`,
    optional `redirectUrl`).
- Exported `CheckConsentOptions` and `CheckConsentResult` types from
  `@contio/partner-sdk` and `@contio/partner-sdk/auth`.
- Bumped `SDK_VERSION` in `src/client/base.ts` to `1.16.0`.
- Bumped `package.json` version to `1.16.0`.

## [1.15.0] - 2026-12-23

### Changed

- Synchronized `specs/api/partner-openapi.json` and
  `src/generated/api-types.ts` from Partner API v1.12.0 to **v1.17.0**. Only
  the generated types change; no client methods are added. Notable differences:
  - Added canvas types (`CanvasCanvasResponse`, `CanvasCreateCanvasRequest`, …),
    `RemoveMeetingParticipantByEmail*` types and
    `ToolkitManifestContentErrorResponse`.
  - Action item types gain `assigned_to_name` and `assigned_to_email`; the
    create and update requests also gain `assigned_to_user_id`.
  - OAuth consent request types take `login_txn` instead of requiring `email`,
    and `PartnerAuthResponse` no longer includes token fields.
- Added `'delegated'` to `ActionItemStatus` (used by `ActionItem.status`) for
  action items assigned to someone outside the workspace, and introduced
  `WritableActionItemStatus` for `CreateActionItemRequest.status` and
  `UpdateActionItemRequest.status` so passing `'delegated'` or an unnarrowed
  `ActionItem['status']` in create/update requests is a compile-time error.
  Note: exhaustive `switch` statements over `ActionItem.status` now require a
  `'delegated'` case.
- Added optional assignment fields to the hand-written action item models:
  `assigned_to_email` and `assigned_to_name` on `ActionItem`, and
  `assigned_to_user_id`, `assigned_to_email`, and `assigned_to_name` on
  `CreateActionItemRequest` and `UpdateActionItemRequest`.
- Bumped `SDK_VERSION` in `src/client/base.ts` to `1.15.0`.
- Bumped `package.json` version to `1.15.0`.

### Removed

- Unused optional field `redirect_to_meeting_id` from the `Meeting` model, and
  the code in `getMeeting()` that followed it. The Partner API no longer sends
  this field, so `getMeeting()` now always makes a single request.
- Generated types for the workflow template and workflow run endpoints, which
  are no longer in the Partner API spec, and the two deprecated aliases that
  pointed at them:
  - `RomeApiControllersExternalPartnerAdminSharedListResponseWorkflowPartnerWorkflowTemplateSummary`
  - `RomeApiControllersExternalPartnerUserSharedListResponseWorkflowRunPartnerWorkflowRunResponse`

## [1.14.0] - 2026-12-08

### Added

- PKCE (S256) support for the authorization code flow. Contio enforces PKCE
  since Partner API 1.16: a code issued with a `code_challenge` can only be
  redeemed with the matching `code_verifier`.
  - `generatePKCE()` returns a random `codeVerifier` and its S256
    `codeChallenge`; `computeCodeChallenge(verifier)` derives the challenge.
  - `getAuthorizationUrl(state, { codeChallenge })` sends `code_challenge`
    and `code_challenge_method=S256`.
  - `exchangeCodeForToken(code, { codeVerifier })` sends `code_verifier`.
  - New exported types: `PKCEPair`, `ExchangeCodeOptions`,
    `AuthorizationUrlOptions`.
- Bumped `SDK_VERSION` in `src/client/base.ts` to `1.14.0`.
- Bumped `package.json` version to `1.14.0`.

## [1.13.0] - 2026-09-21

### Changed

- Synchronized `src/generated/api-types.ts` with the Partner API v1.12.0
  spec after rome CON-7378 fixed Go package-path leaks in the OpenAPI
  definition keys. 28 generated type names lose their
  `RomeApiControllersExternalPartner…` prefix (wire schema unchanged):
  - `RomeApiControllersExternalPartnerOauth*` → `Oauth*`
    (`OauthTokenResponse`, `OauthJWK`, `OauthDiscoveryDocument`, …)
  - `RomeApiControllersExternalPartner{Admin,User}SharedListResponse<T>` → `SharedListResponse<T>`
  - `RomeApiControllersExternalPartnerAdminToolkitToolkitResponse` → `ToolkitToolkitResponse`
  - `RomeApiControllersExternalPartnerUserToolkitToolkitResponse` → `ToolkitPartnerToolkitResponse`
- `PartnerAutomationAction`, `ToolkitManifestRef`,
  `ToolkitNextStepActionButtonRelation` and `ToolkitTemplateNextStepRelation`
  are now emitted natively by codegen, so their interim `TYPE_RENAMES`
  entries were removed (`TranscriptImportResponse` is still produced by the
  map, from the new `TranscriptImportTranscriptImportResponse` codegen name).
  `scripts/post-process-api-types.js` now fails generation if any `RomeApi*`
  name reappears.
- Bumped `SDK_VERSION` in `src/client/base.ts` to `1.13.0`.
- Bumped `package.json` version to `1.13.0`.

### Deprecated

- All 28 previous `RomeApiControllersExternalPartner…` generated type names
  are kept as `@deprecated` aliases in `src/generated/index.ts` and will be
  removed in the next major release.

## [1.12.0] - 2026-09-21

### Added

- Synchronized SDK types with **Partner API v1.12.0**:
  - Regenerated `src/generated/api-types.ts` from the v1.12.0 OpenAPI specification.
  - Added consolidated transcript import support (text + audio) in `PartnerUserClient`:
    - `importMeetingTranscript(meetingId, data)` — bound import into an existing meeting.
    - `importTranscript(data)` — bound or unbound import; creates a meeting from `title`, `starts_at`, `duration_seconds`, `participants`, or `calendar_event_id` when `meeting_id` is omitted.
    - `getAudioTranscriptImport(jobId)` — fetch an audio import job's status.
    - `waitForAudioTranscriptImport(jobId, waitOptions)` — poll until `completed`/`failed`, rejecting on `timeoutMs`.
  - New model types in `src/models/transcriptImports.ts`:
    `TranscriptImportResult` (discriminated union on `kind`),
    `TextTranscriptImportResponse`, `AudioTranscriptImportStatus`,
    `AudioTranscriptImportState`, `ImportTranscriptRequest`,
    `ImportMeetingTranscriptRequest`, `WaitForAudioTranscriptImportOptions`.
  - `Meeting` model now includes optional `match_context`, the highlighted
    notes snippet returned by search endpoints when a `q` query matches
    notes content.

### Changed

- `talking_points` on agenda items and backlog items is documented as
  markdown (HTML writes are still accepted and normalized server-side —
  non-breaking).
- `scripts/post-process-api-types.js` now renames generated types whose
  upstream OpenAPI definition keys leak Go package paths (e.g.
  `RomeApiServicesPartnerAutomationAction`) back to their clean canonical
  names (`PartnerAutomationAction`, `ToolkitManifestRef`, …), so no
  internal module structure leaks into the public type surface. Interim
  SDK-side fix pending spec-side normalization in CON-7378.
- Bumped `SDK_VERSION` in `src/client/base.ts` to `1.12.0`.
- Bumped `package.json` version to `1.12.0`.

## [1.11.0] - 2026-09-07

### Added

- Synchronized SDK types with **Partner API v1.11.0**:
  - Regenerated `src/generated/api-types.ts` from the v1.11.0 OpenAPI specification.
  - Added meeting search support in `PartnerUserClient`:
    - `searchMeetings(params)` and `searchAllMeetings(params)` for full-text search across meeting titles, summaries, and notes.
  - Meeting responses now include `applied_template_ids`, the IDs of templates applied to the meeting.

### Changed

- `Meeting` model now includes optional `applied_template_ids`.
- Bumped `SDK_VERSION` in `src/client/base.ts` to `1.11.0`.
- Bumped `package.json` version to `1.11.0`.

## [1.10.0] - 2026-08-17

### Added

- Synchronized SDK types with **Partner API v1.10.0**:
  - Regenerated `src/generated/api-types.ts` from the v1.10.0 OpenAPI specification.
  - Added new `BacklogItem` API support in `PartnerUserClient`:
    - `getBacklogItems(params)`, `getAllBacklogItems(params)`
    - `createBacklogItem(data)`, `getBacklogItem(id)`, `updateBacklogItem(id, data)`, `deleteBacklogItem(id)`
    - `assignBacklogItem(id, data)`
    - `getBacklogItemHistory(params)`, `getAllBacklogItemHistory(params)`
  - Added new meeting attachment API support in `PartnerUserClient`:
    - `getMeetingAttachments(meetingId, params)`, `getAllMeetingAttachments(meetingId)`
    - `uploadMeetingAttachment(meetingId, data)`, `getMeetingAttachment(meetingId, id)`, `deleteMeetingAttachment(meetingId, id)`
    - `downloadMeetingAttachment(meetingId, id)`
  - New model types in `src/models`:
    - `BacklogItem`, `CreateBacklogItemRequest`, `UpdateBacklogItemRequest`, `AssignBacklogItemRequest`, `AssignBacklogItemResponse`, `BacklogItemListParams`, `BacklogItemHistoryListParams`
    - `MeetingAttachment`, `CreateMeetingAttachmentRequest`, `MeetingAttachmentListParams`, `DownloadMeetingAttachmentResponse`
    - `PresenterDetails`

### Changed

- `AgendaItemType` now reflects the accepted Partner API values: `DISCUSSION`, `QUESTIONS_TO_ANSWER`, `BREAK`, `ADJOURN`.
- `AgendaItem` now includes `presenter_details` and `presenters` is deprecated.
- `CreateAgendaItemRequest` and `UpdateAgendaItemRequest` now support the optional `sequence` field.
- Removed the `restricted_to_leads` field from agenda item request/response types.
- Updated `SDK_VERSION` in `src/client/base.ts` to `1.10.0`.
- Bumped `package.json` version to `1.10.0`.

## [1.9.0] - 2026-07-25

### Added

- Synchronized SDK types with **Partner API v1.9.1** and **AsyncAPI webhook spec v1.9.1**:
  - Regenerated `src/generated/api-types.ts` from the latest OpenAPI specification.
  - Regenerated `src/generated/webhook-types.ts` and `src/webhooks/types.ts` from the latest AsyncAPI webhook spec.
- New `PartnerAdminClient` methods for the v1.9.1 endpoints:
  - `getIdpDomainVerification(domain)`, `initiateIdpDomainVerification(domain)`, and `checkIdpDomainVerification(domain)` for IdP domain ownership verification.
  - `listWorkflowTemplates(params)` and `getWorkflowTemplate(workflowTemplateId)` for workflow template discovery.
- New `PartnerUserClient` methods for the v1.9.1 endpoints:
  - `exportMeetingTranscript(meetingId, params)` to download meeting transcripts as SRT.
  - `listWorkflowRuns(params)`, `createWorkflowRun(data)`, and `getWorkflowRun(workflowRunId)` for workflow run management.
- New exported model types in `src/models`:
  - `IdpDomainVerification`, `IdpDomainVerificationStatus`
  - `WorkflowTemplate`, `WorkflowTemplateSummary`, `WorkflowTemplateListResponse`, `WorkflowTemplateListParams`
  - `WorkflowRun`, `WorkflowRunListResponse`, `WorkflowRunListParams`, `CreateWorkflowRunRequest`
  - `WorkflowRunStatus`, `WorkflowRunOriginatingType`, `WorkflowRunTriggerType`
  - `ExportMeetingTranscriptParams`
- New webhook events for the partner IdP domain lifecycle:
  - `partner.idp.domain_revoked`
  - `partner.idp.domain_verification_failed`
  - `partner.idp.domain_verified`
  - New payload types: `PartnerIdpDomainRevokedPayload`, `PartnerIdpDomainVerificationFailedPayload`, `PartnerIdpDomainVerifiedPayload` and corresponding `Data` types.
- New `WEBHOOK_EVENTS` constants for the three IdP domain events.

### Changed

- Updated `SDK_VERSION` in `src/client/base.ts` to `1.9.0`.
- Bumped `package.json` version to `1.9.0` for the next npm release.

## [1.8.0] - 2026-06-22

### Added

- **Idempotency support** — mutation endpoints (POST, PUT, PATCH, DELETE) now accept an `idempotencyKey` via `RequestOptions`. The API deduplicates requests sharing the same key within a 24-hour window; subsequent retries with the same key replay the stored response without re-executing side effects.
  - `RequestOptions.idempotencyKey?: string` — pass `crypto.randomUUID()` once per logical operation and reuse on every retry of that operation.
  - `IDEMPOTENCY_KEY_HEADER` constant (`'Idempotency-Key'`) exported from the root package — use when inspecting outgoing request headers.
  - `IDEMPOTENT_REPLAYED_HEADER` constant (`'Idempotent-Replayed'`) exported from the root package — check this response header to detect replayed responses.
  - A 409 conflict (same key already in flight) surfaces as a `ContioAPIError` with `statusCode: 409`; the `retryAfter` field indicates when to retry.
  - Idempotency keys are ignored on GET/HEAD requests (naturally idempotent) and multipart/file-upload endpoints.

## [1.7.1] - 2026-05-21

### Changed

- **Webhook Specs** — updated to include specs for webhooks introduced in 1.7.0
- **Dependency Update** - `axios`, `qs`, dev deps

## [1.7.0] - 2026-05-16

### Added

- **Toolkit Distribution** — visibility and propagation controls for toolkit deployments across connected workspaces:
  - `getToolkitInstallations(toolkitId)` — list all installations of a toolkit with per-workspace status and aggregate counts
  - `getWorkspaces()` — list all workspaces connected to the partner
  - `publishToolkitVersion(toolkitId, versionId, { propagation })` — publish with optional propagation mode (`none`, `normal`, `force`)
- **New model types**: `PropagationMode`, `PublishToolkitVersionRequest`, `ToolkitInstallationStatus`, `ToolkitInstallationItem`, `ToolkitInstallationSummary`, `ToolkitInstallationListResponse`, `PartnerWorkspace`, `PartnerWorkspaceListResponse`
- **Dry-run support** — validate manifests and installations without side effects:
  - `createToolkit({ ..., dry_run: true })` returns validation results and conflict analysis
  - `createToolkitVersion(toolkitId, { ..., dry_run: true })` returns validation results
  - `installToolkit(toolkitId, { dry_run: true })` validates installation without creating entities
- **New response types**: `CreateToolkitResponse`, `CreateToolkitVersionResponse`, `ValidationResult`, `ManifestValidationError`, `ConflictInfo`, `ManifestSummary`
- **Talking points** — private notes for agenda items:
  - `talking_points` field added to `AgendaItem`, `CreateAgendaItemRequest`, and `UpdateAgendaItemRequest`

### Changed

- `Toolkit` interface now includes `auto_propagate` and `auto_install_on_new_workspaces` fields
- `UpdateToolkitRequest` now accepts `auto_propagate` and `auto_install_on_new_workspaces`
- `createToolkit()` return type changed from `Toolkit` to `CreateToolkitResponse` (toolkit is at `.toolkit`)
- `createToolkitVersion()` return type changed from `ToolkitVersion` to `CreateToolkitVersionResponse` (version is at `.version`)
- `installToolkit()` now accepts an optional `InstallToolkitParams` parameter for dry-run support

## [1.6.0] - 2026-04-16

### Added

- **Toolkit export (portable manifests)** — two new methods on `PartnerAdminClient` ([CON-3359](https://linear.app/contio/issue/CON-3359)):
  - `exportEntities(data)` — assembly-mode export; builds a portable manifest from selected entity IDs (templates, next steps, action buttons, shortcuts). Dependencies are auto-discovered.
  - `exportToolkit(toolkitId)` — toolkit-mode export; resolves an existing toolkit into a portable manifest with `$id`/`$ref` identifiers suitable for re-import.
- **New model types**: `ExportEntitiesRequest`, `ExportResponse`, `ExportMetadata`, `ExportSummary`, `ExportWarning`

### Removed

- **Standalone Next Step admin CRUD** — Next steps are now managed exclusively through the Toolkit manifest lifecycle. The following `PartnerAdminClient` methods have been removed:
  - `createNextStep()`, `getNextSteps()`, `getNextStep()`, `updateNextStep()`, `deleteNextStep()`
- **Standalone Action Button admin CRUD** — Action buttons are now managed exclusively through the Toolkit manifest lifecycle. The following `PartnerAdminClient` methods have been removed:
  - `createActionButton()`, `getActionButtons()`, `getActionButton()`, `updateActionButton()`, `deleteActionButton()`
- **Next Step ↔ Action Button association endpoints** — associations are now defined in the Toolkit manifest. The following `PartnerAdminClient` methods have been removed:
  - `getNextStepActionButtons()`, `addNextStepActionButton()`, `updateNextStepActionButton()`, `removeNextStepActionButton()`
- **Removed admin model types**: `NextStep`, `NextStepListParams`, `NextStepListResponse`, `CreateNextStepRequest`, `UpdateNextStepRequest`, `NextStepActionButton`, `NextStepActionButtonListParams`, `NextStepActionButtonListResponse`, `AddNextStepActionButtonRequest`, `UpdateNextStepActionButtonRequest`, `ActionButton`, `ActionButtonListParams`, `ActionButtonListResponse`, `CreateActionButtonRequest`, `UpdateActionButtonRequest`

### Unchanged

- **User-facing meeting endpoints** are unaffected — `getMeetingNextSteps()`, `executeNextStep()`, `getNextStepResult()`, `getMeetingActionButtons()`, and `triggerActionButton()` on `PartnerUserClient` continue to work as before.
- **User-facing model types** are preserved: `MeetingNextStep`, `MeetingActionButton`, `ExecuteNextStepRequest`, `NextStepResult`, `TriggerActionButtonRequest`, etc.

## [1.5.0] - 2026-04-03

### Added

- **Toolkits API** — declarative bundles of templates, next steps, and action buttons that can be managed and deployed as a unit:
  - **Admin (API key) endpoints** on `PartnerAdminClient`:
    - `createToolkit()`, `getToolkits()`, `getToolkit()`, `updateToolkit()`, `deleteToolkit()`
  - **User (OAuth) endpoints** on `PartnerUserClient`:
    - `getToolkits()` / `getToolkit()` — browse available toolkits with installation status
    - `installToolkit()` — install a toolkit into the user's workspace (provisions all manifest entities)
    - `uninstallToolkit()` — remove a toolkit and its provisioned entities from the workspace
- **Templates API** — reusable meeting structures with associated next steps:
  - **Admin endpoints** on `PartnerAdminClient`:
    - `createTemplate()`, `getTemplates()`, `getTemplate()`, `updateTemplate()`, `deleteTemplate()`
    - `getTemplateNextSteps()`, `addTemplateNextStep()`, `updateTemplateNextStep()`, `removeTemplateNextStep()`
  - **User endpoints** on `PartnerUserClient`:
    - `getMeetingTemplates()` / `getMeetingTemplate()` — list and retrieve templates with nested next steps and action buttons
- **Next Steps API** — AI-powered post-meeting actions:
  - **Admin endpoints** on `PartnerAdminClient`:
    - `createNextStep()`, `getNextSteps()`, `getNextStep()`, `updateNextStep()`, `deleteNextStep()`
    - `getNextStepActionButtons()`, `addNextStepActionButton()`, `updateNextStepActionButton()`, `removeNextStepActionButton()`
  - **User endpoints** on `PartnerUserClient`:
    - `getMeetingNextSteps()` — list next steps for a meeting
    - `executeNextStep()` — trigger AI execution of a next step; returns a `result_id` for polling
    - `getNextStepResult()` — retrieve the execution result
- **Action Buttons API** — delivery mechanisms (email, webhook, redirect, etc.) attached to next steps:
  - **Admin endpoints** on `PartnerAdminClient`:
    - `createActionButton()`, `getActionButtons()`, `getActionButton()`, `updateActionButton()`, `deleteActionButton()`
  - **User endpoints** on `PartnerUserClient`:
    - `getMeetingActionButtons()` — list action buttons available for a meeting
    - `triggerActionButton()` — execute a button's action; may return a `redirect_url`
- **New models** exported from the root package:
  - Toolkit: `Toolkit`, `ToolkitListParams`, `ToolkitListResponse`, `CreateToolkitRequest`, `UpdateToolkitRequest`, `ToolkitWithInstallation`, `ToolkitWithInstallationListResponse`, `ToolkitInstallation`
  - Template: `Template`, `TemplateListParams`, `TemplateListResponse`, `CreateTemplateRequest`, `UpdateTemplateRequest`, `TemplateNextStep`, `TemplateNextStepListParams`, `TemplateNextStepListResponse`, `AddTemplateNextStepRequest`, `UpdateTemplateNextStepRequest`
  - Next Step: `NextStep`, `NextStepListParams`, `NextStepListResponse`, `CreateNextStepRequest`, `UpdateNextStepRequest`, `NextStepActionButton`, `NextStepActionButtonListParams`, `NextStepActionButtonListResponse`, `AddNextStepActionButtonRequest`, `UpdateNextStepActionButtonRequest`
  - Action Button: `ActionButton`, `ActionButtonListParams`, `ActionButtonListResponse`, `CreateActionButtonRequest`, `UpdateActionButtonRequest`
  - Meeting-scoped: `MeetingNextStep`, `MeetingNextStepListParams`, `MeetingNextStepListResponse`, `MeetingActionButton`, `MeetingActionButtonListParams`, `MeetingActionButtonListResponse`, `ExecuteNextStepRequest`, `ExecuteNextStepResponse`, `TriggerActionButtonRequest`, `TriggerActionButtonResponse`, `NextStepResult`
  - User templates: `UserMeetingTemplate`, `UserMeetingTemplateListParams`, `UserMeetingTemplateListResponse`, `UserTemplateNextStep`, `UserTemplateActionButton`
- **New webhook events** — `WebhookEventHandler.on()` now accepts seven additional event types:
  - `action_button.triggered` — fired when a user triggers an action button; payload typed as `ActionButtonTriggeredPayload`
  - `meeting.context.created` — fired when context data is uploaded to a meeting; payload typed as `MeetingContextCreatedPayload`
  - `meeting.context.deleted` — fired when context data is removed from a meeting; payload typed as `MeetingContextDeletedPayload`
  - `meeting.context.processed` — fired when uploaded context data finishes preprocessing (includes sanitization report); payload typed as `MeetingContextProcessedPayload`
  - `meeting_template.applied` — fired when a template is applied to a meeting; payload typed as `MeetingTemplateAppliedPayload`
  - `next_step.completed` — fired when a Next Step execution completes; payload typed as `NextStepCompletedPayload`
  - `automation.assignment.created` — fired when an automation assignment is created; payload typed as `AutomationAssignmentCreatedPayload`
- New `WEBHOOK_EVENTS` constants: `ACTION_BUTTON_TRIGGERED`, `MEETING_CONTEXT_CREATED`, `MEETING_CONTEXT_DELETED`, `MEETING_CONTEXT_PROCESSED`, `MEETING_TEMPLATE_APPLIED`, `NEXT_STEP_COMPLETED`, `AUTOMATION_ASSIGNMENT_CREATED`
- **Automated webhook spec sync** — new CI workflow (`.github/workflows/sync-webhook-spec.yml`) that checks for upstream AsyncAPI spec updates on weekdays and opens a PR with regenerated types

### Changed

- Webhook types are now generated from AsyncAPI spec **v1.5.0** (previously v1.4.0)
- `SessionTurnCompletedData` and `SessionTurnFailedData` schemas simplified — several deprecated/verbose fields removed in favour of flattened top-level properties
- `SessionExpiredData.meeting_id` is now nullable (`string | null`)
- `assignee_id` fields on `ActionItemCompletedData` and `ActionItemCreatedData` are now nullable (`string | null`)
- `meeting_id` fields on `AgendaItemCreatedData`, `AgendaItemDeletedData`, and `AgendaItemUpdatedData` are now nullable
- `ParticipantInfo.guest_email` and `ParticipantInfo.user_id` are now nullable
- `MeetingUpdatedData.scheduled_start` is now nullable
- `ActionItemCompletedData`, `ActionItemCreatedData`, and `ParticipantAddedData` now include a `workspace_id` field
- `ActionItemUpdatedData` now includes an `assignee_id` field
- `ParticipantRemovedData` now includes `workspace_id` and nullable `user_id` fields

## [1.4.7] - 2026-03-20

### Added

- **Chat Session API** — full support for asynchronous, turn-based AI chat sessions scoped to meetings:
  - `createChatSession()` on `PartnerUserClient` — create a new session and submit the first user message (`chat:write`)
  - `getChatSessions()` on `PartnerUserClient` — list sessions with optional `meeting_id`/`status` filters and pagination (`chat:read`)
  - `getChatSession()` on `PartnerUserClient` — retrieve a session with its turns; supports `include: 'undelivered' | 'all_turns'` (`chat:read`)
  - `sendChatMessage()` on `PartnerUserClient` — enqueue the next user message turn; returns queue position (`chat:write`)
- **New Chat models** exported from the root package:
  - `ChatSession`, `ChatSessionStatus`
  - `ChatTurn`, `ChatTurnRole`, `ChatTurnStatus`
  - `ChatAgentMetadata`, `ChatToolCall`, `ChatTokenUsage`, `ChatTurnError`
  - `CreateChatSessionRequest`, `GetChatSessionParams`, `ChatSessionListParams`, `ChatSessionListResponse`
  - `SendChatMessageRequest`, `SendChatMessageResponse`, `ChatTurnListResponse`
- **New webhook events** — `WebhookEventHandler.on()` now accepts three additional event types:
  - `session.turn.completed` — fired when the agent finishes processing a turn; payload typed as `SessionTurnCompletedPayload`
  - `session.turn.failed` — fired when the agent fails to process a turn; payload typed as `SessionTurnFailedPayload`
  - `session.expired` — fired when a session expires due to inactivity; payload typed as `SessionExpiredPayload`
- `WEBHOOK_EVENTS.SESSION_EXPIRED`, `WEBHOOK_EVENTS.SESSION_TURN_COMPLETED`, `WEBHOOK_EVENTS.SESSION_TURN_FAILED` constants

## [1.4.6] - 2026-03-13

### Added
- `uploadContext()` method on `PartnerUserClient` — upload a context document for a meeting
- `listContexts()` method on `PartnerUserClient` — list all context documents for a meeting
- `getContext()` method on `PartnerUserClient` — get a specific context document
- `downloadContextContent()` method on `PartnerUserClient` — download context document content
- `deleteContext()` method on `PartnerUserClient` — delete a context document
- `MeetingContext`, `MeetingContextListResponse`, `MeetingContextResponse` types
- `context:read` and `context:write` OAuth scopes for Meeting Context endpoints

## [1.4.5] - 2026-03-06

### Added
- `updateWebhookStatus()` method on `PartnerAdminClient` — enable/disable webhooks with optional `pending_disposition`
- `setWebhookFilter()` method on `PartnerAdminClient` — set include/exclude event type filters
- `removeWebhookFilter()` method on `PartnerAdminClient` — remove event filter
- `webhook_enabled` field on `PartnerApp` type
- `webhook_filter` field on `PartnerApp` type
- `UpdateWebhookStatusRequest`, `SetWebhookFilterRequest`, `SetWebhookFilterError` types

## [1.4.3] - 2026-02-27

### Added

- **Shared workspace provisioning**: `initiatePartnerAuth()` now accepts an optional `options` parameter with `workspace_id` and `is_admin` fields, allowing partners to provision new users into existing shared workspaces ([CON-2753](https://linear.app/contio/issue/CON-2753))
- **Workspace profile fields**: `UserProfile` now includes `workspace_id`, `workspace_name`, and `workspace_role` fields
- **`WorkspaceRole` type**: New union type for workspace roles (`WORKSPACE_OWNER` | `WORKSPACE_ADMIN` | `WORKSPACE_MEMBER`)
- **`InitiatePartnerAuthOptions` interface**: Typed options for the shared workspace provisioning flow
- **`WorkspaceErrorCode` type**: New error codes for workspace operations (`workspace_not_found`, `workspace_not_authorized`, `workspace_conflict`)
- **`workspace_id` on `ErrorResponse`**: Present on `workspace_conflict` errors to indicate the user's current workspace

### Changed

- Aligned SDK with Partner API shared workspace changes ([CON-2743](https://linear.app/contio/issue/CON-2743))

## [1.4.2] - 2026-02-11

### Added

- **Date range filtering for calendar events**: New `start_date` and `end_date` parameters on `CalendarEventListParams` (preferred over the deprecated `start`/`end`)
- **Date range filtering for action items**: New `start_date` and `end_date` parameters on `ActionItemListParams`
- **Error request tracking**: `request_id` field on `ErrorResponse` for API request tracing; also surfaced as `requestId` on `ContioAPIError`

### Changed

- **Deprecated**: `CalendarEventListParams.start` and `CalendarEventListParams.end` — use `start_date` / `end_date` instead
- **Deprecated**: `ErrorResponse.message` — use `ErrorResponse.error` instead
- Aligned SDK with Partner API v1.4.2 changes ([rome#2896](https://github.com/Contio-AI/rome/pull/2896))

## [1.4.1] - 2026-02-06

### Changed

- **Deprecated**: `user.createMeetingFromCalendarEvent({calendar_event_id: string})` - The new `user.createMeetingFromCalendarEvent(calendarEventId)` method should be used instead. The argument is now a string instead of an object.
- **Deprecated**: `CreateMeetingFromCalendarEventRequest` interface - This interface is no longer used. The `createMeetingFromCalendarEvent` method now takes a string argument.

## [1.4.0] - 2026-01-31

### Added

- **New API endpoint**: `user.getCalendarEvent(calendarEventId)` - Retrieve detailed calendar event information including title, times, attendees, and organizer
- **New webhook events** (7 total):
  - `meeting.updated` - Meeting properties changed (title, scheduled time, etc.)
  - `calendar_event.created` - Calendar event synced from external calendar (Google, Outlook)
  - `calendar_event.updated` - Calendar event updated in external calendar
  - `calendar_event.deleted` - Calendar event cancelled/deleted in external calendar
  - `agenda_item.created` - Agenda item created in a meeting or backlog
  - `agenda_item.updated` - Agenda item title, status, or properties changed
  - `agenda_item.deleted` - Agenda item removed from meeting or backlog
- **TypeScript types**: Added `CalendarEventDetail` interface and all new webhook payload types with full type safety

### Changed

- Updated webhook type exports to include all new event types in `ContioWebhookEvent` union
- Updated `WEBHOOK_EVENTS` constant with new event type mappings

## [1.3.1] - 2026-01-27

### Moved from private repository to new home at https://github.com/Contio-AI/partner-sdk

## [1.3.0] - 2026-01-20

### Added

- **Calendar endpoints**: `getCalendarEvents()`, `linkCalendarEvent()`, `createMeetingFromCalendarEvent()`
- **Participant endpoints**: `getMeetingParticipants()`, `addMeetingParticipant()`, `removeMeetingParticipant()`
- **Agenda item endpoints**: `getMeetingAgendaItems()`, `createAgendaItem()`, `updateAgendaItem()`, `deleteAgendaItem()`
- **New webhook events**: `meeting.created`, `action_item.created`, `action_item.completed`
- **Webhook user context**: `for_user` field in webhook payloads identifies which user the event is for
- **Smart redirect support**: `getMeeting()` automatically follows redirect hints for copied meetings

### Changed

- Standardized OpenAPI tags for better API documentation grouping
- Updated action item status enum to include `needs_review` status

## [1.2.1] - 2026-01-14

### Added

- Sample app switched to IdP-based authentication flow
- Webhook signature validation middleware for Express

### Fixed

- Improved error handling in authentication flows

## [1.2.0] - 2026-01-09

### Added

- **Opaque token support**: Access tokens now use `cto_at_v1_` prefix format
- **Token introspection**: `introspectToken()` method for checking token validity and metadata
- **IdP configuration**: CRUD operations for partner IdP settings via `PartnerAdminClient`
- **SSO helpers**: `buildSSOEntryUrl()` for generating partner SSO entry URLs
- **Deep linking**: Support for `target` parameter in SSO URLs (desktop, backlog, meeting)

### Changed

- OAuth implementation refactored for improved reliability
- Simplified scope handling in authorization URLs

### Security

- Tokens are now opaque (not JWTs) for improved security
- Do not attempt to decode access/refresh tokens; use introspection instead

## [1.1.0] - 2026-01-05

### Added

- **Credential management**: `getCredentialStatus()`, `rotateAPIKey()`, `rotateWebhookSecret()`, `rotateClientSecret()`
- **Credential rollback**: `rollbackCredential()` for emergency recovery
- **Audit history**: `getCredentialHistory()` for compliance tracking
- **Typed webhook events**: Strongly-typed interfaces for all webhook event payloads
- **Express middleware**: `createWebhookMiddleware()` for streamlined webhook handling

### Changed

- Improved TypeScript type exports
- Better error messages for authentication failures

## [1.0.1] - 2025-12-20

### Fixed

- Fixed token refresh flow when refresh token is provided explicitly
- Corrected header handling for API key authentication

## [1.0.0] - 2025-12-15

### Added

- Initial release of the Contio Partner SDK
- **OAuth 2.0 client**: Authorization code flow, token refresh, client credentials
- **User API client**: Meetings and action items CRUD operations
- **Admin API client**: Automations, webhook deliveries, user connections
- **Webhook verification**: HMAC-SHA256 signature verification
- **Error handling**: `ContioAPIError` with structured error information
- **Retry logic**: Automatic retry with exponential backoff for transient failures

[1.9.0]: https://github.com/Contio-AI/partner-sdk/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/Contio-AI/partner-sdk/compare/v1.7.1...v1.8.0
[1.7.1]: https://github.com/Contio-AI/partner-sdk/compare/v1.7.0...v1.7.1
[1.7.0]: https://github.com/Contio-AI/partner-sdk/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/Contio-AI/partner-sdk/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/Contio-AI/partner-sdk/compare/v1.4.7...v1.5.0
[1.4.7]: https://github.com/Contio-AI/partner-sdk/compare/v1.4.6...v1.4.7
[1.4.6]: https://github.com/Contio-AI/partner-sdk/compare/v1.4.5...v1.4.6
[1.4.5]: https://github.com/Contio-AI/partner-sdk/compare/v1.4.3...v1.4.5
[1.4.3]: https://github.com/Contio-AI/partner-sdk/compare/v1.4.2...v1.4.3
[1.4.2]: https://github.com/Contio-AI/partner-sdk/compare/v1.4.1...v1.4.2
[1.4.1]: https://github.com/Contio-AI/partner-sdk/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/Contio-AI/partner-sdk/compare/v1.3.1...v1.4.0
[1.3.1]: https://github.com/Contio-AI/partner-sdk/compare/v1.3.0...v1.3.1