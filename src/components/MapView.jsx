import { useState, useEffect } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Switch } from './ui/switch.jsx';
import { Heart, MapPin, Navigation, Filter, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

const mockStores = [
  {
    id: 1,
    name: '京都伝統工芸館',
    description: '伝統的な京都の工芸品を取り扱う老舗店舗',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&h=300&fit=crop',
    tags: ['伝統工芸', '手作り', '京都'],
    matchPercentage: 95,
    distance: '0.2km',
    address: '京都市東山区清水1-294',
    hours: '9:00-18:00',
    position: { lat: 35.0, lng: 139.0 },
    isMatched: true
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
    hours: '10:00-20:00',
    position: { lat: 35.1, lng: 139.1 },
    isMatched: true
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
    hours: '8:00-17:00',
    position: { lat: 35.2, lng: 139.2 },
    isMatched: true
  },
  {
    id: 4,
    name: 'ファッション小物店',
    description: '日本のユニークなファッションアイテム',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
    tags: ['ファッション', 'アクセサリー'],
    matchPercentage: 0,
    distance: '1.2km',
    address: '東京都新宿区新宿3-15-17',
    hours: '11:00-21:00',
    position: { lat: 35.3, lng: 139.3 },
    isMatched: false
  },
  {
    id: 5,
    name: '陶器専門店 匠',
    description: '美濃焼、有田焼など各地の陶器を扱う専門店',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    tags: ['陶器', '伝統', '工芸'],
    matchPercentage: 91,
    distance: '0.3km',
    address: '京都市東山区八坂神社前',
    hours: '9:30-18:30',
    position: { lat: 35.05, lng: 139.05 },
    isMatched: true
  },
  {
    id: 6,
    name: '日本茶専門店 緑庵',
    description: '全国各地の厳選茶葉と茶器を取り扱う',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    tags: ['お茶', '茶器', '伝統'],
    matchPercentage: 88,
    distance: '0.6km',
    address: '京都市中京区三条通',
    hours: '10:00-19:00',
    position: { lat: 35.15, lng: 139.15 },
    isMatched: true
  }
];

export function MapView({ userProfile, onStoreSelect }) {
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [filter, setFilter] = useState('matched');
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // Simulate getting user location
    if (locationEnabled) {
      setUserLocation({ lat: 35.0, lng: 139.0 });
    }
  }, [locationEnabled]);

  const filteredStores = filter === 'matched' 
    ? mockStores.filter(store => store.isMatched)
    : mockStores;

  const handleNavigateToStore = (store) => {
    // In a real app, this would open Google Maps
    window.open(`https://maps.google.com/?q=${encodeURIComponent(store.address)}`, '_blank');
  };

  return (
    <div className="relative h-screen bg-background overflow-hidden pb-16">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground p-4 z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <span className="text-sm">位置情報ON</span>
            <span className="text-xs bg-green-500 px-2 py-1 rounded">ゲスト利用</span>
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              checked={locationEnabled}
              onCheckedChange={setLocationEnabled}
            />
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="absolute top-16 left-0 right-0 p-4 bg-background/90 backdrop-blur-sm border-b z-20">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium">
            {filteredStores.length}件の店舗を表示
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              全て
            </Button>
            <Button
              variant={filter === 'matched' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('matched')}
            >
              マッチ
            </Button>
          </div>
        </div>
      </div>

      {/* Map View - Full Screen */}
      <div className="absolute inset-0 bg-gray-100 pt-32">
        {/* Simulated Map */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Map View</p>
            <p className="text-xs text-muted-foreground">({filteredStores.length} stores shown)</p>
          </div>
        </div>
        
        {/* Store Markers (simulated) */}
        {filteredStores.map((store, index) => (
          <div
            key={store.id}
            className="absolute cursor-pointer z-10"
            style={{
              left: `${20 + (index % 4) * 20}%`,
              top: `${30 + Math.floor(index / 4) * 15}%`
            }}
            onClick={() => onStoreSelect(store)}
          >
            <div className="bg-yellow-500 text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
              <Star className="w-4 h-4 fill-current" />
            </div>
          </div>
        ))}
      </div>

      {/* Store List Overlay */}
      <div className="absolute bottom-16 left-0 right-0 bg-white rounded-t-3xl shadow-2xl border-t z-30" style={{ height: 'calc(50vh - 4rem)' }}>
        <div className="h-full flex flex-col">
          {/* Handle Bar */}
          <div className="flex justify-center py-3 flex-shrink-0">
            <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
          </div>
          
          {/* List Header */}
          <div className="flex items-center justify-between px-4 pb-3 flex-shrink-0 border-b border-gray-100">
            <h3 className="text-lg font-medium">近くの店舗</h3>
            <Badge variant="secondary" className="text-xs">
              {filteredStores.length}件
            </Badge>
          </div>

          {/* Store List - Scrollable Area */}
          <div className="flex-1 overflow-y-auto px-4">
            <div className="space-y-3 py-4">
              {filteredStores.map((store) => (
                <Card 
                  key={store.id} 
                  className="cursor-pointer hover:shadow-md transition-shadow" 
                  onClick={() => onStoreSelect(store)}
                >
                  <CardContent className="p-3">
                    <div className="flex space-x-3">
                      <ImageWithFallback
                        src={store.image}
                        alt={store.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm truncate">{store.name}</h4>
                            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                              {store.description}
                            </p>
                          </div>
                          {store.isMatched && (
                            <div className="flex items-center space-x-1 ml-2 flex-shrink-0">
                              <Star className="w-3 h-3 text-yellow-500 fill-current" />
                              <Badge variant="secondary" className="text-xs">
                                {store.matchPercentage}%
                              </Badge>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mb-2">
                          {store.tags.slice(0, 2).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs px-1 py-0">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            <span>{store.distance}</span>
                          </div>
                          <div className="flex space-x-1">
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="h-7 px-2 text-xs"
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
                              className="h-7 px-2"
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                            >
                              <Heart className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Current Location Button */}
      <div className="absolute bottom-24 right-6 z-40">
        <Button size="icon" className="rounded-full shadow-lg">
          <MapPin className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}