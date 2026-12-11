import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import "./Blog.css";

const articles = [
  {
    id: 1,
    category: "MAINTENANCE",
    title: "5 Essential Car Maintenance Tips Every Owner Should Know",
    description:
      "Discover simple maintenance habits that can help keep your vehicle in good condition.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85",
    date: "December 10, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    category: "CAR CARE",
    title: "How to Keep Your Car Clean and Protected",
    description:
      "Learn useful ways to maintain your vehicle's appearance and protect its exterior.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=85",
    date: "December 08, 2026",
    readTime: "4 min read",
  },
  {
    id: 3,
    category: "ENGINE",
    title: "Understanding Your Car Engine",
    description:
      "Explore basic engine knowledge and understand why regular inspections matter.",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85",
    date: "December 05, 2026",
    readTime: "6 min read",
  },
  {
    id: 4,
    category: "SAFE DRIVING",
    title: "Important Road Safety Habits for Every Driver",
    description:
      "Build safer driving habits and understand the importance of vehicle safety checks.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
    date: "December 02, 2026",
    readTime: "5 min read",
  },
  {
    id: 5,
    category: "MAINTENANCE",
    title: "Why Regular Vehicle Inspections Matter",
    description:
      "Understand how regular inspections can help identify vehicle problems early.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=85",
    date: "November 28, 2026",
    readTime: "4 min read",
  },
  {
    id: 6,
    category: "CAR CARE",
    title: "A Beginner's Guide to Car Care",
    description:
      "Start learning the fundamentals of looking after your vehicle.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    date: "November 25, 2026",
    readTime: "7 min read",
  },
];

const categories = ["ALL", "MAINTENANCE", "CAR CARE", "ENGINE", "SAFE DRIVING"];

function Blog() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "ALL" || article.category === activeCategory;

    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <span>CAR CARE KNOWLEDGE</span>
        <h1>
          Our Latest <strong>Articles</strong>
        </h1>
        <p>
          Discover helpful tips, automotive knowledge and practical guides to
          improve your car care experience.
        </p>

        <div className="blog-search">
          <Search size={20} />
          <input
            type="search"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="blog-content">
        <div className="blog-section-heading">
          <div>
            <span>EXPLORE OUR BLOG</span>
            <h2>Latest Articles</h2>
          </div>
          <p>{filteredArticles.length} Articles</p>
        </div>

        <div className="blog-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="blog-grid">
          {filteredArticles.map((article) => (
            <article className="blog-card" key={article.id}>
              <div className="blog-card-image">
                <img src={article.image} alt={article.title} />
                <span>{article.category}</span>
              </div>

              <div className="blog-card-content">
                <div className="blog-meta">
                  <span>
                    <CalendarDays size={14} /> {article.date}
                  </span>
                  <span>
                    <Clock3 size={14} /> {article.readTime}
                  </span>
                </div>

                <h3>{article.title}</h3>
                <p>{article.description}</p>

                <Link to={`/blog/${article.id}`}>
                  Read Article <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="blog-empty">
            <Search size={35} />
            <h3>No Articles Found</h3>
            <p>Try another keyword or select a different category.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("ALL");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      <section className="blog-cta">
        <h2>Want to Learn More About Car Care?</h2>
        <p>
          Explore our educational lessons and improve your automotive knowledge.
        </p>
        <Link to="/shop">Explore Lessons</Link>
      </section>
    </main>
  );
}

export default Blog;
