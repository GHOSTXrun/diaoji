// Resolve the two public GitHub feeds from the bundled snapshot.
window.EventSource=undefined;
const localFetch=window.fetch.bind(window);
window.fetch=(input,opts)=>{
 const u=new URL(input.url||input,document.baseURI);
 if (u.origin===location.origin) return localFetch(input,opts);
 const prefixes=['https://raw.githubusercontent.com/cianmanrun/goat/market-data/','https://api.github.com/repos/cianmanrun/goat/contents/'];
 for(const prefix of prefixes)if(u.href.startsWith(prefix))return localFetch('/data/'+u.href.slice(prefix.length).split('?')[0],opts);
 return Promise.reject(new Error('Offline preview'));
};
