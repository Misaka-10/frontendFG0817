import { Button } from './ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Heart, MapPin, Users } from 'lucide-react';

export function WelcomeScreen({ onModeSelect }) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-32 h-20 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              SouveniGo
            </div>
          </div>
          <p className="text-muted-foreground">あなたにぴったりのお土産を見つけよう</p>
        </div>

        {/* Features */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center space-x-3">
            <Heart className="w-5 h-5 text-red-500" />
            <span className="text-sm">AI powered preference analysis</span>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-blue-500" />
            <span className="text-sm">Location-based recommendations</span>
          </div>
          <div className="flex items-center space-x-3">
            <Users className="w-5 h-5 text-green-500" />
            <span className="text-sm">Personalized shopping experience</span>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="space-y-4">
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onModeSelect('guest')}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">ゲスト利用</CardTitle>
              <CardDescription>
                簡単な情報入力ですぐに利用開始
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                ゲストとして開始
              </Button>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onModeSelect('account')}>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">アカウント登録</CardTitle>
              <CardDescription>
                詳細なプロファイル設定でより精度の高いマッチング
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">
                アカウント作成
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}