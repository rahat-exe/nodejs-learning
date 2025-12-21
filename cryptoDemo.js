import crypto from 'crypto'
import { buffer } from 'stream/consumers';

// createHash()
const hash = crypto.createHash('sha256');
hash.update('password123');
console.log(hash.digest('hex'));


// randomBytes()
crypto.randomBytes(16, (err, buf)=>{
    if(err) throw err;
    console.log(buf.toString('hex'));
});

// createCipheriv & createDecipheriv

