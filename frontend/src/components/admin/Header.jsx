export default function Header({ activeTab }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold text-[var(--color-primary)] capitalize">
        {activeTab}
      </h1>
    </div>
  );
}