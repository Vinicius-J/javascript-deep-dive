const path = require("path");
const filePath = path.resolve(__dirname) + "/";
const dirPath = path.resolve(__dirname) + "/";

//* Leitura de arquivo utilizando callback functions
// const fs = require("fs");

// fs.readFile(filePath + "myFile.txt", "utf8", (err, data) => {
//   if (err) {
//     console.error("Error reading file:", err);
//     return;
//   }
//   console.log("File content:", data);

//   //? É possível pegar o tamanho do arquivo em bytes utilizando o método length
//   console.log("File size:", data.length, "bytes");
// });

//* Leitura de arquivo utilizando promessas (abordagem moderna)

const fs = require("fs").promises; // ou import fs from 'fs/promises'

async function readFileExample() {
  try {
    const data = await fs.readFile(filePath + "myFile.txt", "utf8");
    console.log("File content:", data);
    console.log("File size:", data.length, "bytes");
  } catch (err) {
    console.error("Error reading file:", err);
  }
}
// readFileExample();

//* Criar e gravar arquivos

async function writeFileExample() {
  try {
    await fs.writeFile(filePath + "myFile.txt", "Hello, World!", "utf8");

    const data = { name: "Vinícius", age: 24, city: "Barbacena" };
    await fs.writeFile(
      filePath + "data.json",
      JSON.stringify(data, null, 2),
      "utf8",
    );

    console.log("Files created successfully");
  } catch (err) {
    console.error("Error writing files:", err);
  }
}
// writeFileExample();

//* adicionar conteúdo a algum arquivo já existente, cria caso ele não exista

async function appendToFileExample() {
  try {
    const logEntry = `${new Date().toISOString()}: Application started\n`;
    await fs.appendFile(filePath + "app.log", logEntry, "utf8");

    console.log("Log entry added");
  } catch (err) {
    console.error("Error appending to file:", err);
  }
}
// appendToFileExample();

//* Utilizando identificadores para maior controle

async function writeWithHandle() {
  let fileHandle;
  try {
    fileHandle = await fs.open(filePath + "output.txt", "w");

    await fileHandle.write("First line\n");
    await fileHandle.write("Second line\n");
    await fileHandle.write("Third line\n");

    console.log("Content written successfully");
  } catch (err) {
    console.error("Error writing to file:", err);
  } finally {
    if (fileHandle) {
      await fileHandle.close();
    }
  }
}
// writeWithHandle();

//* Utilizando fluxos (stream) para arquivos grandes

const { createWriteStream, createReadStream } = require("fs");
const { pipeline } = require("stream/promises");
const { Readable } = require("stream");

async function writeLargeFile() {
  const data = Array(1000)
    .fill()
    .map((_, i) => `Line ${i + 1}: ${"x".repeat(100)}\n`);
  const readable = Readable.from(data);

  const writable = createWriteStream(filePath + "large-file.txt");

  try {
    await pipeline(readable, writable);
    console.log("Large file written successfully");
  } catch (err) {
    console.error("Error writing large file:", err);
  }
}
// writeLargeFile();

async function readLargeFile() {
  const readable = createReadStream(filePath + "large-file.txt", {
    encoding: "utf8",
    highWaterMark: 1024,
  });

  readable.on("data", (chunk) => {
    console.log(chunk);
  });

  readable.on("end", () => {
    console.log("Large file reading successfully");
  });

  readable.on("error", (err) => {
    console.error("Error reading large file:", err);
  });
}
// readLargeFile();

//* fs.unlink(filePath) => exclui um único arquivo

async function deleteFile() {
  try {
    await fs.access(filePath + "file-to-delete.txt");
    await fs.unlink(filePath + "file-to-delete.txt");

    console.log("File deleted successfully");
  } catch (err) {
    if (err.code === "ENOENT") {
      console.error("File does not exist");
    } else {
      console.error("Error deleting file:", err);
    }
  }
}
// deleteFile();

//* usando fs.unlink(filePath) para excluir dois ou mais arquivos

