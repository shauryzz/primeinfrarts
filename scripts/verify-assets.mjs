import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicRoot = path.join(root, 'public');
const errors = [];
const assetRoot = path.join(publicRoot, 'photography');
const register = path.join(root, 'VISUAL-ASSET-REGISTER.md');

function check(condition, message) {
  if (!condition) errors.push(message);
}
for (const route of ['', 'about', 'services', 'work', 'contact']) {
  check(fs.existsSync(path.join(root, 'src/app', route, 'page.tsx')), 'Missing page /' + route);
}
for (const [folder, count] of [['partners', 8], ['identity', 3]]) {
  const dir = path.join(publicRoot, folder);
  check(fs.existsSync(dir) && fs.readdirSync(dir).length >= count, 'Missing identity assets in ' + folder);
}
for (const name of ['inter-latin.woff2', 'Inter-LICENSE.txt']) {
  check(fs.existsSync(path.join(publicRoot, 'fonts', name)), 'Missing font asset ' + name);
}
const names = fs.existsSync(register)
  ? [...new Set(Array.from(fs.readFileSync(register, 'utf8').matchAll(/`([\w-]+\.webp)`/g), match => match[1]))]
  : [];
check(names.length > 0, 'The photography register is missing or empty.');
for (const name of names) {
  const file = path.join(assetRoot, name);
  if (!fs.existsSync(file)) {errors.push('Missing photograph ' + name); continue;}
  const bytes = fs.readFileSync(file);
  check(bytes.length > 12 && bytes.toString('ascii',0,4) === 'RIFF' && bytes.toString('ascii',8,12) === 'WEBP', 'Invalid WebP ' + name);
}

