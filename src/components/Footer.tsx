export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-background/95 backdrop-blur mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Smart Environment Monitoring System
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Designed with ❤️ for IoT Innovation | Last Updated: October 2025
          </p>
        </div>
      </div>
    </footer>
  );
};
