const API=import.meta.env.VITE_API_URL||'http://localhost:8080'; export type Entry={name:string;score:number;createdAt?:string};
export async function leaderboard():Promise<Entry[]>{const r=await fetch(`${API}/api/scores`);if(!r.ok)throw new Error('Leaderboard unavailable');return r.json()}
export async function submitScore(name:string,score:number){const r=await fetch(`${API}/api/scores`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,score})});if(!r.ok)throw new Error('Could not save score');return r.json()}
