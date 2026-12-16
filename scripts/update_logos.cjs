const fs = require('fs');
const path = require('path');

const toolsFilePath = path.join(__dirname, '../artifacts/personal-brand/src/components/sections/Tools.tsx');
let content = fs.readFileSync(toolsFilePath, 'utf8');

const logoMapping = {
  'Claude': 'anthropic.com',
  'Copilot': 'github.com',
  'DeepSeek': 'deepseek.com',
  'Qwen': 'tongyi.aliyun.com',
  'Meta AI': 'meta.com',
  'Grok': 'x.ai',
  'NotebookLM': 'google.com',
  'Omni': 'google.com',
  'Google AI Studio': 'aistudio.google.com',
  'Gemini Opal': 'google.com',
  'Google Flow': 'google.com',
  'Antigravity': 'deepmind.google',
  'Antigravity IDE': 'deepmind.google',
  'Cursor AI': 'cursor.com',
  'Kiro': 'kiro.com',
  'Linkin.bio': 'later.com',
  's.id': 's.id',
  'Higgsfield': 'higgsfield.ai',
  'Midjourney': 'midjourney.com',
  'Runway': 'runwayml.com',
  'Kling AI': 'klingai.com',
  'Sora': 'openai.com',
  'Jotform': 'jotform.com',
  'Tally': 'tally.so',
  'Typeform': 'typeform.com',
  'Meta Ads': 'meta.com',
  'Meta Business Suite': 'meta.com',
  'Google Trends': 'google.com',
  'n8n': 'n8n.io',
  'Canva': 'canva.com',
  'CapCut': 'capcut.com'
};

const lines = content.split('\n');
let replaced = 0;

for (let i = 0; i < lines.length; i++) {
  for (const [name, domain] of Object.entries(logoMapping)) {
    // Look for lines like: { name: 'Claude', logo: '/logos/tools/claude.svg' }
    // or with any amount of spaces.
    const regex = new RegExp(`name:\\s*'${name}',\\s*logo:\\s*'/logos/tools/[^']+'`);
    if (regex.test(lines[i])) {
      lines[i] = lines[i].replace(/logo:\s*'[^']+'/, `logo: 'https://img.logo.dev/${domain}?token=pk_token'`);
      replaced++;
    }
  }
}

fs.writeFileSync(toolsFilePath, lines.join('\n'), 'utf8');
console.log(`Replaced ${replaced} logos.`);
