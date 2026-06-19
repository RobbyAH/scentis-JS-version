export default function AboutPage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-primary-900 text-white py-20 px-4 rounded-3xl text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 to-primary-900 opacity-90"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Essence</h1>
          <p className="text-lg md:text-xl text-primary-100 italic">
            "Perfume is the key to our memories."
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="max-w-4xl mx-auto text-gray-700 leading-relaxed text-lg space-y-6">
        <p>
          At <strong>Scentis</strong>, we believe that a fragrance is more than
          just a pleasant aroma; it is an invisible accessory, a powerful
          statement of identity, and a vessel for cherished memories. Born from
          a passion for olfactory art, Scentis was established with a singular
          vision: to curate a collection of perfumes that transcend the ordinary
          and evoke the extraordinary.
        </p>
        <p>
          Our journey began in the heart of Indonesia, inspired by the rich
          tapestry of nature's scents—from the refreshing ocean breeze to the
          deep, mystical forests. We collaborate with master perfumers who
          understand the delicate alchemy of notes, blending rare ingredients to
          create symphonies of scent that resonate with the soul.
        </p>
        <p>
          We are committed to authenticity and quality. Every bottle in our
          collection is 100% genuine, sourced directly from the world's most
          prestigious houses and artisan creators. We understand that finding
          your signature scent is a personal journey, and we are here to guide
          you through it with expertise and grace.
        </p>
        <p>
          Scentis is not just a store; it is a destination for those who
          appreciate elegance. Whether you seek the bold confidence of a woody
          musk or the delicate whisper of a floral bouquet, our diverse range
          ensures that there is a scent for every story, every mood, and every
          occasion.
        </p>
        <p>
          Join us in celebrating the art of perfumery. Discover Scentis, and let
          your presence linger long after you are gone.
        </p>
      </section>
    </div>
  );
}
