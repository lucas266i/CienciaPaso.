import {mkdir,copyFile,cp,access} from "node:fs/promises";
import {join} from "node:path";
const dest="dist/vendor";
await mkdir(join(dest,"tess"),{recursive:true});await mkdir(join(dest,"lang"),{recursive:true});await mkdir(join(dest,"licenses"),{recursive:true});
async function copy(source,name){await copyFile(join("node_modules",source),join(dest,name))}
await copy("mathjs/lib/browser/math.js","math.js");
await copy("mammoth/mammoth.browser.min.js","mammoth.browser.min.js");
for(const f of ["pdf.min.mjs","pdf.worker.min.mjs"])await copy("pdfjs-dist/build/"+f,f);
for(const d of ["cmaps","standard_fonts"])await cp(join("node_modules/pdfjs-dist",d),join(dest,d),{recursive:true});
for(const f of ["tesseract.min.js","worker.min.js"])await copy("tesseract.js/dist/"+f,f);
for(const f of ["tesseract-core-lstm.wasm","tesseract-core-lstm.wasm.js"])await copy("tesseract.js-core/"+f,"tess/"+f);
for(const lang of ["spa","eng"])await copy("@tesseract.js-data/"+lang+"/4.0.0_best_int/"+lang+".traineddata.gz","lang/"+lang+".traineddata.gz");
for(const [name,files] of Object.entries({"mathjs":["LICENSE","NOTICE"],"pdfjs-dist":["LICENSE"],"mammoth":["LICENSE"],"tesseract.js":["LICENSE"],"tesseract.js-core":["LICENSE"],"@tesseract.js-data/spa":["README.md"],"@tesseract.js-data/eng":["README.md"]})){
for(const file of files){try{await access(join("node_modules",name,file));await copy(name+"/"+file,"licenses/"+name.replaceAll("/","-")+"-"+file)}catch{}}
}
