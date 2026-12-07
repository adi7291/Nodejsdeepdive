import path from "node:path";
import fs from "node:fs";
import process from "node:process";

/**
 * This is built-in Module use to read files,uploading files creating directories,serving static files and managing project folders.
 * For different Os we have different structure for file path window commonly uses backlashes(files/notes.txt) in paths, linus and mac user forward slashes(files\notes.txt).
 * path module help to resolve this issue.
 *  # ABSOLUTE PATH
 * ================
 * Complete location of file directory starting from root of the filesystem.
 * C:\USers\ram\Desktop\project\app.js ==>window
 * home/ram/project/app.js ===>mac
 *  # Relative path
 * ================
 *  A relative oath describes a location in relation to another directory , usually  your current working directory or specified base directory
 *  ./files/document.txt
 * ../image/profile.png
 */
console.log(process.cwd()); // return directory from where the node js process stated C:\Users\ram17\OneDrive\Desktop\nodedeep\Nodejsdeepdive

/**
 * path.join() this methods joins multiple path segments together into single path.
 * it does not create directory or file. It only construct path string.
 */

const filePth = path.join("user", "ramesshlal", "document", "notes.txt");
console.log(filePth); //user\ramesshlal\document\notes.txt
/**
 * suppose we have some directory called python-course. you want to save some file info.txt in src directory
 */
const saveFile = path.join("python-course", "src", "info.txt");

console.log(saveFile); //python-course\src\info.txt

/**
 * # resolve() ==> resolve a sequence of path into absolute path
 * pth.resolve()
 * always return absolute path bit the join construct relative path.
 */
const resolvePath = path.resolve("folder", "file.txt");
console.log("resolve path is absolute path:-----", resolvePath); //C:\Users\ram17\OneDrive\Desktop\nodedeep\Nodejsdeepdive\folder\file.txt

/**
 * baseName() Returns the last portion of the path
 * if you want to remove the suffix name from the file. suppose user upload a file and you want a file name.
 */
console.log("resolve path:----", path.basename(resolvePath));
console.log("removing suffix:---", path.basename(resolvePath, ".txt"));

/**
 * extension name
 * path/extname(path)
 */
function isExtensionPDF(fileName: string) {
  return path.extname(fileName).toLowerCase() === ".pdf";
}
console.log(isExtensionPDF("note.pdf"));
console.log(isExtensionPDF("C:Users\ram17OneDriveDesktop\notes.txt"));

/**
 * path.parse(path)
 * it breaks the path into separate component and return object containing  root, dir,base,ext,name
 */
console.log(path.parse("/users/ram/documents/file.txt"));
/**
 * oath.format(object) create a path from an object containing path component.
 */

console.log(
  path.format({ dir: "/users/ram/documents", name: "file", ext: ".txt" })
);

/**
 * use of path and fs module is frequent in backend development
 */
const filePath = path.join(process.cwd(), "file", "document.txt");
fs.readFile(filePath, "utf-8", (err, data) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(data);
});
