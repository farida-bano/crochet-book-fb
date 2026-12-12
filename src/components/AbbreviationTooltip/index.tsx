import React, {useState} from 'react';

interface AbbreviationEntry {
  abbr: string;
  full: string;
  craft: 'crochet' | 'knitting' | 'both';
  note?: string;
}

const ABBREVIATIONS: AbbreviationEntry[] = [
  // Crochet
  {abbr: 'ch', full: 'Chain', craft: 'crochet'},
  {abbr: 'sc', full: 'Single Crochet', craft: 'crochet'},
  {abbr: 'hdc', full: 'Half Double Crochet', craft: 'crochet'},
  {abbr: 'dc', full: 'Double Crochet', craft: 'crochet'},
  {abbr: 'tr', full: 'Treble Crochet', craft: 'crochet'},
  {abbr: 'sl st', full: 'Slip Stitch', craft: 'crochet'},
  {abbr: 'inc', full: 'Increase', craft: 'crochet'},
  {abbr: 'dec', full: 'Decrease', craft: 'crochet'},
  {abbr: 'rep', full: 'Repeat', craft: 'crochet'},
  {abbr: 'sk', full: 'Skip', craft: 'crochet'},
  {abbr: 'sp', full: 'Space', craft: 'crochet'},
  {abbr: 'fpdc', full: 'Front Post Double Crochet', craft: 'crochet'},
  {abbr: 'bpdc', full: 'Back Post Double Crochet', craft: 'crochet'},
  {abbr: 'yo', full: 'Yarn Over', craft: 'both'},
  {abbr: 'st', full: 'Stitch', craft: 'both'},
  {abbr: 'sts', full: 'Stitches', craft: 'both'},
  {abbr: 'rnd', full: 'Round', craft: 'both'},
  {abbr: 'row', full: 'Row', craft: 'both'},
  // Knitting
  {abbr: 'k', full: 'Knit', craft: 'knitting'},
  {abbr: 'p', full: 'Purl', craft: 'knitting'},
  {abbr: 'k2tog', full: 'Knit 2 Together', craft: 'knitting'},
  {abbr: 'ssk', full: 'Slip Slip Knit', craft: 'knitting'},
  {abbr: 'kfb', full: 'Knit Front & Back', craft: 'knitting'},
  {abbr: 'm1', full: 'Make 1', craft: 'knitting'},
  {abbr: 'yo', full: 'Yarn Over', craft: 'knitting'},
  {abbr: 'p2tog', full: 'Purl 2 Together', craft: 'knitting'},
  {abbr: 'rs', full: 'Right Side', craft: 'knitting'},
  {abbr: 'ws', full: 'Wrong Side', craft: 'knitting'},
  {abbr: 'pm', full: 'Place Marker', craft: 'knitting'},
  {abbr: 'sl', full: 'Slip Stitch', craft: 'knitting'},
];

export default function AbbreviationTooltip() {
  const [filter, setFilter] = useState<'all' | 'crochet' | 'knitting'>('all');
  const [search, setSearch] = useState('');

  const filtered = ABBREVIATIONS.filter((entry) => {
    if (filter !== 'all' && entry.craft !== filter) return false;
    if (search && !entry.abbr.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="abbreviation-tooltip">
      <div className="tooltip-controls">
        <select value={filter} onChange={(e) => setFilter(e.target.value as any)}>
          <option value="all">All</option>
          <option value="crochet">Crochet</option>
          <option value="knitting">Knitting</option>
        </select>
        <input
          type="text"
          placeholder="Search abbreviation..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <table className="abbreviation-table">
        <thead>
          <tr>
            <th>Abbr</th>
            <th>Meaning</th>
            <th>Craft</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((entry, i) => (
            <tr key={i}>
              <td><code>{entry.abbr}</code></td>
              <td>{entry.full}</td>
              <td>
                <span className={`craft-badge ${entry.craft}`}>
                  {entry.craft.charAt(0).toUpperCase() + entry.craft.slice(1)}
                </span>
              </td>
              <td>{entry.note || ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
