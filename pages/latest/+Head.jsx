import { useData } from 'vike-react/useData';

export function Head() {
  const { redirectTo } = useData();
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${redirectTo}`} />
      <link rel="canonical" href={redirectTo} />
    </>
  );
}