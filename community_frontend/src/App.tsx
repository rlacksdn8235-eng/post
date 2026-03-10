import { useState, useEffect } from 'react';
import axios from 'axios';

interface PostResponse {
  postId: number;
  title: string;
  writer: string;
  createdAt: string;
}

interface PostDetailResponse {
  postId: number;
  title: string;
  content: string;
  writer: string;
  createdAt: string;
}

const API_BASE = 'http://localhost:8080/api/post';

function App() {
  const [posts, setPosts] = useState<PostResponse[]>([]);
  const [selectedPost, setSelectedPost] = useState<PostDetailResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // pagination state
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const pageSize = 5; // set low size for easier testing

  // form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [writer, setWriter] = useState('');

  // mode
  const [mode, setMode] = useState<'list' | 'create' | 'detail' | 'edit'>('list');

  useEffect(() => {
    if (mode === 'list') {
      fetchPosts(currentPage);
    }
  }, [mode, currentPage]);

  const fetchPosts = async (page: number) => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`${API_BASE}?page=${page}&size=${pageSize}`);
      setPosts(res.data.content || []);
      setTotalPages(res.data.totalPages || 0);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchPostDetail = async (id: number) => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`${API_BASE}/${id}`);
      setSelectedPost(res.data);
      setMode('detail');
    } catch (err: any) {
      setError(err.message);
      setMode('list');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(API_BASE, { title, content, writer });
      setTitle('');
      setContent('');
      setWriter('');
      setMode('list');
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPost) return;
    try {
      await axios.put(`${API_BASE}/${selectedPost.postId}`, { title, content });
      setMode('list');
      setSelectedPost(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) return;
    try {
      await axios.delete(`${API_BASE}/${id}`);
      setMode('list');
      setSelectedPost(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const startEdit = () => {
    if (selectedPost) {
      setTitle(selectedPost.title);
      setContent(selectedPost.content);
      setMode('edit');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#333' }}>Community Board Test</h1>
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>Error: {error}</div>}

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => setMode('list')} style={{ padding: '8px 16px', cursor: 'pointer' }}>Post List</button>
        <button onClick={() => {
          setMode('create');
          setTitle(''); setContent(''); setWriter('');
        }} style={{ padding: '8px 16px', cursor: 'pointer' }}>Create Post</button>
      </div>

      {loading && <div>Loading...</div>}

      {mode === 'list' && !loading && (
        <div>
          <h2>Posts</h2>
          {posts.length === 0 ? <p>No posts available.</p> : (
            <>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {posts.map(p => (
                  <li key={p.postId} style={{ marginBottom: '10px', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>
                    <div
                      style={{ fontSize: '18px', cursor: 'pointer', color: '#0066cc', fontWeight: 'bold' }}
                      onClick={() => fetchPostDetail(p.postId)}>
                      {p.title}
                    </div>
                    <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                      By {p.writer} &middot; {new Date(p.createdAt).toLocaleString()}
                    </div>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                <button
                  disabled={currentPage === 0}
                  onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                  style={{ padding: '8px 16px', cursor: currentPage === 0 ? 'not-allowed' : 'pointer' }}>
                  Previous
                </button>
                <span style={{ padding: '8px' }}>Page {currentPage + 1} of {Math.max(1, totalPages)}</span>
                <button
                  disabled={currentPage >= totalPages - 1 || totalPages === 0}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                  style={{ padding: '8px 16px', cursor: currentPage >= totalPages - 1 || totalPages === 0 ? 'not-allowed' : 'pointer' }}>
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {mode === 'create' && (
        <div>
          <h2>Create New Post</h2>
          <form onSubmit={handleCreate}>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Writer</label>
              <input value={writer} onChange={(e) => setWriter(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Content</label>
              <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} required style={{ width: '100%', padding: '8px' }} />
            </div>
            <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#0066cc', color: 'white', border: 'none', borderRadius: '4px' }}>Submit</button>
          </form>
        </div>
      )}

      {mode === 'edit' && selectedPost && (
        <div>
          <h2>Edit Post #{selectedPost.postId}</h2>
          <form onSubmit={handleUpdate}>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: '100%', padding: '8px' }} />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Content</label>
              <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} required style={{ width: '100%', padding: '8px' }} />
            </div>
            <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#0066cc', color: 'white', border: 'none', borderRadius: '4px' }}>Update</button>
            <button type="button" onClick={() => fetchPostDetail(selectedPost.postId)} style={{ padding: '10px 20px', cursor: 'pointer', marginLeft: '10px' }}>Cancel</button>
          </form>
        </div>
      )}

      {mode === 'detail' && selectedPost && !loading && (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
          <h2>{selectedPost.title}</h2>
          <p style={{ color: '#666', borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>
            <strong>Writer:</strong> {selectedPost.writer} &middot; <strong>Created At:</strong> {new Date(selectedPost.createdAt).toLocaleString()}
          </p>
          <div style={{ padding: '10px 0', minHeight: '100px', whiteSpace: 'pre-wrap' }}>
            {selectedPost.content}
          </div>
          <div style={{ marginTop: '20px', paddingTop: '10px', borderTop: '1px solid #ddd' }}>
            <button onClick={startEdit} style={{ padding: '8px 16px', cursor: 'pointer', marginRight: '10px' }}>Edit</button>
            <button onClick={() => handleDelete(selectedPost.postId)} style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>Delete</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
