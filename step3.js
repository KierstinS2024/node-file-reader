// step3.js
const fs = require("fs");
const axios = require("axios");
const process = require("process");

/** Output text either to file or console */
function handleOutput(text, outPath, label = "") {
  const content = label ? `\n--- ${label} ---\n${text}\n` : text;

  if (outPath) {
    fs.appendFile(outPath, content, "utf8", (err) => {
      if (err) {
        console.error(`Couldn't write ${outPath}:\n  ${err.message}`);
        process.exit(1);
      }
    });
  } else {
    console.log(content);
  }
}

/** Read file and output content */
function handleFile(path, outPath) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:\n  ${err.message}`);
      process.exit(1);
    } else {
      handleOutput(data, outPath, path);
    }
  });
}

/** Fetch URL and output content */
async function handleURL(url, outPath) {
  try {
    const resp = await axios.get(url);
    handleOutput(resp.data, outPath, url);
  } catch (err) {
    console.error(`Error fetching ${url}:\n  ${err.message}`);
    process.exit(1);
  }
}

// --- Main Program ---

let args = process.argv.slice(2);
let outPath = null;

// Check for --out option
if (args[0] === "--out") {
  outPath = args[1];
  args = args.slice(2); // Skip '--out' and filename
}

if (args.length === 0) {
  console.error(
    "Usage: node step3.js [--out output.txt] <file-or-url> [more...]"
  );
  process.exit(1);
}

// Loop through all remaining inputs
for (let path of args) {
  if (path.toLowerCase().startsWith("http")) {
    handleURL(path, outPath);
  } else {
    handleFile(path, outPath);
  }
}
