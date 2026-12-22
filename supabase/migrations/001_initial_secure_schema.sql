-- ============================================================================
-- St. Francis of Assisi and Sta. Quiteria Parish (Diocese of Kalookan)
-- Migration: 001_initial_secure_schema.sql
-- Security Model: Defense-in-Depth PostgreSQL + Row-Level Security (RLS)
-- Timezone Standard: Asia/Manila (UTC+8)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Utility Trigger Function for Automatic updated_at Timestamps
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. Tables
-- ----------------------------------------------------------------------------

-- 2.1 Authorized Parish Staff Profiles (linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.staff_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  email text NOT NULL UNIQUE CHECK (char_length(trim(email)) BETWEEN 5 AND 160),
  role text NOT NULL DEFAULT 'parish_staff' CHECK (role IN ('parish_staff', 'parish_admin')),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_staff_profiles_updated_at
  BEFORE UPDATE ON public.staff_profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 2.2 Verified Weekly & Patronal Feast Mass Schedules
CREATE TABLE IF NOT EXISTS public.mass_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_group text NOT NULL CHECK (
    day_group IN ('Sunday', 'Monday', 'Tuesday - Friday', 'Saturday', 'Feast Day')
  ),
  day_order smallint NOT NULL CHECK (day_order BETWEEN 1 AND 10),
  mass_time text NOT NULL CHECK (char_length(trim(mass_time)) BETWEEN 4 AND 60),
  sort_minutes smallint NOT NULL CHECK (sort_minutes BETWEEN 0 AND 1439),
  language text NOT NULL CHECK (language IN ('Filipino', 'English')),
  notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 240),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_mass_schedules_day_time UNIQUE (day_group, mass_time)
);

CREATE INDEX IF NOT EXISTS idx_mass_schedules_active_order
  ON public.mass_schedules (is_active, day_order, sort_minutes);

CREATE TRIGGER trg_mass_schedules_updated_at
  BEFORE UPDATE ON public.mass_schedules
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 2.3 Online Mass Intentions (Protected Parishioner PII — Zero Public SELECT)
CREATE TABLE IF NOT EXISTS public.mass_intentions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE CHECK (
    reference_code ~ '^SFASQ-[0-9]{8}-[A-Z0-9]{4}$'
  ),
  intention_type text NOT NULL CHECK (
    intention_type IN (
      'Thanksgiving',
      'For the Soul of',
      'Special Intention',
      'Healing & Recovery',
      'Birthday',
      'Wedding Anniversary'
    )
  ),
  intention_names text NOT NULL CHECK (
    char_length(trim(intention_names)) BETWEEN 2 AND 300
    AND intention_names !~* '(<[^>]+>|https?://|www\.)'
  ),
  preferred_date date NOT NULL,
  preferred_mass_time text NOT NULL CHECK (
    char_length(trim(preferred_mass_time)) BETWEEN 4 AND 60
  ),
  requestor_name text NOT NULL CHECK (
    char_length(trim(requestor_name)) BETWEEN 2 AND 120
    AND requestor_name !~* '(<[^>]+>|https?://|www\.)'
  ),
  requestor_contact text NOT NULL CHECK (
    char_length(trim(requestor_contact)) BETWEEN 7 AND 120
  ),
  stipend_note text NOT NULL DEFAULT '' CHECK (
    char_length(stipend_note) <= 200
    AND stipend_note !~* '(<[^>]+>|https?://|www\.)'
  ),
  status text NOT NULL DEFAULT 'Pending' CHECK (
    status IN ('Pending', 'Confirmed', 'Printed')
  ),
  confirmed_by uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL,
  confirmed_at timestamptz NULL,
  printed_at timestamptz NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT chk_mass_intentions_audit_consistency CHECK (
    (status = 'Pending' AND confirmed_by IS NULL AND confirmed_at IS NULL AND printed_at IS NULL)
    OR status IN ('Confirmed', 'Printed')
  )
);

CREATE INDEX IF NOT EXISTS idx_mass_intentions_date_status
  ON public.mass_intentions (preferred_date, status, preferred_mass_time);

CREATE INDEX IF NOT EXISTS idx_mass_intentions_reference_lookup
  ON public.mass_intentions (upper(trim(reference_code)));

CREATE TRIGGER trg_mass_intentions_updated_at
  BEFORE UPDATE ON public.mass_intentions
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 2.4 Parish Bulletins & Announcements
CREATE TABLE IF NOT EXISTS public.announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(trim(title)) BETWEEN 3 AND 160),
  category text NOT NULL DEFAULT 'Parish Advisory' CHECK (
    category IN ('Parish Advisory', 'Feast & Liturgy', 'Sacraments', 'Pastoral Ministry')
  ),
  summary text NOT NULL CHECK (char_length(trim(summary)) BETWEEN 10 AND 320),
  body text NOT NULL CHECK (char_length(trim(body)) BETWEEN 10 AND 4000),
  event_date date NULL,
  is_pinned boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT false,
  author_id uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_announcements_published_pinned
  ON public.announcements (is_published, is_pinned DESC, created_at DESC);

