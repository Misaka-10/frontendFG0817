import { useState } from 'react';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.jsx';
import { Textarea } from './ui/textarea.jsx';
import { ArrowLeft, Upload, Camera, Type, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.jsx';

const mockProducts = [
  { id: 1, name: '和菓子セット', image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop', category: 'traditional' },
  { id: 2, name: 'キャラクターグッズ', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop', category: 'modern' },
  { id: 3, name: '伝統工芸品', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop', category: 'craft' },
  { id: 4, name: 'お茶セット', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=300&fit=crop', category: 'beverage' },
  { id: 5, name: 'ファッション小物', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop', category: 'fashion' },
  { id: 6, name: 'お菓子詰め合わせ', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=300&fit=crop', category: 'snacks' }
];

export function PreferenceAnalysis({ userProfile, onComplete, onBack }) {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [textInput, setTextInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleProductSelect = (productId) => {
    if (selectedProducts.includes(productId)) {
      setSelectedProducts(prev => prev.filter(id => id !== productId));
    } else {
      setSelectedProducts(prev => [...prev, productId]);
    }
  };

  const handleImageUpload = (event) => {
    const files = event.target.files;
    if (files) {
      // In a real app, you would upload these to a server
      const urls = Array.from(files).map(file => URL.createObjectURL(file));
      setUploadedImages(prev => [...prev, ...urls]);
    }
  };

  const runAnalysis = () => {
    setAnalyzing(true);
    // Mock AI analysis
    setTimeout(() => {
      setAnalysisResult({
        preferences: [
          { quadrant: '伝統文化象限', percentage: 85 },
          { quadrant: 'モダン象限', percentage: 72 },
          { quadrant: '実用性象限', percentage: 68 }
        ]
      });
      setAnalyzing(false);
    }, 2000);
  };

  const handleContinue = () => {
    onComplete();
  };

  if (analysisResult) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center mb-6">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="ml-3 text-xl">解析結果</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-5 h-5 mr-2 text-red-500" />
                あなたの好み象限
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {analysisResult.preferences.map((pref, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>{index + 1}位: {pref.quadrant}</span>
                    <span className="font-bold">{pref.percentage}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${pref.percentage}%` }}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-4">
                  この結果に満足していますか？不満足の場合は再解析を行うことができます。
                </p>
                <div className="space-y-2">
                  <Button className="w-full" onClick={handleContinue}>
                    この結果で続行
                  </Button>
                  <Button variant="outline" className="w-full" onClick={() => setAnalysisResult(null)}>
                    再解析する
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="ml-3 text-xl">好み解析</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>好みを解析します</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="photo" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="photo" className="flex items-center">
                  <Camera className="w-4 h-4 mr-1" />
                  写真
                </TabsTrigger>
                <TabsTrigger value="product" className="flex items-center">
                  <Heart className="w-4 h-4 mr-1" />
                  商品
                </TabsTrigger>
                <TabsTrigger value="text" className="flex items-center">
                  <Type className="w-4 h-4 mr-1" />
                  テキスト
                </TabsTrigger>
              </TabsList>

              <TabsContent value="photo" className="space-y-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-4">
                    3-5枚の写真をアップロードしてAI解析
                  </p>
                  <div className="border-2 border-dashed border-muted rounded-lg p-6">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="photo-upload"
                    />
                    <label htmlFor="photo-upload" className="cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm">写真をアップロード</p>
                    </label>
                  </div>
                  {uploadedImages.length > 0 && (
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      {uploadedImages.map((url, index) => (
                        <ImageWithFallback
                          key={index}
                          src={url}
                          alt={`Uploaded ${index + 1}`}
                          className="w-full h-20 object-cover rounded"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="product" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  好みの商品を選択してください（複数選択可）
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {mockProducts.map((product) => (
                    <div
                      key={product.id}
                      className={`cursor-pointer border-2 rounded-lg p-2 transition-colors ${
                        selectedProducts.includes(product.id)
                          ? 'border-primary bg-primary/10'
                          : 'border-muted'
                      }`}
                      onClick={() => handleProductSelect(product.id)}
                    >
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-20 object-cover rounded mb-2"
                      />
                      <p className="text-xs text-center">{product.name}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="text" className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  好みや興味について自由に入力してください
                </p>
                <Textarea
                  placeholder="例：伝統的な日本文化に興味があります。和菓子やお茶が好きで、手作りの工芸品にも魅力を感じます..."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  className="min-h-32"
                />
              </TabsContent>
            </Tabs>

            <Button
              className="w-full mt-6"
              onClick={runAnalysis}
              disabled={analyzing || (uploadedImages.length === 0 && selectedProducts.length === 0 && !textInput.trim())}
            >
              {analyzing ? '解析中...' : '解析開始'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}