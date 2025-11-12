import { BookOpen } from "lucide-react";
import { BtnNavBar } from "./Buttons";

export const Header = () => {
  return (
    <header className="bg-primary text-primary-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Minha Loja de eBooks</h1>
          </div>
          <nav className="hidden md:flex gap-6">
            <BtnNavBar path="#home">Início</BtnNavBar>
            <BtnNavBar path="#produtos">eBooks</BtnNavBar>
            <BtnNavBar path="#contato">Contato</BtnNavBar>
          </nav>
        </div>
      </div>
    </header>
  );
};