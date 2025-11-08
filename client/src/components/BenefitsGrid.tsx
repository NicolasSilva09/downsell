import { Video, FileText, Smartphone, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/card';

const benefits = [
  {
    icon: Video,
    title: '25 vídeos práticos',
    description: 'Com as execuções mais importantes (vídeos curtos e objetivos)',
  },
  {
    icon: FileText,
    title: 'PDF essencial',
    description: 'Com dicas de postura e correções',
  },
  {
    icon: Smartphone,
    title: 'Acesso vitalício',
    description: 'Em qualquer dispositivo',
  },
  {
    icon: DollarSign,
    title: 'Garantia de 7 dias',
    description: 'Risco zero',
  },
];

export default function BenefitsGrid() {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-center">Você vai receber:</h3>
      
      <div className="grid md:grid-cols-2 gap-4">
        {benefits.map((benefit, index) => (
          <Card 
            key={index} 
            className="p-6 hover-elevate transition-all duration-300"
            data-testid={`benefit-card-${index}`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="space-y-1 flex-1">
                <h4 className="font-bold text-lg text-foreground">
                  {benefit.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="pt-4 space-y-3">
        <h4 className="text-xl font-bold text-center text-foreground">
          Benefícios imediatos:
        </h4>
        <p className="text-center text-base text-muted-foreground max-w-2xl mx-auto">
          Técnica correta, segurança nos treinos e progresso real — mesmo com pouco tempo.
        </p>
      </div>
    </div>
  );
}
