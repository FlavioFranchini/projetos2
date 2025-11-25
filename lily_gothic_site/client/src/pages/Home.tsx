import { useState, useEffect } from "react";

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const images = [
    "/images/YjfbKUscBESL.jpg",
    "/images/ODlkeNpyP5W2.jpg",
    "/images/j6O011SIc4qL.jpg",
    "/images/X49lIHRUG2ve.jpg",
    "/images/1K2XCuE5aZzj.jpg",
    "/images/IkI5xT97zyQ2.jpg",
    "/images/SYGwgW6OU22W.jpg",
    "/images/M4e38gLjPYvn.jpeg",
    "/images/NbRn58LVQQG1.jpg",
    "/images/THiC3SE60WuQ.jpg",
  ];

  const gothicMusic = [
    { title: "Midnight Dreams", artist: "Gothic Echoes", duration: "3:45" },
    { title: "Shadows Dance", artist: "Dark Whispers", duration: "4:12" },
    { title: "Eternal Night", artist: "Moonlit Souls", duration: "3:58" },
    { title: "Crimson Roses", artist: "Velvet Darkness", duration: "4:30" },
    { title: "Whispers of the Past", artist: "Gothic Reverie", duration: "4:05" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950 via-black to-black opacity-80"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      {/* Header with Bats */}
      <header className="relative py-8 px-4 border-b border-purple-800">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="text-3xl animate-bounce" style={{ animationDelay: "0s" }}>
            🦇
          </span>
          <h1 className="text-5xl font-bold text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Lily's Gothic Haven
          </h1>
          <span className="text-3xl animate-bounce" style={{ animationDelay: "0.2s" }}>
            🦇
          </span>
        </div>
        <p className="text-center text-purple-300 text-lg italic">
          A sanctuary of darkness and beauty
        </p>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Gallery Section */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-2 text-purple-300">
              Gothic Gallery
            </h2>
            <div className="flex justify-center gap-2 text-2xl">
              🌙 ✨ 🌙
            </div>
          </div>

          {/* Image Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="relative h-96 md:h-[500px] overflow-hidden rounded-lg border-4 border-purple-600 shadow-2xl">
              <img
                src={images[currentImageIndex]}
                alt="Gothic gallery"
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40"></div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 text-3xl hover:text-purple-400 transition-colors"
            >
              ◀
            </button>
            <button
              onClick={nextImage}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 text-3xl hover:text-purple-400 transition-colors"
            >
              ▶
            </button>

            {/* Indicator Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentImageIndex
                      ? "bg-purple-500 w-8"
                      : "bg-purple-800 hover:bg-purple-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Decorative Divider */}
        <div className="flex justify-center gap-4 text-3xl my-12">
          🦇 ✦ 🦇 ✦ 🦇
        </div>

        {/* Music Section */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-2 text-purple-300">
              Gothic Melodies
            </h2>
            <p className="text-purple-400">Music that echoes through the night</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {gothicMusic.map((song, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-900/40 to-black border border-purple-700 rounded-lg p-6 hover:border-purple-500 transition-colors group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-purple-200 group-hover:text-purple-100 transition-colors">
                      {song.title}
                    </h3>
                    <p className="text-purple-400 text-sm">{song.artist}</p>
                  </div>
                  <span className="text-2xl">🎵</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="w-full bg-purple-950 rounded-full h-1 mr-4">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-1 rounded-full w-1/3"></div>
                  </div>
                  <span className="text-purple-400 text-sm whitespace-nowrap">
                    {song.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Decorative Divider */}
        <div className="flex justify-center gap-4 text-3xl my-12">
          🌹 ✦ 🌹 ✦ 🌹
        </div>

        {/* About Section */}
        <section className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-purple-900/30 to-black border border-purple-700 rounded-lg p-8">
            <div className="text-5xl mb-4">🦇</div>
            <h2 className="text-3xl font-bold text-purple-300 mb-4">
              Embrace the Darkness
            </h2>
            <p className="text-purple-300 leading-relaxed mb-4">
              In the shadows of the night, beauty finds its truest form. This
              sanctuary celebrates the gothic aesthetic—where darkness meets
              elegance, and mystery whispers through every corner.
            </p>
            <div className="flex justify-center gap-4 text-2xl">
              🌙 💜 🦇
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-800 mt-16 py-8 px-4 text-center text-purple-400">
        <p className="mb-2">✨ Dedicated to Lily ✨</p>
        <p className="text-sm">Where darkness becomes beauty</p>
      </footer>
    </div>
  );
}
