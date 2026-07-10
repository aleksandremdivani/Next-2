// app/auth/[type]/page.tsx
export default async function MarketingPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  return <div>{type}</div>;
}