CREATE TRIGGER trg_announcements_updated_at
  BEFORE UPDATE ON public.announcements
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Enable Row-Level Security (RLS) Globally on All Application Tables
-- ----------------------------------------------------------------------------
ALTER TABLE public.staff_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mass_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mass_intentions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- 4. Security-Definer Helper Functions (RBAC & Zero-Leak Receipt Verification)
-- ----------------------------------------------------------------------------

-- 4.1 Server-Enforced Active Parish Staff Check
CREATE OR REPLACE FUNCTION public.is_active_parish_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.staff_profiles
    WHERE id = auth.uid()
      AND is_active = true
      AND role IN ('parish_staff', 'parish_admin')
  );
$$;

REVOKE ALL ON FUNCTION public.is_active_parish_staff() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_active_parish_staff() TO anon, authenticated;

-- 4.2 Server-Enforced Parish Admin Check
CREATE OR REPLACE FUNCTION public.is_active_parish_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.staff_profiles
    WHERE id = auth.uid()
      AND is_active = true
      AND role = 'parish_admin'
  );
$$;

REVOKE ALL ON FUNCTION public.is_active_parish_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_active_parish_admin() TO authenticated;

-- 4.3 Zero-Leak Two-Factor Receipt Verification RPC
CREATE OR REPLACE FUNCTION public.lookup_intention_receipt(
  p_reference_code text,
  p_requestor_contact text
)
RETURNS TABLE (
  reference_code text,
  intention_type text,
  intention_names text,
  preferred_date date,
  preferred_mass_time text,
  requestor_name text,
  status text,
  created_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_clean_code text;
  v_clean_contact text;
BEGIN
  IF p_reference_code IS NULL OR p_requestor_contact IS NULL THEN
    RETURN;
  END IF;

  v_clean_code := upper(trim(p_reference_code));
  v_clean_contact := regexp_replace(lower(trim(p_requestor_contact)), '\s+', '', 'g');

  IF v_clean_code !~ '^SFASQ-[0-9]{8}-[A-Z0-9]{4}$'
     OR char_length(v_clean_contact) < 7 THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT
    mi.reference_code,
    mi.intention_type,
    mi.intention_names,
    mi.preferred_date,
    mi.preferred_mass_time,
    mi.requestor_name,
    mi.status,
    mi.created_at
  FROM public.mass_intentions AS mi
  WHERE upper(trim(mi.reference_code)) = v_clean_code
    AND regexp_replace(lower(trim(mi.requestor_contact)), '\s+', '', 'g') = v_clean_contact
  LIMIT 1;
END;
$$;

REVOKE ALL ON FUNCTION public.lookup_intention_receipt(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.lookup_intention_receipt(text, text) TO anon, authenticated;

-- ----------------------------------------------------------------------------
-- 5. Row-Level Security Policies
-- ----------------------------------------------------------------------------

-- 5.1 staff_profiles Policies
CREATE POLICY "Staff can read own profile or active staff directory"
  ON public.staff_profiles
  FOR SELECT
  TO authenticated
  USING (id = auth.uid() OR public.is_active_parish_staff());

CREATE POLICY "Parish admins can manage staff profiles"
  ON public.staff_profiles
  FOR ALL
  TO authenticated
  USING (public.is_active_parish_admin())
  WITH CHECK (public.is_active_parish_admin());

-- 5.2 mass_schedules Policies
CREATE POLICY "Public can view active mass schedules"
  ON public.mass_schedules
  FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Active parish staff can manage mass schedules"
  ON public.mass_schedules
  FOR ALL
  TO authenticated
  USING (public.is_active_parish_staff())
  WITH CHECK (public.is_active_parish_staff());

-- 5.3 mass_intentions Policies
-- INTENTIONAL SECURITY RULE: No public SELECT policy exists on mass_intentions.
-- Parishioner PII is protected under RA 10173; status checks use lookup_intention_receipt().

CREATE POLICY "Public can submit pending mass intentions"
  ON public.mass_intentions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'Pending'
    AND confirmed_by IS NULL
    AND confirmed_at IS NULL
    AND printed_at IS NULL
    AND preferred_date >= (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Manila')::date
  );

CREATE POLICY "Active parish staff can manage mass intentions"
  ON public.mass_intentions
  FOR ALL
  TO authenticated
  USING (public.is_active_parish_staff())
  WITH CHECK (public.is_active_parish_staff());

-- 5.4 announcements Policies
CREATE POLICY "Public can view published announcements"
  ON public.announcements
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Active parish staff can manage announcements"
  ON public.announcements
  FOR ALL
  TO authenticated
  USING (public.is_active_parish_staff())
  WITH CHECK (public.is_active_parish_staff());

-- ----------------------------------------------------------------------------
-- 6. Seed Data: Verified 2025/2026 Mass Schedules (13 Rows)
-- Language Rule: ONLY Sunday 7:00 PM is English; all other Masses are Filipino.
-- ----------------------------------------------------------------------------
INSERT INTO public.mass_schedules (day_group, day_order, mass_time, sort_minutes, language, notes, is_active)
VALUES
  ('Sunday', 1, '6:00 AM', 360, 'Filipino', 'First Sunday Morning Mass', true),
  ('Sunday', 1, '7:30 AM', 450, 'Filipino', 'Morning Parish Mass', true),
  ('Sunday', 1, '9:30 AM', 570, 'Filipino', 'Family and Community Mass', true),
  ('Sunday', 1, '3:30 PM', 930, 'Filipino', 'Afternoon Parish Mass', true),
  ('Sunday', 1, '5:00 PM', 1020, 'Filipino', 'Late Afternoon Parish Mass', true),
  ('Sunday', 1, '7:00 PM', 1140, 'English', 'Evening English Mass (Only English Mass of the week)', true),
  ('Monday', 2, '6:00 AM', 360, 'Filipino', 'Weekday Morning Mass (Parish Office closed on Mondays)', true),
  ('Tuesday - Friday', 3, '6:00 AM', 360, 'Filipino', 'Tuesday to Friday Morning Mass', true),
  ('Tuesday - Friday', 3, '6:00 PM', 1080, 'Filipino', 'Tuesday to Friday Evening Mass', true),
  ('Saturday', 4, '6:00 AM', 360, 'Filipino', 'Saturday Morning Mass', true),
  ('Saturday', 4, '6:00 PM', 1080, 'Filipino', 'Anticipated Sunday Mass', true),
  ('Feast Day', 5, 'May 22 — Fiesta of Sta. Quiteria', 540, 'Filipino', 'Solemn Patronal Fiesta of Sta. Quiteria, Virgin and Martyr (Novena & Fiesta Masses per bulletin)', true),
  ('Feast Day', 5, 'October 4 — Fiesta of St. Francis of Assisi', 540, 'Filipino', 'Solemn Co-Patronal Fiesta of St. Francis of Assisi & Blessing of Animals', true)
ON CONFLICT (day_group, mass_time) DO UPDATE SET
  day_order = EXCLUDED.day_order,
  sort_minutes = EXCLUDED.sort_minutes,
  language = EXCLUDED.language,
  notes = EXCLUDED.notes,
  is_active = EXCLUDED.is_active;

-- ----------------------------------------------------------------------------
-- 7. Seed Data: Initial Published Parish Advisories
-- ----------------------------------------------------------------------------
INSERT INTO public.announcements (id, title, category, summary, body, is_pinned, is_published)
VALUES
  (
    '11111111-1111-4111-8111-111111111101',
    'Parish Office Schedule & Sacrament of Confession Advisory',
    'Parish Advisory',
    'The Parish Office at 28 Tullahan Road is closed every Monday. Confessions and pastoral appointments are arranged directly through the office Tuesday to Sunday.',
    'Please be advised that the St. Francis of Assisi and Sta. Quiteria Parish Office is closed on Mondays (Monday 6:00 AM Mass is celebrated as scheduled). For Baptism, Confirmation, Matrimony, Anointing of the Sick, and Confession by appointment, please visit the Parish Office Tuesday through Sunday or call (02) 8984-3063 / 0917 631 5538.',
    true,
    true
  ),
  (
    '11111111-1111-4111-8111-111111111102',
    'Online Mass Intention Desk & Sunday 7:00 PM English Mass',
    'Feast & Liturgy',
    'Submit Thanksgiving, Healing, Special, and Souls intentions online and verify your SFASQ reference slip anytime. Sunday 7:00 PM remains our weekly English Mass.',
    'Parishioners may now encode Mass intentions ahead of time through our Online Mass Intention Desk and print or verify their SFASQ reference receipt using their registered contact number or email. All weekday and Sunday Masses are celebrated in Filipino, with the Sunday 7:00 PM Mass celebrated in English.',
    true,
    true
  )
ON CONFLICT (id) DO NOTHING;
-- ----------------------------------------------------------------------------
-- 8. Least-Privilege Role Grants (RLS enforces row-level & PII security)
-- ----------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON public.mass_schedules TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.mass_schedules TO authenticated;

GRANT SELECT ON public.announcements TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.announcements TO authenticated;

GRANT INSERT ON public.mass_intentions TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.mass_intentions TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.staff_profiles TO authenticated;
