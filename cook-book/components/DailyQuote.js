//Calling the external API to get a quote for the navibar

export default async function DailyQuote() {
  try {
    const response = await fetch("https://dummyjson.com/quotes/random",{cache: "no-store",});

    if (!response.ok) {throw new Error("Failed to fetch quote");}

    const data = await response.json();

    //Call the API to get the quote and the author
    return (
      <section className="daily-quote">
        <p className="quote-text">
          "{data.quote}"
        </p>

        <p className="quote-author">
          — {data.author}
        </p>
      </section>
    );

    //If there is a error with calling a quote, use the hardcoded one
  } catch (error) {
    console.error("Error fetching quote:", error);

    return (
      <section className="daily-quote">
        <h2>Hopefully you never see this</h2>
        <p>Clayton Was Here</p>
      </section>
    );
  }
}
