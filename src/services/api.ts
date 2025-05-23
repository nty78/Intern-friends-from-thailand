const BASE_URL = process.env.API_BASE_URL

if (!BASE_URL) {
  console.error("BASE_URL is not defined in environment variables");
  throw new Error("BASE_URL is undefined");
}

export const fetchData = async (endpoint: string, options: RequestInit = {}) => {
  const { headers, ...rest } = options;

  const response = await fetch(`${BASE_URL}/${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(headers || {}),
    },
    ...rest,
  });

  if (!response.ok) {
    throw new Error(`HTTP Error! Status: ${response.status}`);
  }

  return await response.json();
};
