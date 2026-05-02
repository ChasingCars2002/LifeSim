import { decisions } from './decisions';
import { calcGoalProgress } from './goals';
import { rollRandomEvent } from './randomEvents';
import { GameState, Stats, WeeklyResult } from './types';
const clamp=(v:number,min=0,max=100)=>Math.max(min,Math.min(max,v));
const add=(s:Stats,d:Partial<Record<keyof Stats,number>>)=>{Object.entries(d).forEach(([k,v])=>{if(v!==undefined)(s as any)[k]=((s as any)[k]??0)+v;});};
export function advanceWeek(state:GameState, decisionId:string){const dec=decisions.find(d=>d.id===decisionId); if(!dec) return state; const stats={...state.stats}; const deltas:WeeklyResult['deltas']={}; add(stats,dec.effects); Object.assign(deltas,dec.effects);
if(decisionId==='invest'){const mult=state.selectedPath==='safe'?0.97+Math.random()*0.08:state.selectedPath==='balanced'?0.92+Math.random()*0.16:0.86+Math.random()*0.28; const gain=Math.round(150*mult);stats.cash+=gain;deltas.cash=(deltas.cash||0)+gain;}
if(decisionId==='risk'){const failChance=(100-stats.energy)/130;const outcome=Math.random()<failChance?-180:220;stats.cash+=outcome;stats.happiness += outcome>0?6:-5;deltas.cash=(deltas.cash||0)+outcome;}
const event=rollRandomEvent(stats.weeksElapsed,state.selectedPath); if(event){add(stats,event.effects); for (const [k,v] of Object.entries(event.effects)){deltas[k as keyof Stats]=((deltas as any)[k]||0)+(v||0);}}
if(stats.careerSkill>=20 && stats.weeksElapsed%8===0){stats.monthlyIncome+=90;deltas.monthlyIncome=(deltas.monthlyIncome||0)+90;}
if(stats.businessProgress>=25){stats.sideIncome=Math.max(stats.sideIncome,80);} if(stats.businessProgress>=50){stats.sideIncome=Math.max(stats.sideIncome,180);} 
const weeklyCash=(stats.monthlyIncome+stats.sideIncome-stats.monthlyExpenses)/4; stats.cash += weeklyCash; deltas.cash=(deltas.cash||0)+weeklyCash;
stats.netWorth=stats.cash-stats.debt;stats.stress=clamp(stats.stress);stats.energy=clamp(stats.energy);stats.health=clamp(stats.health);stats.relationship=clamp(stats.relationship);stats.careerSkill=clamp(stats.careerSkill);stats.businessProgress=clamp(stats.businessProgress);stats.happiness=clamp(stats.happiness);stats.weeksElapsed+=1;
const tmp={...state,stats}; stats.goalProgress=calcGoalProgress(tmp);
const milestones:string[]=[];[25,50,75,100].forEach(t=>{if(state.originalDebt>0 && ((state.originalDebt-stats.debt)/state.originalDebt)*100>=t && !state.milestones.includes(`Debt ${t}%`)){milestones.push(`Debt reduced ${t}% 🎉`);}});
const result:WeeklyResult={week:stats.weeksElapsed,decisionId,decisionTitle:dec.title,randomEvent:event?.title,deltas,milestoneMessages:milestones};
return {...state,stats,history:[result,...state.history].slice(0,60),milestones:[...state.milestones,...milestones]};
}
