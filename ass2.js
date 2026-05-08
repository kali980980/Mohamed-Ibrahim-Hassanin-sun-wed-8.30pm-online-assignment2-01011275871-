const path = require('path');
const fs = require('fs');

// 1. Log current file path and directory
const logCurrentPaths = () => {
  const result = { File: __filename, Dir: __dirname };
  console.log(result);
};

// 2. Return file name from path
const getFileName = (filePath) => path.basename(filePath);

// 3. Build path from object
const buildPath = (pathObj) => path.format(pathObj);

// 4. Return file extension
const getExtension = (filePath) => path.extname(filePath);

// 5. Parse path for name and ext
const parsePathDetails = (filePath) => {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
};

// 6. Check if path is absolute
const isPathAbsolute = (filePath) => path.isAbsolute(filePath);

// 7. Join multiple segments
const joinSegments = (...segments) => path.join(...segments);

// 8. Resolve relative path to absolute
const resolveToAbsolute = (relPath) => path.resolve(relPath);

// 9. Join two paths
const joinTwoPaths = (p1, p2) => path.join(p1, p2);

// 10. Delete a file asynchronously
const deleteFileAsync = (filePath) => {
  fs.unlink(filePath, (err) => {
    if (err) throw err;
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
};

// 11. Create a folder synchronously
const createFolderSync = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
    return "Success";
  }
};

// 14. Read file synchronously
const readFileSyncAndLog = (filePath) => {
  const content = fs.readFileSync(filePath, 'utf8');
  console.log(`the file content => "${content}"`);
};

// 15. Write asynchronously to a file
const writeFileAsync = (filePath, content) => {
  fs.writeFile(filePath, content, (err) => {
    if (err) throw err;
  });
};

// 16. Check if directory exists
const directoryExists = (dirPath) => fs.existsSync(dirPath);



const EventEmitter = require('events');
const os = require('os');

// 12. Event emitter listening for "start"
const emitter = new EventEmitter();
emitter.on('start', () => {
  console.log("Welcome event triggered!");
});

// 13. Emit custom "login" event
emitter.on('login', (username) => {
  console.log(`User logged in: ${username}`);
});
// Usage: emitter.emit('login', 'Ahmed');

// 17. Return OS platform and CPU architecture
const getSystemInfo = () => {
  return { Platform: os.platform(), Arch: os.arch() };
};