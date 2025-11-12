import { useNavigate } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Main } from "./components/Main";
import { MessageCircle } from "lucide-react";

export default function App() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen font-['Roboto']">
      <Header />
      <Main/>
      <Footer/>
      <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 text-primary-foreground fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary-glow transition-all duration-300 hover:scale-110 z-50" onClick={() => navigate('/zap')}>
        <MessageCircle/>
      </button>
    </div>
  );
}