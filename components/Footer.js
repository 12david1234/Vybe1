
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{
      padding: "35px 20px",
      textAlign: "center",
      borderTop: "1px solid #333",
      marginTop: "50px"
    }}>
      <h3>PartyEvent</h3>
      <p>Discover Parties, Concerts & Events</p>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "18px",
        margin: "20px 0"
      }}>
        <Link href="/about">About Us</Link>
        <Link href="/contact">Contact Us</Link>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms">Terms & Conditions</Link>
        <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>
        <Link href="/deals">Deals</Link>
      </div>

      <p>© {new Date().getFullYear()} PartyEvent. All rights reserved.</p>
    </footer>
  );
}
