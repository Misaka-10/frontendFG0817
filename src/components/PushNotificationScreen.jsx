import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { X, Star, MapPin, Navigation, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

export function PushNotificationScreen({ 
  store, 
  onClose, 
  onNavigate, 
  onViewDetails, 
  onDismiss 
}) {
  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 push-notification-modal"
      style={{ zIndex: 10000 }}
    >
      <Card 
        className="w-full max-w-sm mx-auto animate-in slide-in-from-bottom-4 relative"
        style={{ zIndex: 10001 }}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-yellow-500 text-white p-1 rounded-full">
                <Star className="w-4 h-4" />
              </div>
              <CardTitle className="text-lg">マッチした店舗が近くに！</CardTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Store Image */}
          <div className="relative">
            <ImageWithFallback
              src={store.image}
              alt={store.name}
              className="w-full h-32 object-cover rounded-lg"
            />
            <div className="absolute top-2 right-2">
              <Badge className="bg-green-500">
                {store.matchPercentage}% マッチ
              </Badge>
            </div>
          </div>

          {/* Store Info */}
          <div>
            <h3 className="font-medium mb-1">{store.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{store.description}</p>
            
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
              <MapPin className="w-4 h-4" />
              <span>{store.distance} - {store.address}</span>
            </div>

            <div className="flex flex-wrap gap-1">
              {store.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Notification Message */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              <Star className="w-4 h-4 inline mr-1" />
              あなたの好みに{store.matchPercentage}%マッチする店舗の近くを通りかかりました！
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <Button onClick={onNavigate} className="w-full">
              <Navigation className="w-4 h-4 mr-2" />
              ナビゲーション開始
            </Button>
            
            <div className="flex space-x-2">
              <Button variant="outline" onClick={onViewDetails} className="flex-1">
                詳細を見る
              </Button>
              <Button variant="outline" onClick={onDismiss} className="flex-1">
                <Heart className="w-4 h-4 mr-1" />
                後で見る
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}