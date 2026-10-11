export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T | null;
  errors: string[] | null;
  timestamp: string;
}

export interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

// ---------- Enums ----------

export type AppointmentSlotStatus = "AVAILABLE" | "BOOKED" | "BLOCKED";
export type AppointmentStatus = "SCHEDULED" | "COMPLETED" | "CANCELLED" | "NO_SHOW";

// ---------- Auth ----------

export interface LoginRequestDTO {
  username: string;
  password: string;
}

export interface AuthResponseDTO {
  token: string;
  role: "DOCTOR" | "PATIENT";
  id: number;
  username: string;
  fullname: string;
}

// ---------- Doctor ----------

export interface DoctorRequestDTO {
  username: string;
  password: string;
  fullname: string;
  physicianLicenseNo: string;
}

export interface DoctorUpdateRequestDTO {
  username: string;
  fullname: string;
  physicianLicenseNo: string;
}

export interface DoctorChangePasswordRequestDTO {
  newPassword: string;
}

export interface DoctorResponseDTO {
  doctorId: number;
  username: string;
  fullname: string;
  physicianLicenseNo: string;
}

// ---------- Patient + nested ----------

export interface ContactPersonRequestDTO {
  contactName: string;
  relationship?: string;
  contactAddress?: string;
  mobileNumber?: string;
}

export interface ContactPersonResponseDTO {
  contactId: number;
  contactName: string;
  relationship: string | null;
  contactAddress: string | null;
  mobileNumber: string | null;
}

export type Dhatu = "PATHAVI" | "APO" | "VAYO" | "TECHO";
export type TriDosha = "SEMHA" | "VATA" | "PITTA";
export type AgePrinciple = "CHILD" | "ADULT" | "AGING";

export type SymptomCause =
  | "FOOD"
  | "POSTURE"
  | "WEATHER"
  | "FASTING_LACK_SLEEP"
  | "SUPPRESS_URGES"
  | "OVEREXERTION"
  | "SADNESS"
  | "ANGER"
  | "OTHER";

export interface DhatuPrincipleRequestDTO {
  principalDhatu?: Dhatu;
  secondaryDhatu?: Dhatu;
  conceptionDhatu?: Dhatu;
  conceptionCharacteristic?: TriDosha;
  seasonalOnset?: TriDosha;
  seasonalCurrent?: TriDosha;
  timeOnset?: TriDosha;
  timeCurrent?: TriDosha;
  geoBirthplace?: Dhatu;
  geoCurrent?: Dhatu;
  agePrinciple?: AgePrinciple;
}

export type PrincipleRequestDTO = DhatuPrincipleRequestDTO;

export interface DhatuPrincipleResponseDTO {
  principleId: number;
  principalDhatu: Dhatu | null;
  secondaryDhatu: Dhatu | null;
  conceptionDhatu: Dhatu | null;
  conceptionCharacteristic: TriDosha | null;
  seasonalOnset: TriDosha | null;
  seasonalCurrent: TriDosha | null;
  timeOnset: TriDosha | null;
  timeCurrent: TriDosha | null;
  geoBirthplace: Dhatu | null;
  geoCurrent: Dhatu | null;
  agePrinciple: AgePrinciple | null;
}

export type PrincipleResponseDTO = DhatuPrincipleResponseDTO;

export interface HealthProfileRequestDTO {
  presentHistory?: string;
  underlyingDisease?: string;
  hereditaryDisease?: string;
  drugAllergy?: string;
  foodAllergy?: string;
  accidentHistory?: string;
  personalHistory?: string;
  alcoholConsumption?: string;
  smokingHistory?: string;
  menstruation?: string;
}

export interface HealthProfileResponseDTO extends Required<HealthProfileRequestDTO> {
  healthId: number;
}

export type IdType = "THAI_ID" | "PASSPORT";
export type Gender = "MALE" | "FEMALE";
export type MaritalStatus =
  | "SINGLE"
  | "IN_RELATIONSHIP"
  | "MARRIED"
  | "WIDOWED"
  | "SEPARATED"
  | "DIVORCED"
  | "MONK";
