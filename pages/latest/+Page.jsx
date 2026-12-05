import { useEffect } from 'react';
import { useData } from 'vike-react/useData';

export default function Page() {
  const { redirectTo } = useData();

  useEffect(() => {
    window.location.replace(redirectTo);
  }, [redirectTo]);

  return (
    <p className="max-w-[740px] mx-auto my-16 text-center">
      Redirecting to the latest post…{' '}
      <a href={redirectTo} className="text-accent underline">
        Continue
      </a>
    </p>
  );
}