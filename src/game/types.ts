export type RiskTolerance = 'safe'|'balanced'|'aggressive';
export type GoalType='buy_house'|'emergency_fund'|'pay_off_debt'|'start_business'|'change_career'|'financial_independence'|'custom';
export interface PlayerProfile{ name:string; age:number; monthlyIncome:number; fixedExpenses:number; variableExpenses:number; savings:number; debt:number; goalType:GoalType; customGoalText?:string; customGoalTarget?:number; riskTolerance:RiskTolerance; weeklyFreeHours:number; }
export interface Stats{ cash:number; debt:number; netWorth:number; monthlyIncome:number; monthlyExpenses:number; stress:number; energy:number; health:number; relationship:number; careerSkill:number; businessProgress:number; sideIncome:number; happiness:number; goalProgress:number; weeksElapsed:number; }
export interface Decision{ id:string; title:string; description:string; hours:number; effects: Partial<Record<keyof Stats,number>>; }
export interface WeeklyResult{ week:number; decisionId:string; decisionTitle:string; randomEvent?:string; deltas: Partial<Record<keyof Stats,number>>; milestoneMessages:string[]; }
export interface RandomEvent{ id:string; title:string; description:string; effects: Partial<Record<keyof Stats,number>>; }
export interface GameState{ profile:PlayerProfile; selectedPath:RiskTolerance; stats:Stats; history:WeeklyResult[]; milestones:string[]; createdAt:string; compactMode:boolean; originalDebt:number; }
