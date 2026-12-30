import Directory from './Directory';
import enrichment from '../data/enrichment.json';
import snapshot from '../data/managers.json';
import discoveries from '../data/atlas/discovery.json';
import excluded from '../data/excluded-discovery.json';
const excl=new Set(excluded.managers);

const normScope=s=>{const v=String(s||'').trim();if(!v)return 'Broader/unclear';if(/^micro-? ?cap$/i.test(v))return 'Microcap';if(/micro/i.test(v))return 'Small/Micro-cap';if(/small/i.test(v))return 'Small-cap';return 'Broader/unclear'};
const asManager=(d,i)=>({id:d.id,name:d.manager,strategy:[d.fund,d.style].filter(Boolean).join(' - '),latestReturn:d.returns?.value??null,period:d.returns?.period??null,ytd:null,oneYear:null,sinceInception:null,benchmark:null,returnBasis:d.returns?[d.returns.basis,d.returns.currency].filter(Boolean).join(' - '):null,returnSource:d.returns?.source??null,lettersUrl:d.lettersUrl||null,sourceQuality:'DISCOVERY - tags not fully verified (added '+d.dateAdded+')',website:d.website||null,positions:null,capScope:normScope(d.capScope),sourceRow:100000+i,photo:d.imageUrl||null,logoUrl:d.logoUrl||null,imageSource:d.imageSource||null,imageStatus:d.imageStatus||'pending',person:null,xUrl:null,linkedinUrl:null,securities:[],discovery:true,dateAdded:d.dateAdded,country:d.country});

export default function Page(){
  const managers=snapshot.managers.map(m=>{const e=enrichment.records[m.id];return e?{...m,...(e.xUrl?{xUrl:e.xUrl}:{}),researchTags:{baseCountry:e.baseCountry||null,styles:e.styles||[],sources:e.sources,reviewedAt:enrichment.reviewedAt,note:e.note}}:m});
  const known=new Set(snapshot.managers.map(m=>m.id)),names=new Set(snapshot.managers.map(m=>m.name.toLowerCase()));
  const extra=discoveries.filter(d=>!d.promotedTo&&!excl.has(d.manager)&&!known.has(d.id)&&!names.has((d.manager||'').toLowerCase())).map(asManager);
  return <Directory data={{...snapshot,managers:[...managers,...extra]}}/>;
}
