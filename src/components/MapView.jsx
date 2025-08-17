import { useState, useEffect } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Switch } from './ui/switch.jsx';
import { Heart, MapPin, Navigation, Filter, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';
import { APIProvider, Map, Marker, InfoWindow } from '@vis.gl/react-google-maps';

const mockStores = [
  {
    id: 's1',
    name: '宮島工芸製作所',
    description: '宮島細工の老舗。杓子や木工品の製造販売。',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&h=300&fit=crop',
    tags: ['木工', '宮島細工', '贈答品'],
    matchPercentage: 95,
    distance: '0.2km',
    address: '広島県廿日市市宮島町魚之棚町617',
    hours: '要確認（季節変動あり）',
    website: 'https://www.miyajima-kougei.com/',
    position: { lat: 34.2988227, lng: 132.3233263 },
    city: '廿日市市',
    categories: ['木工', '宮島細工', '贈答品'],
    isMatched: true
  },
  {
    id: 's2',
    name: '杓子の家 宮郷',
    description: '宮島杓子の専門店。名入れ対応あり。',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    tags: ['木工', '宮島杓子', '贈答品'],
    matchPercentage: 87,
    distance: '0.5km',
    address: '広島県廿日市市宮島町488',
    hours: '10:00-16:30（水休・変動あり）',
    website: 'http://www.shakushi.jp/',
    position: { lat: 34.298107, lng: 132.321316 },
    city: '廿日市市',
    categories: ['木工', '宮島杓子', '贈答品'],
    isMatched: true
  },
  {
    id: 's3',
    name: '宮島伝統産業会館（みやじまん工房）',
    description: '宮島彫り・杓子作りなど体験と工芸品販売。',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
    tags: ['木工', '体験', '宮島彫り'],
    matchPercentage: 82,
    distance: '0.8km',
    address: '広島県廿日市市宮島町1165-9',
    hours: '8:30-17:00（体験9:00-16:30／月休）',
    website: 'https://miyajimazaiku.com/',
    position: { lat: 34.30205, lng: 132.323458 },
    city: '廿日市市',
    categories: ['木工', '体験', '宮島彫り', '贈答品'],
    isMatched: true
  }
];

export function MapView({ userProfile, onStoreSelect }) {
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [filter, setFilter] = useState('matched');
  const [selectedStore, setSelectedStore] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // 厳島神社の位置（ユーザーの現在位置）
  const itsukushimaShrine = { lat: 34.295889, lng: 132.319444 };

  useEffect(() => {
    // ユーザー位置を厳島神社に設定
    if (locationEnabled) {
      setUserLocation(itsukushimaShrine);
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
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY'}>
      <div className="relative h-screen bg-background overflow-hidden pb-16">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground p-4 z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span className="text-sm">位置情報ON</span>
              <span className="text-xs bg-green-500 px-2 py-1 rounded">厳島神社</span>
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

        {/* Google Maps */}
        <div className="absolute inset-0 pt-32 pb-80">
          <Map
            mapId="miyajima-stores"
            defaultCenter={itsukushimaShrine}
            defaultZoom={16}
            gestureHandling="greedy"
            disableDefaultUI={false}
            className="w-full h-full"
          >
            {/* User Location Marker */}
            {userLocation && (
              <Marker
                position={userLocation}
                title="あなたの現在位置（厳島神社）"
                icon={{
                  path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
                  fillColor: "#4285F4",
                  fillOpacity: 1,
                  strokeColor: "#ffffff",
                  strokeWeight: 2,
                  scale: 1.5,
                  anchor: { x: 12, y: 24 }
                }}
              />
            )}

            {/* Store Markers */}
            {filteredStores.map((store) => (
              <Marker
                key={store.id}
                position={store.position}
                title={store.name}
                onClick={() => setSelectedStore(store)}
                icon={{
                  path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
                  fillColor: store.isMatched ? "#FFC107" : "#FF5722",
                  fillOpacity: 1,
                  strokeColor: "#ffffff",
                  strokeWeight: 2,
                  scale: 1.2,
                  anchor: { x: 12, y: 24 }
                }}
              />
            ))}

            {/* Info Window for selected store */}
            {selectedStore && (
              <InfoWindow
                position={selectedStore.position}
                onCloseClick={() => setSelectedStore(null)}
              >
                <div className="p-2 max-w-xs">
                  <h3 className="font-medium text-sm mb-1">{selectedStore.name}</h3>
                  <p className="text-xs text-gray-600 mb-2">{selectedStore.description}</p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {selectedStore.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onStoreSelect(selectedStore)}
                      className="bg-blue-500 text-white text-xs px-3 py-1 rounded hover:bg-blue-600"
                    >
                      詳細
                    </button>
                    <button
                      onClick={() => handleNavigateToStore(selectedStore)}
                      className="bg-green-500 text-white text-xs px-3 py-1 rounded hover:bg-green-600"
                    >
                      案内
                    </button>
                  </div>
                </div>
              </InfoWindow>
            )}
          </Map>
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
            <h3 className="text-lg font-medium">宮島エリアの店舗</h3>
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
    </APIProvider>
  );
}