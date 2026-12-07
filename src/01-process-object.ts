// Process is a program that is currently being executed by the operating system.
/**
 *  Node js provide global object called Process. which gives you access to information about currently running Node.js process
 * Process Id, Nodejs version, OS info, Environment variables, command-line arguments
 * current working directory,Memory usage , Process exit information
 *
 * NOTE: Process object is globally available in Node.js we do not need to import or require it.
 */
// console.log(process.versions); // Will return all the versions we are using int he project.
console.log(process.platform); //win32
console.log(process.arch); //win32
console.log(process.cwd()); // directory from where the project is started.C:\Users\ram17\OneDrive\Desktop\nodedeep\Nodejsdeepdive\src . // process.cwd will give the current working directory.
console.log(process.argv);
console.log(process.argv[0]);
console.log(process.argv[1]);
console.log(process.argv[2]);
console.log(process.argv[3]);
console.log(process.argv[4]);
console.log(process.argv[5]);

// # process.env
/**
 * process.env provides access to environment variables.Environments variables are value stored outside the application.
 * It content sensitive information of the application
 * DB URL, Database password, API keys,server port Authentication secrets
 */
console.log(process.env.NODE_ENV); //undefined
const memory = process.memoryUsage();
console.log(memory.heapUsed / 1024 / 1024);

process.exit();

console.log("will not execute");
