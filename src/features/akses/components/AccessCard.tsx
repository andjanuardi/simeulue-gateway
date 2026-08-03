export interface AccessRow {
  icon: string;
  color: string;
  title: string;
  desc: string;
  price: string;
  toast?: string;
}

export default function AccessCard({ row, onClick }: { row: AccessRow; onClick?: () => void }) {
  return (
    <div className="access-list-card glass2" onClick={onClick}>
      <div className="alc-icon" style={{ background: row.color + "18", color: row.color }}>
        <i className={"fa-solid " + row.icon}></i>
      </div>
      <div className="alc-info">
        <h4>{row.title}</h4>
        <p>{row.desc}</p>
      </div>
      <div className="alc-price">{row.price}</div>
    </div>
  );
}
