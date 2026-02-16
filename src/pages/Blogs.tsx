import { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight, Plus, Edit2, Trash2, X, Save, Lock } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import WhatsAppFloat from '../components/layout/WhatsAppFloat';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
}

const Blogs = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showReadDialog, setShowReadDialog] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [newPost, setNewPost] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: '',
    image: 'vanilla-beans-premium.jpg',
  });

  // Load posts from localStorage on mount
  useEffect(() => {
    const savedPosts = localStorage.getItem('vanillaBlogPosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // Default posts
      const defaultPosts: BlogPost[] = [
        {
          id: 1,
          title: 'The Journey of Indonesian Vanilla: From Farm to Global Markets',
          excerpt: 'Discover how Indonesian vanilla beans travel from local farms to kitchens and businesses worldwide.',
          content: `Indonesian vanilla has long been prized for its unique flavor profile, characterized by creamy, sweet notes with subtle smoky undertones. The journey begins in the lush, tropical regions of Indonesia where vanilla orchids are carefully cultivated.

Our partner farmers have perfected the art of vanilla cultivation over generations. The process begins with hand-pollination of each vanilla flower, a delicate task that must be performed at precisely the right time. After pollination, the vanilla pods take approximately 9 months to mature.

Once harvested, the beans undergo a meticulous curing process that can take up to 6 months. This involves sweating, drying, and conditioning the beans to develop their characteristic aroma and flavor. The result is the world-renowned Indonesian vanilla that chefs and food manufacturers seek.

At Vanilla Nusantara Export, we work directly with these farmers, ensuring fair prices and sustainable practices while bringing this exceptional product to global markets.`,
          author: 'Ahmad Santoso',
          date: '2025-01-15',
          image: 'about-farm.jpg',
          category: 'Industry Insights',
        },
        {
          id: 2,
          title: 'How to Store Vanilla Beans for Maximum Freshness',
          excerpt: 'Learn the best practices for storing vanilla beans to preserve their aroma and flavor for years.',
          content: `Proper storage is essential to maintain the quality and longevity of your vanilla beans. Here are our expert recommendations:

1. Keep them cool and dark: Store vanilla beans in a cool, dark place away from direct sunlight and heat sources. A pantry or cupboard is ideal.

2. Use airtight containers: Vacuum-sealed bags or airtight glass containers work best. Avoid plastic bags that can trap moisture.

3. Maintain proper humidity: Vanilla beans should have some air circulation to prevent mold. Don't seal them too tightly.

4. Check periodically: Inspect your beans every few months for any signs of mold or dryness.

5. Never refrigerate: Refrigeration can cause condensation and mold growth.

When stored properly, high-quality vanilla beans can last for 2-3 years while maintaining their exceptional flavor and aroma.`,
          author: 'Dewi Kusuma',
          date: '2025-01-10',
          image: 'vanilla-beans-premium.jpg',
          category: 'Tips & Guides',
        },
        {
          id: 3,
          title: 'Understanding Vanilla Grades: A Buyer\'s Guide',
          excerpt: 'Learn the differences between Grade A and Grade B vanilla classifications.',
          content: `When purchasing vanilla beans, understanding the grading system is crucial for making the right choice for your needs.

Grade A (Gourmet/Premium):
- Length: 15cm and above
- Appearance: Perfect, blemish-free
- Moisture: 30-35%
- Best for: Cooking, baking, premium extract
- Characteristics: Highest vanillin content, pliable, oily surface

Grade B (Extract Grade):
- Length: 14-18cm
- Appearance: May have slight imperfections
- Moisture: 20-25%
- Best for: Making vanilla extract
- Characteristics: Good flavor, more economical

At Vanilla Nusantara Export, we specialize in both Grade A and Grade B beans, ensuring our customers receive only the best quality products with complete documentation.`,
          author: 'Rini Wijaya',
          date: '2025-01-05',
          image: 'vanilla-beans-premium.jpg',
          category: 'Education',
        },
      ];
      setPosts(defaultPosts);
      localStorage.setItem('vanillaBlogPosts', JSON.stringify(defaultPosts));
    }
  }, []);

  // Save posts to localStorage whenever they change
  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem('vanillaBlogPosts', JSON.stringify(posts));
    }
  }, [posts]);

  const handleLogin = () => {
    if (loginPassword === 'admin123') {
      setIsAdmin(true);
      setShowLoginDialog(false);
      setLoginPassword('');
      setLoginError('');
    } else {
      setLoginError('Invalid password');
    }
  };

  const handleAddPost = () => {
    if (!newPost.title || !newPost.excerpt || !newPost.content) {
      return;
    }

    const post: BlogPost = {
      id: Date.now(),
      title: newPost.title,
      excerpt: newPost.excerpt,
      content: newPost.content,
      author: newPost.author || 'Admin',
      date: new Date().toISOString().split('T')[0],
      image: newPost.image,
      category: newPost.category || 'General',
    };

    setPosts([post, ...posts]);
    setNewPost({
      title: '',
      excerpt: '',
      content: '',
      author: '',
      category: '',
      image: 'vanilla-beans-premium.jpg',
    });
    setShowAddDialog(false);
  };

  const handleEditPost = () => {
    if (!selectedPost) return;

    setPosts(posts.map(p => p.id === selectedPost.id ? selectedPost : p));
    setShowEditDialog(false);
    setSelectedPost(null);
  };

  const handleDeletePost = (id: number) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(p => p.id !== id));
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
  };

  const openReadDialog = (post: BlogPost) => {
    setSelectedPost(post);
    setShowReadDialog(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage="blogs" />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img
            src="hero-blogs.jpg"
            alt="Blog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-vanilla-brown/85"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block text-vanilla-gold font-medium text-sm uppercase tracking-wider mb-4">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Insights & Stories
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
              Discover the world of vanilla through our articles, guides, and industry insights.
            </p>
            
            {/* Admin Login/Logout Button */}
            <div className="flex justify-center">
              {isAdmin ? (
                <div className="flex items-center space-x-4">
                  <span className="text-white/80 text-sm">Logged in as Admin</span>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="bg-white/10 text-white border-white/30 hover:bg-white/20"
                  >
                    <X size={16} className="mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => setShowLoginDialog(true)}
                  variant="outline"
                  className="bg-white/10 text-white border-white/30 hover:bg-white/20"
                >
                  <Lock size={16} className="mr-2" />
                  Admin Login
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Admin Controls */}
      {isAdmin && (
        <section className="py-6 bg-vanilla-cream border-b border-vanilla-gold/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <span className="text-vanilla-brown font-medium">Admin Panel</span>
              <Button
                onClick={() => setShowAddDialog(true)}
                className="bg-vanilla-brown hover:bg-vanilla-light text-white"
              >
                <Plus size={18} className="mr-2" />
                Add New Blog
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600">No blog posts yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="vanilla-card overflow-hidden group hover-lift"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-vanilla-brown text-white text-xs font-medium px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    {isAdmin && (
                      <div className="absolute top-4 right-4 flex space-x-2">
                        <button
                          onClick={() => {
                            setSelectedPost(post);
                            setShowEditDialog(true);
                          }}
                          className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-vanilla-cream transition-colors"
                        >
                          <Edit2 size={14} className="text-vanilla-brown" />
                        </button>
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={14} className="text-red-500" />
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        {post.date}
                      </span>
                      <span className="flex items-center">
                        <User size={14} className="mr-1" />
                        {post.author}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <button
                      onClick={() => openReadDialog(post)}
                      className="inline-flex items-center space-x-1 text-vanilla-brown hover:text-vanilla-light font-medium text-sm transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Login Dialog */}
      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Lock size={20} className="mr-2 text-vanilla-brown" />
              Admin Login
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Password
              </label>
              <Input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
              {loginError && (
                <p className="text-red-500 text-sm mt-1">{loginError}</p>
              )}
            </div>
            <div className="flex space-x-3">
              <Button
                onClick={handleLogin}
                className="flex-1 bg-vanilla-brown hover:bg-vanilla-light text-white"
              >
                Login
              </Button>
              <Button
                onClick={() => {
                  setShowLoginDialog(false);
                  setLoginPassword('');
                  setLoginError('');
                }}
                variant="outline"
              >
                Cancel
              </Button>
            </div>
            <p className="text-xs text-gray-500 text-center">
              Default password: admin123
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Blog Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Blog Post</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Title *</label>
              <Input
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                placeholder="Blog post title"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Category</label>
              <Input
                value={newPost.category}
                onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                placeholder="e.g., Industry Insights"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Author</label>
              <Input
                value={newPost.author}
                onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
                placeholder="Author name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Excerpt *</label>
              <Textarea
                value={newPost.excerpt}
                onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                placeholder="Short description of the blog post"
                rows={3}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Content *</label>
              <Textarea
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                placeholder="Full blog post content"
                rows={10}
              />
            </div>
            <div className="flex space-x-3 pt-4">
              <Button
                onClick={handleAddPost}
                className="flex-1 bg-vanilla-brown hover:bg-vanilla-light text-white"
              >
                <Save size={18} className="mr-2" />
                Publish Post
              </Button>
              <Button
                onClick={() => setShowAddDialog(false)}
                variant="outline"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Blog Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Blog Post</DialogTitle>
          </DialogHeader>
          {selectedPost && (
            <div className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Title</label>
                <Input
                  value={selectedPost.title}
                  onChange={(e) => setSelectedPost({ ...selectedPost, title: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Category</label>
                <Input
                  value={selectedPost.category}
                  onChange={(e) => setSelectedPost({ ...selectedPost, category: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Author</label>
                <Input
                  value={selectedPost.author}
                  onChange={(e) => setSelectedPost({ ...selectedPost, author: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Excerpt</label>
                <Textarea
                  value={selectedPost.excerpt}
                  onChange={(e) => setSelectedPost({ ...selectedPost, excerpt: e.target.value })}
                  rows={3}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Content</label>
                <Textarea
                  value={selectedPost.content}
                  onChange={(e) => setSelectedPost({ ...selectedPost, content: e.target.value })}
                  rows={10}
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <Button
                  onClick={handleEditPost}
                  className="flex-1 bg-vanilla-brown hover:bg-vanilla-light text-white"
                >
                  <Save size={18} className="mr-2" />
                  Save Changes
                </Button>
                <Button
                  onClick={() => {
                    setShowEditDialog(false);
                    setSelectedPost(null);
                  }}
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Read Blog Dialog - Separate Page Style */}
      <Dialog open={showReadDialog} onOpenChange={setShowReadDialog}>
        <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedPost && (
            <>
              <DialogHeader>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                  <span className="bg-vanilla-brown text-white text-xs font-medium px-3 py-1 rounded-full">
                    {selectedPost.category}
                  </span>
                  <span className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {selectedPost.date}
                  </span>
                  <span className="flex items-center">
                    <User size={14} className="mr-1" />
                    {selectedPost.author}
                  </span>
                </div>
                <DialogTitle className="text-3xl font-bold text-gray-900 leading-tight">
                  {selectedPost.title}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-6">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-72 object-cover rounded-xl mb-8"
                />
                <div className="prose prose-vanilla max-w-none">
                  <p className="text-lg text-gray-600 italic mb-6 border-l-4 border-vanilla-gold pl-4">
                    {selectedPost.excerpt}
                  </p>
                  {selectedPost.content.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-gray-700 leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-vanilla-cream rounded-full flex items-center justify-center">
                      <User size={20} className="text-vanilla-brown" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{selectedPost.author}</p>
                      <p className="text-sm text-gray-500">Author</p>
                    </div>
                  </div>
                  <Button
                    onClick={() => setShowReadDialog(false)}
                    variant="outline"
                    className="border-vanilla-brown text-vanilla-brown hover:bg-vanilla-cream"
                  >
                    Close Article
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Blogs;