export type BloodGroupAbo = "A" | "B" | "AB" | "O" | "UNKNOWN";
export type BloodGroupRh = "POSITIVE" | "NEGATIVE" | "UNKNOWN";
export type HouseholdStatus = "HEAD_OF_HOUSEHOLD" | "RESIDENT";
export type TreatmentRights =
  | "PAY_DIRECT"
  | "ELDERLY"
  | "MONK"
  | "DISABLED"
  | "OTHER";

export interface PatientRequestDTO {
  fullname: string;
  idType: IdType;
  nationalId?: string;
  passportNo?: string;
  gender: Gender;
  dateOfBirth: string; // ISO date string over the wire
  thaiCalendarBirthDate?: string;
  occupation?: string;
  maritalStatus?: MaritalStatus;
  citizenship?: string;
  ethnicity?: string;
  religion?: string;
  bloodGroupAbo?: BloodGroupAbo;
  bloodGroupRh?: BloodGroupRh;
  treatmentRights?: TreatmentRights;

  // Structured Address
  houseNo?: string;
  moo?: string;
  soi?: string;
  road?: string;
  subDistrict?: string;
  district?: string;
  province?: string;
  zipCode?: string;

  // Thai-Specific Master Data
  birthPlace?: string;
  originalDomicile?: string;
  fatherName?: string;
  motherName?: string;
  spouseName?: string;
  householdStatus?: HouseholdStatus;
  education?: string;

  // Contact
  mobileNumber?: string;
  email?: string;

  contactPersons?: ContactPersonRequestDTO[];
  principle?: PrincipleRequestDTO;
  healthProfile?: HealthProfileRequestDTO;
}

export interface PatientResponseDTO {
  patientId: number;
  fullname: string;
  idType: IdType;
  nationalId?: string | null;
  passportNo?: string | null;
  idNumber: string; // Unified display ID

  gender: Gender;
  dateOfBirth: string;
  thaiCalendarBirthDate?: string | null;
  occupation?: string | null;
  maritalStatus?: MaritalStatus | null;
  marital?: string | null; // Backward compatibility alias
  citizenship?: string | null;
  nationality?: string | null; // Backward compatibility alias
  ethnicity?: string | null;
  ethnic?: string | null; // Backward compatibility alias
  religion?: string | null;

  bloodGroupAbo?: BloodGroupAbo | null;
  bloodGroupRh?: BloodGroupRh | null;
  bloodGroup?: string | null; // Unified e.g. "O+" or "A-"

  treatmentRights?: TreatmentRights | null;

  // Structured Address
  houseNo?: string | null;
  moo?: string | null;
  soi?: string | null;
  road?: string | null;
  subDistrict?: string | null;
  district?: string | null;
  province?: string | null;
  zipCode?: string | null;
  address?: string | null; // Full address string

  // Thai-Specific Master Data
  birthPlace?: string | null;
  originalDomicile?: string | null;
  fatherName?: string | null;
  motherName?: string | null;
  spouseName?: string | null;
  householdStatus?: HouseholdStatus | null;
  education?: string | null;

  // Contact
  mobileNumber?: string | null;
  email: string | null;

  // Account Credentials (for Patient Portal)
  username?: string | null;
  initialPassword?: string | null;

  contactPersons: ContactPersonResponseDTO[] | null;
  principle: PrincipleResponseDTO | null;
  healthProfile: HealthProfileResponseDTO | null;
}

export interface PatientAccountRequestDTO {
  patientId: number;
  username: string;
  password: string;
}

export interface PatientAccountResponseDTO {
  username: string;
  patientId: number;
}

// ---------- Working Schedule / Slots ----------

export interface WorkingScheduleRequestDTO {
  doctorId: number;
  date: string;
  shiftStart: string; // ISO datetime string
  shiftEnd: string;
}

export interface WorkingScheduleResponseDTO {
  scheduleId: number;
  date: string;
  shiftStart: string;
  shiftEnd: string;
  doctorId: number;
  doctorFullname: string;
}

