const API_URL = import.meta.env.VITE_API_URL;

const getAuthHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem(
    "token"
  )}`,
});

export const getWords = async () => {
  const response = await fetch(`${API_URL}/words`,{
    headers: getAuthHeaders(),
  }) || [];

  const data = await response.json();

  if (!data.data) {
    data.data = [];
  }

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch words"
    );
  }

  return data;
};

export const addWord = async (payload) => {
  const response = await fetch(
    `${API_URL}/words`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to add word"
    );
  }

  return data;
};

export const getReviewWords = async () => {
  const response = await fetch(
    `${API_URL}/words/review`,
    {
      headers: getAuthHeaders(),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Failed to fetch review words"
    );
  }

  return data.data;
};

//update
export const reviewWord = async ({
  wordId,
  result,
  devMode,
}) => {
  const response = await fetch(
    `${API_URL}/words/${wordId}/review`,
    {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        result,
        devMode,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Review failed"
    );
  }

  return data.data;
};