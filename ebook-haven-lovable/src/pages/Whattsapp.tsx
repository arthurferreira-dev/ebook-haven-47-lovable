export const Whattsapp = () => {
  const pCL: string = "text-[16px] text-justify";

  return (
    <div className="min-h-screen w-full h-full p-2 flex flex-col flex-wrap justify-center items-center gap-4 font-['Roboto']">
      <h1 className="text-2xl text-center">
        Você acho mesmo que iria colocar meu <span className="text-primary py-px border-[hsl(145 63% 52%)] border-b-2">
          Whattsapp
        </span> em público?
      </h1>
      <div className="w-[50%] flex flex-col flex-wrap justify-center items-center gap-4">
        <p className={pCL}>
          A inteligência artificial é, sem dúvida, uma das maiores inovações do
          nosso tempo. Ela facilita tarefas, agiliza processos e oferece
          soluções criativas em segundos. No entanto, por mais poderosa que
          seja, não deve ser usada para tudo. Existem limites importantes —
          éticos, emocionais e humanos — que precisam ser respeitados.
        </p>
        <p className={pCL}>
          Em primeiro lugar, a IA não substitui a sensibilidade humana. Ela pode
          escrever textos, compor músicas ou gerar imagens impressionantes, mas
          não sente empatia, dor, alegria ou amor. Usar IA em excesso pode nos
          afastar da nossa própria humanidade, tornando nossas interações mais
          mecânicas e impessoais.
        </p>
        <p className={pCL}>
          Além disso, há o risco da perda de habilidades humanas. Quando
          deixamos que a tecnologia faça tudo por nós — desde escrever até tomar
          decisões —, deixamos de praticar o pensamento crítico, a criatividade
          e a capacidade de resolver problemas. Aos poucos, nos tornamos
          dependentes de um sistema que nem sempre compreendemos totalmente.
        </p>
        <p className={pCL}>
          Outro ponto é o impacto ético e social. A IA aprende com dados, e
          esses dados muitas vezes refletem preconceitos e desigualdades do
          mundo real. Usá-la indiscriminadamente pode reforçar injustiças e
          discriminações, mesmo que de forma involuntária. Além disso, há a
          questão da privacidade: muitas ferramentas de IA coletam informações
          pessoais que podem ser mal utilizadas.
        </p>
        <p className={pCL}>
          Por fim, é importante lembrar que nem tudo precisa ser otimizado ou
          automatizado. Há valor no erro humano, na lentidão e na reflexão. Nem
          sempre o caminho mais rápido é o melhor. Algumas experiências — como
          uma conversa genuína, uma obra de arte feita à mão ou uma decisão
          tomada com base em intuição — são valiosas justamente porque são
          humanas.
        </p>
        <p className={pCL}>
          Em resumo, a inteligência artificial é uma aliada poderosa, mas não
          deve substituir nossa essência. Usá-la com equilíbrio e consciência é
          o verdadeiro desafio: deixar que a tecnologia sirva à humanidade, e
          não o contrário.
        </p>
      </div>
    </div>
  );
};