export const config = {
  runtime: 'edge',
};

export default function handler(request) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
  return new Response(JSON.stringify(configData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  });

}


