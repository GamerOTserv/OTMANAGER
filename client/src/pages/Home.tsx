import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Share2, Zap, Database, Brain, Server } from 'lucide-react';

export default function Home() {
  const handleDownload = () => {
    const text = 'Dashboard Tecnico - Projetos de Monitoramento e IA';
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', 'analise-tecnica.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b border-border px-6 py-6 shadow-sm">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-primary font-mono mb-2">
            DASHBOARD TECNICO
          </h1>
          <p className="text-muted-foreground">
            Analise Completa - Sistemas de Monitoramento e IA para Servidores de Jogos
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 border-l-4 border-primary hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <Server className="w-8 h-8 text-accent flex-shrink-0" />
              <div>
                <h3 className="font-bold text-foreground mb-2">Projeto 1</h3>
                <p className="text-sm text-muted-foreground">
                  Monitoramento e Correcao Automatica em Tempo Real
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-accent hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <Brain className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-bold text-foreground mb-2">Projeto 2</h3>
                <p className="text-sm text-muted-foreground">
                  IA Local Offline Especializada em Diagnostico
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-primary hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <Database className="w-8 h-8 text-accent flex-shrink-0" />
              <div>
                <h3 className="font-bold text-foreground mb-2">Stack</h3>
                <p className="text-sm text-muted-foreground">
                  Tecnologias Recomendadas e Arquitetura
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-primary font-mono mb-4">Visao Geral</h2>
          <p className="text-foreground leading-relaxed mb-4">
            Este dashboard apresenta uma analise tecnica completa de dois projetos complementares para criar um ecossistema robusto de monitoramento, diagnostico e correcao automatica de servidores de jogos privados.
          </p>
          <p className="text-foreground leading-relaxed">
            A solucao integra um sistema de monitoramento em tempo real com uma IA offline especializada, permitindo explorar dados de forma intuitiva, compreender melhor as tendencias e compartilhar facilmente os resultados.
          </p>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-bold text-primary mb-4">Beneficios</h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">Explorar dados de forma intuitiva</span>
              </li>
              <li className="flex gap-3">
                <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">Compreender melhor as tendencias</span>
              </li>
              <li className="flex gap-3">
                <Zap className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">Salvar ou compartilhar facilmente</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold text-primary mb-4">Proximos Passos</h3>
            <ul className="space-y-3 text-sm text-foreground">
              <li>Documento tecnico detalhado com arquitetura</li>
              <li>Roadmap de desenvolvimento por fases</li>
              <li>Definicao de stack tecnologica recomendada</li>
              <li>Orcamento estimado e cronograma de entrega</li>
            </ul>
          </Card>
        </div>

        <div className="flex gap-4 justify-center">
          <Button
            onClick={handleDownload}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Download className="w-4 h-4 mr-2" />
            Baixar Analise
          </Button>
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Compartilhar
          </Button>
        </div>
      </main>
    </div>
  );
}

