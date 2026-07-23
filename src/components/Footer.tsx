export function Footer() {
  return (
    <footer className="py-12 border-t border-neutral-100 bg-white mt-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-sm text-neutral-400">
          © 2025 Tina Design. All Rights Reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-neutral-500 hover:text-black transition-colors">Instagram</a>
          <a href="#" className="text-sm text-neutral-500 hover:text-black transition-colors">LinkedIn</a>
          <a href="#" className="text-sm text-neutral-500 hover:text-black transition-colors">Dribbble</a>
        </div>
      </div>
    </footer>
  );
}
