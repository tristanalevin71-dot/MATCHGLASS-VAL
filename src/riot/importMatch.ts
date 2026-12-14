import type {Match} from '../data';

type RecordValue=Record<string,unknown>;
const object=(value:unknown):RecordValue|null=>value&&typeof value==='object'&&!Array.isArray(value)?value as RecordValue:null;
const array=(value:unknown):unknown[]=>Array.isArray(value)?value:[];
const string=(value:unknown):string=>typeof value==='string'?value:'';
const number=(value:unknown):number=>typeof value==='number'&&Number.isFinite(value)?value:0;

/** Convert an approved Riot match response for one explicitly selected player. */
export function importMatch(raw:unknown,puuid:string):Match{
  if(!puuid.trim()) throw new Error('Enter your account PUUID before importing.');
  const root=object(raw),info=object(root?.matchInfo);
  if(!root||!info||!string(info.matchId)||!Array.isArray(root.players)||!Array.isArray(root.teams)) throw new Error('This is not a Riot VALORANT match-detail response.');
  const player=array(root.players).map(object).find(p=>p?.puuid===puuid.trim());
  if(!player) throw new Error('Your PUUID was not found in this match.');
  const stats=object(player.stats);
  if(!stats) throw new Error('This match has no player statistics yet.');
  if(!['competitive','unrated'].includes(string(info.queueID))) throw new Error('Only Competitive and Unrated matches are supported.');
  if(![stats.kills,stats.deaths,stats.assists,stats.score,stats.roundsPlayed].every(v=>typeof v==='number'&&Number.isFinite(v))) throw new Error('This match is missing required player statistics.');
  const teams=array(root.teams).map(object);
  const team=teams.find(t=>t?.teamId===player.teamId);
  const opponent=teams.find(t=>t?.teamId!==player.teamId);
  if(!team||!opponent||typeof team.won!=='boolean'||typeof team.roundsWon!=='number'||typeof opponent.roundsWon!=='number') throw new Error('This match is missing team results.');
  const rounds=array(root.roundResults).map(object).filter((r):r is RecordValue=>r!==null);
  const roundCount=number(stats.roundsPlayed)||rounds.length;
  const playerRounds=rounds.map((round,index)=>{
    const roundStats=array(round.playerStats).map(object).find(p=>p?.puuid===puuid.trim());
    const damage=array(roundStats?.damage).map(object).filter((d):d is RecordValue=>d!==null);
    return {number:number(round.roundNum)+1||index+1,result:(round.winningTeam===player.teamId?'Won':'Lost') as 'Won'|'Lost',kills:array(roundStats?.kills).length,damage:damage.reduce((total,d)=>total+number(d.damage),0),headshots:damage.reduce((total,d)=>total+number(d.headshots),0),bodyshots:damage.reduce((total,d)=>total+number(d.bodyshots),0),legshots:damage.reduce((total,d)=>total+number(d.legshots),0)};
  });
  const hits=playerRounds.reduce((total,r)=>total+r.headshots+r.bodyshots+r.legshots,0);
  const headshots=playerRounds.reduce((total,r)=>total+r.headshots,0);
  const queue=string(info.queueID);
  const start=number(info.gameStartMillis);
  const mapId=string(info.mapId);
  const map=mapId.split('/').filter(Boolean).pop()||'Unknown map';
  const won=team?.won===true;
  return {id:string(info.matchId),map,agent:string(player.characterId)||'Unknown agent',mode:queue==='competitive'?'Competitive':'Unrated',act:'Unknown act',date:start?new Date(start).toISOString().slice(0,10):'Unknown date',result:won?'Victory':'Defeat',score:`${number(team?.roundsWon)}–${number(opponent?.roundsWon)}`,kills:number(stats.kills),deaths:number(stats.deaths),assists:number(stats.assists),hs:hits?Math.round(headshots/hits*100):0,acs:roundCount?Math.round(number(stats.score)/roundCount):0,adr:roundCount?Math.round(playerRounds.reduce((total,r)=>total+r.damage,0)/roundCount):0,duration:Math.round(number(info.gameLengthMillis)/60000),rounds:playerRounds.map(({number,result,kills,damage})=>({number,result,kills,damage}))};
}

export function importMatches(raw:unknown,puuid:string):Match[]{
  const inputs=Array.isArray(raw)?raw:[raw];
  if(!inputs.length) throw new Error('The file has no matches.');
  return inputs.map(input=>importMatch(input,puuid)).sort((a,b)=>b.date.localeCompare(a.date));
}
