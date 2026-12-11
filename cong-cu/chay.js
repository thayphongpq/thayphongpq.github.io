// Chạy trinh-chieu.js + tro-choi.js với DOM giả để bắt lỗi khi dựng slide.
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=process.argv[2], ma=process.argv[3];
function el(tag){
  const e={tagName:tag,children:[],attrs:{},style:{},dataset:{},hidden:false,value:'',textContent:'',className:'',
    classList:{_s:new Set(),add(...a){a.forEach(x=>this._s.add(x))},remove(...a){a.forEach(x=>this._s.delete(x))},toggle(x,f){(f===undefined?!this._s.has(x):f)?this._s.add(x):this._s.delete(x)},contains(x){return this._s.has(x)}},
    appendChild(c){this.children.push(c);c.parentNode=this;return c},insertBefore(c){this.children.unshift(c);return c},append(...c){c.forEach(x=>this.appendChild(typeof x==='string'?el('#text'):x))},
    removeChild(c){this.children=this.children.filter(x=>x!==c);return c},remove(){},replaceChildren(){this.children=[]},
    setAttribute(k,v){this.attrs[k]=String(v)},getAttribute(k){return this.attrs[k]??null},removeAttribute(k){delete this.attrs[k]},hasAttribute(k){return k in this.attrs},
    addEventListener(){},removeEventListener(){},focus(){},blur(){},click(){},scrollIntoView(){},
    querySelector(){return el('div')},querySelectorAll(){return []},closest(){return null},contains(){return false},
    getBoundingClientRect(){return{width:1000,height:600,left:0,top:0}},cloneNode(){return el(tag)},
    offsetWidth:1000,offsetHeight:600,clientWidth:1000,clientHeight:600,scrollHeight:600,firstChild:null,lastChild:null}; Object.defineProperty(e,'childNodes',{get(){return e.children}});
  return e;
}
const store={};
const san=el('main');
const doc={body:el('body'),documentElement:el('html'),createElement:el,createTextNode:t=>({nodeType:3,textContent:t}),
  createDocumentFragment:()=>el('frag'),
  querySelector:s=>s==='.san'?san:el('div'),querySelectorAll:()=>[],getElementById:()=>el('div'),addEventListener(){},
  fullscreenElement:null};
const win={document:doc,location:{hash:'',href:'x'},localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v,removeItem(){}},
  addEventListener(){},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},requestAnimationFrame:()=>0,
  speechSynthesis:{getVoices:()=>[],speak(){},cancel(){},addEventListener(){},onvoiceschanged:null},
  matchMedia:()=>({matches:false,addEventListener(){}}),BroadcastChannel:function(){this.postMessage=()=>{};this.onmessage=null},
  alert(){},open:()=>null,console,navigator:{},history:{replaceState(){}},innerWidth:1200,innerHeight:800,getComputedStyle:()=>({})};
win.window=win;win.self=win;
const ctx=vm.createContext(win);
for(const f of [ma+'.js','tro-choi.js','trinh-chieu.js']){
  vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});
}
const n=san.children.length;
console.log(ma,'slides dựng:',n,'/',win.BAI_GIANG.slides.length);
// kiểm hình
let thieu=[];(function duyet(o){if(Array.isArray(o))o.forEach(duyet);else if(o&&typeof o==='object'){if(o.hinh&&!fs.existsSync(path.join(dir,o.hinh)))thieu.push(o.hinh);Object.values(o).forEach(duyet)}})(win.BAI_GIANG.slides);
if(thieu.length)console.log('THIẾU HÌNH',thieu);
