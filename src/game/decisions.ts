import { Decision } from './types';
export const decisions: Decision[] = [
{id:'overtime',title:'Work overtime',description:'Earn more now, pay with stress.',hours:8,effects:{cash:120,stress:8,energy:-10,happiness:-3}},
{id:'study',title:'Study a skill',description:'Invest in long-term career growth.',hours:8,effects:{careerSkill:3,energy:-6,stress:2,happiness:1}},
{id:'rest',title:'Rest and recover',description:'Lower stress and rebuild energy.',hours:6,effects:{stress:-10,energy:14,health:2,happiness:4}},
{id:'entertainment',title:'Spend on entertainment',description:'Boost mood, cost cash.',hours:5,effects:{cash:-90,happiness:8,stress:-4,energy:4}},
{id:'invest',title:'Invest extra cash',description:'Market exposure with volatility.',hours:2,effects:{cash:-150,stress:2}},
{id:'debt',title:'Pay down debt',description:'Reduce liabilities.',hours:2,effects:{cash:-160,debt:-180,happiness:2}},
{id:'network',title:'Network',description:'Opportunity pipeline.',hours:4,effects:{relationship:4,stress:2,careerSkill:1}},
{id:'apply',title:'Apply for better jobs',description:'Push for role upgrades.',hours:7,effects:{stress:5,energy:-7,careerSkill:1}},
{id:'business',title:'Work on side business',description:'Slowly build future side income.',hours:8,effects:{businessProgress:4,energy:-8,stress:4,happiness:2}},
{id:'exercise',title:'Exercise',description:'Build resilience.',hours:4,effects:{health:5,energy:6,stress:-5,happiness:3}},
{id:'date',title:'Relationship time',description:'Protect connection.',hours:5,effects:{relationship:6,happiness:5,stress:-2}},
{id:'cut',title:'Cut discretionary spending',description:'Improve burn rate, slight morale dip.',hours:3,effects:{monthlyExpenses:-40,happiness:-2,stress:1,cash:40}},
{id:'risk',title:'Take a calculated risk',description:'High variance move.',hours:6,effects:{stress:8,energy:-8}}
];
