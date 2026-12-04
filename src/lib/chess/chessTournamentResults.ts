// Sakkbajnokság végeredménye minden résztvevőre (oklevélhez, Profil-előzményekhez).
// Könnyű modul: nem húzza be a sakkmotort, csak a Firestore-t.
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { ChessTournament, TournamentParticipant } from './ChessTournamentService';

export interface ChessRank {
  participant: TournamentParticipant;
  place: number;
  label: string;
}

const LABELS = ['Döntős', 'Elődöntős', 'Negyeddöntős', 'Nyolcaddöntős'];

/**
 * Helyezések az ágrajzból: bajnok 1., döntős 2., a bajnoktól kikapó elődöntős 3., a másik
 * elődöntős 4.; a korábbi körökben kiesők holtversenyben (negyeddöntő: 5., nyolcaddöntő: 9.…).
 */
export function chessTournamentRanking(t: Pick<ChessTournament, 'rounds' | 'total_rounds' | 'winner' | 'runner_up' | 'third_place' | 'participants'>): ChessRank[] {
  const total = t.total_rounds || t.rounds?.length || 1;
  const byId = new Map<string, ChessRank>();
  for (const round of t.rounds ?? []) {
    for (const m of round.matches ?? []) {
      if (m.status !== 'finished' || !m.winner_id || !m.player1 || !m.player2) continue;
      const loser = m.player1.id === m.winner_id ? m.player2 : m.player1;
      const fromEnd = total - round.round_number;
      if (!byId.has(loser.id)) {
        byId.set(loser.id, { participant: loser, place: 2 ** fromEnd + 1, label: LABELS[fromEnd] ?? `${round.round_number}. körben kiesett` });
      }
    }
  }
  if (t.winner) byId.set(t.winner.id, { participant: t.winner, place: 1, label: 'Bajnok' });
  if (t.runner_up) byId.set(t.runner_up.id, { participant: t.runner_up, place: 2, label: 'Döntős' });
  if (t.third_place) {
    // a másik elődöntős a 4. hely
    for (const r of byId.values()) if (r.place === 3 && r.participant.id !== t.third_place.id) r.place = 4;
    byId.set(t.third_place.id, { participant: t.third_place, place: 3, label: 'Elődöntős' });
  }
  // a résztvevőlistából a friss név/avatár
  const fresh = new Map((t.participants ?? []).map((p) => [p.id, p]));
  return [...byId.values()]
    .map((r) => ({ ...r, participant: fresh.get(r.participant.id) ?? r.participant }))
    .sort((a, b) => a.place - b.place || a.participant.name.localeCompare(b.participant.name, 'hu'));
}

/** A lezárt sakkbajnokságok, amelyeken játszottam vagy amelyeket én vezettem. */
export async function fetchMyFinishedChessTournaments(uid: string): Promise<ChessTournament[]> {
  const snap = await getDocs(query(collection(db, 'chess_tournaments'), where('status', '==', 'finished')));
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as ChessTournament)
    .filter((t) => t.host_id === uid || t.participants?.some((p) => p.id === uid))
    .sort((a, b) => new Date(b.updated_at || b.created_at).getTime() - new Date(a.updated_at || a.created_at).getTime());
}
