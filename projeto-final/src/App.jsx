import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

function App() {
  const productsData = [
    {
      id: 1,
      title: "React de A a Z",
      tag: "Curso Online",
      description:
        "Domine a biblioteca mais popular do mercado.",
      price: 199.9,
      imageUrl:
        "/react.png"
    },
    {
      id: 2,
      title: "Guia de CSS Moderno",
      tag: "Ebook",
      description:
        "Flexbox, Grid e animações modernas.",
      price: 49.9,
      imageUrl:
        "/css.jpg"
    },
    {
      id: 3,
      title: "Node.js Escalável",
      tag: "Curso Online",
      description:
        "APIs robustas com Node.js e TypeScript.",
      price: 249.9,
      imageUrl:
        "/nodejs.png"
    }
  ];

  return (
    <>
      <Header />

      <main className="container">
        <Hero
          title="Aprenda as tecnologias do futuro"
          subtitle="Explore nossos produtos digitais exclusivos e impulsione sua carreira."
        />

        <div className="product-grid">
          {productsData.map((product) => (
            <ProductCard
              key={product.id}
              imageUrl={product.imageUrl}
              title={product.title}
              tag={product.tag}
              description={product.description}
              price={product.price}
            />
          ))}
        </div>
      </main>

      <Footer companyName="Vera AlphaTech. Todos os direitos reservados" year={2026} />
    </>
  );
}

export default App;