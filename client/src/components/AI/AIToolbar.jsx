import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function AIToolbar({ content, onSummary }) {
  const [loading, setLoading] = useState(false);

  const summarize = async () => {
    setLoading(true);
    try {
      const res = await axios.post('/api/ai/summarize', { content });
      onSummary(res.data.summary);
      toast.success('Summary generated!');
    } catch (err) {
      toast.error('AI failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-2 p-2 border-t">
      <button onClick={summarize} disabled={loading} className="btn btn-primary text-sm">
        {loading ? '...' : 'AI Summary'}
      </button>
      <button className="btn btn-ghost text-sm">Smart Tags</button>
      <button className="btn btn-ghost text-sm">Mood</button>
    </div>
  );
}