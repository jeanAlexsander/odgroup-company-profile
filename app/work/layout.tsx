import "./work.css";

export const metadata = { title: "Our Work" };

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <div className="work-site">{children}</div>;
}
