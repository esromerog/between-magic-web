// The module's Connect reducer turns away a second connection with the same
// identity (another tab or device), but the websocket just closes without
// saying why. A plain HTTP query runs the same reducer and does return the
// reason. https://spacetimedb.com/docs/http/database
export async function isSessionOpenElsewhere(
  serverUri: string,
  database: string,
  token: string,
) {
  const url = `${serverUri.replace(/^ws/, "http")}/v1/database/${database}/sql`;
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: "SELECT * FROM config",
  });
  if (response.ok) return false;
  // What inserting the same player twice says
  return (await response.text()).includes("unique identifier already exists");
}
