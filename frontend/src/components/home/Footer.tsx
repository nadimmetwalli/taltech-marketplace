import Link from "next/link";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="font-poppins font-bold text-lg">
            <span className="text-cherry">TalTech</span>
            <span className="text-foreground"> Marketplace</span>
          </Link>
          
          {/* Links */}
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">About</a>
            <a href="#" className="hover:text-foreground transition-colors">Safety</a>
            <a href="#" className="hover:text-foreground transition-colors">Help</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </nav>
          
          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2026 TalTech Marketplace
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;