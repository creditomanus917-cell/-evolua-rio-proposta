import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { CheckCircle, Star, TrendingUp, Users, Zap, Target, Brain, MessageSquare, BarChart3, Shield } from 'lucide-react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    clientName: '',
    companyName: '',
    selectedPlan: '',
    customMessage: ''
  })
  
  const [showProposal, setShowProposal] = useState(false)

  const plans = {
    google: {
      name: 'Plano Google',
      price: 'R$ 1.700',
      roi: '3x o investimento',
      description: 'Ideal para empresas que querem dominar as buscas',
      features: [
        'Gestão Estratégica de Google Ads',
        'Landing Page de Alta Conversão',
        'Acompanhamento Comercial Básico'
      ]
    },
    meta: {
      name: 'Plano Meta',
      price: 'R$ 1.747',
      roi: '2.8x o investimento',
      description: 'Para empresas que querem dominar as redes sociais',
      features: [
        'Gestão de Tráfego Meta Ads',
        'CRM para Gestão de Leads',
        'Social Media Estratégico'
      ]
    },
    premium: {
      name: 'Plano Premium',
      price: 'R$ 2.997',
      roi: '4x o investimento',
      description: 'A solução completa para dominar o mercado digital',
      features: [
        'Gestão de Tráfego Google Ads + Meta Ads',
        'CRM Completo com Automação',
        'Inteligência Artificial Aplicada',
        'Acompanhamento Comercial QUINZENAL',
        'Encontro Comercial SEMANAL',
        'Consultoria comercial MENSAL'
      ],
      popular: true
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const generateProposal = () => {
    if (formData.clientName && formData.companyName && formData.selectedPlan) {
      setShowProposal(true)
    }
  }

  const resetForm = () => {
    setShowProposal(false)
    setFormData({
      clientName: '',
      companyName: '',
      selectedPlan: '',
      customMessage: ''
    })
  }

  if (showProposal) {
    const selectedPlan = plans[formData.selectedPlan]
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-2xl font-bold">EVOLUA RIO</h1>
              <p className="text-blue-200">A sua Marca no topo</p>
            </div>
            <Button onClick={resetForm} variant="outline" className="text-white border-white/30 hover:bg-white/10">
              Nova Proposta
            </Button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Capa */}
          <Card className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <CardContent className="p-8 text-center">
              <h1 className="text-4xl font-bold mb-4">Proposta Comercial</h1>
              <h2 className="text-2xl mb-2">{formData.companyName}</h2>
              <p className="text-xl opacity-90">Apresentado para: {formData.clientName}</p>
              <div className="mt-6 flex justify-center items-center gap-4">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {selectedPlan.name}
                </Badge>
                <Badge variant="outline" className="text-lg px-4 py-2 border-white text-white">
                  ROI: {selectedPlan.roi}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quem Somos */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-blue-600" />
                Quem Somos?
              </CardTitle>
              <CardDescription>Especialistas em captação de leads que convertem</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed mb-4">
                A EVOLUA RIO é uma assessoria de Marketing e growth especializada em captação de leads que se destacou no 
                mercado, ajudando centenas de empresários a venderem seus produtos e serviços na internet através de 
                estratégias baseadas em neurociência e storytelling.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Nosso trabalho vai além do tráfego pago comum. Diagnosticamos, planejamos, desenvolvemos e otimizamos 
                estratégias de Growth Marketing que não apenas geram leads, mas garantem conversões reais, e crescimento 
                sustentável para o seu negócio.
              </p>
            </CardContent>
          </Card>

          {/* Método VENCI */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-6 w-6 text-purple-600" />
                O Método VENCI
              </CardTitle>
              <CardDescription>Ciência que conecta. Estratégia que converte.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-5 gap-4">
                <div className="text-center">
                  <div className="bg-red-100 p-3 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-red-600" />
                  </div>
                  <h4 className="font-semibold text-red-600">VENDER MAIS</h4>
                  <p className="text-sm text-gray-600">Foco total na conversão e no aumento do faturamento</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-100 p-3 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Target className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-blue-600">ESTRATÉGIA</h4>
                  <p className="text-sm text-gray-600">Estrutura clara para crescimento previsível</p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-100 p-3 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Brain className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-purple-600">NEUROCIÊNCIA</h4>
                  <p className="text-sm text-gray-600">Aplicamos princípios da ciência para aumentar as conversões</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 p-3 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <MessageSquare className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-green-600">COMUNICAÇÃO</h4>
                  <p className="text-sm text-gray-600">Histórias que conectam a nível emocional e convertem mais</p>
                </div>
                <div className="text-center">
                  <div className="bg-orange-100 p-3 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                    <Zap className="h-8 w-8 text-orange-600" />
                  </div>
                  <h4 className="font-semibold text-orange-600">INTELIGÊNCIA ARTIFICIAL</h4>
                  <p className="text-sm text-gray-600">Inteligência artificial aplicada ao seu negócio</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Nossos Números */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-green-600" />
                Nossos Números
              </CardTitle>
              <CardDescription>Resultados que falam por si</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">+1000</div>
                  <p className="text-gray-600">Empresas transformadas</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">+30%</div>
                  <p className="text-gray-600">Aumento médio na taxa de conversão</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">-25%</div>
                  <p className="text-gray-600">Redução média no custo de aquisição</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">+40%</div>
                  <p className="text-gray-600">Aumento médio de 40% do faturamento</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Plano Selecionado */}
          <Card className="mb-8 border-2 border-blue-500">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-6 w-6 text-yellow-500" />
                    {selectedPlan.name}
                    {selectedPlan.popular && <Badge className="ml-2">Mais Popular</Badge>}
                  </CardTitle>
                  <CardDescription>{selectedPlan.description}</CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600">{selectedPlan.price}</div>
                  <div className="text-sm text-gray-600">/mês</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {selectedPlan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span className="font-semibold text-green-800">ROI Projetado em 90 dias:</span>
                </div>
                <div className="text-2xl font-bold text-green-600">{selectedPlan.roi}</div>
              </div>
            </CardContent>
          </Card>

          {/* Diferenciais */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-blue-600" />
                Por que escolher a EVOLUA RIO?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Metodologia Exclusiva e Comprovada</h4>
                  <p className="text-gray-600 text-sm">Nossa metodologia baseada em neurociência e storytelling prepara leads para a compra, resultando em um ciclo de vendas mais curto.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Acompanhamento Comercial Ativo</h4>
                  <p className="text-gray-600 text-sm">Nosso time trabalha como extensão da sua equipe comercial para otimizar abordagens e direcionar com melhores processos.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Inteligência Artificial Aplicada</h4>
                  <p className="text-gray-600 text-sm">Utilizamos IA para atender e qualificar o seu lead em tempo real e conduzi-lo até a ação esperada.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Foco em ROI e Métricas de Negócio</h4>
                  <p className="text-gray-600 text-sm">Focamos no que importa: ROI, CAC e LTV, não em métricas de vaidade. Relatórios claros que mostram o impacto real no seu faturamento.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Depoimentos */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>O que nossos clientes dizem</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm italic mb-3">"A EVOLUA RIO transformou a forma como captamos leads. Em apenas 3 meses, vimos um aumento de 40% nas nossas vendas."</p>
                  <div className="font-semibold">José Eduardo</div>
                  <div className="text-sm text-gray-600">CEO Beauty Sorriso</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm italic mb-3">"Estávamos perdidos na gestão de tráfego. A EVOLUA RIO nos trouxe leads muito mais qualificados e conseguiu reduzir nosso CAC em 25%."</p>
                  <div className="font-semibold">Maria Oliveira</div>
                  <div className="text-sm text-gray-600">Diretora de vendas na Status Imóveis</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm italic mb-3">"Desde que começamos a trabalhar com a EVOLUA RIO, nossos resultados são visíveis. A expertise em tráfego é excepcional."</p>
                  <div className="font-semibold">Carlos Santos</div>
                  <div className="text-sm text-gray-600">Proprietário da Arquitetos e Cia</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mensagem Personalizada */}
          {formData.customMessage && (
            <Card className="mb-8 border-2 border-green-500">
              <CardHeader>
                <CardTitle className="text-green-600">Mensagem Personalizada</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{formData.customMessage}</p>
              </CardContent>
            </Card>
          )}

          {/* Chamada para Ação */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Vamos juntos?</h2>
              <p className="text-xl mb-6 opacity-90">Transforme seu negócio com estratégias que realmente funcionam</p>
              <div className="space-y-2">
                <p className="text-lg">📧 contato@evoluario.com.br</p>
                <p className="text-lg">🌐 www.evoluario.com.br</p>
                <p className="text-lg">📱 WhatsApp: (21) 99999-9999</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">EVOLUA RIO</h1>
          <p className="text-xl text-gray-600 mb-2">Gerador de Propostas Automáticas</p>
          <p className="text-gray-500">Crie propostas profissionais em segundos</p>
        </div>

        {/* Formulário */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Dados da Proposta</CardTitle>
            <CardDescription>Preencha as informações para gerar sua proposta personalizada</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="clientName">Nome do Cliente</Label>
                <Input
                  id="clientName"
                  placeholder="Ex: João Silva"
                  value={formData.clientName}
                  onChange={(e) => handleInputChange('clientName', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="companyName">Nome da Empresa</Label>
                <Input
                  id="companyName"
                  placeholder="Ex: Empresa ABC Ltda"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="plan">Selecione o Plano</Label>
              <Select value={formData.selectedPlan} onValueChange={(value) => handleInputChange('selectedPlan', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Escolha um plano" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="google">Plano Google - R$ 1.700/mês</SelectItem>
                  <SelectItem value="meta">Plano Meta - R$ 1.747/mês</SelectItem>
                  <SelectItem value="premium">Plano Premium - R$ 2.997/mês (Mais Popular)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="customMessage">Mensagem Personalizada (Opcional)</Label>
              <Textarea
                id="customMessage"
                placeholder="Adicione uma mensagem personalizada para o cliente..."
                value={formData.customMessage}
                onChange={(e) => handleInputChange('customMessage', e.target.value)}
                rows={4}
              />
            </div>

            <Button 
              onClick={generateProposal} 
              className="w-full" 
              size="lg"
              disabled={!formData.clientName || !formData.companyName || !formData.selectedPlan}
            >
              Gerar Proposta
            </Button>
          </CardContent>
        </Card>

        {/* Preview dos Planos */}
        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(plans).map(([key, plan]) => (
            <Card key={key} className={`relative ${plan.popular ? 'border-2 border-blue-500' : ''}`}>
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  Mais Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-center">{plan.name}</CardTitle>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{plan.price}</div>
                  <div className="text-sm text-gray-600">/mês</div>
                </div>
                <CardDescription className="text-center">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <div className="text-sm font-semibold text-green-800">ROI em 90 dias:</div>
                  <div className="text-lg font-bold text-green-600">{plan.roi}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App

