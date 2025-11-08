import { AlertTriangle } from 'lucide-react';

export default function WarningBanner() {
  return (
    <div className="bg-destructive/10 border border-destructive/30 rounded-md p-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-destructive text-base">
            Atenção: Esta é a última vez que você verá essa oferta.
          </p>
          <p className="text-sm text-destructive/90">
            Se sair agora, ela desaparecerá para sempre.
          </p>
        </div>
      </div>
    </div>
  );
}
