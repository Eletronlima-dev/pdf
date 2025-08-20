import { Link } from "wouter";
import { ArrowLeft, Copyright, Shield, FileText, Gavel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/header";

export default function Direitos() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-16">
        {/* Header Section */}
        <section className="bg-tech-gray text-white py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/">
              <Button variant="ghost" className="text-white hover:bg-white/20 mb-4">
                <ArrowLeft className="mr-2" size={20} />
                Voltar ao Início
              </Button>
            </Link>
            <h1 className="text-4xl font-bold mb-4">Direitos Autorais</h1>
            <p className="text-xl opacity-90">
              Informações sobre propriedade intelectual e direitos reservados
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
              
              {/* Main Copyright Notice */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-tech-gray">
                    <Copyright className="mr-2 text-lima-green" size={24} />
                    Direitos Autorais EletronLima
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-gray-700">
                    <p className="text-lg font-semibold text-tech-gray">
                      Todos os direitos reservados à EletronLima. Marca, conteúdo e identidade visual protegidos por lei.
                    </p>
                    <p>
                      O presente website, incluindo todo o seu conteúdo, design, textos, imagens, logotipos, 
                      ícones, fotografias, vídeos, sons, marcas registradas, nomes comerciais e quaisquer 
                      outros elementos, são propriedade exclusiva da EletronLima ou de seus licenciadores, 
                      sendo protegidos pelas leis de direitos autorais e propriedade intelectual vigentes 
                      no Brasil e internacionalmente.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Brand Protection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-tech-gray">
                    <Shield className="mr-2 text-lima-green" size={24} />
                    Proteção da Marca
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-gray-700">
                    <p>
                      A marca "EletronLima", incluindo suas variações gráficas, logotipos, slogans e 
                      identidade visual, são marcas registradas e protegidas. O uso não autorizado 
                      dessas marcas constitui violação dos direitos de propriedade intelectual.
                    </p>
                    <div className="bg-lima-green/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-tech-gray mb-2">Elementos Protegidos:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>Logotipo e suas variações</li>
                        <li>Combinação de cores institucional</li>
                        <li>Tipografia e layout característicos</li>
                        <li>Slogan e materiais promocionais</li>
                        <li>Conteúdo técnico e metodologias</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Usage Terms */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-tech-gray">
                    <FileText className="mr-2 text-lima-green" size={24} />
                    Termos de Uso
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-gray-700">
                    <h4 className="font-semibold text-tech-gray">Uso Permitido:</h4>
                    <ul className="list-disc list-inside space-y-2 mb-4">
                      <li>Visualização e navegação pessoal do conteúdo</li>
                      <li>Compartilhamento de links para o website oficial</li>
                      <li>Citação para fins acadêmicos com devida referência</li>
                    </ul>

                    <h4 className="font-semibold text-tech-gray">Uso Proibido:</h4>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Reprodução total ou parcial sem autorização</li>
                      <li>Uso comercial não autorizado</li>
                      <li>Modificação ou criação de obras derivadas</li>
                      <li>Distribuição ou revenda do conteúdo</li>
                      <li>Uso da marca para fins enganosos ou prejudiciais</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Legal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-tech-gray">
                    <Gavel className="mr-2 text-lima-green" size={24} />
                    Informações Legais
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-gray-700">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-tech-gray mb-2">Legislação Aplicável:</h4>
                        <ul className="text-sm space-y-1">
                          <li>• Lei 9.610/98 (Direitos Autorais)</li>
                          <li>• Lei 9.279/96 (Propriedade Industrial)</li>
                          <li>• Código Civil Brasileiro</li>
                          <li>• Convenções Internacionais</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-tech-gray mb-2">Jurisdição:</h4>
                        <p className="text-sm">
                          Foro da Comarca de São Paulo - SP para dirimir quaisquer 
                          questões relacionadas a estes direitos autorais.
                        </p>
                      </div>
                    </div>
                    
                    <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                      <h4 className="font-semibold text-red-800 mb-2">Aviso Importante:</h4>
                      <p className="text-sm text-red-700">
                        A violação dos direitos autorais é crime previsto no artigo 184 do Código Penal 
                        e pode resultar em pena de detenção e multa. Casos de uso indevido serão 
                        comunicados às autoridades competentes.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact for Authorization */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-tech-gray">
                    Solicitação de Autorização
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-gray-700">
                    <p className="mb-4">
                      Para solicitar autorização de uso de qualquer material protegido por direitos autorais, 
                      entre em contato conosco através dos canais oficiais:
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p><strong>E-mail:</strong> juridico@eletronlima.com.br</p>
                      <p><strong>Telefone:</strong> (11) 9999-9999</p>
                      <p><strong>Endereço:</strong> São Paulo - SP</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