function checkSource(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {checkSource(full); continue;}
    if (!/\.(css|tsx?)$/.test(entry.name)) continue;
    const code = fs.readFileSync(full, 'utf8');
    check(!/\/(?:films\/|textures\/charcoal-stone-wall\.webp)/.test(code), 'Legacy image reference in ' + path.relative(root, full));
    for (const match of code.matchAll(/\/photography\/([\w-]+\.webp)/g)) {
      check(names.includes(match[1]), 'Unregistered photograph ' + match[1]);
    }
  }
}
checkSource(path.join(root, 'src'));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Verified all five routes, identity assets and ${names.length} local WebP files.`);

// Only exact copies of the generated files from the original project can be moved.
const legacy = {
  'films/acoustic-ceiling-detail.webp': 'e9bbc5962da21095f5ca650e824c0954d06c1b6be6fc95b5db4be351c6b43d71',
  'films/acoustic-hall.webp': '5f391dd6e04696e36302136a0678a4bf0ee8100a1c8bb58ec46f74445c5fe5e0',
  'films/auditorium-scope.webp': '056e8b2d8d86e970ef257e4e3d395677af63e347e759ec660d0e8156a3efb315',
  'films/auditorium-wood.webp': '89f239916fec2d5a74727905d83f881e77d4ac709337d61c2dedaddbd0ce2bb1',
  'films/broadcast-control-room.webp': '7a884fa5eb95317cff3397da833adf7c403a22c3142cb2540b3521342a141ac9',
  'films/bronze-threshold.webp': '4306cff7f107b1086f3642b39831a37dafab58b744de98423d484b650c16b6c6',
  'films/civic-exterior.webp': '52dbaf8f8d59f712b2d38aa3f180077b28f502af56acf0f7837fbdacc6ed24a3',
  'films/concrete-structure.webp': '4af6261acb094a9340e9ad9c17491f4652ddb67a895e94f776e1d2d998bb878c',
  'films/construction-sequence.webp': '4d2784c10f2b2041e1971c5b825cdc509f2145396c9047b3d43cb1aafc50faad',
  'films/courtyard-exterior.webp': 'd4ce4480bfb71c57ea51fc0edb055bfa290f7c39abfd2f9be9ef55f7ce9d00dc',
  'films/courtyard-panorama-drawing.webp': 'bbfc061b8c7ba2321a01a8bed19e45e5e62213884ee7797c9099b6f034866aa8',
  'films/courtyard-panorama.webp': '8725e51f6eb4be24a6511d5cbf32f2e45d18cf349288b0287b4d6af396c35501',
  'films/courtyard-portrait-drawing.webp': '9e4bc2fcc534e186e00144fe7a02e0ef799c1e73dee45ec14ed864812be6a806',
  'films/courtyard-portrait.webp': 'aa4f13cf811b94f664abf9af2a76e76ed71b4ce151d729c9ee52044408ff60f6',
  'films/evening-exterior.webp': 'd4c664fcc2ede31e77a3f54f07a2d468e8afe67dc4fc1b6fdaa8cbbd406280f2',
  'films/excavated-footing.webp': '2b6a76be97ef28eebbae28e4c66de982529b7cac6c84dde5d00b0a3adcacd1b3',
  'films/foundation-detail.webp': '5635f00f7bfdfd3c24f7816722b9eda7c4c962baf97a9eef2c2e0dcb406a6096',
  'films/gallery-interior.webp': '0669426a4e34e54d254771a56c7743b45eee6be48e041a9b1ac0458f0669321a',
  'films/heritage-exterior.webp': '2e5d99f09f546cf2ae9252929721b92029abfa522c479f267aded75b967bd641',
  'films/joinery-brass-detail.webp': '2814236e59bc27f19a8afbfc9baeb8ad90ba9f050ba442112a931e2a55c94752',
  'films/light-lobby.webp': '27e9416279def1a7edf3cae69b5bbbbb73d47cf25b2d8d44bc4044e1b3887d9e',
  'films/material-interior.webp': '7863dc2615cc4d260e131767224ed6caf1c2c47bbe63bbdd87fb2f005c582fed',
  'films/reinforcement.webp': 'e6ca5a1758d29da6ec02f6dced73b943f60be15ca89991a902988c785e03a0df',
  'films/slab-reinforcement.webp': 'f97dd27b1f401e6c66b6a00bac95ac128cd757fa2f995c8530d78ec3a8540153',
  'films/stone-detail.webp': '3ae3ef63342ca840cbe2809dd3b29968954bbbaa92829da6f8af5a2df9fefc28',
  'films/stone-stair-detail.webp': '88db7b516105d539cd6d7396323d8cbb14b904657a515ea76818f4d1c15111b0',
  'films/structural-frame.webp': 'b49cd1f9ade394470f06bca6edfe11378a00d6f81fbfa90e28809455571b627f',
  'films/timber-detail.webp': 'df803da11387a4ed647c3fc34bc09fad0aed6716d91564a098c6296fc8405fe5',
  'films/travertine-lobby.webp': 'b75a547edbea4cad3cb6248cbaf6ec69877fc7b21e6f6c95f1524e4bce48601f',
  'films/trimix-floor-detail.webp': '5f4fc5486dd5be5cc29226633dc88780c1a49e827369834510e1f19957d4c11f',
  'films/walnut-brass-joint.webp': '658c54567394a8529321b33d7f1b715ce54de4af669ab8d567d0785ff99b82c2',
  'films/warm-auditorium.webp': '12cdd91eeffe13b31cb2182ceed01cbbac6604609c4087114384929b6aea293c',
  'textures/charcoal-stone-wall.webp': '503e5f172e41967e7865f11fae42059c7bbc526bae9a2b197479eee7b17803b0',
};
if (process.argv.includes('--retire-generated')) {
  let backup;
  let moved = 0;
  for (const [relative, digest] of Object.entries(legacy)) {
    const old = path.join(publicRoot, relative);
    if (!fs.existsSync(old) || !fs.lstatSync(old).isFile()) continue;
    const content = fs.readFileSync(old);
    if (createHash('sha256').update(content).digest('hex') !== digest) {
      console.log('Retained locally modified asset: ' + relative);
      continue;
    }
    backup ??= fs.mkdtempSync(path.join(os.tmpdir(), 'primeinfrarts-old-photos-'));
    const dest = path.join(backup, relative);
    fs.mkdirSync(path.dirname(dest), {recursive: true});
    try {
      fs.renameSync(old, dest);
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      if (error.code !== 'EXDEV') throw error;
      // The temporary directory may be on a different drive on Windows.
      fs.writeFileSync(dest, content, {flag: 'wx'});
      if (!fs.existsSync(old) || !fs.readFileSync(old).equals(content)) continue;
      fs.unlinkSync(old);
    }
    moved++;
  }
  console.log(moved ? `Moved ${moved} legacy assets to ${backup}` : 'No matching legacy assets to move.');
}
