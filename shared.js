import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getFirestore,doc,getDoc,setDoc} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getStorage} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";
import {firebaseConfig} from "./firebase-config.js";
export const app=initializeApp(firebaseConfig),db=getFirestore(app),auth=getAuth(app),storage=getStorage(app);
export const DEFAULTS={siteName:'Leisure Court Limited',logoUrl:'',tagline:'Own land from 5 square metres',colorPrimary:'#12303a',colorAccent:'#b8862b',
heroTitle:'Land you can own, one square at a time',heroText:'Choose an estate, pick your exact position on the plot map and pay in 5sqm steps.',heroImage:'',
aboutTitle:'About us',aboutText:'Tell visitors who you are, how the platform works and how buybacks are handled.',aboutImage:'',
estates:[{name:'Sunrise Abuja',location:'Kabusa, Abuja',price:'₦275,000 per 5sqm',desc:'Surveyed plots close to the main road.',image:''},{name:'7th Avenue',location:'Ibeju-Lekki, Lagos',price:'₦275,000 per 5sqm',desc:'Growing corridor with road frontage plots.',image:''}],
gallery:[],contactEmail:'',contactPhone:'',whatsapp:'',contactAddress:'',footerText:'© Leisure Court Limited'};
export async function loadContent(){try{const s=await getDoc(doc(db,'site','content'));return {...DEFAULTS,...(s.exists()?s.data():{})}}catch(e){console.warn(e);return {...DEFAULTS}}}
export const saveContent=d=>setDoc(doc(db,'site','content'),d);
export const safe=u=>/^(https?:|data:image\/)/i.test(u||'')?u:'';
