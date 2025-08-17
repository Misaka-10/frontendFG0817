import { Button } from './ui/button.jsx';
import { Home, Heart, User } from 'lucide-react';

export function BottomNavigation({ currentTab, onTabChange }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50">
      <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
        <Button
          variant={currentTab === 'favorites' ? 'default' : 'ghost'}
          size="sm"
          className="flex flex-col items-center space-y-1 h-auto py-2 px-3"
          onClick={() => onTabChange('favorites')}
        >
          <Heart className="w-5 h-5" />
          <span className="text-xs">気になる</span>
        </Button>
        
        <Button
          variant={currentTab === 'home' ? 'default' : 'ghost'}
          size="sm"
          className="flex flex-col items-center space-y-1 h-auto py-2 px-3"
          onClick={() => onTabChange('home')}
        >
          <Home className="w-5 h-5" />
          <span className="text-xs">ホーム</span>
        </Button>
        
        <Button
          variant={currentTab === 'account' ? 'default' : 'ghost'}
          size="sm"
          className="flex flex-col items-center space-y-1 h-auto py-2 px-3"
          onClick={() => onTabChange('account')}
        >
          <User className="w-5 h-5" />
          <span className="text-xs">アカウント</span>
        </Button>
      </div>
    </div>
  );
}