import type { SpeedMathSession } from '@/services/speedMathService';
import type { CertificateData } from '../../shared/certificate';
import {
  knockoutState,
  teamTournamentStandings,
  tournamentRounds,
  tournamentStandings,
  type KnockoutState,
  type TeamTournamentRow,
  type TournamentRow,
} from '../engine/tournament';
import { teamOf } from '../teams';

/** Egy versenyző végeredménye – formától függetlenül (dobogó, oklevél, Profil). */
export interface ResultRow {
  uid: string;
  name: string;
  place: number;
  /** Pontversenyben a bajnoki pont, ágrajzban a megnyert párosítások. */
  points: number;
  totalScore: number;
  team: number | null;
  /** Rövid felirat a dobogóra: „18 pont” vagy „Döntős”. */
  badge: string;
  /** Hosszabb leírás: „18 bajnoki pont · 42 pont a fordulókban”. */
  detail: string;
}

export interface TournamentResults {
  format: 'points' | 'knockout';
  rows: ResultRow[];
  points: TournamentRow[];
  teamRows: TeamTournamentRow[];
  knockout: KnockoutState | null;
  totalRounds: number;
  playedRounds: number;
}

export function tournamentResults(session: SpeedMathSession): TournamentResults {
  const totalRounds = session.totalRounds ?? 3;
  const playedRounds = tournamentRounds(session.rounds, totalRounds).length;
  if (session.format === 'knockout' && session.bracket) {
    const ko = knockoutState(session.bracket, session.rounds);
    return {
      format: 'knockout',
      rows: ko.ranking.map((r) => ({
        uid: r.uid,
        name: r.name,
        place: r.place,
        points: r.wins,
        totalScore: r.totalScore,
        team: null,
        badge: r.label,
        detail: `${r.label} · ${r.wins} megnyert párosítás · ${r.totalScore} pont a fordulókban`,
      })),
      points: [],
      teamRows: [],
      knockout: ko,
      totalRounds: ko.totalRounds,
      playedRounds,
    };
  }
  const points = tournamentStandings(session.rounds, totalRounds);
  return {
    format: 'points',
    rows: points.map((r) => ({
      uid: r.uid,
      name: r.name,
      place: r.place,
      points: r.points,
      totalScore: r.totalScore,
      team: r.team,
      badge: `${r.points} pont`,
      detail: `${r.points} bajnoki pont · ${r.totalScore} pont a fordulókban`,
    })),
    points,
    teamRows: teamTournamentStandings(session.rounds, session.teams ?? 0, totalRounds),
    knockout: null,
    totalRounds,
    playedRounds,
  };
}

export function certificateFor(session: SpeedMathSession, r: ResultRow, date = new Date()): CertificateData {
  return {
    name: r.name,
    place: r.place,
    title: session.title ?? 'Bajnokság',
    event: 'villámszámolás-bajnokságon',
    detail: session.format === 'knockout' ? r.badge : `${r.points} bajnoki pont`,
    teamName: (session.teams ?? 0) >= 2 ? (teamOf(r.team)?.name ?? null) : null,
    date,
    theme: 'villam',
  };
}
