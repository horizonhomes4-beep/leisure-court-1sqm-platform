import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getFirestore,doc,getDoc,setDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {firebaseConfig} from "./firebase-config.js";
export const app=initializeApp(firebaseConfig),db=getFirestore(app),auth=getAuth(app);
export const DEFAULTS={siteName:'Leisure Court Limited',logoUrl:'',tagline:'Own land from 5 square metres',colorPrimary:'#12303a',colorAccent:'#b8862b',
heroTitle:'Land you can own, one square at a time',heroText:'Choose an estate, pick your exact position on the plot map and pay in 5sqm steps.',heroImage:'',
aboutTitle:'About us',aboutText:'Tell visitors who you are, how the platform works and how buybacks are handled.',aboutImage:'',
estates:[{name:'Sunrise Abuja',location:'Kabusa, Abuja',price:'₦275,000 per 5sqm',desc:'Surveyed plots close to the main road.',image:''},{name:'7th Avenue',location:'Ibeju-Lekki, Lagos',price:'₦275,000 per 5sqm',desc:'Growing corridor with road frontage plots.',image:''}],
gallery:[],contactEmail:'',contactPhone:'',whatsapp:'',contactAddress:'',footerText:'© Leisure Court Limited'};
export async function loadContent(){try{const s=await getDoc(doc(db,'site','content'));return {...DEFAULTS,...(s.exists()?s.data():{})}}catch(e){console.warn(e);return {...DEFAULTS}}}
export const saveContent=d=>setDoc(doc(db,'site','content'),d);
export const safe=u=>/^(https?:|data:image\/|dbimg:)/i.test(u||'')?u:'';
const cache={};
/* Images uploaded by the admin live in Firestore (images/{id}) as compressed data, so no Storage plan is needed. */
export async function resolveImg(u){if(!u)return '';if(u.indexOf('dbimg:')!==0)return /^(https?:|data:image\/)/i.test(u)?u:'';
  const id=u.slice(6);if(cache[id]===undefined){try{const s=await getDoc(doc(db,'images',id));cache[id]=s.exists()?s.data().data:''}catch(e){cache[id]=''}}return cache[id]}
export async function uploadImg(file){
  const bm=await createImageBitmap(file);let sc=Math.min(1,1400/Math.max(bm.width,bm.height)),q=.82,d='';
  for(let i=0;i<8;i++){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(bm.width*sc));c.height=Math.max(1,Math.round(bm.height*sc));c.getContext('2d').drawImage(bm,0,0,c.width,c.height);d=c.toDataURL('image/webp',q);if(d.length<700000)break;q=Math.max(.4,q-.1);sc*=.85}
  if(d.length>=900000)throw new Error('image is too large even after compression');
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);await setDoc(doc(db,'images',id),{data:d,at:Date.now()});cache[id]=d;return 'dbimg:'+id}
