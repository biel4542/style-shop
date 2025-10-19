'use client'

import { useState, useEffect } from 'react'
import { Plus, Minus, Trash, Edit, Settings, MessageCircle, Users, Home, Circle, ShoppingBag, Eye, Lock, Star, Video } from 'lucide-react'

// Tipos locais (sem Supabase para evitar erros de rede)
type Product = {
  id: string
  name: string
  price: number
  image_url: string
  category: 'camisas' | 'polos' | 'bermudas'
  stock: number
  created_at: string
}

type StoreConfig = {
  id: string
  store_name: string
  whatsapp_number: string
  slug: string
  created_at: string
}

interface CarouselItem {
  id: string
  name: string
  image_url: string
  price?: number
  description?: string
  created_at: string
}

interface VideoReel {
  id: string
  title: string
  video_url: string
  thumbnail_url: string
  description?: string
  created_at: string
}

// Interface para VSL (Video Sales Letter)
interface VSLVideo {
  id: string
  title: string
  video_url: string
  description?: string
  created_at: string
}

export default function StyleShop() {
  const [currentView, setCurrentView] = useState<'store' | 'category' | 'admin' | 'login'>('store')
  const [selectedCategory, setSelectedCategory] = useState<'camisas' | 'polos' | 'bermudas' | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  
  // Estado do carrossel
  const [carouselItems, setCarouselItems] = useState<CarouselItem[]>([])
  const [carouselTitle, setCarouselTitle] = useState('Ofertas Especiais')
  const [editingCarouselItem, setEditingCarouselItem] = useState<CarouselItem | null>(null)
  const [newCarouselItem, setNewCarouselItem] = useState({
    name: '',
    image_url: '',
    price: 0,
    description: ''
  })

  // Estado dos vídeo reels
  const [videoReels, setVideoReels] = useState<VideoReel[]>([])
  const [reelsTitle, setReelsTitle] = useState('Vídeos em Destaque')
  const [editingVideoReel, setEditingVideoReel] = useState<VideoReel | null>(null)
  const [newVideoReel, setNewVideoReel] = useState({
    title: '',
    video_url: '',
    thumbnail_url: '',
    description: ''
  })

  // Estado da VSL (Video Sales Letter)
  const [vslVideos, setVslVideos] = useState<VSLVideo[]>([])
  const [vslTitle, setVslTitle] = useState('Vídeo Comercial')
  const [editingVSLVideo, setEditingVSLVideo] = useState<VSLVideo | null>(null)
  const [newVSLVideo, setNewVSLVideo] = useState({
    title: '',
    video_url: '',
    description: ''
  })
  
  // Senha do administrador - ALTERE AQUI PARA SUA SENHA PERSONALIZADA
  const ADMIN_PASSWORD = 'admin123'
  
  const [storeConfig, setStoreConfig] = useState<StoreConfig>({
    id: '1',
    store_name: 'StyleShop',
    whatsapp_number: '5548999095642', // Seu número configurado
    slug: 'styleshop',
    created_at: new Date().toISOString()
  })
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: 0,
    image_url: '',
    category: 'camisas' as 'camisas' | 'polos' | 'bermudas',
    stock: 10
  })

  // Produtos demo
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Camisa Oversized Preta',
      price: 89.90,
      image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop',
      category: 'camisas',
      stock: 5,
      created_at: new Date().toISOString()
    },
    {
      id: '2',
      name: 'Camisa Oversized Branca',
      price: 89.90,
      image_url: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=600&fit=crop',
      category: 'camisas',
      stock: 3,
      created_at: new Date().toISOString()
    },
    {
      id: '3',
      name: 'Polo Peruana Azul',
      price: 79.90,
      image_url: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=600&fit=crop',
      category: 'polos',
      stock: 7,
      created_at: new Date().toISOString()
    },
    {
      id: '4',
      name: 'Bermuda Tactel Preta',
      price: 69.90,
      image_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop',
      category: 'bermudas',
      stock: 4,
      created_at: new Date().toISOString()
    },
    {
      id: '5',
      name: 'Bermuda Tactel Azul',
      price: 69.90,
      image_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop',
      category: 'bermudas',
      stock: 6,
      created_at: new Date().toISOString()
    }
  ]

  // Itens demo do carrossel
  const mockCarouselItems: CarouselItem[] = [
    {
      id: '1',
      name: 'Promoção Verão',
      image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=300&fit=crop',
      price: 59.90,
      description: 'Até 40% OFF em peças selecionadas',
      created_at: new Date().toISOString()
    },
    {
      id: '2',
      name: 'Lançamento Exclusivo',
      image_url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=300&fit=crop',
      price: 99.90,
      description: 'Nova coleção disponível',
      created_at: new Date().toISOString()
    },
    {
      id: '3',
      name: 'Combo Especial',
      image_url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=300&fit=crop',
      price: 149.90,
      description: 'Leve 3 e pague 2',
      created_at: new Date().toISOString()
    },
    {
      id: '4',
      name: 'Black Friday',
      image_url: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=600&h=300&fit=crop',
      price: 79.90,
      description: 'Descontos imperdíveis',
      created_at: new Date().toISOString()
    },
    {
      id: '5',
      name: 'Frete Grátis',
      image_url: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=300&fit=crop',
      description: 'Em compras acima de R$ 150',
      created_at: new Date().toISOString()
    }
  ]

  // Vídeo reels demo
  const mockVideoReels: VideoReel[] = [
    {
      id: '1',
      title: 'Look do Dia - Oversized',
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnail_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop',
      description: 'Como usar camisas oversized com estilo',
      created_at: new Date().toISOString()
    },
    {
      id: '2',
      title: 'Tendências 2024',
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnail_url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=600&fit=crop',
      description: 'As principais tendências da moda urbana',
      created_at: new Date().toISOString()
    },
    {
      id: '3',
      title: 'Combinações Perfeitas',
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnail_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop',
      description: 'Dicas de como combinar suas peças',
      created_at: new Date().toISOString()
    },
    {
      id: '4',
      title: 'Unboxing Nova Coleção',
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnail_url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=600&fit=crop',
      description: 'Confira os lançamentos da temporada',
      created_at: new Date().toISOString()
    },
    {
      id: '5',
      title: 'Street Style Inspiration',
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      thumbnail_url: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=600&fit=crop',
      description: 'Inspirações de looks urbanos',
      created_at: new Date().toISOString()
    }
  ]

  // VSL Videos demo
  const mockVSLVideos: VSLVideo[] = [
    {
      id: '1',
      title: 'Apresentação da Marca',
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1&playlist=dQw4w9WgXcQ&controls=0&showinfo=0&rel=0&modestbranding=1',
      description: 'Conheça nossa história e valores',
      created_at: new Date().toISOString()
    }
  ]

  useEffect(() => {
    // Carrega dados locais sem fazer chamadas de rede
    setProducts(mockProducts)
    setCarouselItems(mockCarouselItems)
    setVideoReels(mockVideoReels)
    setVslVideos(mockVSLVideos)
    
    // Verificar se já está autenticado no localStorage
    const savedAuth = localStorage.getItem('styleShopAuth')
    if (savedAuth === 'authenticated') {
      setIsAuthenticated(true)
    }
  }, [])

  const categories = [
    { id: 'camisas', name: 'Camisas Oversized', icon: '🧢', count: products.filter(p => p.category === 'camisas').length },
    { id: 'polos', name: 'Polos Peruanas', icon: '👕', count: products.filter(p => p.category === 'polos').length },
    { id: 'bermudas', name: 'Bermudas Tactel', icon: '🩳', count: products.filter(p => p.category === 'bermudas').length }
  ]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setCurrentView('admin')
      setLoginError('')
      setLoginPassword('')
      // Salvar autenticação no localStorage
      localStorage.setItem('styleShopAuth', 'authenticated')
    } else {
      setLoginError('Senha incorreta. Tente novamente.')
      setLoginPassword('')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentView('store')
    localStorage.removeItem('styleShopAuth')
  }

  const handleAdminAccess = () => {
    if (isAuthenticated) {
      setCurrentView('admin')
    } else {
      setCurrentView('login')
    }
  }

  const addToCart = (product: Product) => {
    setCart([...cart, product])
  }

  const removeFromCart = (productId: string) => {
    const index = cart.findIndex(item => item.id === productId)
    if (index > -1) {
      const newCart = [...cart]
      newCart.splice(index, 1)
      setCart(newCart)
    }
  }

  const getCartItemCount = (productId: string) => {
    return cart.filter(item => item.id === productId).length
  }

  const generateWhatsAppMessage = () => {
    const message = `Olá! Gostei desses produtos:\n${cart.map(item => `- ${item.name} - R$ ${item.price.toFixed(2)}`).join('\n')}\n\nTotal: R$ ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}`
    const encodedMessage = encodeURIComponent(message)
    return `https://wa.me/${storeConfig.whatsapp_number}?text=${encodedMessage}`
  }

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price > 0 && newProduct.image_url) {
      const product: Product = {
        id: Date.now().toString(),
        ...newProduct,
        created_at: new Date().toISOString()
      }
      setProducts([...products, product])
      setNewProduct({
        name: '',
        price: 0,
        image_url: '',
        category: 'camisas',
        stock: 10
      })
    }
  }

  const handleEditProduct = (product: Product) => {
    setProducts(products.map(p => p.id === product.id ? product : p))
    setEditingProduct(null)
  }

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter(p => p.id !== productId))
  }

  // Funções do carrossel
  const handleAddCarouselItem = () => {
    if (newCarouselItem.name && newCarouselItem.image_url) {
      const item: CarouselItem = {
        id: Date.now().toString(),
        ...newCarouselItem,
        created_at: new Date().toISOString()
      }
      setCarouselItems([...carouselItems, item])
      setNewCarouselItem({
        name: '',
        image_url: '',
        price: 0,
        description: ''
      })
    }
  }

  const handleEditCarouselItem = (item: CarouselItem) => {
    setCarouselItems(carouselItems.map(i => i.id === item.id ? item : i))
    setEditingCarouselItem(null)
  }

  const handleDeleteCarouselItem = (itemId: string) => {
    setCarouselItems(carouselItems.filter(i => i.id !== itemId))
  }

  // Funções dos vídeo reels
  const handleAddVideoReel = () => {
    if (newVideoReel.title && newVideoReel.video_url && newVideoReel.thumbnail_url) {
      const reel: VideoReel = {
        id: Date.now().toString(),
        ...newVideoReel,
        created_at: new Date().toISOString()
      }
      setVideoReels([...videoReels, reel])
      setNewVideoReel({
        title: '',
        video_url: '',
        thumbnail_url: '',
        description: ''
      })
    }
  }

  const handleEditVideoReel = (reel: VideoReel) => {
    setVideoReels(videoReels.map(r => r.id === reel.id ? reel : r))
    setEditingVideoReel(null)
  }

  const handleDeleteVideoReel = (reelId: string) => {
    setVideoReels(videoReels.filter(r => r.id !== reelId))
  }

  // Funções da VSL
  const handleAddVSLVideo = () => {
    if (newVSLVideo.title && newVSLVideo.video_url) {
      const vsl: VSLVideo = {
        id: Date.now().toString(),
        ...newVSLVideo,
        created_at: new Date().toISOString()
      }
      setVslVideos([...vslVideos, vsl])
      setNewVSLVideo({
        title: '',
        video_url: '',
        description: ''
      })
    }
  }

  const handleEditVSLVideo = (vsl: VSLVideo) => {
    setVslVideos(vslVideos.map(v => v.id === vsl.id ? vsl : v))
    setEditingVSLVideo(null)
  }

  const handleDeleteVSLVideo = (vslId: string) => {
    setVslVideos(vslVideos.filter(v => v.id !== vslId))
  }

  // TELA DE LOGIN
  if (currentView === 'login') {
    return (
      <div className="min-h-screen bg-black text-white font-inter flex items-center justify-center">
        <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-md border border-gray-800">
          <div className="text-center mb-8">
            <div className="bg-red-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-red-400 mb-2">Acesso Administrativo</h1>
            <p className="text-gray-400">Digite a senha para acessar o painel</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Senha do Administrador</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Digite sua senha"
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none text-white"
                required
              />
            </div>

            {loginError && (
              <div className="bg-red-900/50 border border-red-500 rounded-lg p-3">
                <p className="text-red-400 text-sm">{loginError}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-5 h-5" />
              Entrar no Painel
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setCurrentView('store')}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ← Voltar para a loja
            </button>
          </div>

          <div className="mt-8 p-4 bg-gray-800 rounded-lg">
            <p className="text-xs text-gray-400 text-center">
              💡 <strong>Dica:</strong> A senha padrão é "admin123". 
              Altere no código para maior segurança.
            </p>
          </div>
        </div>
      </div>
    )
  }

  // PAINEL ADMINISTRATIVO (PROTEGIDO)
  if (currentView === 'admin') {
    if (!isAuthenticated) {
      setCurrentView('login')
      return null
    }

    return (
      <div className="min-h-screen bg-black text-white font-inter">
        {/* Header Admin */}
        <div className="bg-gradient-to-r from-red-900 to-black border-b border-red-500">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setCurrentView('store')}
                  className="flex items-center gap-2 text-red-400 hover:text-white transition-colors"
                >
                  <Eye className="w-5 h-5" />
                  Ver Loja
                </button>
                <h1 className="text-2xl font-bold text-red-400">🔧 Painel Administrativo</h1>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-400">
                  {storeConfig.store_name}
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Sair
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Estatísticas */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <ShoppingBag className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-400">{products.length}</p>
                  <p className="text-gray-400">Produtos</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center gap-4">
                <div className="bg-purple-600 p-3 rounded-lg">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-400">{carouselItems.length}</p>
                  <p className="text-gray-400">Carrossel</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center gap-4">
                <div className="bg-orange-600 p-3 rounded-lg">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-400">{videoReels.length}</p>
                  <p className="text-gray-400">Vídeo Reels</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center gap-4">
                <div className="bg-red-600 p-3 rounded-lg">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-400">{vslVideos.length}</p>
                  <p className="text-gray-400">VSL</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center gap-4">
                <div className="bg-green-600 p-3 rounded-lg">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-400">{storeConfig.whatsapp_number}</p>
                  <p className="text-gray-400">WhatsApp</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center gap-4">
                <div className="bg-yellow-600 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-400">{cart.length}</p>
                  <p className="text-gray-400">Carrinho</p>
                </div>
              </div>
            </div>
          </div>

          {/* Configurações da Loja */}
          <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
            <h2 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Configurações da Loja
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nome da Loja</label>
                <input
                  type="text"
                  value={storeConfig.store_name}
                  onChange={(e) => setStoreConfig({...storeConfig, store_name: e.target.value})}
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">WhatsApp (com DDI)</label>
                <input
                  type="text"
                  value={storeConfig.whatsapp_number}
                  onChange={(e) => setStoreConfig({...storeConfig, whatsapp_number: e.target.value})}
                  placeholder="5548999095642"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Configuração da VSL */}
          <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
            <h2 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <Video className="w-5 h-5" />
              Configurar VSL (Video Sales Letter)
            </h2>
            
            {/* Título da VSL */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Título da Seção VSL</label>
              <input
                type="text"
                value={vslTitle}
                onChange={(e) => setVslTitle(e.target.value)}
                placeholder="Ex: Vídeo Comercial"
                className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
              />
            </div>

            {/* Adicionar VSL */}
            <div className="border border-gray-700 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold mb-4">Adicionar Vídeo VSL</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Título do Vídeo</label>
                  <input
                    type="text"
                    value={newVSLVideo.title}
                    onChange={(e) => setNewVSLVideo({...newVSLVideo, title: e.target.value})}
                    placeholder="Ex: Apresentação da Marca"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Descrição</label>
                  <input
                    type="text"
                    value={newVSLVideo.description}
                    onChange={(e) => setNewVSLVideo({...newVSLVideo, description: e.target.value})}
                    placeholder="Ex: Conheça nossa história"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium mb-2">URL do Vídeo (YouTube/Vimeo) - Com parâmetros para autoplay</label>
                <input
                  type="url"
                  value={newVSLVideo.video_url}
                  onChange={(e) => setNewVSLVideo({...newVSLVideo, video_url: e.target.value})}
                  placeholder="https://www.youtube.com/embed/VIDEO_ID?autoplay=1&mute=1&loop=1&playlist=VIDEO_ID&controls=0"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                />
                <p className="text-xs text-gray-400 mt-1">
                  💡 Dica: Use parâmetros como autoplay=1&mute=1&loop=1&controls=0 para VSL automática
                </p>
              </div>
              <button
                onClick={handleAddVSLVideo}
                className="mt-4 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Adicionar VSL
              </button>
            </div>

            {/* Lista de VSL Videos */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Vídeos VSL ({vslVideos.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {vslVideos.map((vsl) => (
                  <div key={vsl.id} className="bg-black rounded-xl p-4 border border-gray-800">
                    <div className="relative mb-3">
                      <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center">
                        <Video className="w-8 h-8 text-red-400" />
                      </div>
                    </div>
                    <h4 className="font-semibold mb-1">{vsl.title}</h4>
                    {vsl.description && (
                      <p className="text-sm text-gray-400 mb-3">{vsl.description}</p>
                    )}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingVSLVideo(vsl)}
                        className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-1 text-sm"
                      >
                        <Edit className="w-4 h-4" />
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteVSLVideo(vsl.id)}
                        className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-1 text-sm"
                      >
                        <Trash className="w-4 h-4" />
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Configuração do Carrossel */}
          <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
            <h2 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <Star className="w-5 h-5" />
              Configurar Carrossel
            </h2>
            
            {/* Título do Carrossel */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Título do Carrossel</label>
              <input
                type="text"
                value={carouselTitle}
                onChange={(e) => setCarouselTitle(e.target.value)}
                placeholder="Ex: Ofertas Especiais"
                className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
              />
            </div>

            {/* Adicionar Item ao Carrossel */}
            <div className="border border-gray-700 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold mb-4">Adicionar Item ao Carrossel</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome/Título</label>
                  <input
                    type="text"
                    value={newCarouselItem.name}
                    onChange={(e) => setNewCarouselItem({...newCarouselItem, name: e.target.value})}
                    placeholder="Ex: Promoção Verão"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preço (Opcional)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newCarouselItem.price}
                    onChange={(e) => setNewCarouselItem({...newCarouselItem, price: parseFloat(e.target.value) || 0})}
                    placeholder="59.90"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Descrição</label>
                  <input
                    type="text"
                    value={newCarouselItem.description}
                    onChange={(e) => setNewCarouselItem({...newCarouselItem, description: e.target.value})}
                    placeholder="Ex: Até 40% OFF"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL da Imagem</label>
                  <input
                    type="url"
                    value={newCarouselItem.image_url}
                    onChange={(e) => setNewCarouselItem({...newCarouselItem, image_url: e.target.value})}
                    placeholder="https://exemplo.com/imagem.jpg"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
              </div>
              <button
                onClick={handleAddCarouselItem}
                className="mt-4 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Adicionar ao Carrossel
              </button>
            </div>

            {/* Lista de Itens do Carrossel */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Itens do Carrossel ({carouselItems.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {carouselItems.map((item) => (
                  <div key={item.id} className="bg-black rounded-xl p-4 border border-gray-800">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h4 className="font-semibold mb-1">{item.name}</h4>
                    {item.price && item.price > 0 && (
                      <p className="text-purple-400 font-bold mb-1">R$ {item.price.toFixed(2)}</p>
                    )}
                    {item.description && (
                      <p className="text-sm text-gray-400 mb-3">{item.description}</p>
                    )}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingCarouselItem(item)}
                        className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-1 text-sm"
                      >
                        <Edit className="w-4 h-4" />
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteCarouselItem(item.id)}
                        className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-1 text-sm"
                      >
                        <Trash className="w-4 h-4" />
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Configuração dos Vídeo Reels */}
          <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
            <h2 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <Video className="w-5 h-5" />
              Configurar Vídeo Reels
            </h2>
            
            {/* Título dos Reels */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Título da Seção de Vídeos</label>
              <input
                type="text"
                value={reelsTitle}
                onChange={(e) => setReelsTitle(e.target.value)}
                placeholder="Ex: Vídeos em Destaque"
                className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
              />
            </div>

            {/* Adicionar Vídeo Reel */}
            <div className="border border-gray-700 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold mb-4">Adicionar Vídeo Reel</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Título do Vídeo</label>
                  <input
                    type="text"
                    value={newVideoReel.title}
                    onChange={(e) => setNewVideoReel({...newVideoReel, title: e.target.value})}
                    placeholder="Ex: Look do Dia - Oversized"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Descrição</label>
                  <input
                    type="text"
                    value={newVideoReel.description}
                    onChange={(e) => setNewVideoReel({...newVideoReel, description: e.target.value})}
                    placeholder="Ex: Como usar camisas oversized com estilo"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL do Vídeo (YouTube/Vimeo)</label>
                  <input
                    type="url"
                    value={newVideoReel.video_url}
                    onChange={(e) => setNewVideoReel({...newVideoReel, video_url: e.target.value})}
                    placeholder="https://www.youtube.com/embed/VIDEO_ID"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL da Thumbnail</label>
                  <input
                    type="url"
                    value={newVideoReel.thumbnail_url}
                    onChange={(e) => setNewVideoReel({...newVideoReel, thumbnail_url: e.target.value})}
                    placeholder="https://exemplo.com/thumbnail.jpg"
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
              </div>
              <button
                onClick={handleAddVideoReel}
                className="mt-4 bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Adicionar Vídeo Reel
              </button>
            </div>

            {/* Lista de Vídeo Reels */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Vídeo Reels ({videoReels.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {videoReels.map((reel) => (
                  <div key={reel.id} className="bg-black rounded-xl p-4 border border-gray-800">
                    <div className="relative mb-3">
                      <img
                        src={reel.thumbnail_url}
                        alt={reel.title}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg">
                        <Video className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <h4 className="font-semibold mb-1">{reel.title}</h4>
                    {reel.description && (
                      <p className="text-sm text-gray-400 mb-3">{reel.description}</p>
                    )}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingVideoReel(reel)}
                        className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-1 text-sm"
                      >
                        <Edit className="w-4 h-4" />
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteVideoReel(reel.id)}
                        className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-1 text-sm"
                      >
                        <Trash className="w-4 h-4" />
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Adicionar Produto */}
          <div className="bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-800">
            <h2 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Adicionar Novo Produto
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nome do Produto</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  placeholder="Ex: Camisa Oversized Preta"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Preço (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                  placeholder="89.90"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Categoria</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value as any})}
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                >
                  <option value="camisas">🧢 Camisas Oversized</option>
                  <option value="polos">👕 Polos Peruanas</option>
                  <option value="bermudas">🩳 Bermudas Tactel</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Estoque</label>
                <input
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({...newProduct, stock: parseInt(e.target.value)})}
                  placeholder="10"
                  className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">URL da Imagem</label>
              <input
                type="url"
                value={newProduct.image_url}
                onChange={(e) => setNewProduct({...newProduct, image_url: e.target.value})}
                placeholder="https://exemplo.com/imagem.jpg"
                className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
              />
            </div>
            <button
              onClick={handleAddProduct}
              className="mt-4 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Adicionar Produto
            </button>
          </div>

          {/* Lista de Produtos */}
          <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
            <h2 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
              <Circle className="w-5 h-5" />
              Produtos Cadastrados ({products.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-black rounded-xl p-4 border border-gray-800">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-semibold mb-2">{product.name}</h3>
                  <p className="text-red-400 font-bold mb-2">R$ {product.price.toFixed(2)}</p>
                  <p className="text-sm text-gray-400 mb-4">
                    Categoria: {product.category} • Estoque: {product.stock}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingProduct(product)}
                      className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <Trash className="w-4 h-4" />
                      Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal de Edição de Produto */}
        {editingProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md border border-gray-800">
              <h3 className="text-xl font-bold text-red-400 mb-4">Editar Produto</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome</label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preço</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({...editingProduct, price: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Estoque</label>
                  <input
                    type="number"
                    value={editingProduct.stock || 0}
                    onChange={(e) => setEditingProduct({...editingProduct, stock: parseInt(e.target.value)})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => handleEditProduct(editingProduct)}
                  className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  Salvar
                </button>
                <button
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Edição de Item do Carrossel */}
        {editingCarouselItem && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md border border-gray-800">
              <h3 className="text-xl font-bold text-purple-400 mb-4">Editar Item do Carrossel</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome/Título</label>
                  <input
                    type="text"
                    value={editingCarouselItem.name}
                    onChange={(e) => setEditingCarouselItem({...editingCarouselItem, name: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preço (Opcional)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={editingCarouselItem.price || 0}
                    onChange={(e) => setEditingCarouselItem({...editingCarouselItem, price: parseFloat(e.target.value) || 0})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Descrição</label>
                  <input
                    type="text"
                    value={editingCarouselItem.description || ''}
                    onChange={(e) => setEditingCarouselItem({...editingCarouselItem, description: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL da Imagem</label>
                  <input
                    type="url"
                    value={editingCarouselItem.image_url}
                    onChange={(e) => setEditingCarouselItem({...editingCarouselItem, image_url: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-purple-400 focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => handleEditCarouselItem(editingCarouselItem)}
                  className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                >
                  Salvar
                </button>
                <button
                  onClick={() => setEditingCarouselItem(null)}
                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Edição de Vídeo Reel */}
        {editingVideoReel && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md border border-gray-800">
              <h3 className="text-xl font-bold text-orange-400 mb-4">Editar Vídeo Reel</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Título do Vídeo</label>
                  <input
                    type="text"
                    value={editingVideoReel.title}
                    onChange={(e) => setEditingVideoReel({...editingVideoReel, title: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-orange-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Descrição</label>
                  <input
                    type="text"
                    value={editingVideoReel.description || ''}
                    onChange={(e) => setEditingVideoReel({...editingVideoReel, description: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-orange-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL do Vídeo</label>
                  <input
                    type="url"
                    value={editingVideoReel.video_url}
                    onChange={(e) => setEditingVideoReel({...editingVideoReel, video_url: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-orange-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL da Thumbnail</label>
                  <input
                    type="url"
                    value={editingVideoReel.thumbnail_url}
                    onChange={(e) => setEditingVideoReel({...editingVideoReel, thumbnail_url: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-orange-400 focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => handleEditVideoReel(editingVideoReel)}
                  className="flex-1 bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
                >
                  Salvar
                </button>
                <button
                  onClick={() => setEditingVideoReel(null)}
                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Edição de VSL */}
        {editingVSLVideo && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-2xl p-6 w-full max-w-md border border-gray-800">
              <h3 className="text-xl font-bold text-red-400 mb-4">Editar VSL</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Título do Vídeo</label>
                  <input
                    type="text"
                    value={editingVSLVideo.title}
                    onChange={(e) => setEditingVSLVideo({...editingVSLVideo, title: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Descrição</label>
                  <input
                    type="text"
                    value={editingVSLVideo.description || ''}
                    onChange={(e) => setEditingVSLVideo({...editingVSLVideo, description: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">URL do Vídeo</label>
                  <input
                    type="url"
                    value={editingVSLVideo.video_url}
                    onChange={(e) => setEditingVSLVideo({...editingVSLVideo, video_url: e.target.value})}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg focus:border-red-400 focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => handleEditVSLVideo(editingVSLVideo)}
                  className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  Salvar
                </button>
                <button
                  onClick={() => setEditingVSLVideo(null)}
                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // VISUALIZAÇÃO DE CATEGORIA
  if (currentView === 'category' && selectedCategory) {
    const categoryProducts = products.filter(p => p.category === selectedCategory)
    const categoryInfo = categories.find(c => c.id === selectedCategory)

    return (
      <div className="min-h-screen bg-black text-white font-inter">
        {/* Header */}
        <div className="bg-gradient-to-r from-black to-gray-900 border-b border-[#D4AF37]">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setCurrentView('store')}
                  className="text-[#D4AF37] hover:text-white transition-colors"
                >
                  ← Voltar
                </button>
                <h1 className="text-2xl font-bold text-[#D4AF37]">
                  {categoryInfo?.icon} {categoryInfo?.name}
                </h1>
              </div>
              <button
                onClick={handleAdminAccess}
                className="text-gray-400 hover:text-red-400 transition-colors"
                title="Painel Admin"
              >
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Produtos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryProducts.map((product) => (
              <div key={product.id} className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-[#D4AF37] transition-all duration-300 hover:scale-105">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-2xl font-bold text-[#D4AF37] mb-4">
                    R$ {product.price.toFixed(2)}
                  </p>
                  {product.stock && product.stock <= 5 && (
                    <p className="text-red-400 text-sm mb-4">
                      Apenas {product.stock} unidades restantes!
                    </p>
                  )}
                  
                  {getCartItemCount(product.id) > 0 ? (
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="text-lg font-semibold">
                        {getCartItemCount(product.id)}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-[#D4AF37] text-black p-2 rounded-lg hover:bg-yellow-500 transition-colors"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-[#D4AF37] text-black py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
                    >
                      Adicionar à Seleção
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Carrinho Fixo */}
          {cart.length > 0 && (
            <div className="fixed bottom-6 right-6 bg-[#D4AF37] text-black p-4 rounded-2xl shadow-2xl">
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-semibold">{cart.length} itens selecionados</p>
                  <p className="text-sm">
                    Total: R$ {cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
                  </p>
                </div>
                <a
                  href={generateWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Finalizar no WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  // PAINEL DO CLIENTE (LOJA)
  return (
    <div className="min-h-screen bg-black text-white font-inter">
      {/* Header */}
      <div className="bg-gradient-to-r from-black to-gray-900 border-b border-[#D4AF37]">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#D4AF37] mb-2">
                {storeConfig.store_name}
              </h1>
              <p className="text-gray-400 text-lg">
                Moda urbana com estilo e qualidade
              </p>
            </div>
            <button
              onClick={handleAdminAccess}
              className="text-gray-400 hover:text-red-400 transition-colors"
              title="Painel Administrativo"
            >
              <Settings className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>

      {/* VSL Section - Video Sales Letter */}
      {vslVideos.length > 0 && (
        <div className="bg-gradient-to-b from-gray-900 to-black py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h3 className="text-2xl font-bold text-center mb-12">
              <span className="text-[#D4AF37]">{vslTitle}</span>
            </h3>
            
            {/* Container da VSL - Sem bordas, tipo infinita */}
            <div className="relative w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {vslVideos.map((vsl) => (
                  <div key={vsl.id} className="relative group">
                    {/* Vídeo sem bordas, ocupando toda a área */}
                    <div className="relative w-full aspect-video overflow-hidden">
                      <iframe
                        src={vsl.video_url}
                        title={vsl.title}
                        className="absolute inset-0 w-full h-full object-cover"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{
                          pointerEvents: 'none', // Impede interação do usuário
                          border: 'none',
                          outline: 'none'
                        }}
                      />
                      {/* Overlay invisível para bloquear cliques */}
                      <div className="absolute inset-0 bg-transparent z-10"></div>
                    </div>
                    
                    {/* Informações do vídeo (opcional) */}
                    {vsl.description && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <p className="text-white text-sm font-medium">{vsl.description}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-gray-900 to-black py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Descubra Seu <span className="text-[#D4AF37]">Estilo</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Peças exclusivas para quem busca qualidade e design moderno. 
            Escolha sua categoria e monte seu look perfeito.
          </p>
        </div>
      </div>

      {/* Destaques */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-12">
            Produtos em <span className="text-[#D4AF37]">Destaque</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className="bg-black rounded-2xl overflow-hidden border border-gray-800 hover:border-[#D4AF37] transition-all duration-300 hover:scale-105">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold mb-2">{product.name}</h4>
                  <p className="text-[#D4AF37] font-bold">
                    R$ {product.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CARROSSEL ANIMADO */}
      {carouselItems.length > 0 && (
        <div className="bg-black py-16 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 mb-8">
            <h3 className="text-2xl font-bold text-center">
              <span className="text-[#D4AF37]">{carouselTitle}</span>
            </h3>
          </div>
          
          {/* Container do Carrossel */}
          <div className="relative">
            <div className="flex animate-scroll-left">
              {/* Duplicamos os itens para criar loop infinito */}
              {[...carouselItems, ...carouselItems].map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex-shrink-0 w-80 mx-4 bg-gradient-to-br from-gray-900 to-black rounded-2xl overflow-hidden border border-[#D4AF37] hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-[#D4AF37] mb-2">{item.name}</h4>
                    {item.description && (
                      <p className="text-gray-300 mb-3">{item.description}</p>
                    )}
                    {item.price && item.price > 0 && (
                      <p className="text-2xl font-bold text-white">
                        R$ {item.price.toFixed(2)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VÍDEO REELS ANIMADO (DIREITA) */}
      {videoReels.length > 0 && (
        <div className="bg-gray-900 py-16 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 mb-8">
            <h3 className="text-2xl font-bold text-center">
              <span className="text-[#D4AF37]">{reelsTitle}</span>
            </h3>
          </div>
          
          {/* Container dos Vídeo Reels */}
          <div className="relative">
            <div className="flex animate-scroll-right">
              {/* Duplicamos os itens para criar loop infinito */}
              {[...videoReels, ...videoReels].map((reel, index) => (
                <div
                  key={`${reel.id}-${index}`}
                  className="flex-shrink-0 w-80 mx-4 bg-gradient-to-br from-black to-gray-900 rounded-2xl overflow-hidden border border-orange-500 hover:scale-105 transition-transform duration-300 group cursor-pointer"
                  onClick={() => window.open(reel.video_url, '_blank')}
                >
                  <div className="relative">
                    <img
                      src={reel.thumbnail_url}
                      alt={reel.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center group-hover:bg-opacity-60 transition-all duration-300">
                      <div className="bg-orange-500 rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
                        <Video className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-orange-400 mb-2">{reel.title}</h4>
                    {reel.description && (
                      <p className="text-gray-300 text-sm">{reel.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Categorias */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-2xl font-bold text-center mb-12">
          Nossas <span className="text-[#D4AF37]">Categorias</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id as any)
                setCurrentView('category')
              }}
              className="bg-gray-900 rounded-2xl p-8 border border-gray-800 hover:border-[#D4AF37] transition-all duration-300 hover:scale-105 group"
            >
              <div className="text-6xl mb-4">{category.icon}</div>
              <h4 className="text-2xl font-bold mb-2 group-hover:text-[#D4AF37] transition-colors">
                {category.name}
              </h4>
              <p className="text-gray-400 mb-4">
                {category.count} produtos disponíveis
              </p>
              <div className="bg-[#D4AF37] text-black px-6 py-3 rounded-lg font-semibold group-hover:bg-yellow-500 transition-colors">
                Ver Produtos
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black border-t border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 {storeConfig.store_name}. Todos os direitos reservados.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Powered by StyleShop Platform
          </p>
        </div>
      </div>

      {/* Carrinho Flutuante */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6 bg-[#D4AF37] text-black p-4 rounded-2xl shadow-2xl z-50">
          <div className="flex items-center gap-4">
            <div>
              <p className="font-semibold">{cart.length} itens selecionados</p>
              <p className="text-sm">
                Total: R$ {cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
              </p>
            </div>
            <a
              href={generateWhatsAppMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* CSS para animações dos carrosseis */}
      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        
        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
        }
        
        .animate-scroll-right {
          animation: scroll-right 30s linear infinite;
        }
        
        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}