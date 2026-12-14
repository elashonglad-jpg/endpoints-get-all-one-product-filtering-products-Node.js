//this file is used to read the database.json file and export it as a module

//Import tools
import fs from 'fs' //fs is file system module in node js used to read and write files
import path from 'path' //helps us to get the path of the file in a cross platform way
import { fileURLToPath } from 'url'; //convert the file url to path

//Get the curret file loation
const __filename = fileURLToPath(import.meta.url); //getting the current file location
// Get the folder containing the current file
const __dirname = path.dirname(__filename); //extracts the directory name from the file path
// Find the database.json file
const dbFilePath = path.join(__dirname, 'database.json'); //joining the current directory with the database.json file to get the full path
// Read the file and convert JSON text into JavaScript data
const database = JSON.parse(fs.readFileSync(dbFilePath, 'utf-8')); //reading the database.json file and parsing it to a javascript object
// Make the database available to other files
export default  database 