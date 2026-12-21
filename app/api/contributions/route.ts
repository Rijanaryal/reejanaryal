export async function GET() {
  try {
    const response = await fetch("https://github-contributions-api.jogruber.de/v4/rijanaryal?y=last", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Contribution feed unavailable");
    const { contributions } = await response.json();
    if (!Array.isArray(contributions) || !contributions.length ||
      !contributions.every(day => Number.isFinite(Date.parse(day.date)) &&
        Number.isInteger(day.count) && day.count >= 0 &&
        Number.isInteger(day.level) && day.level >= 0 && day.level <= 4)) {
      throw new Error("Invalid contribution data");
    }
    return Response.json(contributions);
  } catch {
    return Response.json({ error: "GitHub activity unavailable" }, { status: 503 });
  }
}
