// /client/src/components/VoiceRecorder.jsx
import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';
import WaveSurfer from 'wavesurfer.js';
import API from '../utils/api';
import toast from 'react-hot-toast';

export default function VoiceRecorder({ onVoiceAdd }) {
  const [recording, setRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const mediaRecorder = useRef(null);
  const chunks = useRef([]);
  const waveSurfer = useRef(null);
  const waveformRef = useRef(null);

  useEffect(() => {
    if (audioBlob && waveformRef.current) {
      waveSurfer.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: 'violet',
        progressColor: 'purple',
        height: 32,
      });
      const url = URL.createObjectURL(audioBlob);
      waveSurfer.current.load(url);
      waveSurfer.current.setPlaybackRate(playbackSpeed);
    }
  }, [audioBlob, playbackSpeed]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      mediaRecorder.current.ondataavailable = (e) => chunks.current.push(e.data);
      mediaRecorder.current.onstop = async () => {
        const blob = new Blob(chunks.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        chunks.current = [];
        await uploadVoice(blob);
      };
      mediaRecorder.current.start();
      setRecording(true);
    } catch (err) {
      toast.error('Mic access denied');
    }
  };

  const uploadVoice = async (blob) => {
    const formData = new FormData();
    formData.append('file', blob, 'voice.webm');
    try {
      const res = await API.post('/uploads/voice', formData);
      onVoiceAdd(res.data.url);
      toast.success('Voice saved!');
    } catch (err) {
      toast.error('Upload failed');
    }
  };

  const stopRecording = () => {
    mediaRecorder.current?.stop();
    setRecording(false);
  };

  return (
    <div className="flex items-center gap-1">
      {audioBlob ? (
        <>
          <div ref={waveformRef} className="w-32 h-8" />
          <select value={playbackSpeed} onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}>
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>
          <button onClick={() => setAudioBlob(null)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
        </>
      ) : recording ? (
        <button onClick={stopRecording} className="text-red-600 animate-pulse"><Square className="w-5 h-5" /></button>
      ) : (
        <button onClick={startRecording} className="text-green-600"><Mic className="w-5 h-5" /></button>
      )}
    </div>
  );
}