import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/header";
import jsPDF from 'jspdf';

interface MaterialItem {
  material: string;
  quantidade: string;
}

interface MaterialSolar {
  id: string;
  nome: string;
  quantidade: string;
  selecionado: boolean;
}

export default function Orcamento() {
  const [, navigate] = useLocation();
  const { toast } = useToast();

  // Estados do formulário
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [nomeOrcamento, setNomeOrcamento] = useState("");
  const [tipoServico, setTipoServico] = useState("");
  const [observacoes, setObservacoes] = useState("");

  // Estados para PDF
  const [showPDFModal, setShowPDFModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Material management
  const [novoMaterialNome, setNovoMaterialNome] = useState("");
  const [novoMaterialQuantidade, setNovoMaterialQuantidade] = useState("");
  const [mostrarFormNovoMaterial, setMostrarFormNovoMaterial] = useState(false);

  // Estados para materiais solares
  const [materiaisSolares, setMateriaisSolares] = useState<MaterialSolar[]>([
    { id: '1', nome: 'Bucha p/ tijolo oco 10mm', quantidade: '3 unidades', selecionado: false },
    { id: '2', nome: 'Parafuso sextavado p/ bucha 10mm', quantidade: '3 unidades', selecionado: false },
    { id: '3', nome: 'Bucha p/ tijolo oco 8mm', quantidade: '16 unidades', selecionado: false },
    { id: '4', nome: 'Parafuso chipboard p/ bucha 8mm', quantidade: '16 unidades', selecionado: false },
    { id: '5', nome: 'Prensa cabo M16/1.5', quantidade: '6 unidades', selecionado: false },
    { id: '6', nome: 'Haste terra', quantidade: '1 unidade', selecionado: false },
    { id: '7', nome: 'Conector tipo olhal p/ haste', quantidade: '1 unidade', selecionado: false },
    { id: '8', nome: 'Terminal olhal 4mm pré isolado', quantidade: '6 unidades', selecionado: false },
    { id: '9', nome: 'Cabo flexível 4mm verde', quantidade: '20m', selecionado: false },
    { id: '10', nome: 'Quadro sobrepor para 4 disjuntor', quantidade: '1 unidade', selecionado: false },
    { id: '11', nome: 'Split Bolt bimetálico 16mm', quantidade: '2 unidades', selecionado: false },
    { id: '12', nome: 'Split Bolt bimetálico 10mm', quantidade: '2 unidades', selecionado: false },
    { id: '13', nome: 'Barras tubo zincado', quantidade: '3 unidades', selecionado: false },
    { id: '14', nome: 'Caixa condulete', quantidade: '4 unidades', selecionado: false },
    { id: '15', nome: 'Tampão lateral', quantidade: '10 unidades', selecionado: false },
    { id: '16', nome: 'Tampa cega', quantidade: '4 unidades', selecionado: false },
    { id: '17', nome: 'Unidut', quantidade: '8 unidades', selecionado: false },
    { id: '18', nome: 'Abraçadeira tipo D', quantidade: '6 unidades', selecionado: false },
    { id: '19', nome: 'Luvas c/ parafuso', quantidade: '2 unidades', selecionado: false },
    { id: '20', nome: 'Prensa cabo', quantidade: '1 unidade', selecionado: false },
    { id: '21', nome: 'Terminal tubular', quantidade: '4 unidades', selecionado: false },
    { id: '22', nome: 'Cabo flexível preto CA', quantidade: '30m', selecionado: false },
    { id: '23', nome: 'Disjuntor bipolar WEG', quantidade: '1 unidade', selecionado: false },
    { id: '24', nome: 'Mangueira corrugada preta', quantidade: '14m', selecionado: false }
  ]);

  const handleMaterialToggle = (materialId: string) => {
    setMateriaisSolares(prev => 
      prev.map(material => 
        material.id === materialId 
          ? { ...material, selecionado: !material.selecionado }
          : material
      )
    );
  };

  const handleQuantidadeChange = (materialId: string, quantidade: string) => {
    setMateriaisSolares(prev => 
      prev.map(material => 
        material.id === materialId 
          ? { ...material, quantidade }
          : material
      )
    );
  };

  const adicionarNovoMaterial = () => {
    if (novoMaterialNome.trim() && novoMaterialQuantidade.trim()) {
      const novoMaterial: MaterialSolar = {
        id: Date.now().toString(),
        nome: novoMaterialNome.trim(),
        quantidade: novoMaterialQuantidade.trim(),
        selecionado: true
      };
      
      setMateriaisSolares(prev => [...prev, novoMaterial]);
      setNovoMaterialNome("");
      setNovoMaterialQuantidade("");
      setMostrarFormNovoMaterial(false);
    }
  };

  const cancelarNovoMaterial = () => {
    setNovoMaterialNome("");
    setNovoMaterialQuantidade("");
    setMostrarFormNovoMaterial(false);
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Header without logo
    const addHeader = () => {
      // Header background
      doc.setFillColor(248, 250, 252);
      doc.rect(0, 0, pageWidth, 60, 'F');
      
      // Company name
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(28);
      doc.setTextColor(0, 0, 0);
      doc.text('ELETRON', 20, 30);
      
      const eletronWidth = doc.getTextWidth('ELETRON');
      doc.setTextColor(34, 197, 94);
      doc.text('LIMA', 20 + eletronWidth + 2, 30);
      
      // Subtitle
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text('Energia Solar e Solda Especializada', 20, 45);
      
      // Header bottom border
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(0.5);
      doc.line(0, 60, pageWidth, 60);
    };
    
    // Add header to PDF
    addHeader();
      
    // Quote information section
    let yPos = 85;
      
    // Info box background
    doc.setFillColor(250, 250, 250);
    doc.rect(20, yPos - 5, pageWidth - 40, 50, 'F');
    
    // Info box border
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.5);
    doc.rect(20, yPos - 5, pageWidth - 40, 50);
    
    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('INFORMAÇÕES DO ORÇAMENTO', 30, yPos + 8);
    
    // Quote details
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    
    // Three columns layout
    const col1X = 30;
    const col2X = pageWidth / 2 - 20;
    const col3X = pageWidth - 90;
    
    yPos += 20;
    
    // Column 1: Quote name
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(70, 70, 70);
    doc.text('Nome do Orçamento:', col1X, yPos);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text(nomeOrcamento || 'Não especificado', col1X, yPos + 8);
    
    // Column 2: Service type
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(70, 70, 70);
    doc.text('Tipo de Serviço:', col2X, yPos);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    const serviceText = tipoServico ? 
      tipoServico.charAt(0).toUpperCase() + tipoServico.slice(1).replace('-', ' ') : 
      'Não especificado';
    doc.text(serviceText, col2X, yPos + 8);
    
    // Column 3: Date
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(70, 70, 70);
    doc.text('Data:', col3X, yPos);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text(new Date().toLocaleDateString('pt-BR'), col3X, yPos + 8);
    
    // Materials table
    yPos += 35;
    
    // Table title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text('MATERIAIS', 20, yPos);
    
    // Filter selected materials
    const filledMaterials = materiaisSolares
      .filter(material => material.selecionado)
      .map(material => ({
        material: material.nome,
        quantidade: material.quantidade
      }));
    
    if (filledMaterials.length > 0) {
      yPos += 15;
      
      // Table configuration
      const tableStartX = 20;
      const tableWidth = pageWidth - 40;
      const materialColWidth = tableWidth * 0.7;
      const quantityColWidth = tableWidth * 0.3;
      const rowHeight = 12;
      
      // Table header
      doc.setFillColor(240, 240, 240);
      doc.rect(tableStartX, yPos, tableWidth, rowHeight, 'F');
      
      // Header border
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.5);
      doc.rect(tableStartX, yPos, tableWidth, rowHeight);
      doc.line(tableStartX + materialColWidth, yPos, tableStartX + materialColWidth, yPos + rowHeight);
      
      // Header text
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      doc.text('Material', tableStartX + 4, yPos + 8);
      doc.text('Quantidade', tableStartX + materialColWidth + 4, yPos + 8);
      
      yPos += rowHeight;
      
      // Table rows
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      
      filledMaterials.forEach((item, index) => {
        // Check if we need a new page
        if (yPos + rowHeight > pageHeight - 40) {
          doc.addPage();
          yPos = 20;
          
          // Redraw table header on new page
          doc.setFillColor(240, 240, 240);
          doc.rect(tableStartX, yPos, tableWidth, rowHeight, 'F');
          doc.setDrawColor(200, 200, 200);
          doc.setLineWidth(0.5);
          doc.rect(tableStartX, yPos, tableWidth, rowHeight);
          doc.line(tableStartX + materialColWidth, yPos, tableStartX + materialColWidth, yPos + rowHeight);
          
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(10);
          doc.setTextColor(0, 0, 0);
          doc.text('Material', tableStartX + 4, yPos + 8);
          doc.text('Quantidade', tableStartX + materialColWidth + 4, yPos + 8);
          
          yPos += rowHeight;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
        }
        
        // Alternate row colors
        if (index % 2 === 0) {
          doc.setFillColor(255, 255, 255);
        } else {
          doc.setFillColor(252, 252, 252);
        }
        doc.rect(tableStartX, yPos, tableWidth, rowHeight, 'F');
        
        // Row border
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.5);
        doc.rect(tableStartX, yPos, tableWidth, rowHeight);
        doc.line(tableStartX + materialColWidth, yPos, tableStartX + materialColWidth, yPos + rowHeight);
        
        // Cell content
        doc.setTextColor(0, 0, 0);
        const material = doc.splitTextToSize(item.material, materialColWidth - 10);
        const quantidade = item.quantidade || 'Não especificado';
        
        doc.text(material[0], tableStartX + 4, yPos + 8);
        doc.text(quantidade, tableStartX + materialColWidth + 4, yPos + 8);
        
        yPos += rowHeight;
      });
    } else {
      yPos += 20;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(12);
      doc.setTextColor(150, 150, 150);
      doc.text('Nenhum material especificado', 20, yPos);
      doc.setTextColor(0, 0, 0);
    }
    
    // Observations section
    if (observacoes.trim()) {
      yPos += 8;
      
      // Check if we need a new page
      if (yPos > pageHeight - 60) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.text('OBSERVAÇÕES', 20, yPos);
      
      yPos += 8;
      
      // Observations content box
      const obsBoxHeight = 25;
      doc.setFillColor(250, 250, 250);
      doc.rect(20, yPos - 10, pageWidth - 40, obsBoxHeight, 'F');
      
      // Box border
      doc.setDrawColor(220, 220, 220);
      doc.setLineWidth(1);
      doc.rect(20, yPos - 10, pageWidth - 40, obsBoxHeight);
      
      // Observations text
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      
      // Split text into lines
      const maxWidth = pageWidth - 60;
      const lines = doc.splitTextToSize(observacoes, maxWidth);
      const lineHeight = 5;
      
      lines.forEach((line: string, index: number) => {
        if (yPos + (index * lineHeight) < yPos + obsBoxHeight - 15) {
          doc.text(line, 25, yPos + (index * lineHeight) + 5);
        }
      });
      
      yPos += obsBoxHeight + 10;
    }
    
    // Add footer spacing
    yPos += 15;
    
    // Check if we need space for footer
    if (yPos > pageHeight - 80) {
      doc.addPage();
      yPos = 20;
    }
    
    // Footer
    const footerY = yPos + 10;
    
    // Footer separator line
    doc.setDrawColor(34, 197, 94);
    doc.setLineWidth(2);
    doc.line(20, footerY, pageWidth - 20, footerY);
    
    // Company name in footer
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Eletron', 20, footerY + 15);
    
    const eletronFooterWidth = doc.getTextWidth('Eletron');
    doc.setTextColor(34, 197, 94);
    doc.text('Lima', 20 + eletronFooterWidth + 2, footerY + 15);
    
    // Contact information
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    
    // Email
    doc.text('✉', 20, footerY + 27);
    doc.text('eletrolima.sse@gmail.com', 30, footerY + 27);
    
    // Phone
    doc.text('✆', 20, footerY + 37);
    doc.text('(67) 9690-6950', 30, footerY + 37);
    
    // Professional tagline
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text('Soluções em energia renovável e soldagem de alta qualidade', pageWidth - 20, footerY + 32, { align: 'right' });
    
    // Save the PDF
    const fileName = `orcamento-${nomeOrcamento.replace(/\s+/g, '-').toLowerCase() || 'sem-nome'}.pdf`;
    doc.save(fileName);
    
    // Show success message
    toast({
      title: "PDF gerado com sucesso!",
      description: `O arquivo ${fileName} foi baixado.`,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validations
    if (!nomeOrcamento.trim()) {
      toast({
        title: "Erro",
        description: "Nome do orçamento é obrigatório",
        variant: "destructive",
      });
      return;
    }

    if (!tipoServico) {
      toast({
        title: "Erro",
        description: "Tipo de serviço é obrigatório",
        variant: "destructive",
      });
      return;
    }

    // Generate PDF directly
    setShowPDFModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-16">
        {/* Header Section */}
        <section className="bg-lima-green text-white py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Solicitar Orçamento</h1>
            <p className="text-xl opacity-90">
              Preencha os dados abaixo para receber seu orçamento personalizado
            </p>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-center text-tech-gray text-2xl">
                  <FileText className="mr-2" size={24} />
                  Formulário de Orçamento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Basic Info */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="nomeOrcamento">Nome do Orçamento</Label>
                      <Input
                        id="nomeOrcamento"
                        value={nomeOrcamento}
                        onChange={(e) => setNomeOrcamento(e.target.value)}
                        placeholder="Ex: Sistema Fotovoltaico - João da Silva"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="tipoServico">Tipo de Serviço</Label>
                      <Select value={tipoServico} onValueChange={setTipoServico} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o tipo de serviço" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="projeto-solar">Kit Solar</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Materials Section */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-tech-gray flex items-center">
                        <div className="relative w-10 h-10 bg-gradient-to-br from-lime-400 to-emerald-500 rounded-xl flex items-center justify-center mr-3 shadow-lg transform hover:scale-105 transition-all duration-200">
                          <div className="absolute inset-0 bg-gradient-to-br from-lime-300 to-emerald-400 rounded-xl blur-sm opacity-75"></div>
                          <span className="relative text-white text-lg font-bold drop-shadow-sm">⚡</span>
                          <div className="absolute top-0 left-0 w-3 h-3 bg-white/30 rounded-full blur-sm"></div>
                        </div>
                        Materiais do Kit Solar
                      </h3>
                      <div className="bg-lima-green/10 px-3 py-1 rounded-full">
                        <span className="text-lima-green text-sm font-medium">
                          {materiaisSolares.filter(m => m.selecionado).length} selecionados
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
                      💡 <strong>Dica:</strong> Selecione os materiais necessários para seu kit solar e ajuste as quantidades conforme sua necessidade.
                    </p>
                    
                    <div className="space-y-4">
                      {materiaisSolares.map((material, index) => (
                        <div 
                          key={material.id} 
                          className={`group relative rounded-xl border-2 p-5 transition-all duration-300 shadow-sm hover:shadow-md ${
                            material.selecionado 
                              ? 'border-green-400 bg-gradient-to-r from-green-50 to-emerald-50 shadow-green-100' 
                              : 'border-gray-200 bg-white hover:border-green-300 hover:shadow-green-50'
                          }`}
                        >
                          {/* Decorative corner element */}
                          {material.selecionado && (
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                              <span className="text-white text-xs font-bold">✓</span>
                            </div>
                          )}
                          
                          <div className="flex items-start gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-4 mb-3">
                                <div className="flex items-center space-x-3">
                                  <Checkbox
                                    id={`material-${material.id}`}
                                    checked={material.selecionado}
                                    onCheckedChange={() => handleMaterialToggle(material.id)}
                                    className="w-5 h-5 border-2 border-green-300 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                                  />
                                  <div className="flex-1">
                                    <h4 className={`font-semibold text-lg leading-tight transition-colors duration-200 ${
                                      material.selecionado ? 'text-green-800' : 'text-gray-800'
                                    }`}>
                                      {material.nome}
                                    </h4>
                                    <span className={`text-sm font-medium px-2 py-1 rounded-full inline-block mt-1 ${
                                      material.selecionado 
                                        ? 'bg-green-100 text-green-700 border border-green-200' 
                                        : 'bg-gray-100 text-gray-600 border border-gray-200'
                                    }`}>
                                      {material.selecionado ? 'Selecionado' : 'Disponível'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-4 mt-4">
                                <div className="flex-1 max-w-xs">
                                  <Label htmlFor={`quantidade-${material.id}`} className="text-sm font-medium text-gray-700 mb-2 block">
                                    Quantidade
                                  </Label>
                                  <div className="relative">
                                    <Input
                                      id={`quantidade-${material.id}`}
                                      value={material.quantidade}
                                      onChange={(e) => handleQuantidadeChange(material.id, e.target.value)}
                                      className={`text-sm transition-all duration-200 ${
                                        material.selecionado 
                                          ? 'border-green-300 focus:border-green-500 focus:ring-green-500 bg-white' 
                                          : 'bg-gray-50 border-gray-200'
                                      }`}
                                      placeholder="Ex: 3 unidades"
                                      disabled={!material.selecionado}
                                    />
                                    {material.selecionado && (
                                      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {/* Botão para adicionar novo material */}
                      <div className="mt-4">
                        {!mostrarFormNovoMaterial ? (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setMostrarFormNovoMaterial(true)}
                            className="w-full border-dashed border-2 border-green-300 hover:border-green-400 hover:bg-green-50 text-green-700 font-medium py-6 transition-all duration-200"
                          >
                            <span className="text-2xl mr-3">+</span>
                            Adicionar Material Personalizado
                          </Button>
                        ) : (
                          <div className="border-2 border-green-300 rounded-xl p-6 bg-green-50">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="text-lg font-semibold text-green-800">Novo Material</h4>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={cancelarNovoMaterial}
                                className="text-gray-500 hover:text-gray-700"
                              >
                                ✕
                              </Button>
                            </div>
                            
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="novoMaterialNome" className="text-sm font-medium text-gray-700 mb-2 block">
                                  Nome do Material
                                </Label>
                                <Input
                                  id="novoMaterialNome"
                                  value={novoMaterialNome}
                                  onChange={(e) => setNovoMaterialNome(e.target.value)}
                                  placeholder="Ex: Cabo solar 6mm vermelho"
                                  className="border-green-300 focus:border-green-500 focus:ring-green-500"
                                />
                              </div>
                              
                              <div>
                                <Label htmlFor="novoMaterialQuantidade" className="text-sm font-medium text-gray-700 mb-2 block">
                                  Quantidade
                                </Label>
                                <Input
                                  id="novoMaterialQuantidade"
                                  value={novoMaterialQuantidade}
                                  onChange={(e) => setNovoMaterialQuantidade(e.target.value)}
                                  placeholder="Ex: 50m"
                                  className="border-green-300 focus:border-green-500 focus:ring-green-500"
                                />
                              </div>
                              
                              <div className="flex gap-3 pt-2">
                                <Button
                                  type="button"
                                  onClick={adicionarNovoMaterial}
                                  className="flex-1"
                                >
                                  <span className="mr-2">✓</span>
                                  Adicionar Material
                                </Button>
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={cancelarNovoMaterial}
                                  className="flex-1"
                                >
                                  Cancelar
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {materiaisSolares.filter(m => m.selecionado).length > 0 && (
                      <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl shadow-sm">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                            <span className="text-white text-lg font-bold">✓</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-green-800 font-bold text-lg mb-1">
                              {materiaisSolares.filter(m => m.selecionado).length} materiais selecionados
                            </h4>
                            <p className="text-green-700 text-sm leading-relaxed">
                              Todos os materiais selecionados com suas quantidades serão incluídos no PDF do orçamento para análise detalhada.
                            </p>
                            <div className="mt-3 flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                              <span className="text-green-600 text-xs font-medium">Pronto para gerar orçamento</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Observações Section */}
                  <div>
                    <Label htmlFor="observacoes">Observações</Label>
                    <Textarea
                      id="observacoes"
                      value={observacoes}
                      onChange={(e) => setObservacoes(e.target.value)}
                      placeholder="Adicione observações, informações adicionais ou requisitos específicos para o orçamento..."
                      className="min-h-[100px]"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-center pt-6">
                    <Button 
                      type="submit" 
                      size="lg"
                      disabled={isSubmitting}
                      className="bg-lima-green hover:bg-lima-green/90 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      <FileText className="mr-2" size={20} />
                      {isSubmitting ? 'Processando...' : 'Gerar PDF do Orçamento'}
                    </Button>
                  </div>

                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      {/* PDF Generation Modal */}
      <Dialog open={showPDFModal} onOpenChange={setShowPDFModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl font-bold text-tech-gray">
              Gerar PDF do Orçamento
            </DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-6 py-4">
            <div className="w-20 h-20 bg-lima-green/10 rounded-full flex items-center justify-center mx-auto">
              <Download className="w-10 h-10 text-lima-green" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">
                Confirmar Geração do PDF
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Seu orçamento será gerado em PDF com todos os materiais selecionados e suas respectivas quantidades.
              </p>
            </div>
            
            <div className="flex gap-3">
              <Button 
                onClick={generatePDF}
                className="flex-1 bg-lima-green hover:bg-lima-green/90 text-white font-semibold py-3 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                SIM
              </Button>
              <Button 
                variant="outline"
                onClick={() => setShowPDFModal(false)}
                className="flex-1 border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                CANCELAR
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      
      {/* Footer com EletronLima */}
      <footer className="bg-white border-t border-gray-200 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold">
            <span className="text-tech-gray">Eletron</span>
            <span className="lima-green">Lima</span>
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Energia solar e soldas especializadas
          </p>
        </div>
      </footer>
    </div>
  );
}