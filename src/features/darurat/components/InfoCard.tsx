export default function InfoCard({
  icon,
  color,
  title,
  children,
}: {
  icon: string;
  color: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="info-card glass2">
      <h4>
        <i className={"fa-solid " + icon} style={{ color, marginRight: 5 }}></i>
        {title}
      </h4>
      <p>{children}</p>
    </div>
  );
}