export interface AppointmentSlotRequestDTO {
  scheduleId: number;
  startTime: string;
  endTime: string;
  status: AppointmentSlotStatus;
}

export interface AppointmentSlotResponseDTO {
  slotId: number;
  startTime: string;
  endTime: string;
  status: AppointmentSlotStatus;
  scheduleId: number;
  doctorId: number;
  doctorFullname: string;
}

// ---------- Appointment ----------

export interface AppointmentRequestDTO {
  patientId: number;
  slotId: number;
}

export interface AppointmentResponseDTO {
  appointmentId: number;
  status: AppointmentStatus;
  patientId: number;
  patientFullname: string;
  slotId: number;
  slotStartTime: string;
  slotEndTime: string;
  doctorId: number;
  doctorFullname: string;
}

// ---------- Record Treatment ----------

export type TreatmentProgramType =
  | "MASSAGE"
  | "HERBAL_COMPRESS"
  | "HERBAL_STEAM"
  | "HERBAL_MEDICINE"
  | "CONSULTATION"
  | "OTHER";

export interface RecordTreatmentRequestDTO {
  appointmentId?: number;
  slotId?: number;
  patientId?: number;
  doctorId: number;
  recordDate: string;
  symptoms?: string;
  presentHistory?: string;
  personalHistory?: string;
  temp?: number;
  pulse?: number;
  respirationRate?: number;
  bp?: string;
  height?: number;
  weight?: number;
  bmi?: number;
  bicepRt?: string;
  bicepLt?: string;
  tricepsRt?: string;
  tricepsLt?: string;
  kneeRt?: string;
  kneeLt?: string;
  ankleRt?: string;
  ankleLt?: string;
  causesOfSymptoms?: SymptomCause[];
  causeOfSymptomsOther?: string;
  summaryOfSickness?: string;
  diagnosisElements?: string;
  ttmDiagnosis?: string;
  modernDiagnosis?: string;
  additionalSymptoms?: string;
  treatmentPlan?: string;
  treatmentPrograms?: TreatmentProgramType[];
  treatmentProgramMassageDetails?: string;
  treatmentProgramOther?: string;
  treatmentProgram?: string;
  evalAfterTreatment?: string;
  suggestions?: string;
  followup?: string;
  painScoreBefore?: number;
  painScoreAfter?: number;
  principle?: PrincipleRequestDTO;
  healthProfile?: HealthProfileRequestDTO;
}

export interface ChangePasswordRequestDTO {
  oldPassword: string;
  newPassword: string;
}

export interface RecordTreatmentMedicineRequestDTO {
  recordTreatmentId: number;
  medicineId: number;
  quantity: number;
}

export interface RecordTreatmentMedicineResponseDTO {
  recordTreatmentMedicineId: number;
  quantity: number;
  priceAtTime: number;
  subTotal: number;
  medicineId: number;
  medicineName: string;
  unitType?: string | null;
  note?: string | null;
  lotId?: number | null;
  lotNumber?: string | null;
  expiryDate?: string | null;
}

export interface ReceiptItemDTO {
  itemName: string;
  amount: number;
}

export interface ReceiptRequestDTO {
  recordTreatmentId: number;
  receiptDate: string;
  paymentStatus: string;
  paymentMethod?: string;
  additionalItems?: ReceiptItemDTO[];
  note?: string;
}

export interface ReceiptResponseDTO {
  receiptId: number;
  receiptDate: string;
  paymentStatus: string;
  paymentMethod: string | null;
  medicineTotal?: number | null;
  additionalItems?: ReceiptItemDTO[] | null;
  totalPrice: number;
  note?: string | null;
  recordTreatmentId: number;
  medicines?: RecordTreatmentMedicineResponseDTO[] | null;
}

