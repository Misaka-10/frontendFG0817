import { useState } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Badge } from './ui/badge.jsx';
import { Switch } from './ui/switch.jsx';
import { Separator } from './ui/separator.jsx';
import { User, Settings, Bell, MapPin, Star, Gift, LogOut, Edit } from 'lucide-react';

export function AccountScreen({ userProfile, userMode, onEditProfile, onLogout }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  const mockStats = {
    storesVisited: 8,
    favoriteStores: 12,
    totalPurchases: 15,
    topCategory: '伝統工芸'
  };

  const mockVisitHistory = [
    {
      id: 1,
      name: '京都伝統工芸館',
      date: '2025-08-08',
      purchased: true,
      rating: 5
    },
    {
      id: 2,
      name: 'モダン雑貨店 TOKYO',
      date: '2025-08-07',
      purchased: true,
      rating: 4
    },
    {
      id: 3,
      name: '和菓子処 花月',
      date: '2025-08-06',
      purchased: false,
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-foreground text-primary p-3 rounded-full">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl">マイアカウント</h1>
              <Badge variant="secondary" className="mt-1">
                {userMode === 'guest' ? 'ゲスト利用' : 'アカウント登録済み'}
              </Badge>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onEditProfile}>
            <Edit className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* User Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Gift className="w-5 h-5 mr-2" />
              利用統計
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{mockStats.storesVisited}</div>
                <div className="text-sm text-muted-foreground">訪問店舗数</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{mockStats.favoriteStores}</div>
                <div className="text-sm text-muted-foreground">気になる店舗</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{mockStats.totalPurchases}</div>
                <div className="text-sm text-muted-foreground">購入回数</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-primary">{mockStats.topCategory}</div>
                <div className="text-sm text-muted-foreground">人気カテゴリ</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preference Summary */}
        {userProfile && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="w-5 h-5 mr-2" />
                好み象限
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">1位: 伝統文化象限</span>
                  <Badge>85%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">2位: モダン象限</span>
                  <Badge variant="secondary">72%</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">3位: 実用性象限</span>
                  <Badge variant="secondary">68%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              設定
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4" />
                <span className="text-sm">プッシュ通知</span>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">位置情報</span>
              </div>
              <Switch
                checked={locationEnabled}
                onCheckedChange={setLocationEnabled}
              />
            </div>
          </CardContent>
        </Card>

        {/* Recent Visit History */}
        <Card>
          <CardHeader>
            <CardTitle>最近の訪問履歴</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockVisitHistory.map((visit) => (
              <div key={visit.id} className="flex items-center justify-between py-2">
                <div>
                  <div className="text-sm font-medium">{visit.name}</div>
                  <div className="text-xs text-muted-foreground">{visit.date}</div>
                </div>
                <div className="flex items-center space-x-2">
                  {visit.purchased && (
                    <Badge variant="outline" className="text-xs">購入済み</Badge>
                  )}
                  <div className="flex items-center">
                    {[...Array(visit.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Profile Info */}
        {userMode === 'account' && userProfile && (
          <Card>
            <CardHeader>
              <CardTitle>プロファイル情報</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">年齢層:</span>
                <span>{userProfile.age}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ジェンダー:</span>
                <span>{userProfile.gender}</span>
              </div>
              {userProfile.nationality && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">国籍:</span>
                  <span>{userProfile.nationality}</span>
                </div>
              )}
              {userProfile.travelStyle && userProfile.travelStyle.length > 0 && (
                <div>
                  <span className="text-muted-foreground">旅行スタイル:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {userProfile.travelStyle.map((style) => (
                      <Badge key={style} variant="outline" className="text-xs">
                        {style}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Logout */}
        <Button variant="destructive" className="w-full" onClick={onLogout}>
          <LogOut className="w-4 h-4 mr-2" />
          {userMode === 'guest' ? 'セッション終了' : 'ログアウト'}
        </Button>
      </div>
    </div>
  );
}