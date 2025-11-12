export const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();

  return (
    <footer className="bg-foreground text-background py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          &copy; {year} Minha Loja de eBooks. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};