const fs = require("fs");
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

const filePath = process.argv[2];
cat(filePath);
