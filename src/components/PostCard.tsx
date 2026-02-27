import { UserPost } from '@/types';
import { Heart, MessageCircle, Share2, Play, Star, BookOpen } from 'lucide-react';

interface PostCardProps {
  post: UserPost;
}

export function PostCard({ post }: PostCardProps) {
  const getTypeIcon = () => {
    switch (post.type) {
      case 'reel':
        return <Play className="w-3 h-3" />;
      case 'review':
        return <Star className="w-3 h-3" />;
      default:
        return <BookOpen className="w-3 h-3" />;
    }
  };

  const getTypeLabel = () => {
    switch (post.type) {
      case 'reel':
        return 'Reel';
      case 'review':
        return 'Review';
      default:
        return 'Post';
    }
  };

  return (
    <div className="card-travel animate-slide-up">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img
              src={post.userAvatar}
              alt={post.userName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="font-medium text-foreground">{post.userName}</p>
              <p className="text-sm text-muted-foreground">{post.createdAt}</p>
            </div>
          </div>
          <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
            post.type === 'review' 
              ? 'bg-accent/20 text-accent' 
              : post.type === 'reel' 
              ? 'bg-temple/20 text-temple' 
              : 'bg-primary/20 text-primary'
          }`}>
            {getTypeIcon()}
            {getTypeLabel()}
          </span>
        </div>

        <p className="text-sm text-muted-foreground mb-1">📍 {post.placeName}</p>
        <p className="text-foreground mb-4">{post.content}</p>
      </div>

      {post.image && (
        <div className="relative">
          <img
            src={post.image}
            alt="Post"
            className="w-full h-64 object-cover"
          />
          {post.type === 'reel' && (
            <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
              <div className="w-16 h-16 rounded-full bg-card/90 flex items-center justify-center">
                <Play className="w-8 h-8 text-primary ml-1" />
              </div>
            </div>
          )}
        </div>
      )}

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <Heart className="w-5 h-5" />
            <span className="text-sm font-medium">{post.likes}</span>
          </button>
          <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{post.comments}</span>
          </button>
          <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors ml-auto">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
