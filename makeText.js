const MarkovMachine = require("./markov.js");
const fs = require("fs");
const axios = require("axios");

const cat = (path) => {
  fs.readFile(path, (err, data) => {
    if (err) {
      console.log(`Error reading ${path}:`, err);
    } else {
      const mm = new MarkovMachine(data.toString());
      const text = mm.makeText();
      console.log(`Succesfully created text from file ${path}`);
    }
  });
};

const webCat = async (url) => {
  try {
    const res = await axios.get(url);
    const mm = new MarkovMachine(res.data);
    const text = mm.makeText();
    console.log(`Succesfully created text from url ${url}`);
  } catch (e) {
    console.log(`Error fetching ${url}`);
    console.log("Error: Request failed with status code", e.response.status);
  }
};

const source = process.argv[2];
if (source === "url") {
  webCat(process.argv[3]);
} else if (source === "file") {
  cat(process.argv[3]);
} else {
  console.log(
    'Source type not acceptable. Please choose between "file" and "url"'
  );
}
