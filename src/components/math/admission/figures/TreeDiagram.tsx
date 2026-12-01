/**
 * Ágrajz (döntési fa) balról jobbra.
 * A levelek egymás alá kerülnek, a szülő a gyerekei közepén áll.
 */

export interface TreeNode {
  label: string;
  children?: TreeNode[];
  /** Kiemelt ág (pl. a feltételnek megfelelő eset). */
  highlight?: boolean;
  /** Áthúzott ág (kizárt eset). */
  crossed?: boolean;
}

/** Egyenletes fa: minden szinten ugyanazok az elágazások. */
export function uniformTree(levels: string[][]): TreeNode[] {
  if (levels.length === 0) return [];
  const [first, ...rest] = levels;
  return first.map((label) => ({ label, children: rest.length ? uniformTree(rest) : undefined }));
}

interface Props {
  /** A gyökér gyerekei (az első döntés lehetőségei). */
  branches: TreeNode[];
  /** Oszlopfejlécek döntésenként (pl. ["ital", "étel"]). */
  columnTitles?: string[];
  /** A levelek mellé kiírt teljes út (pl. „kakaó – kifli”). */
  showPaths?: boolean;
  /** Az út-szöveg elválasztója. */
  pathSeparator?: string;
  /** Levelek számozása (1., 2., …). */
  numberLeaves?: boolean;
}

interface Placed {
  node: TreeNode;
  depth: number;
  y: number;
  path: TreeNode[];
  children: Placed[];
}

const ROW_H = 26;
const COL_W = 104;
const TOP = 26;
const LEFT = 18;

function place(nodes: TreeNode[], depth: number, path: TreeNode[], cursor: { y: number }): Placed[] {
  return nodes.map((node) => {
    const p = [...path, node];
    if (!node.children || node.children.length === 0) {
      const y = TOP + cursor.y * ROW_H + ROW_H / 2;
      cursor.y += 1;
      return { node, depth, y, path: p, children: [] };
    }
    const children = place(node.children, depth + 1, p, cursor);
    const y = (children[0].y + children[children.length - 1].y) / 2;
    return { node, depth, y, path: p, children };
  });
}

function maxDepth(nodes: TreeNode[]): number {
  return nodes.reduce((m, n) => Math.max(m, 1 + (n.children ? maxDepth(n.children) : 0)), 0);
}

const textW = (s: string) => Math.max(26, s.length * 7.2 + 14);

export function TreeDiagram({ branches, columnTitles, showPaths = true, pathSeparator = ' – ', numberLeaves = false }: Props) {
  const cursor = { y: 0 };
  const placed = place(branches, 1, [], cursor);
  const leaves = cursor.y;
  const depth = maxDepth(branches);
  const rootY = placed.length ? (placed[0].y + placed[placed.length - 1].y) / 2 : TOP;

  const colX = (d: number) => LEFT + d * COL_W;
  const pathX = colX(depth) + 40;
  const pathW = showPaths ? 150 : 0;
  const width = pathX + pathW;
  const height = TOP + leaves * ROW_H + 6;

  const edges: JSX.Element[] = [];
  const nodes: JSX.Element[] = [];
  const pathTexts: JSX.Element[] = [];
  let leafNo = 0;

  const draw = (items: Placed[], parentX: number, parentY: number) => {
    items.forEach((it, idx) => {
      const cx = colX(it.depth);
      const w = textW(it.node.label);
      const hl = it.node.highlight;
      const crossed = it.node.crossed;
      const key = `${it.depth}-${it.y}-${idx}`;

      edges.push(
        <line
          key={`e-${key}`}
          x1={parentX}
          y1={parentY}
          x2={cx - w / 2}
          y2={it.y}
          stroke={hl ? '#7c3aed' : crossed ? '#cbd5e1' : '#94a3b8'}
          strokeWidth={hl ? 2.2 : 1.4}
        />,
      );
      nodes.push(
        <g key={`n-${key}`} opacity={crossed ? 0.45 : 1}>
          <rect
            x={cx - w / 2}
            y={it.y - 10}
            width={w}
            height={20}
            rx={6}
            fill={hl ? '#ede9fe' : '#ffffff'}
            stroke={hl ? '#7c3aed' : '#a78bfa'}
            strokeWidth={hl ? 1.8 : 1.2}
          />
          <text x={cx} y={it.y + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill="#1e1b4b">
            {it.node.label}
          </text>
          {crossed && (
            <line x1={cx - w / 2 - 2} y1={it.y} x2={cx + w / 2 + 2} y2={it.y} stroke="#e11d48" strokeWidth={1.6} />
          )}
        </g>,
      );

      if (it.children.length) {
        draw(it.children, cx + w / 2, it.y);
      } else if (showPaths) {
        leafNo += 1;
        const label = it.path.map((n) => n.label).join(pathSeparator);
        pathTexts.push(
          <text
            key={`p-${key}`}
            x={pathX}
            y={it.y + 4}
            fontSize={11.5}
            fill={hl || it.path.some((n) => n.highlight) ? '#6d28d9' : crossed || it.path.some((n) => n.crossed) ? '#94a3b8' : '#334155'}
            fontWeight={hl ? 700 : 500}
            textDecoration={it.path.some((n) => n.crossed) ? 'line-through' : undefined}
          >
            {numberLeaves ? `${leafNo}. ` : ''}
            {label}
          </text>,
        );
      }
    });
  };

  draw(placed, LEFT + 4, rootY);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Ágrajz" style={{ maxWidth: width }}>
      {columnTitles?.map((t, i) => (
        <text key={t} x={colX(i + 1)} y={14} textAnchor="middle" fontSize={11} fontWeight={700} fill="#7c3aed">
          {t}
        </text>
      ))}
      {showPaths && (
        <text x={pathX} y={14} fontSize={11} fontWeight={700} fill="#7c3aed">
          lehetőség
        </text>
      )}
      {edges}
      <circle cx={LEFT} cy={rootY} r={5} fill="#7c3aed" />
      {nodes}
      {pathTexts}
    </svg>
  );
}
