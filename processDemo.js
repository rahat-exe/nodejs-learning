// console.log(process.argv) 

// // process.env
// console.log(process.env)

// Pid
console.log(process.pid);

// Cwd()
console.log(process.cwd())

// title
console.log(process.title);

// MemoryUsage()
console.log(process.memoryUsage())

// update()
console.log(process.uptime())

process.on('exit', (code)=>{
    console.log(`About to exit with code: ${code}`)
})

// exit()
process.exit(0);
console.log(`hello!!!!`)