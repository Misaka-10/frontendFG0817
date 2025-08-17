import { useState } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { Separator } from './ui/separator.jsx';
import { ArrowLeft, Heart, Navigation, Clock, MapPin, Star, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

const mockProducts = [
  {
    id: 1,
    name: '手作り陶器セット',
    price: '¥3,500',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop',
    description: '伝統的な技法で作られた美しい陶器セット'
  },
  {
    id: 2,
    name: '京都の伝統織物',
    price: '¥8,000',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop',
    description: '京都で受け継がれる伝統的な織物技術'
  },
  {
    id: 3,
    name: '木工芸品',
    price: '¥2,800',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=300&h=300&fit=crop',
    description: '職人手作りの精巧な木工芸品'
  }
];

const mockReviews = [
  {
    id: 1,
    user: 'Sarah M.',
    rating: 5,
    comment: 'Amazing traditional crafts! The staff was very helpful in explaining the cultural significance.',
    date: '2025-08-05',
    country: 'USA'
  },
  {
    id: 2,
    user: 'Chen Wei',
    rating: 4,
    comment: 'Beautiful items, slightly expensive but worth it for the quality.',
    date: '2025-08-03',
    country: 'China'
  },
  {
    id: 3,
    user: 'James K.',
    rating: 5,
    comment: 'Perfect souvenirs for my family back home. Very authentic.',
    date: '2025-08-01',
    country: 'UK'
  }
];

export function StoreDetail({ store, onBack }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [visitRecorded, setVisitRecorded] = useState(false);

  const handleNavigateToStore = () => {
    window.open(`https://maps.google.com/?q=${encodeURIComponent(store.address)}`, '_blank');
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
  };

  const handleVisitRecord = () => {
    setVisitRecorded(true);
    // In a real app, this would save the visit to the user's history
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b p-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex space-x-2">
            <Button variant="ghost" size="icon" onClick={handleFavorite}>
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
          </div>
        </div>
      </div>

      {/* Store Image */}
      <div className="relative">
        <ImageWithFallback
          src={store.image}
          alt={store.name}
          className="w-full h-48 object-cover"
        />
        {store.isMatched && (
          <div className="absolute top-4 right-4">
            <Badge className="bg-green-500">
              {store.matchPercentage}% マッチ
            </Badge>
          </div>
        )}
      </div>

      {/* Store Info */}
      <div className="p-4">
        <div className="mb-4">
          <h1 className="text-2xl mb-2">{store.name}</h1>
          <p className="text-muted-foreground mb-3">{store.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {store.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>{store.address}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span>{store.hours}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Button onClick={handleNavigateToStore} className="flex-1">
            <Navigation className="w-4 h-4 mr-2" />
            ここに行く
          </Button>
          <Button variant="outline" onClick={handleFavorite} className="flex-1">
            <Heart className={`w-4 h-4 mr-2 ${isFavorited ? 'fill-current' : ''}`} />
            気になる
          </Button>
        </div>

        {/* Visit Record */}
        {!visitRecorded ? (
          <Button 
            variant="secondary" 
            className="w-full mb-6"
            onClick={handleVisitRecord}
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            訪問を記録する
          </Button>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6 text-center">
            <p className="text-sm text-green-700">✓ 訪問が記録されました</p>
          </div>
        )}

        {/* Tabs */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">概要</TabsTrigger>
            <TabsTrigger value="products">商品</TabsTrigger>
            <TabsTrigger value="reviews">レビュー</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>店舗について</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">
                  {store.name}は、長年にわたって日本の伝統工芸品を取り扱ってきた老舗店舗です。
                  職人が手作りで制作した品質の高い商品を豊富に取り揃えており、
                  海外からのお客様にも大変人気をいただいております。
                </p>
                
                <Separator />
                
                <div>
                  <h4 className="mb-2">アクセス情報</h4>
                  <div className="text-sm space-y-1">
                    <p>• 最寄り駅: 清水五条駅より徒歩8分</p>
                    <p>• 駐車場: 近隣にコインパーキングあり</p>
                    <p>• バリアフリー: 車椅子対応</p>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="mb-2">決済方法</h4>
                  <div className="text-sm space-y-1">
                    <p>• 現金</p>
                    <p>• クレジットカード（VISA, Mastercard, JCB）</p>
                    <p>• 電子マネー（Suica, PayPay）</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="mt-4">
            <div className="grid grid-cols-1 gap-4">
              {mockProducts.map((product) => (
                <Card key={product.id}>
                  <CardContent className="p-4">
                    <div className="flex space-x-4">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{product.name}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-primary">{product.price}</span>
                          <Button size="sm" variant="outline">
                            詳細
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">4.7</span>
                </div>
                <span className="text-sm text-muted-foreground">({mockReviews.length} reviews)</span>
              </div>

              {mockReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-sm">{review.user}</span>
                        <Badge variant="outline" className="text-xs">{review.country}</Badge>
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm mb-2">{review.comment}</p>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}