import { useEffect, useState } from 'react';

const REPO_API_URL = 'https://api.github.com/repos/jeetron1x/Winland';
const FALLBACK_STARS = 42;

let cachedStars: number | null = null;
let inflightRequest: Promise<number | null> | null = null;

function fetchStarsOnce(): Promise<number | null> {
  if (cachedStars !== null) return Promise.resolve(cachedStars);
  if (!inflightRequest) {
    inflightRequest = fetch(REPO_API_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.stargazers_count === 'number') {
          cachedStars = data.stargazers_count;
          return cachedStars;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => {
        inflightRequest = null;
      });
  }
  return inflightRequest;
}

export function useGitHubStars(): number {
  const [stars, setStars] = useState<number>(cachedStars ?? FALLBACK_STARS);

  useEffect(() => {
    let active = true;
    fetchStarsOnce().then((count) => {
      if (active && count !== null) {
        setStars(count);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return stars;
}