export interface RecordTreatmentResponseDTO {
  recordTreatmentId: number;
  recordDate: string;
  symptoms: string | null;
  presentHistory?: string | null;
  personalHistory?: string | null;
  temp: number | null;
  pulse: number | null;
  respirationRate: number | null;
  bp: string | null;
  height: number | null;
  weight: number | null;
  bmi: number | null;
  bicepRt?: string | null;
  bicepLt?: string | null;
  tricepsRt?: string | null;
  tricepsLt?: string | null;
  kneeRt?: string | null;
  kneeLt?: string | null;
  ankleRt?: string | null;
  ankleLt?: string | null;
  causesOfSymptoms?: SymptomCause[] | null;
  causeOfSymptomsOther?: string | null;
  summaryOfSickness: string | null;
  diagnosisElements: string | null;
  ttmDiagnosis: string | null;
  modernDiagnosis: string | null;
  additionalSymptoms?: string | null;
  treatmentPlan: string | null;
  treatmentPrograms?: TreatmentProgramType[] | null;
  treatmentProgramMassageDetails?: string | null;
  treatmentProgramOther?: string | null;
  treatmentProgram: string | null;
  evalAfterTreatment?: string | null;
  suggestions: string | null;
  followup: string | null;
  painScoreBefore: number | null;
  painScoreAfter: number | null;
  doctorId: number;
  doctorFullname: string;
  appointmentId: number;
  patientId: number;
  patientFullname: string;
  recordTreatmentMedicines: RecordTreatmentMedicineResponseDTO[] | null;
  receipt: ReceiptResponseDTO | null;
  healthProfile?: HealthProfileResponseDTO | null;
}

// ---------- Medicine ----------

export interface MedicineRequestDTO {
  medicineName: string;
  medicineCategory?: string;
  unitPrice: number;
  unitType?: string;
  stockRemaining?: number;
  stockBroughtForward?: number;
  stockReceived?: number;
  stockIssued?: number;
  note?: string;
  isActive?: boolean;
}

export interface MedicineResponseDTO {
  medicineId: number;
  medicineName: string;
  medicineCategory: string | null;
  unitPrice: number;
  unitType: string | null;
  stockRemaining: number | null;
  stockBroughtForward: number | null;
  stockReceived: number | null;
  stockIssued: number | null;
  note: string | null;
  isActive?: boolean;
  activeLotCount?: number;
  earliestExpiryDate?: string | null;
  hasExpiringSoon?: boolean;
  hasExpired?: boolean;
  lots?: MedicineLotResponseDTO[];
}

// ---------- Medicine Lot & Stock Adjustment ----------

export interface MedicineLotRequestDTO {
  medicineId: number;
  lotNumber: string;
  manufactureDate?: string;
  expiryDate: string;
  receivedDate?: string;
  quantityReceived: number;
  costPrice?: number;
  note?: string;
}

export interface MedicineLotResponseDTO {
  lotId: number;
  medicineId: number;
  medicineName: string;
  unitType: string | null;
  lotNumber: string;
  manufactureDate: string | null;
  expiryDate: string;
  receivedDate: string;
  quantityReceived: number;
  quantityRemaining: number;
  costPrice: number | null;
  status: "ACTIVE" | "DEPLETED" | "EXPIRED";
  note: string | null;
  daysUntilExpiry: number;
  expired: boolean;
  expiringSoon: boolean;
}

export interface StockAdjustmentRequestDTO {
  medicineId: number;
  lotId?: number;
  newQuantityRemaining: number;
  reason: string;
  note?: string;
}

// ---------- Review ----------

export interface ReviewRequestDTO {
  patientId: number;
  ratingClinicScore: number;
  comment?: string;
  reviewDate: string;
  isAnonymous?: boolean;
}

export interface ReviewResponseDTO {
  reviewId: number;
  ratingClinicScore: number;
  comment: string | null;
  reviewDate: string;
  patientId: number;
  patientFullname: string;
  isAnonymous?: boolean;
}

// ---------- Notify Appointment ----------

export interface NotifyAppointmentResponseDTO {
  notificationId?: string;
  appointmentId: number;
  status: AppointmentStatus;
  slotStartTime: string;
  slotEndTime: string;
  doctorId: number;
  doctorFullname: string;
  notificationType?: string;
  title?: string;
  message: string;
  isUrgent?: boolean;
  linkUrl?: string;
  createdAt?: string;
}