const VISITS_KEY = 'attraction_visits_v1';

export type VisitsMap = Record<number, number>;

export function getVisits(): VisitsMap {
   try {
      const raw = localStorage.getItem(VISITS_KEY) || '{}';
      return JSON.parse(raw) as VisitsMap;
   } catch (e) {
      return {};
   }
}

export function setVisits(map: VisitsMap) {
   try {
      localStorage.setItem(VISITS_KEY, JSON.stringify(map));
   } catch (e) {
      // ignore
   }
}

export function incVisit(id: number): number {
   const m = getVisits();
   const next = (m[id] || 0) + 1;
   m[id] = next;
   setVisits(m);
   return next;
}

export function resetVisits() {
   try {
      localStorage.removeItem(VISITS_KEY);
   } catch (e) {
      // ignore
   }
}
