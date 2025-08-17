import { useState } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Heart, Navigation, Trash2, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

const mockFavoriteStores = [
  {
    id: 1,
    name: '京都伝統工芸館',
    description: '伝統的な京都の工芸品を取り扱う老舗店舗',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&h=300&fit=crop',
    tags: ['伝統工芸', '手作り', '京都'],
    matchPercentage: 95,
    distance: '0.2km',
    address: '京都市東山区清水1-294',
    addedDate: '2025-08-08'
  },
  {
    id: 2,
    name: 'モダン雑貨店 TOKYO',
    description: '現代的なデザインの日本雑貨とキャラクターグッズ',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    tags: ['モダン', 'キャラクター', '雑貨'],
    matchPercentage: 87,
    distance: '0.5km',
    address: '東京都渋谷区原宿1-19-8',
    addedDate: '2025-08-07'
  },
  {
    id: 3,
    name: '和菓子処 花月',
    description: '老舗和菓子店、季節の上生菓子が人気',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
    tags: ['和菓子', '伝統', '季節限定'],
    matchPercentage: 82,
    distance: '0.8km',
    address: '京都市中京区錦小路通室町東入',
    addedDate: '2025-08-06'
  }
];

export function FavoritesScreen({ onStoreSelect }) {
  const [favorites, setFavorites] = useState(mockFavoriteStores);

  const handleRemoveFavorite = (storeId) => {
    setFavorites(prev => prev.filter(store => store.id !== storeId));
  };

  const handleNavigateToStore = (store) => {
    window.open(`https://maps.google.com/?q=${encodeURIComponent(store.address)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <div className="flex items-center space-x-2">
          <Heart className="w-6 h-6" />
          <h1 className="text-xl">気になる店舗</h1>
        </div>
        <p className="text-sm text-primary-foreground/80 mt-1">
          {favorites.length}件の店舗
        </p>
      </div>

      {/* Favorites List */}
      <div className="p-4">
        {favorites.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg mb-2">気になる店舗がありません</h3>
            <p className="text-sm text-muted-foreground">
              店舗詳細画面で「気になる」ボタンを押すと、ここに表示されます
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {favorites.map((store) => (
              <Card key={store.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex space-x-4">
                    <ImageWithFallback
                      src={store.image}
                      alt={store.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-medium">{store.name}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{store.description}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <Badge variant="secondary" className="text-xs">
                            {store.matchPercentage}%
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {store.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">
                          <div>{store.distance}</div>
                          <div>登録日: {store.addedDate}</div>
                        </div>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleNavigateToStore(store);
                            }}
                          >
                            <Navigation className="w-3 h-3 mr-1" />
                            案内
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              onStoreSelect(store);
                            }}
                          >
                            詳細
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveFavorite(store.id);
                            }}
                          >
                            <Trash2 className="w-3 h-3 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}