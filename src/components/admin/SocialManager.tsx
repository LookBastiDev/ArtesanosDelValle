import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Instagram, 
  Heart, 
  MessageCircle, 
  Share2,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Users,
  Eye,
  Filter,
  Search,
  Tag,
  Calendar
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SocialManager() {
  const [selectedFilter, setSelectedFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");

  const stats = [
    {
      name: "Posts del Mes",
      value: "124",
      change: "+15%",
      icon: Instagram,
      color: "text-pink-600"
    },
    {
      name: "Engagement Rate",
      value: "8.2%",
      change: "+2.1%",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      name: "Alcance Total",
      value: "45.2K",
      change: "+12%",
      icon: Eye,
      color: "text-blue-600"
    },
    {
      name: "Nuevos Seguidores",
      value: "1,234",
      change: "+8%",
      icon: Users,
      color: "text-amber-600"
    }
  ];

  const ugcPosts = [
    {
      id: 1,
      username: "@maria.artesana",
      userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      image: "https://images.unsplash.com/photo-1761124739063-8a1464438cdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY3JhZnRzJTIwaGFuZG1hZGV8ZW58MXx8fHwxNzYzNDg4MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Trabajando en mi nueva colección de jarrones 🏺 #HechoEnElValle #ArtesaniaChilena",
      hashtags: ["#HechoEnElValle", "#ArtesaniaChilena", "#Ceramica"],
      likes: 234,
      comments: 18,
      date: "2025-11-18",
      status: "pending",
      productTag: "Jarrón Artesanal Terracota",
      sentiment: "positive"
    },
    {
      id: 2,
      username: "@textiles.valle",
      userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      image: "https://images.unsplash.com/photo-1760727467662-5f0943d196a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3ZlbiUyMHRleHRpbGVzJTIwYXJ0aXNhbnxlbnwxfHx8fDE3NjM0ODgzODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Cada hilo cuenta una historia ✨ #HechoEnElValle #TextilesMapuche",
      hashtags: ["#HechoEnElValle", "#TextilesMapuche"],
      likes: 189,
      comments: 12,
      date: "2025-11-17",
      status: "approved",
      productTag: "Textil Mapuche Tradicional",
      sentiment: "positive"
    },
    {
      id: 3,
      username: "@caro.ceramica",
      userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
      image: "https://images.unsplash.com/photo-1762628437902-315a5efb810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwY3JhZnRzbWFuJTIwd29ya2luZ3xlbnwxfHx8fDE3NjM0ODgzODJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "El proceso es tan importante como el resultado 🙏 #HechoEnElValle #Artesania",
      hashtags: ["#HechoEnElValle", "#Artesania", "#ProcesoCreativo"],
      likes: 312,
      comments: 24,
      date: "2025-11-16",
      status: "approved",
      productTag: "Cuenco de Greda Natural",
      sentiment: "positive"
    },
    {
      id: 4,
      username: "@valleverde.taller",
      userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      image: "https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWNzJTIwcHJvZHVjdHN8ZW58MXx8fHwxNzYzNDg4MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Nueva colección disponible! 🎨 #HechoEnElValle #CompraLocal",
      hashtags: ["#HechoEnElValle", "#CompraLocal"],
      likes: 267,
      comments: 31,
      date: "2025-11-15",
      status: "approved",
      productTag: "Set de Platos Certificados",
      sentiment: "positive"
    },
    {
      id: 5,
      username: "@arte.tradicional",
      userAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
      image: "https://images.unsplash.com/photo-1761410403735-108d974d9a76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMGFydGlzYW4lMjBzdHVkaW98ZW58MXx8fHwxNzYzNDg4MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Detrás de cada pieza hay horas de dedicación ❤️ #HechoEnElValle",
      hashtags: ["#HechoEnElValle", "#Artesano"],
      likes: 198,
      comments: 15,
      date: "2025-11-18",
      status: "pending",
      productTag: null,
      sentiment: "positive"
    },
    {
      id: 6,
      username: "@chile.artesanal",
      userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      image: "https://images.unsplash.com/photo-1761124739063-8a1464438cdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY3JhZnRzJTIwaGFuZG1hZGV8ZW58MXx8fHwxNzYzNDg4MzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "Apoyemos el talento local! #HechoEnElValle #CompraChileno",
      hashtags: ["#HechoEnElValle", "#CompraChileno"],
      likes: 145,
      comments: 9,
      date: "2025-11-17",
      status: "rejected",
      productTag: null,
      sentiment: "neutral"
    }
  ];

  const filteredPosts = ugcPosts.filter(post => {
    if (selectedFilter === "all") return true;
    return post.status === selectedFilter;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-600"><CheckCircle className="w-3 h-3 mr-1" />Aprobado</Badge>;
      case "pending":
        return <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" />Pendiente</Badge>;
      case "rejected":
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Rechazado</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Instagram className="w-8 h-8 text-pink-600" />
            <h1 className="text-neutral-900">Social Commerce Manager</h1>
          </div>
          <p className="text-neutral-600">
            Gestiona el contenido generado por usuarios con el hashtag #HechoEnElValle
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                    <div className="flex items-center gap-1 text-green-600">
                      <TrendingUp className="w-4 h-4" />
                      <span>{stat.change}</span>
                    </div>
                  </div>
                  <div className="text-neutral-600 mb-1">{stat.name}</div>
                  <div className="text-neutral-900">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <Input 
                    placeholder="Buscar por usuario, hashtag o producto..." 
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={selectedFilter === "all" ? "default" : "outline"}
                  onClick={() => setSelectedFilter("all")}
                  className={selectedFilter === "all" ? "bg-amber-600 hover:bg-amber-700" : ""}
                >
                  Todos
                </Button>
                <Button 
                  variant={selectedFilter === "pending" ? "default" : "outline"}
                  onClick={() => setSelectedFilter("pending")}
                  className={selectedFilter === "pending" ? "bg-amber-600 hover:bg-amber-700" : ""}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  Pendientes
                </Button>
                <Button 
                  variant={selectedFilter === "approved" ? "default" : "outline"}
                  onClick={() => setSelectedFilter("approved")}
                  className={selectedFilter === "approved" ? "bg-amber-600 hover:bg-amber-700" : ""}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Aprobados
                </Button>
                <Button 
                  variant={selectedFilter === "rejected" ? "default" : "outline"}
                  onClick={() => setSelectedFilter("rejected")}
                  className={selectedFilter === "rejected" ? "bg-amber-600 hover:bg-amber-700" : ""}
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Rechazados
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* UGC Posts Grid */}
        <Tabs defaultValue="grid" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="grid">Vista de Cuadrícula</TabsTrigger>
            <TabsTrigger value="list">Vista de Lista</TabsTrigger>
          </TabsList>

          <TabsContent value="grid">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative aspect-square">
                    <ImageWithFallback
                      src={post.image}
                      alt={`Post by ${post.username}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      {getStatusBadge(post.status)}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-neutral-200 overflow-hidden">
                        <ImageWithFallback
                          src={post.userAvatar}
                          alt={post.username}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="text-neutral-900">{post.username}</div>
                        <div className="text-neutral-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </div>
                      </div>
                    </div>

                    <p className="text-neutral-700 mb-3 line-clamp-2">{post.caption}</p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.hashtags.map((tag, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {post.productTag && (
                      <div className="mb-3 p-2 bg-amber-50 rounded-lg border border-amber-200">
                        <div className="flex items-center gap-2 text-amber-800">
                          <Tag className="w-4 h-4" />
                          <span className="text-xs">{post.productTag}</span>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-4 mb-4 text-neutral-600">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Share2 className="w-4 h-4" />
                      </div>
                    </div>

                    {post.status === "pending" && (
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Aprobar
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 border-red-600 text-red-600 hover:bg-red-600 hover:text-white">
                          <XCircle className="w-4 h-4 mr-1" />
                          Rechazar
                        </Button>
                      </div>
                    )}

                    {post.status === "approved" && (
                      <div className="flex gap-2">
                        <Link to={`/product/${post.productTag}`} className="flex-1">
                          <Button size="sm" variant="outline" className="w-full">
                            Ver en Tienda
                          </Button>
                        </Link>
                        <Button size="sm" variant="outline" className="flex-1">
                          Compartir
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="list">
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {filteredPosts.map((post) => (
                    <div key={post.id} className="p-6 hover:bg-neutral-50 transition-colors">
                      <div className="flex gap-6">
                        <div className="w-32 h-32 rounded-lg overflow-hidden bg-neutral-100 flex-shrink-0">
                          <ImageWithFallback
                            src={post.image}
                            alt={`Post by ${post.username}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-neutral-200 overflow-hidden">
                                <ImageWithFallback
                                  src={post.userAvatar}
                                  alt={post.username}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <div className="text-neutral-900">{post.username}</div>
                                <div className="text-neutral-500 flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {post.date}
                                </div>
                              </div>
                            </div>
                            {getStatusBadge(post.status)}
                          </div>

                          <p className="text-neutral-700 mb-3">{post.caption}</p>

                          <div className="flex flex-wrap gap-2 mb-3">
                            {post.hashtags.map((tag, idx) => (
                              <Badge key={idx} variant="outline">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          {post.productTag && (
                            <div className="mb-3 p-2 bg-amber-50 rounded-lg border border-amber-200 inline-block">
                              <div className="flex items-center gap-2 text-amber-800">
                                <Tag className="w-4 h-4" />
                                <span>{post.productTag}</span>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-6 text-neutral-600">
                              <div className="flex items-center gap-1">
                                <Heart className="w-4 h-4" />
                                <span>{post.likes}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <MessageCircle className="w-4 h-4" />
                                <span>{post.comments}</span>
                              </div>
                            </div>

                            {post.status === "pending" && (
                              <div className="flex gap-2">
                                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Aprobar
                                </Button>
                                <Button size="sm" variant="outline" className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white">
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Rechazar
                                </Button>
                              </div>
                            )}

                            {post.status === "approved" && (
                              <div className="flex gap-2">
                                <Link to={`/product/${post.productTag}`}>
                                  <Button size="sm" variant="outline">Ver en Tienda</Button>
                                </Link>
                                <Button size="sm" variant="outline">Compartir</Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Analytics Card */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Análisis de Hashtag #HechoEnElValle</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-neutral-600 mb-2">Total Posts UGC</div>
                <div className="text-neutral-900 mb-1">124 posts este mes</div>
                <div className="text-green-600">+15% vs mes anterior</div>
              </div>
              <div>
                <div className="text-neutral-600 mb-2">Engagement Promedio</div>
                <div className="text-neutral-900 mb-1">8.2% por post</div>
                <div className="text-green-600">+2.1% vs mes anterior</div>
              </div>
              <div>
                <div className="text-neutral-600 mb-2">Conversión desde UGC</div>
                <div className="text-neutral-900 mb-1">5.4% de las ventas</div>
                <div className="text-green-600">+1.2% vs mes anterior</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
