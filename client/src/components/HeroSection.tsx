import fitnessImage from '@assets/generated_images/Dynamic_fitness_deadlift_action_7e788b00.png';
import { AlertCircle } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="grid lg:grid-cols-2 gap-8 items-center">
      <div className="relative overflow-hidden rounded-md h-[400px] lg:h-[500px]">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent z-10"
          aria-hidden="true"
        />
        <img
          src={fitnessImage}
          alt="Atleta realizando treino de levantamento terra com técnica perfeita"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="space-y-6">
        <div className="flex items-start gap-3 text-destructive">
          <AlertCircle className="w-6 h-6 mt-1 flex-shrink-0" />
          <h1 className="text-3xl lg:text-4xl font-bold leading-tight">
            ÚLTIMA OPORTUNIDADE — NÃO PERCA ESSA CHANCE!
          </h1>
        </div>
        
        <p className="text-lg text-muted-foreground leading-relaxed">
          Você recusou o Pack completo, mas ainda pode garantir a versão essencial com os principais vídeos e correções que já vão transformar seus treinos.
        </p>

        <div className="pt-4">
          <h2 className="text-2xl font-bold text-primary mb-3">
            Pack de Execuções Perfeitas — Versão Essencial
          </h2>
          <p className="text-base text-foreground">
            Aprenda a treinar do jeito certo, mesmo sem investir muito. Domine os movimentos mais importantes, evite erros e veja resultados mais rápidos e seguros.
          </p>
        </div>
      </div>
    </div>
  );
}
