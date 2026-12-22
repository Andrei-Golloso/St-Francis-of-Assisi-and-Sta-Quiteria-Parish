export type StaffRole = 'parish_staff' | 'parish_admin';

export type MassDayGroup =
  | 'Sunday'
  | 'Monday'
  | 'Tuesday - Friday'
  | 'Saturday'
  | 'Feast Day';

export type MassLanguage = 'Filipino' | 'English';

export type IntentionType =
  | 'Thanksgiving'
  | 'For the Soul of'
  | 'Special Intention'
  | 'Healing & Recovery'
  | 'Birthday'
  | 'Wedding Anniversary';

export type IntentionStatus = 'Pending' | 'Confirmed' | 'Printed';

export type AnnouncementCategory =
  | 'Parish Advisory'
  | 'Feast & Liturgy'
  | 'Sacraments'
  | 'Pastoral Ministry';

export interface StaffProfile {
  id: string;
  full_name: string;
  email: string;
  role: StaffRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MassSchedule {
  id: string;
  day_group: MassDayGroup;
  day_order: number;
  mass_time: string;
  sort_minutes: number;
  language: MassLanguage;
  notes: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MassScheduleMutation {
  day_group: MassDayGroup;
  day_order: number;
  mass_time: string;
  sort_minutes: number;
  language: MassLanguage;
  notes?: string;
  is_active?: boolean;
}

export interface MassIntention {
  id: string;
  reference_code: string;
  intention_type: IntentionType;
  intention_names: string;
  preferred_date: string;
  preferred_mass_time: string;
  requestor_name: string;
  requestor_contact: string;
  stipend_note: string;
  status: IntentionStatus;
  confirmed_by: string | null;
  confirmed_at: string | null;
  printed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface MassIntentionInsertPayload {
  reference_code: string;
  intention_type: IntentionType;
  intention_names: string;
  preferred_date: string;
  preferred_mass_time: string;
  requestor_name: string;
  requestor_contact: string;
  stipend_note?: string;
}

export interface MassIntentionStaffUpdate {
  status?: IntentionStatus;
  confirmed_by?: string | null;
  confirmed_at?: string | null;
  printed_at?: string | null;
  preferred_date?: string;
  preferred_mass_time?: string;
  intention_names?: string;
  stipend_note?: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: AnnouncementCategory;
  summary: string;
  body: string;
  event_date: string | null;
  is_pinned: boolean;
  is_published: boolean;
  author_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface AnnouncementMutation {
  title: string;
  category: AnnouncementCategory;
  summary: string;
  body: string;
  event_date?: string | null;
  is_pinned?: boolean;
  is_published?: boolean;
  author_id?: string | null;
}

export interface LookupIntentionReceiptArgs {
  p_reference_code: string;
  p_requestor_contact: string;
}

export interface IntentionReceiptRecord {
  reference_code: string;
  intention_type: IntentionType;
  intention_names: string;
  preferred_date: string;
  preferred_mass_time: string;
  requestor_name: string;
  status: IntentionStatus;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      staff_profiles: {
        Row: StaffProfile;
        Insert: Omit<StaffProfile, 'created_at' | 'updated_at'>;
        Update: Partial<Omit<StaffProfile, 'id' | 'created_at' | 'updated_at'>>;
        Relationships: [];
      };
      mass_schedules: {
        Row: MassSchedule;
        Insert: MassScheduleMutation;
        Update: Partial<MassScheduleMutation>;
        Relationships: [];
      };
      mass_intentions: {
        Row: MassIntention;
        Insert: MassIntentionInsertPayload;
        Update: MassIntentionStaffUpdate;
        Relationships: [];
      };
      announcements: {
        Row: Announcement;
        Insert: AnnouncementMutation;
        Update: Partial<AnnouncementMutation>;
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_active_parish_staff: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      lookup_intention_receipt: {
        Args: {
          p_reference_code: string;
          p_requestor_contact: string;
        };
        Returns: IntentionReceiptRecord[];
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
