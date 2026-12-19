import { cacheLife } from "next/cache";

type FrankfurterResponse = {
  date?: string;
  rates?: Record<string, number>;
};

async function getRate(currency: string) {
  "use cache";
  cacheLife("hours");

  try {
    const response = await fetch(
      `https://api.frankfurter.app/latest?from=USD&to=${currency}`,
    );
    if (!response.ok) return null;

    const data = (await response.json()) as FrankfurterResponse;
    const rate = data.rates?.[currency];
    if (!rate) return null;

    return { rate, date: data.date, provider: "Frankfurter" };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const currency = new URL(request.url).searchParams.get("currency");
  if (!currency || !/^[A-Z]{3}$/.test(currency)) {
    return Response.json({ error: "Invalid currency" }, { status: 400 });
  }

  if (currency === "USD") {
    return Response.json({ rate: 1, provider: "Base currency" });
  }

  const result = await getRate(currency);
  if (!result) {
    return Response.json({ error: "Live conversion unavailable" });
  }

  return Response.json(result);
}
