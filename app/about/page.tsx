import Image from "next/image";
import guitarStore from "@/assets/images/guitar-store.jpg";

export default function About() {
  return (
    <div className="min-h-screen py-20 md:p-28 2xl:px-96 p-5 bg-[#fbfbfb] text-black flex flex-col gap-10">
      {/* Título Principal com mais destaque */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
        Sobre nós
      </h1>

      {/* Imagem com borda suave e centralizada */}
      <div className="flex justify-center">
        <div className="relative w-full max-w-4xl">
          <Image
            src={guitarStore}
            alt="Imagem da loja"
            layout="responsive"
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>

      <p className="text-lg leading-relaxed">
        Na [Nome da Loja], nossa paixão por música e nosso compromisso com a
        qualidade nos motivam a oferecer uma seleção das melhores guitarras e
        acessórios para músicos de todos os níveis. Fundada em [ano de
        fundação], nossa missão sempre foi proporcionar aos músicos brasileiros
        acesso a instrumentos de alta qualidade, com um atendimento
        personalizado e preços acessíveis.
      </p>
      <p className="text-lg leading-relaxed">
        Trabalhamos com as marcas mais renomadas do mercado, sempre em busca de
        oferecer aos nossos clientes uma curadoria de produtos que atendam às
        suas necessidades e expectativas. Desde guitarras clássicas, como Fender
        e Gibson, até modelos exclusivos e inovadores, temos opções para todos
        os gostos e estilos musicais.
      </p>
      <p className="text-lg leading-relaxed">
        Ao explorar nossa loja, você encontrará não apenas guitarras, mas também
        a confiança de que está comprando de uma empresa que realmente se
        importa com seu sucesso musical. Acreditamos que a música tem o poder de
        transformar vidas, e queremos fazer parte da sua jornada. Seja você um
        músico iniciante ou experiente, estamos aqui para ajudá-lo a encontrar o
        instrumento perfeito que inspire sua criatividade e te acompanhe em cada
        nota tocada.
      </p>
    </div>
  );
}
