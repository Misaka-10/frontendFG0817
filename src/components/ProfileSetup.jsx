import { useState } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Input } from './ui/input.jsx';
import { Label } from './ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select.jsx';
import { Checkbox } from './ui/checkbox.jsx';
import { ArrowLeft } from 'lucide-react';

export function ProfileSetup({ mode, onComplete, onBack }) {
  const [profile, setProfile] = useState({
    email: '',
    age: '',
    gender: '',
    nationality: '',
    travelStyle: []
  });

  const handleTravelStyleChange = (style, checked) => {
    if (checked) {
      setProfile(prev => ({
        ...prev,
        travelStyle: [...prev.travelStyle, style]
      }));
    } else {
      setProfile(prev => ({
        ...prev,
        travelStyle: prev.travelStyle.filter(s => s !== style)
      }));
    }
  };

  const handleSubmit = () => {
    onComplete(profile);
  };

  const isFormValid = () => {
    if (mode === 'guest') {
      return profile.age && profile.gender;
    }
    return profile.email && profile.age && profile.gender && profile.nationality;
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="ml-3 text-xl">プロファイル設定</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {mode === 'guest' ? 'ゲスト利用' : 'アカウント登録'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mode === 'account' && (
              <div>
                <Label htmlFor="email">メールアドレス</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="example@email.com"
                />
              </div>
            )}

            <div>
              <Label htmlFor="age">年齢層</Label>
              <Select value={profile.age} onValueChange={(value) => setProfile(prev => ({ ...prev, age: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="年齢層を選択" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="18-25">18-25歳</SelectItem>
                  <SelectItem value="26-35">26-35歳</SelectItem>
                  <SelectItem value="36-45">36-45歳</SelectItem>
                  <SelectItem value="46-55">46-55歳</SelectItem>
                  <SelectItem value="56+">56歳以上</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="gender">ジェンダー</Label>
              <Select value={profile.gender} onValueChange={(value) => setProfile(prev => ({ ...prev, gender: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="ジェンダーを選択" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">男性</SelectItem>
                  <SelectItem value="female">女性</SelectItem>
                  <SelectItem value="non-binary">ノンバイナリー</SelectItem>
                  <SelectItem value="prefer-not-to-say">回答しない</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {mode === 'account' && (
              <>
                <div>
                  <Label htmlFor="nationality">国籍</Label>
                  <Select value={profile.nationality} onValueChange={(value) => setProfile(prev => ({ ...prev, nationality: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="国籍を選択" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="US">アメリカ</SelectItem>
                      <SelectItem value="UK">イギリス</SelectItem>
                      <SelectItem value="CN">中国</SelectItem>
                      <SelectItem value="KR">韓国</SelectItem>
                      <SelectItem value="TH">タイ</SelectItem>
                      <SelectItem value="AU">オーストラリア</SelectItem>
                      <SelectItem value="FR">フランス</SelectItem>
                      <SelectItem value="DE">ドイツ</SelectItem>
                      <SelectItem value="other">その他</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>旅行スタイル（複数選択可）</Label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {[
                      '文化体験',
                      'グルメ',
                      'ショッピング',
                      'アドベンチャー',
                      'リラクゼーション',
                      'フォトジェニック'
                    ].map((style) => (
                      <div key={style} className="flex items-center space-x-2">
                        <Checkbox
                          id={style}
                          checked={profile.travelStyle.includes(style)}
                          onCheckedChange={(checked) => handleTravelStyleChange(style, checked)}
                        />
                        <Label htmlFor={style} className="text-sm">{style}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <Button 
              className="w-full mt-6" 
              onClick={handleSubmit}
              disabled={!isFormValid()}
            >
              次へ
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}