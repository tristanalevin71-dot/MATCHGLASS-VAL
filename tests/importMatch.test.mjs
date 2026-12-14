import assert from 'node:assert/strict';
import {importMatch,importMatches} from '../src/riot/importMatch.ts';

const response={matchInfo:{matchId:'abc',mapId:'/Game/Maps/Ascent',queueID:'competitive',gameStartMillis:1765497600000,gameLengthMillis:2100000},players:[{puuid:'mine',teamId:'Blue',characterId:'agent-id',stats:{score:4200,roundsPlayed:20,kills:18,deaths:12,assists:5}}],teams:[{teamId:'Blue',won:true,roundsWon:13},{teamId:'Red',won:false,roundsWon:7}],roundResults:[{roundNum:0,winningTeam:'Blue',playerStats:[{puuid:'mine',kills:[{}],damage:[{damage:120,headshots:1,bodyshots:2,legshots:1}]}]},{roundNum:1,winningTeam:'Red',playerStats:[{puuid:'mine',kills:[],damage:[{damage:80,headshots:1,bodyshots:0,legshots:0}]}]}]};
const match=importMatch(response,'mine');
assert.equal(match.id,'abc');
assert.equal(match.score,'13–7');
assert.equal(match.acs,210);
assert.equal(match.adr,10);
assert.equal(match.hs,40);
assert.equal(match.rounds[0].result,'Won');
assert.equal(importMatches([response,response],'mine').length,2);
assert.throws(()=>importMatch(response,'other'),/PUUID was not found/);
assert.throws(()=>importMatch({...response,matchInfo:{...response.matchInfo,queueID:'custom'}},'mine'),/Only Competitive/);
assert.throws(()=>importMatch({},'mine'),/not a Riot/);
console.log('Riot match import checks passed');
