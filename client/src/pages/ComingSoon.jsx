export default function ComingSoon({ title, version }) {
  return (
    <>
      <h1 className="text-3xl md:text-[44px]">{title}</h1>
      <p className="mt-6 text-lg">This page arrives in version {version}.</p>
    </>
  );
}