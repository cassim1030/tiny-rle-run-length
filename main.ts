f=require("fs"),i=f.readdirSync("/input")[0],s=(i&&f.readFileSync("/input/"+i,"utf8")||"1").split("\n"),o=""
for(k=1;k<=+s[0];k++)o+=(s[k]||"").replace(/(.)\1*/g,m=>m.length+m[0])+"\n"
f.mkdirSync("/output",{recursive:!0}),f.writeFileSync("/output/"+(i||"x.in").slice(0,-3)+".out",o)
