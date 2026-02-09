const fs = require('fs');
const path = require('path');

function listFiles(dir, prefix = '', depth = 0, maxDepth = 3) {
  if (depth > maxDepth) return '';
  
  let result = '';
  const items = fs.readdirSync(dir);
  
  items.forEach((item, index) => {
    // Skip node_modules, .git, etc.
    if (['node_modules', '.git', '.next', 'dist', 'build'].includes(item)) {
      return;
    }
    
    const fullPath = path.join(dir, item);
    const isLast = index === items.length - 1;
    const newPrefix = prefix + (isLast ? '└── ' : '├── ');
    
    if (fs.statSync(fullPath).isDirectory()) {
      result += prefix + (isLast ? '└── ' : '├── ') + item + '/\n';
      result += listFiles(fullPath, prefix + (isLast ? '    ' : '│   '), depth + 1, maxDepth);
    } else {
      // Only show important files
      const ext = path.extname(item);
      if (['.js', '.ts', '.jsx', '.tsx', '.php', '.html', '.css', '.json', '.md'].includes(ext)) {
        result += newPrefix + item + '\n';
      }
    }
  });
  
  return result;
}

const projectRoot = process.cwd();
console.log('📁 Project Structure:\n');
console.log(listFiles(projectRoot));