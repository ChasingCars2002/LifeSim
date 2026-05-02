import { GameState } from '../game/types';
const KEY='lifesim-save-v1';
export const hasSave=()=>{try{return !!localStorage.getItem(KEY);}catch{return false;}};
export const saveGame=(s:GameState)=>{try{localStorage.setItem(KEY,JSON.stringify(s));}catch{}}
export const loadGame=():GameState|undefined=>{try{const raw=localStorage.getItem(KEY);if(!raw)return;return JSON.parse(raw) as GameState;}catch{return;}};
export const resetGame=()=>{try{localStorage.removeItem(KEY);}catch{}};