async function deleteFiles() {
  const filesToDelete = ["temp1.txt", "temp2.txt", "temp3.txt"];
  try {
    await Promise.all(
      filesToDelete.map((file) => {
        fs.unlink(file).catch((err) => {
          if (err.code !== "ENOENT") {
            console.error(`Error deleting ${file}:`, err);
          }
        });
      }),
    );
    console.log("Files deleted successfully");
  } catch (err) {
    console.error("Error during file deletion:", err);
  }
}
// deleteFiles();

//* fs.rm(dirPath, { options }) => usado para remover diretórios

async function deleteDirectory() {
  try {
    const stats = await fs.stat(dirPath + "directory-to-delete");

    if (!stats.isDirectory()) {
      console.log("Path is not a directory");
      return;
    }

    await fs.rm(dirPath + "directory-to-delete", {
      recursive: true,
      force: true,
    });

    console.log("Directory deleted successfully");
  } catch (err) {
    if (err.code === "ENOENT") {
      console.error("Directory does not exist");
    } else {
      console.error("Error deleting directory:", err);
    }
  }
}
// deleteDirectory();

//* fs.readdir(dirPath, { options }) => pode ser usado para esvaziar um diretório

async function emptyDirectory() {
  try {
    const files = await fs.readdir(dirPath + "directory-to-empty", {
      withFileTypes: true,
    });

    await Promise.all(
      files.map((file) => {
        const fullPath = path.join(dirPath + "directory-to-empty", file.name);
        return file.isDirectory()
          ? fs.rm(fullPath, { recursive: true, force: true })
          : fs.unlink(fullPath);
      }),
    );

    console.log("Directory emptied successfully");
  } catch (err) {
    console.error("Error emptying directory:", err);
  }
}
// emptyDirectory();

//* fs.rename(oldPath, newPath) => usado para renomear arquivos

async function renameFile() {
  const oldPath = filePath + "old-name.txt";
  const newPath = filePath + "new-name.txt";

  try {
    await fs.access(oldPath);

    try {
      await fs.access(newPath);
      console.log("Destination file already exists");
      return;
    } catch (err) {}

    await fs.rename(oldPath, newPath);
    console.log("File renamed successfully");
  } catch (err) {
    if (err.code === "ENOENT") {
      console.error("Source file does not exist");
    } else {
      console.error("Error renaming file:", err);
    }
  }
}
// renameFile();

//* também é possível usar o fs.rename(oldPath, newPath) para mover arquivos entre diretórios

async function moveFile() {
  const sourceFile = dirPath + "source/file.txt";
  const targetDir = dirPath + "destination";
  const targetFile = path.join(targetDir, "file.txt");

  try {
    await fs.access(sourceFile);

    await fs.mkdir(targetDir, { recursive: true });

    await fs.rename(sourceFile, targetFile);

    console.log("File moved successfully");
  } catch (err) {
    if (err.code === "ENOENT") {
      console.error("Source file does not exist");
    } else if (err.code == "EXDEV") {
      console.error("Cross-device move detected, using copy+delete fallback");
      await moveAcrossDevices(sourceFile, targetFile);
    } else {
      console.error("Error moving file:", err);
    }
  }
}

async function moveAcrossDevices(source, target) {
  try {
    await fs.copyFile(source, target);

    await fs.unlink(source);

    console.log("File moved across devices successfully");
  } catch (err) {
    try {
      await fs.unlink(target);
    } catch (e) {}
    throw err;
  }
}
// moveFile();

//*

const os = require("os");

async function updateFileAtomic(filePath, newContent) {
  const tempPath = path.join(
    os.tmpdir(),
    `temp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  );

  try {
    // 1. Write to temp file
    await fs.writeFile(tempPath, newContent, "utf8");

    // 2. Verify the temp file was written correctly
    const stats = await fs.stat(tempPath);
    if (stats.size === 0) {
      throw new Error("Temporary file is empty");
    }

    // 3. Rename (atomic on most systems)
    await fs.rename(tempPath, filePath);

    console.log("File updated atomically");
  } catch (err) {
    // Clean up temp file if it exists
    try {
      await fs.unlink(tempPath);
    } catch (e) {}

    console.error("Atomic update failed:", err);
    throw err;
  }
}

// Usage
// updateFileAtomic(
//   "important-config.json",
//   JSON.stringify({ key: "value" }, null, 2),
// );

console.log(`temp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`);
