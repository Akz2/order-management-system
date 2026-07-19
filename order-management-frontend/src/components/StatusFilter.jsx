const OPTIONS = [
  'ALL',
  'PLACED',
  'PROCESSING',
  'READY_TO_SHIP',
  'COMPLETED',
  'CANCELLED',
];

function StatusFilter({ value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {OPTIONS.map((opt) => (
        <option key={opt} value={opt}>
          {opt.replace('_', ' ')}
        </option>
      ))}
    </select>
  );
}

export default StatusFilter;