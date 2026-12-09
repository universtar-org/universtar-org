export default async () => {

  const body = JSON.stringify({
    "m.server": "matrix.universtar.org:443"
  });

  return new Response(body, {
    headers: { 'Content-Type': 'application/json' }
  });

};

export const config = {
  path: "/.well-known/matrix/server"
};
