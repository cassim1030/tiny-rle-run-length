f=require("fs"),p="/input/",i=f.readdirSync(p)[0],s=(i&&f.readFileSync(p+i)+""||"1").split("\n"),o=""
for(k=0;k<s[0];)o+=(s[++k]||"").replace(/(.)\1*/g,m=>m.length+m[0])+"\n"
f.mkdirSync("/output",{recursive:!0}),f.writeFileSync("/output/"+(i||"x.in").slice(0,-3)+".out",o)
