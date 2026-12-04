import type { TournamentResults } from './results';
import { BracketView } from './BracketView';
import { KnockoutHint, KnockoutRanking, PointsHint, TeamTournamentTable, TournamentTable } from './TournamentTable';

/** A bajnokság végeredménye formától függően: tabella (+ csapatok) vagy ágrajz + helyezések. */
export function ResultsTables({ results, highlightUid, myTeam }: { results: TournamentResults; highlightUid?: string | null; myTeam?: number | null }) {
  if (results.format === 'knockout' && results.knockout) {
    return (
      <div className="space-y-4">
        <BracketView state={results.knockout} highlightUid={highlightUid} />
        <KnockoutRanking rows={results.rows} highlightUid={highlightUid} />
        <KnockoutHint />
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {results.teamRows.length > 0 && (
        <TeamTournamentTable rows={results.teamRows} totalRounds={results.totalRounds} playedRounds={results.playedRounds} myTeam={myTeam} />
      )}
      <TournamentTable rows={results.points} totalRounds={results.totalRounds} playedRounds={results.playedRounds} highlightUid={highlightUid} />
      <PointsHint />
    </div>
  );
}
