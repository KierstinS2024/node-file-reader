const fs = require("fs");
const axios = require("axios");
const process = require("process");

function cat(path) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading ${path}:`);
      console.error(err.message);
      process.exit(1);
    } else {
      console.log(data);
    }
  });
}

async function webCat(url) {
  try {
    const resp = await axios.get(url);
    console.log(resp.data);
  } catch (err) {
    console.error(`Error fetching ${url}:`);
    console.error(err.message);
    process.exit(1);
  }
}

const path = process.argv[2];
if (path.startsWith("http")) {
  webCat(path);
} else {
  cat(path);
}
