const fs = require('fs');
let content = fs.readFileSync('src/pages/AllInvitations.tsx', 'utf8');

const repl = {
  'm1': 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80',
  'm2': 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
  'm3': 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  'm4': 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
  'e1': 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80',
  'e2': 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80',
  'e3': 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
  'b1': 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80',
  'b2': 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
  'b3': 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
  'a1': 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80',
  'a2': 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  'bs1': 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80',
  'bs2': 'https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?w=800&q=80',
  'gr1': 'https://images.unsplash.com/photo-1515255474916-d98c56fa7ea2?w=800&q=80',
  'gr2': 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
  'fb1': 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
  'fb2': 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=800&q=80',
  'hw1': 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
  'hw2': 'https://images.unsplash.com/photo-1501183638710-841dd1904471?w=800&q=80',
  'cc1': 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&q=80'
};

const lines = content.split('\\n');
let currentId = null;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  const idMatch = line.match(/id:\\s*'([^']+)'/);
  if (idMatch) {
    currentId = idMatch[1];
  }

  if (line.includes('preview:') && currentId && repl[currentId]) {
    lines[i] = line.replace(/preview:\\s*'.*'/, "preview: '" + repl[currentId] + "'");
    currentId = null;
  }
}

content = lines.join('\\n');

let startStr = '<div className={`relative h-48 ${invitation.gradient} flex items-center justify-center overflow-hidden`}>';
let endStr = '</motion.div>';

let idx1 = content.indexOf(startStr);
let idx2 = content.indexOf(endStr, idx1 + startStr.length);

if (idx1 !== -1 && idx2 !== -1) {
  let toReplace = content.substring(idx1, idx2 + endStr.length);
  let newStr = startStr + `
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <img src={invitation.preview} alt={invitation.name} className="w-full h-full object-cover" />
                    </motion.div>`;
  content = content.replace(toReplace, newStr);
}

fs.writeFileSync('src/pages/AllInvitations.tsx', content);
console.log('Images and JSX successfully replaced.');
