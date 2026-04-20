import Image from "next/image";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Welcome to Daily News 📰</h1>
      <p>Stay updated with latest news</p>

      <Image src="/news.jpg" alt="news" width={400} height={250} />

      <h2 style={{ marginTop: "20px" }}>Top Categories</h2>
      <p>Politics | Sports | Technology</p>
    </div>
  );
}