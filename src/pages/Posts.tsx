import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { PostCard } from '@/components/PostCard';
import { useApp } from '@/context/AppContext';
import { UserPost } from '@/types';
import { Plus, Image, Video, Star, X } from 'lucide-react';
import { toast } from 'sonner';

export default function Posts() {
  const { posts, addPost } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [postType, setPostType] = useState<'post' | 'reel' | 'review'>('post');
  const [content, setContent] = useState('');
  const [placeName, setPlaceName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content || !placeName) {
      toast.error('Please fill in all fields');
      return;
    }

    const newPost: UserPost = {
      id: Date.now().toString(),
      userName: 'You',
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
      placeName,
      content,
      type: postType,
      likes: 0,
      comments: 0,
      createdAt: 'Just now',
    };

    addPost(newPost);
    setShowModal(false);
    setContent('');
    setPlaceName('');
    toast.success(`${postType.charAt(0).toUpperCase() + postType.slice(1)} created successfully!`);
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Community Posts"
        backTo="/home"
        rightContent={
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 gradient-primary text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Create</span>
          </button>
        }
      />

      <main className="content-container">
        <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </main>

      {/* Create Post Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4 animate-fade-in">
          <div className="bg-card rounded-2xl w-full max-w-md shadow-lg animate-scale-in">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-display font-semibold text-foreground">Create New</h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-secondary rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              {/* Type Selector */}
              <div className="flex gap-2">
                {[
                  { type: 'post', icon: Image, label: 'Post' },
                  { type: 'reel', icon: Video, label: 'Reel' },
                  { type: 'review', icon: Star, label: 'Review' },
                ].map((item) => (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => setPostType(item.type as 'post' | 'reel' | 'review')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium text-sm transition-all ${
                      postType === item.type
                        ? 'gradient-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
              </div>

              <div>
                <label className="label-travel">Place Name</label>
                <input
                  type="text"
                  value={placeName}
                  onChange={(e) => setPlaceName(e.target.value)}
                  placeholder="e.g., Goa, Varanasi"
                  className="input-travel"
                />
              </div>

              <div>
                <label className="label-travel">Your Experience</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Share your travel experience..."
                  rows={4}
                  className="input-travel resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 gradient-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-all"
              >
                Publish {postType.charAt(0).toUpperCase() + postType.slice(1)}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
