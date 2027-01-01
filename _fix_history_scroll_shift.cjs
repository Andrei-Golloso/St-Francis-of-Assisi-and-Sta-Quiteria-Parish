const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const histPath = path.join(process.cwd(), 'src', 'pages', 'History.tsx');
const bakPath = histPath + '.bak';
const original = fs.readFileSync(histPath, 'utf8');
fs.writeFileSync(bakPath, original, 'utf8');

const eol = original.includes('\r\n') ? '\r\n' : '\n';
let src = original.replace(/\r\n/g, '\n');

const effectRe =
  /useEffect\(\(\) => \{\s*if \(!historyLightboxId\) return;[\s\S]*?\}, \[historyLightboxId\]\);/;
if (!effectRe.test(src)) {
  throw new Error('Could not locate historyLightboxId useEffect in History.tsx');
}

const shiftSafeEffect = `useEffect(() => {
    if (!historyLightboxId) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = \`\${scrollbarWidth}px\`;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHistoryLightboxId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [historyLightboxId]);`;

src = src.replace(effectRe, shiftSafeEffect);
src = src.replace('bg-black/75 p-4 backdrop-blur-[2px]', 'bg-black/75 p-4');

fs.writeFileSync(histPath, src.replace(/\n/g, eol), 'utf8');

try {
  execSync('npx tsc --noEmit', { stdio: 'inherit' });
  execSync('npm run build', { stdio: 'inherit' });
  fs.unlinkSync(bakPath);
  console.log('PASS: History lightbox scroll-lock compensated for scrollbar width.');
} catch (err) {
  fs.copyFileSync(bakPath, histPath);
  fs.unlinkSync(bakPath);
  console.error('REVERTED:', err && err.message ? err.message : err);
  process.exit(1);
}
