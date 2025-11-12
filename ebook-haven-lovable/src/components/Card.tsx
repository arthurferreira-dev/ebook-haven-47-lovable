interface CardProps {
  src: string;
  title: string;
  description: string;
  url: string;
}

export const Card = ({ src, title, description, url }: CardProps) => {
  return (
    <div className="rounded-lg border text-card-foreground shadow-sm group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card border-border overflow-hidden">
      <div className="overflow-hidden">
        <img
          className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-300"
          src={src}
          alt={title}
        />
      </div>
      <div className="flex flex-col space-y-1.5 p-6">
        <h3 className="font-semibold tracking-tight text-2xl text-foreground">
          {title}
        </h3>
      </div>
      <div className="p-6 pt-0">
        <p className="text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
      <div className="flex items-center p-6 pt-0">
        <a
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 py-2 w-full bg-primary hover:bg-primary-glow text-primary-foreground font-bold"
          href={url}
        >
          Comprar Agora
        </a>
      </div>
    </div>
  );
};