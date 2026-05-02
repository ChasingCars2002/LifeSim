import { RandomEvent, RiskTolerance } from './types';
export const randomEvents: RandomEvent[]=[
{id:'car',title:'Unexpected car repair',description:'Maintenance surprise.',effects:{cash:-220,stress:6}},
{id:'bonus',title:'Bonus at work',description:'You received a bonus.',effects:{cash:240,happiness:4}},
{id:'wedding',title:'Friend wedding expense',description:'Social duty spending.',effects:{cash:-140,relationship:3,happiness:2}},
{id:'networking',title:'Great networking opportunity',description:'Introductions pay off.',effects:{careerSkill:2,relationship:4,happiness:3}},
{id:'burnout',title:'Burnout week',description:'You are mentally drained.',effects:{energy:-15,stress:8,happiness:-6}},
{id:'client',title:'Side hustle client',description:'Freelance payday.',effects:{cash:170,businessProgress:5,happiness:3}},
{id:'medical',title:'Medical bill',description:'Unexpected healthcare cost.',effects:{cash:-180,stress:5,health:-3}},
{id:'rent',title:'Rent increase',description:'Cost of living rose.',effects:{monthlyExpenses:45,stress:3}},
{id:'recharge',title:'Free weekend recharge',description:'A rare fully free weekend.',effects:{energy:10,stress:-6,happiness:4}},
];
export function rollRandomEvent(week:number,risk:RiskTolerance){const chance=risk==='safe'?0.18:risk==='balanced'?0.22:0.27;if(Math.random()>chance) return undefined;return randomEvents[Math.floor((Math.random()*997+week)%randomEvents.length)];}
