import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import {executives} from '../../shared/mock-data';
export interface VisitAssignment {id:string;executive:string;dealer:string;date:string;notes:string;result?:string;status:'Assigned'|'Completed'}
export interface TeamReport {id:string;executive:string;type:'Working report'|'Voice report';text:string;date:string;audio?:string}
interface TeamState {reports:TeamReport[];addReport:(report:TeamReport)=>void;targets:Record<string,number>;visits:VisitAssignment[];setTarget:(name:string,value:number)=>void;assign:(visit:VisitAssignment)=>void;complete:(id:string,result?:string)=>void}
export const useTeam=create<TeamState>()(persist(set=>({reports:[],addReport:report=>set(s=>({reports:s.reports.some(r=>r.id===report.id)?s.reports:[report,...s.reports]})),targets:Object.fromEntries(executives.map((e,i)=>[e,1200000-i*50000])),visits:[],setTarget:(name,value)=>{if(executives.includes(name)&&Number.isFinite(value)&&value>0)set(s=>({targets:{...s.targets,[name]:value}}))},assign:visit=>{if(visit.id&&visit.executive&&visit.dealer&&visit.date)set(s=>({visits:[visit,...s.visits]}))},complete:(id,result)=>set(s=>({visits:s.visits.map(v=>v.id===id?{...v,status:'Completed',result:result?.trim()||v.result}:v)}))}),{name:'akshat-web-team-v1'}));
