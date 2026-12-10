import{readdirSync as r,readFileSync as f,writeFileSync as w}from"node:fs"
let e=process.env,i=e.MAKEFUN_INPUT_DIR||"/input",o=e.MAKEFUN_OUTPUT_DIR||"/output"
for(let n of r(i))if(/\.in$/.test(n)){let l=f(i+"/"+n,"utf8").split("\n"),t=+l[0],s="";for(let k=1;k<=t;k++)s+=l[k].replace(/(.)\1*/g,(m,c)=>m.length+c)+"\n";w(o+"/"+n.slice(0,-2)+"out",s)}
