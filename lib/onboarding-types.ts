// Enums
export enum TaskPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  CRITICAL = "CRITICAL",
}

export enum TaskStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  OVERDUE = "OVERDUE",
}

export enum AssignmentStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
  COMPLETED = "COMPLETED",
}

export enum ProcessStatus {
  ACTIVE = "ACTIVE",
  PAUSED = "PAUSED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export enum QuestionType {
  TEXT = "TEXT",
  MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
  CHECKBOX = "CHECKBOX",
  DATE = "DATE",
  FILE = "FILE",
}

export enum AnswerType {
  TEXT = "TEXT",
  MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
  CHECKBOX = "CHECKBOX",
  DATE = "DATE",
  FILE = "FILE",
}

// Interfaces
export interface Process {
  id: string
  userId: string
  responsible: string
  process_stage_id: number
  process_stage?: ProcessStage
  user_response?: UserResponse[]
  uploaded_documents?: UploadedDocument[]
  tasks?: Task[]
  completedAt?: Date | null
}

export interface Task {
  id: string
  title: string
  description?: string | null
  dueDate?: Date | null
  priority: TaskPriority
  status: TaskStatus
  isProcessTask: boolean
  process?: Process | null
  processId?: string | null
  stage?: ProcessStage | null
  stageId?: number | null
  assignees?: TaskAssignment[]
  createdAt: Date
  updatedAt: Date
  completedAt?: Date | null
}

export interface TaskAssignment {
  id: number
  task: Task
  taskId: string
  assigneeId: string
  assignedBy: string
  status: AssignmentStatus
  createdAt: Date
  updatedAt: Date
}

export interface ProcessTemplate {
  id: string
  name: string
  role?: string | null
  stages?: ProcessStage[]
  createdAt: Date
  updatedAt: Date
  status: ProcessStatus
  isDefault: boolean
}

export interface ProcessStage {
  id: number
  name: string
  description?: string | null
  order: number
  questions?: Question[]
  documents?: DocumentRequirement[]
  approval?: ApprovalRequirement | null
  limit_time: number
  tasks?: Task[]
  processId: string
  process?: Process | null
  procesTemplate: ProcessTemplate
  processTemplateId: string
  isOptional: boolean
  createdAt: Date
}

export interface Question {
  id: number
  text: string
  type: QuestionType
  options?: QuestionOption[]
  isRequired: boolean
  stage: ProcessStage
  stageId: number
  order: number
  user_response?: UserResponse | null
  createdAt: Date
}

export interface QuestionOption {
  id: number
  value: string
  options_id: number
  option: Question
  answer_option?: AnswerOption | null
}

export interface DocumentRequirement {
  id: number
  name: string
  description?: string | null
  format: string[]
  maxSize: number
  isRequired: boolean
  stage: ProcessStage
  stageId: number
  uploaded_document?: UploadedDocument | null
  createdAt: Date
}

export interface ApprovalRequirement {
  id: number
  stage: ProcessStage
  stageId: number
  approverId: string
  isApproved?: boolean | null
  limit_time: number
  comments?: string | null
  approvedAt?: Date | null
  messages?: ApprovalMessage[]
  createdAt: Date
  updatedAt: Date
}

export interface ApprovalMessage {
  id: number
  approval: ApprovalRequirement
  approvalId: number
  senderId: string
  content: string
  attachments: string[]
  createdAt: Date
  isRead: boolean
  readAt?: Date | null
}

export interface UserResponse {
  id: number
  process: Process
  processId: string
  question: Question
  questionId: number
  answer?: Answer | null
  createdAt: Date
  updatedAt: Date
}

export interface Answer {
  id: number
  type: AnswerType
  options?: AnswerOption[]
  value: string
  user_response_id: number
  user_response: UserResponse
}

export interface AnswerOption {
  id: number
  value: string
  answer_id: number
  answer: Answer
  question_option_id: number
  question_option: QuestionOption
}

export interface UploadedDocument {
  id: number
  process: Process
  processId: string
  requirement: DocumentRequirement
  requirementId: number
  fileUrl: string
  fileName: string
  uploadedAt: Date
  verified: boolean
}

export interface OnboardingProcessReadModel {
  userId: string
  processId?: string | null
  currentStageId?: number | null
  currentStageName?: string | null
  completedTaskIds: string[]
  answeredQuestionIds: number[]
  uploadedDocumentRequirementIds: number[]
  currentStateDetails?: any | null // Json type in TypeScript is typically 'any' or a more specific type
  lastUpdatedAt: Date
}
