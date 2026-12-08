export type IndexEntry = {b:string;a:string;c:string;m:string;sev?:string;u:string;aliases?:string[];model?:boolean};

export function norm(s: string) { return s.toLowerCase().replace(/[-_\s]/g,''); }

export function score(item: IndexEntry, qn: string): number {
  const cn = norm(item.c);
  if (!qn) return 0;
  if (cn === qn) return 100;
  if (item.aliases?.some(alias => norm(alias) === qn)) return 95;
  if (item.model) return cn.startsWith(qn) && qn.length >= 3 ? 70 : 0;
  if (cn.startsWith(qn)) return 80;
  if (norm(item.b + item.c).includes(qn)) return 60;
  if (norm(item.m + item.a).includes(qn)) return 40;
  return 0;
}
