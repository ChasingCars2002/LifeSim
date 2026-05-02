import React from 'react';
export const ProgressBar=({value}:{value:number})=><div className='bar'><div style={{width:`${Math.max(0,Math.min(100,value))}%`}}/></div>;
export const StatCard=({label,value}:{label:string,value:string})=><article className='card stat'><small>{label}</small><strong>{value}</strong></article>;
export const DecisionCard=({title,description,selected,onClick}:{title:string;description:string;selected:boolean;onClick:()=>void})=><button className={`card decision ${selected?'selected':''}`} onClick={onClick}><strong>{title}</strong><p>{description}</p></button>;
export const BottomNav=({tab,setTab}:{tab:string;setTab:(x:any)=>void})=>{const tabs=['dashboard','timeline','insights','settings'];return <nav className='bottom'>{tabs.map(t=><button key={t} className={tab===t?'active':''} onClick={()=>setTab(t)}>{t}</button>)}</nav>;};
