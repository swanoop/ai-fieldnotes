const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const nodes={}; function el(id){return nodes[id]??=( {value:'',innerHTML:'',textContent:'',dataset:{},classList:{toggle(){}},addEventListener(){},setAttribute(){},open:false,close(){this.open=false},showModal(){this.open=true}})}
const store={};const context=vm.createContext({console,document:{getElementById:el,querySelectorAll:()=>[],addEventListener(){}},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},alert(){},confirm:()=>true,Intl,crypto:require('crypto').webcrypto});
vm.runInContext(src,context);
const run=s=>vm.runInContext(s,context);
assert.equal(run('all().length'),35);
assert.equal(run('new Set(all().map(r=>r.id)).size'),35);
assert.equal(el('results').textContent,'35 of 35 entries');
el('domain').value='Safety / OT';assert.equal(run('filtered().length'),7);el('domain').value='';
el('search').value='prompt injection';assert.equal(run('filtered().length'),1);el('search').value='';
run('add("AFN-001");add("AFN-001")');assert.equal(run('state.register.length'),1);
run('state.register[0].likelihood="4";state.register[0].impact="5";save();register();insights()');assert.equal(run('score(state.register[0])'),20);assert.equal(el('nHigh').textContent,1);
assert.equal(run('importRows("Risk category,Description,Domain,Timing\\nTest risk,Example,Test,Post-deployment").length'),1);
assert.equal(run("parseCSV("+JSON.stringify('a,b\r\n"two, values","quoted""value"')+")[1][1]"),'quoted"value');
assert.ok(run('csv([{title:"=1+1"}],["title"])').includes("'=1+1"));
assert.equal(JSON.parse(store['ai-fieldnotes-v1']).register.length,1);
assert.ok(el('regTable').innerHTML.includes('Prompt injection'));assert.ok(el('matrix').innerHTML.includes('Impact 5, likelihood 4, 1 risks'));
console.log('PASS: catalogue count, unique IDs, filtering, search, deduplicated additions, scoring, persistence, CSV parsing/import, formula escaping, register and matrix rendering');
