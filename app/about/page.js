
export const metadata = {
  title: "About Us | PartyEvent",
  description: "Learn more about PartyEvent and our mission."
};

export default function About() {
  return (
    <main style={{
      maxWidth: "850px",
      margin: "40px auto",
      padding: "24px",
      lineHeight: 1.8
    }}>
      <h1>About PartyEvent</h1>

      <p>
        Welcome to PartyEvent, an online platform designed to help
        people discover parties, concerts, festivals and exciting
        events around the world.
      </p>

      <h2>Our Mission</h2>
      <p>
        Our mission is to make discovering interesting events easier
        by bringing event information together in one place.
      </p>

      <h2>What We Offer</h2>
      <ul>
        <li>Event discovery and information.</li>
        <li>Music, nightlife and entertainment events.</li>
        <li>Useful offers and deals from third-party partners.</li>
        <li>Links to external event and ticket providers.</li>
      </ul>

      <h2>Our Commitment</h2>
      <p>
        We aim to provide useful information and help visitors
        discover relevant events and services.
      </p>

      <h2>Contact Us</h2>
      <p>
        For questions and feedback, please visit our Contact Us page.
      </p>
    </main>
  );
}
