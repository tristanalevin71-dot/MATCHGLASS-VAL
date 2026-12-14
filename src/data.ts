export type Match={id:string;map:string;agent:string;mode:'Competitive'|'Unrated';act:string;date:string;result:'Victory'|'Defeat';score:string;kills:number;deaths:number;assists:number;hs:number;acs:number;adr:number;duration:number;rounds:{number:number;result:'Won'|'Lost';kills:number;damage:number}[]};
const rows:[string,string,string,string,string,string,string,number,number,number,number,number,number,number][]=[
 ['Ascent','Jett','Competitive','E9 A3','2026-12-12','Victory','13–8',25,14,6,27,286,171,37],
 ['Haven','Sova','Competitive','E9 A3','2026-12-11','Defeat','10–13',18,19,9,23,214,139,42],
 ['Lotus','Clove','Competitive','E9 A3','2026-12-10','Victory','13–11',21,17,8,25,244,153,45],
 ['Bind','Jett','Unrated','E9 A3','2026-12-09','Victory','13–6',22,11,4,31,305,183,33],
 ['Sunset','Sova','Competitive','E9 A3','2026-12-07','Defeat','9–13',15,20,7,19,188,118,39],
 ['Split','Clove','Competitive','E9 A3','2026-12-06','Victory','13–9',24,16,10,28,271,164,40],
 ['Icebox','Jett','Competitive','E9 A2','2026-11-28','Victory','13–10',27,17,3,30,293,177,43],
 ['Abyss','Sova','Unrated','E9 A2','2026-11-24','Defeat','8–13',17,18,8,22,209,131,38]
];
export const matches:Match[]=rows.map((r,i)=>({id:`DEMO-${1001+i}`,map:r[0],agent:r[1],mode:r[2] as Match['mode'],act:r[3],date:r[4],result:r[5] as Match['result'],score:r[6],kills:r[7],deaths:r[8],assists:r[9],hs:r[10],acs:r[11],adr:r[12],duration:r[13],rounds:Array.from({length: Number(r[6].split('–')[0])+Number(r[6].split('–')[1])},(_,n)=>({number:n+1,result:((n*7+i)%5<3?'Won':'Lost') as 'Won'|'Lost',kills:(n*3+i)%4,damage:70+(n*37+i*19)%210}))}));
export const profiles=[{id:'nova#DEMO',name:'Nova',tag:'DEMO',rank:'Ascendant 2',peak:'Immortal 1',kd:'1.35',win:'62%',hs:'27%',consented:true},{id:'echo#DEMO',name:'Echo',tag:'DEMO',rank:'Diamond 3',peak:'Ascendant 1',kd:'1.18',win:'54%',hs:'24%',consented:true}];
export const rankTrend=[{match:'1',rr:47,kd:1.1,hs:21},{match:'2',rr:64,kd:1.31,hs:24},{match:'3',rr:49,kd:.75,hs:19},{match:'4',rr:67,kd:1.5,hs:28},{match:'5',rr:83,kd:1.79,hs:27},{match:'6',rr:72,kd:.95,hs:23},{match:'7',rr:86,kd:1.41,hs:29},{match:'8',rr:92,kd:1.79,hs:27}];
export const average=(values:number[])=>values.length?values.reduce((a,b)=>a+b,0)/values.length:0;
