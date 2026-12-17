const path = require("path");
const fs = require("fs");
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");
const EventEmitter = require("events");

// 1
function logPaths() {
  console.log({ File: __filename, Dir: __dirname });
}

// 2
function getFileName(filePath) {
  return path.basename(filePath);
}

// 3
function buildPath({ dir, name, ext }) {
  return path.join(dir, name + ext);
}

// 4
function getExtension(filePath) {
  return path.extname(filePath);
}

// 5
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}

// 6
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}

// 7
function joinSegments(...segments) {
  return path.join(...segments);
}

// 8
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}

// 9
function joinTwoPaths(first, second) {
  return path.join(first, second);
}

// 10
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) return console.log(err.message);
    console.log(`${path.basename(filePath)} is deleted.`);
  });
}

// 11
function createFolder(folderName) {
  try {
    fs.mkdirSync(folderName, { recursive: true });
    console.log("Success");
  } catch (err) {
    console.log(err.message);
  }
}

// 12
const emitter = new EventEmitter();
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

// 13
const loginEmitter = new EventEmitter();
loginEmitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

// 14
function readFileSyncDemo(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  console.log(content);
}

// 15
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) return console.log(err.message);
    console.log("Saved");
  });
}

// 16
function folderExists(folderPath) {
  return fs.existsSync(folderPath);
}

// 17
function getSystemInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}

// 18
function readInChunks(filePath) {
  const stream = fs.createReadStream(filePath, { encoding: "utf8" });
  stream.on("data", (chunk) => {
    console.log(chunk);
  });
}

// 19
function copyFile(source, dest) {
  const readStream = fs.createReadStream(source);
  const writeStream = fs.createWriteStream(dest);
  readStream.pipe(writeStream);
  writeStream.on("finish", () => {
    console.log("File copied using streams");
  });
}

// 20
function compressFile(source, dest) {
  pipeline(
    fs.createReadStream(source),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    (err) => {
      if (err) return console.log(err.message);
      console.log("File compressed");
    }
  );
}

logPaths();
console.log(getFileName("/user/files/report.pdf"));
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
console.log(getExtension("/docs/readme.md"));
console.log(parsePath("/home/app/main.js"));
console.log(isAbsolutePath("/home/user/file.txt"));
console.log(joinSegments("src", "components", "App.js"));
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
console.log(getSystemInfo());
emitter.emit("start");
loginEmitter.emit("login", "Ahmed");
