const assert=require("node:assert/strict");
global.math=require("mathjs");
require("../dist/solver.js");
const S=global.CienciaSolver;
for(const [input,answer] of [
["Simplificar √18","3·√2"],
["Simplificar √72","6·√2"],
["Simplificar ∛720","2·∛90"],
["Simplificar 2√25","10"],
["√18 + √8","5·√2"],
["√72 + √18","9·√2"],
["√(1/2)","√2/2"],
["√12 / √3","2"],
["³√(-54)","−3·∛2"],
["4√9","12"],
["root(81,4)","3"],
["sqrt(48)","4·√3"],
["√2 * √3","√6"],
["√2 - √2","0"],
["∜16","2"],
["1. √72\n2. ∛720\n3. 2√25","3 de 3 expresiones resueltas"],
["CAPÍTULO XXXII - Radicales 363\nSIMPLIFICACIÓN DE RADICALES\nUn radical está reducido a su más simple expresión\nSimplificar [18 5 2\nSimplificar /72.\nSimplificar 3720.\nSimplificar 2/25.","0 de 4 expresiones resueltas"],
["CAPÍTULO XXXII - Radicales 363\nSimplificar √72\nSimplificar /18.","1 de 2 expresiones resueltas"],
["2x^2 - 5x + 3 = 0","x₁ = 1.5 · x₂ = 1"]]){
 const r=S.solve(input);assert.equal(r.answer,answer,input);
}
assert.throws(()=>S.solve("Simplificar /72."),/OCR/);
assert.throws(()=>S.solve("√(-4)"),/negativo/);
let review=S.reviewRadicals("CAPÍTULO XXXII - Radicales\nSimplificar /72.\nSimplificar √18\nSimplificar 3720.");
assert.equal(review.items[0].expression,"√72");assert.equal(review.items[0].ready,false);assert.equal(review.items[1].ready,true);assert.equal(review.items[2].ready,false);
console.log("Pruebas de radicales, ecuación y revisión OCR superadas.");
