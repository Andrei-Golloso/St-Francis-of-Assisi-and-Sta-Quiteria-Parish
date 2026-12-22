import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const rootDir = process.cwd();

function loadEnvFile() {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvFile();

const results = [];
function record(category, name, passed, detail = '') {
  results.push({ category, name, passed, detail });
  const badge = passed ? 'PASS' : 'FAIL';
  console.log(`[${badge}] (${category}) ${name}${detail ? ` — ${detail}` : ''}`);
}

// ---------------------------------------------------------------------------
// 1. STATIC & ASSET AUDIT (Verifier Skill Gate)
// ---------------------------------------------------------------------------
const mediaFile = fs.readFileSync(path.join(rootDir, 'src/data/verifiedMedia.ts'), 'utf8');
const srcMatches = [...mediaFile.matchAll(/src:\s*'(\/images\/[^']+)'/g)].map((m) => m[1]);
const missingAssets = srcMatches.filter(
  (rel) => !fs.existsSync(path.join(rootDir, 'public', rel.replace(/^\//, '')))
);
record(
  'ASSETS',
  'All 25 verifiedMedia.ts paths resolve to real files in public/images/',
  srcMatches.length === 25 && missingAssets.length === 0,
  `found=${srcMatches.length}, missing=${missingAssets.length}`
);

const homeFile = fs.readFileSync(path.join(rootDir, 'src/pages/Home.tsx'), 'utf8');
record(
  'DESIGN',
  'Home gallery excludes legacy signboard (gallery-12) and uses PUBLIC_GALLERY_MEDIA',
  homeFile.includes('PUBLIC_GALLERY_MEDIA') && !homeFile.includes('gallery-12-parish-schedule-board')
);

const navbarFile = fs.readFileSync(path.join(rootDir, 'src/components/Navbar.tsx'), 'utf8');
record(
  'LAYOUT',
  'Navbar uses single-row xl:flex with min-w-0 lockup to prevent 1024px-1440px crowding',
  navbarFile.includes('xl:flex') && navbarFile.includes('min-w-0')
);

// ---------------------------------------------------------------------------
// 2. LIVE SUPABASE USER & ADVERSARIAL BOT TESTS
// ---------------------------------------------------------------------------
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  record(
    'ENV',
    'Local .env contains VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY for live DB tests',
    false,
    'Create .env from .env.example to run live Supabase integration tests'
  );
} else {
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  // Test 2A: User fetches active Mass schedules & verifies ONLY Sunday 7:00 PM is English
  const { data: schedules, error: schedErr } = await supabase
    .from('mass_schedules')
    .select('*')
    .eq('is_active', true);

  const englishMasses = (schedules ?? []).filter((r) => r.language === 'English');
  record(
    'USER',
    'Fetch 13 verified 2025/2026 Mass schedules from Supabase',
    !schedErr && (schedules?.length ?? 0) === 13,
    schedErr ? schedErr.message : `count=${schedules.length}`
  );
  record(
    'LITURGY',
    'Strictly Sunday 7:00 PM is marked English (all other Masses Filipino)',
    englishMasses.length === 1 &&
      englishMasses[0].day_group === 'Sunday' &&
      englishMasses[0].mass_time === '7:00 PM',
    englishMasses.map((m) => `${m.day_group} ${m.mass_time}`).join(', ')
  );

  // Test 2B: Bot / XSS injection attempt blocked by PostgreSQL CHECK constraint
  const { error: xssErr } = await supabase.from('mass_intentions').insert({
    reference_code: 'SFASQ-20261225-BOT1',
    intention_type: 'Thanksgiving',
    intention_names: '<script>alert("xss")</script>',
    preferred_date: '2026-12-25',
    preferred_mass_time: '6:00 AM (Filipino)',
    requestor_name: 'Bot Attacker',
    requestor_contact: '09170000000',
  });
  record(
    'BOT/XSS',
    'Database rejects <script> HTML injection in intention_names',
    Boolean(xssErr),
    xssErr ? xssErr.code : 'UNEXPECTEDLY ALLOWED'
  );

  // Test 2C: Privilege escalation insert (status: Confirmed as anon) blocked by RLS
  const { error: privErr } = await supabase.from('mass_intentions').insert({
    reference_code: 'SFASQ-20261225-PRIV',
    intention_type: 'Thanksgiving',
    intention_names: 'Privilege Escalation Test',
    preferred_date: '2026-12-25',
    preferred_mass_time: '6:00 AM (Filipino)',
    requestor_name: 'Attacker',
    requestor_contact: '09170000000',
    status: 'Confirmed',
  });
  record(
    'SECURITY',
    'RLS blocks anonymous user from inserting pre-Confirmed intention',
    Boolean(privErr),
    privErr ? privErr.code : 'UNEXPECTEDLY ALLOWED'
  );

  // Test 2D: Past-date submission blocked by Manila timezone RLS policy
  const { error: pastErr } = await supabase.from('mass_intentions').insert({
    reference_code: 'SFASQ-20261225-PAST',
    intention_type: 'Thanksgiving',
    intention_names: 'Past Date Test',
    preferred_date: '2020-01-01',
    preferred_mass_time: '6:00 AM (Filipino)',
    requestor_name: 'Tester',
    requestor_contact: '09170000000',
  });
  record(
    'SECURITY',
    'RLS blocks past-date Mass intention submissions',
    Boolean(pastErr),
    pastErr ? pastErr.code : 'UNEXPECTEDLY ALLOWED'
  );

  // Test 2E: End-to-end User submission + Two-Factor Receipt Lookup + Wrong-Contact Enumeration Block
  const testRef = `SFASQ-20261225-T${Math.floor(100 + Math.random() * 899)}`;
  const testContact = '09176315538';

  const { error: validInsertErr } = await supabase.from('mass_intentions').insert({
    reference_code: testRef,
    intention_type: 'Thanksgiving',
    intention_names: 'Automated QA Verification Family',
    preferred_date: '2026-12-25',
    preferred_mass_time: '6:00 AM (Filipino)',
    requestor_name: 'QA Parishioner',
    requestor_contact: testContact,
    stipend_note: 'Automated verification test',
  });
  record(
    'USER',
    `Valid parishioner Mass intention submission (${testRef}) succeeds`,
    !validInsertErr,
    validInsertErr ? validInsertErr.message : 'inserted as Pending'
  );

  // Anonymous direct SELECT must still be blocked
  const { data: leakedRows, error: selectErr } = await supabase
    .from('mass_intentions')
    .select('*')
    .eq('reference_code', testRef);
  record(
    'RA-10173',
    'Direct anonymous SELECT on mass_intentions PII returns zero rows / denied',
    Boolean(selectErr) || !leakedRows || leakedRows.length === 0
  );

  // Wrong phone number enumeration attempt must return 0 rows
  const { data: wrongLookup } = await supabase.rpc('lookup_intention_receipt', {
    p_reference_code: testRef,
    p_requestor_contact: '09999999999',
  });
  record(
    'SECURITY',
    'lookup_intention_receipt() blocks wrong contact enumeration',
    Array.isArray(wrongLookup) && wrongLookup.length === 0
  );

  // Valid two-factor lookup returns exact slip
  const { data: validLookup, error: lookupErr } = await supabase.rpc('lookup_intention_receipt', {
    p_reference_code: testRef,
    p_requestor_contact: testContact,
  });
  record(
    'USER',
    'lookup_intention_receipt() verifies valid reference + contact pair',
    !lookupErr && Array.isArray(validLookup) && validLookup.length === 1 && validLookup[0].reference_code === testRef
  );
}

const failed = results.filter((r) => !r.passed);
console.log(`\nSummary: ${results.length - failed.length}/${results.length} checks passed.`);
if (failed.length > 0) {
  process.exit(1);
}
