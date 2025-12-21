// import fs from 'fs';
import fs from 'fs/promises'

// // readFile() - call back
// fs.readFile('./test.txt', 'utf8', (err, data)=>{
//     if(err) throw err;
//     console.log(data);
// });

// // readFileSync - synchronous version

// const data =fs.readFileSync('./test.txt', 'utf8');
// console.log(data);

// // readFile() - promise .then()

// fs.readFile('./test.txt', 'utf8')
// .then((data)=> console.log(data))
// .catch((err)=> console.log(err));

// readFile() - async/await

const readFile = async () => {
    try {
        const data = await fs.readFile('./test.txt', 'utf8');
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}
readFile();

// writeFile()

const writeFile = async () => {
  try {
    await fs.writeFile("./test.txt", 'Hello i am writing to this file!');
    console.log('File written to...');
  } catch (error) {
    console.log(error);
  }
};
writeFile();
readFile();


// appeadFile

const appendFile = async () => {
  try {
    await fs.appendFile("./test.txt", "\nHello this is appended file!");
    console.log("File appended to...");
  } catch (error) {
    console.log(error);
  }
}

appendFile()