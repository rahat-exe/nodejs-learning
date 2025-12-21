import url from 'url';

const urlString= 'https://www.google.com/search?q=hello+world';

// url object
const urlObj = new URL(urlString);
console.log(urlObj);

// format()
console.log(url.format(urlObj));

// import.mmeta.url
console.log(import.meta.url)

//fileUrlToPath()
console.log(url.fileURLToPath(import.meta.url));

console.log(urlObj.search);
console.log(urlObj.searchParams);

const params = new URLSearchParams(urlObj.search);
console.log(params);
console.log(params.get('q'));
params.append('limit','5');
console.log(params);
params.delete('limit');
console.log(params);

