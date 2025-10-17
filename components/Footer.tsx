export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Lorcana TCG Manager</h3>
            <p className="text-gray-300">
              Die ultimative Platform für Disney Lorcana Enthusiasten
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="/about" className="hover:text-lorcana-accent transition">
                  Über uns
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-lorcana-accent transition">
                  Kontakt
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-lorcana-accent transition">
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-lorcana-accent transition">
                  AGB
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Social Media</h3>
            <div className="flex gap-4">
              <a href="#" className="text-2xl hover:text-lorcana-accent transition">
                📘
              </a>
              <a href="#" className="text-2xl hover:text-lorcana-accent transition">
                🐦
              </a>
              <a href="#" className="text-2xl hover:text-lorcana-accent transition">
                📸
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 Lorcana TCG Manager. Alle Rechte vorbehalten.</p>
          <p className="text-sm mt-2">
            Disney Lorcana ist ein Warenzeichen von Disney. Diese Website ist nicht mit Disney verbunden.
          </p>
        </div>
      </div>
    </footer>
  );
}
