
"use client";

import { useState } from "react";
import Link from "next/link";

const categories = [
  { name: "All Deals", icon: "✦" },
  { name: "Event Tickets", icon: "🎟️" },
  { name: "Shopping", icon: "🛍️" },
  { name: "Electronics", icon: "🎧" },
  { name: "Fashion", icon: "👕" },
  { name: "Software & Apps", icon: "💻" },
  { name: "Online Courses", icon: "🎓" },
  { name: "Digital Products", icon: "📱" },
];

export default function DealsPage() {
  const [selected, setSelected] = useState("All Deals");

  return (
    <main className="deals-page">
      <style jsx global>{`
        .deals-page {
          min-height: 100vh;
          padding: 0 0 50px;
          color: #17152b;
          background:
            radial-gradient(ellipse at 5% 0%, #f0e6ff, transparent 34%),
            radial-gradient(ellipse at 100% 25%, #ffe7f4, transparent 30%),
            #fff;
          font-family: Arial, Helvetica, sans-serif;
        }

        .deals-wrap {
          width: min(1150px, calc(100% - 32px));
          margin: auto;
        }

        .deals-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 0;
          border-bottom: 1px solid #eee7f6;
        }

        .deals-logo {
          color: #7434ec;
          font-size: 23px;
          font-weight: 950;
          text-decoration: none;
        }

        .deals-logo span {
          color: #ef2c9b;
        }

        .back-home {
          color: #7434ec;
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .deals-hero {
          margin: 28px 0;
          padding: 48px 30px;
          border-radius: 22px;
          color: white;
          background: linear-gradient(110deg, #7138f5, #ed269d);
          box-shadow: 0 15px 35px #a45bf12b;
        }

        .deals-hero small {
          font-weight: 800;
          letter-spacing: 1px;
        }

        .deals-hero h1 {
          margin: 12px 0;
          font-size: clamp(30px, 5vw, 46px);
          line-height: 1.1;
        }

        .deals-hero p {
          max-width: 580px;
          margin: 0;
          color: #fff0fa;
          line-height: 1.6;
          font-size: 14px;
        }

        .category-title {
          margin: 32px 0 15px;
          font-size: 23px;
          font-weight: 950;
        }

        .deal-categories {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .deal-category {
          padding: 17px 10px;
          border: 1px solid #eee8f6;
          border-radius: 15px;
          background: white;
          color: #484054;
          cursor: pointer;
          font-weight: 800;
          text-align: center;
        }

        .deal-category.active,
        .deal-category:hover {
          border-color: #d5b6ff;
          background: #fcf8ff;
          color: #7434ec;
        }

        .deal-category span {
          display: block;
          margin-bottom: 9px;
          font-size: 25px;
        }

        .deal-empty {
          margin-top: 25px;
          padding: 35px 20px;
          border: 1px dashed #ded0ef;
          border-radius: 18px;
          background: #fff;
          text-align: center;
        }

        .deal-empty h2 {
          margin: 0 0 10px;
          font-size: 21px;
        }

        .deal-empty p {
          color: #82768f;
          font-size: 13px;
          line-height: 1.6;
        }

        .disclosure {
          margin-top: 25px;
          padding: 15px;
          border-radius: 12px;
          background: #f7f1ff;
          color: #675579;
          font-size: 12px;
          line-height: 1.6;
        }

        @media (max-width: 600px) {
          .deals-hero {
            padding: 35px 20px;
          }

          .deal-categories {
            grid-template-columns: repeat(2, 1fr);
            gap: 9px;
          }

          .category-title {
            font-size: 20px;
          }
        }
      `}</style>

      <div className="deals-wrap">
        <header className="deals-header">
          <Link href="/" className="deals-logo">
            Party <span>Event</span>
          </Link>
          <Link href="/" className="back-home">
            ← Home
          </Link>
        </header>

        <section className="deals-hero">
          <small>PARTYEVENT DEALS</small>
          <h1>Discover Deals.<br />Find Your Next Favourite.</h1>
          <p>
            Explore event tickets, shopping, electronics, fashion,
            software and online learning opportunities from around
            the world.
          </p>
        </section>

        <h2 className="category-title">Explore Categories</h2>

        <div className="deal-categories">
          {categories.map((item) => (
            <button
              key={item.name}
              type="button"
              className={
                "deal-category " +
                (selected === item.name ? "active" : "")
              }
              onClick={() => setSelected(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        <section className="deal-empty">
          <div style={{ fontSize: 35 }}>✦</div>
          <h2>
            {selected === "All Deals"
              ? "New Deals Coming Soon"
              : selected + " Coming Soon"}
          </h2>
          <p>
            We are preparing genuine offers from authorized
            affiliate partners. Offers will appear here after
            partner approval and link verification.
          </p>
        </section>

        <div className="disclosure">
          <strong>Affiliate Disclosure:</strong> PartyEvent may earn
          a commission when you purchase through eligible affiliate
          links. This does not necessarily increase your price.
          We will identify affiliate links clearly.
        </div>
      </div>
    </main>
  );
}
