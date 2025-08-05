const fs = require("fs");
const axios = require("axios");
const process = require("process");

function writeToFile(content, outPath) {
  fs.writeFile(outPath, content, "utf8", (err) => {
    if (err) {
      console.error(`Couldn't write ${outPath}:`);
      console.error(err.message);
      process.exit(1);
    }
  });
}

function cat(path, outPath = null) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:`);
      console.error(err.message);
      process.exit(1);
    } else {
      outPath ? writeToFile(data, outPath) : console.log(data);
    }
  });
}

async function webCat(url, outPath = null) {
  try {
    const resp = await axios.get(url);
    outPath ? writeToFile(resp.data, outPath) : console.log(resp.data);
  } catch (err) {
    console.error(`Error fetching ${url}:`);
    console.error(err.message);
    process.exit(1);
  }
}

// Parse command line arguments
let path,
  outPath = null;

if (process.argv[2] === "--out") {
  outPath = process.argv[3];
  path = process.argv[4];
} else {
  path = process.argv[2];
}

if (path.startsWith("http")) {
  webCat(path, outPath);
} else {
  cat(path, outPath);
}
