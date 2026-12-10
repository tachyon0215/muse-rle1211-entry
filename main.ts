f=require('fs'),[n]=f.globSync('/input/*')
f.writeFileSync(`/output/${n.slice(7,-2)}out`,(''+f.readFileSync(n)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
