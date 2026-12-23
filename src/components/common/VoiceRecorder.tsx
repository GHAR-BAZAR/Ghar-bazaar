import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BusinessCategory } from '../../types';
import { getUI } from '../../utils/i18n';

interface Props {
  onTranscriptChange: (text: string) => void;
  value: string;
  placeholder?: string;
  speechLang?: string;
  category?: BusinessCategory;
}

export const VoiceRecorder: React.FC<Props> = ({
  onTranscriptChange,
  value,
  placeholder,
  speechLang = 'hi-IN',
  category = 'Home Kitchen'
}) => {
  const { userLanguage } = useApp();
  const ui = getUI(userLanguage);

  const [isRecording, setIsRecording] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [browserSupport, setBrowserSupport] = useState(true);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const simIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const valueRef = useRef(value);
  const committedBaseRef = useRef('');
  const interimRef = useRef('');
  const callbackRef = useRef(onTranscriptChange);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    callbackRef.current = onTranscriptChange;
  }, [onTranscriptChange]);

  const flushInterimToValue = () => {
    const pending = interimRef.current.trim();
    if (pending) {
      const base = valueRef.current.trim();
      const merged = base ? `${base} ${pending}` : pending;
      valueRef.current = merged;
      callbackRef.current(merged);
      interimRef.current = '';
      setInterimText('');
    }
  };

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = speechLang;

      recognition.onresult = (event: any) => {
        let finalizedChunk = '';
        let interimChunk = '';

        for (let i = 0; i < event.results.length; ++i) {
          const piece = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            finalizedChunk += piece + ' ';
          } else {
            interimChunk += piece + ' ';
          }
        }

        const cleanFinal = finalizedChunk.trim();
        const cleanInterim = interimChunk.trim();

        interimRef.current = cleanInterim;
        setInterimText(cleanInterim);

        if (cleanFinal) {
          const combined = [committedBaseRef.current, cleanFinal].filter(Boolean).join(' ').trim();
          valueRef.current = combined;
          callbackRef.current(combined);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition event:', event.error);
        flushInterimToValue();
        setIsRecording(false);
      };

      recognition.onend = () => {
        flushInterimToValue();
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    } else {
      setBrowserSupport(false);
    }

    return () => {
      if (simIntervalRef.current) {
        clearInterval(simIntervalRef.current);
      }
      flushInterimToValue();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [speechLang]);

  const demoVoiceNotes = [
    {
      id: 'home-kitchen',
      category: 'Home Kitchen' as BusinessCategory,
      title: ui.voice.presets.homeKitchenTitle,
      sampleText:
        'My name is Anjali Sharma from Indirapuram. I cook pure homemade Dal Makhani, Rajma Chawal thali for ₹180 and fresh desi ghee Tawa Phulkas for ₹60. Orders open daily from 11 AM to 9 PM.'
    },
    {
      id: 'street-food',
      category: 'Street Food' as BusinessCategory,
      title: ui.voice.presets.streetFoodTitle,
      sampleText:
        'We serve famous crispy kaju khasta Samosa for ₹40 per plate, Urad Dal Bedmi Puri for ₹80, and fresh ginger cardamom Kulhad Chai for ₹25 in Chandni Chowk.'
    },
    {
      id: 'shg-crafts',
      category: 'Handicrafts & Art' as BusinessCategory,
      title: ui.voice.presets.shgCraftsTitle,
      sampleText:
        'Our Sakhi women SHG collective crafts hand-block printed cotton tote bags for ₹350, hand-painted terracotta diyas for ₹240, and clay water matkas for ₹320 using natural dyes.'
    }
  ];

  const simulateDemoVoice = (id: string) => {
    const selected = demoVoiceNotes.find(d => d.id === id) || demoVoiceNotes[0];

    if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
    }

    setActivePreset(selected.id);
    setIsRecording(true);
    setInterimText('');
    interimRef.current = '';

    const fullText = selected.sampleText;
    let currentIdx = 0;
    callbackRef.current('');

    simIntervalRef.current = setInterval(() => {
      currentIdx += 12;
      if (currentIdx >= fullText.length) {
        valueRef.current = fullText;
        callbackRef.current(fullText);
        setIsRecording(false);
        if (simIntervalRef.current) clearInterval(simIntervalRef.current);
      } else {
        const slice = fullText.slice(0, currentIdx);
        valueRef.current = slice;
        callbackRef.current(slice);
      }
    }, 30);
  };

  const toggleRecording = () => {
    if (!browserSupport) {
      const catPreset =
        demoVoiceNotes.find(d => d.category === category)?.id ||
        (category === 'Traditional Clothing' ? 'shg-crafts' : 'home-kitchen');
      if (!isRecording) {
        simulateDemoVoice(catPreset);
      } else {
        if (simIntervalRef.current) clearInterval(simIntervalRef.current);
        setIsRecording(false);
      }
      return;
    }

    if (isRecording) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      flushInterimToValue();
      setIsRecording(false);
    } else {
      try {
        committedBaseRef.current = valueRef.current.trim();
        interimRef.current = '';
        setInterimText('');
        recognitionRef.current?.start();
        setIsRecording(true);
      } catch (err) {
        console.warn('Speech start error:', err);
        const catPreset = demoVoiceNotes.find(d => d.category === category)?.id || 'home-kitchen';
        simulateDemoVoice(catPreset);
      }
    }
  };

  const displayText = interimText
    ? [value.trim(), interimText].filter(Boolean).join(' ')
    : value;

  return (
    <div className="space-y-4">
      {/* Mic Record Centerpiece */}
      <div className="bg-sand-50 p-6 rounded-3xl border-2 border-forest-200 text-center relative overflow-hidden">
        {isRecording && (
          <div className="absolute inset-0 bg-forest-800/5 backdrop-blur-xs flex items-center justify-center pointer-events-none">
            <div className="flex items-center gap-1.5 h-12">
              <span className="w-1.5 bg-forest-700 rounded-full sound-wave-bar" />
              <span className="w-1.5 bg-forest-700 rounded-full sound-wave-bar" />
              <span className="w-1.5 bg-forest-700 rounded-full sound-wave-bar" />
              <span className="w-1.5 bg-forest-700 rounded-full sound-wave-bar" />
              <span className="w-1.5 bg-forest-700 rounded-full sound-wave-bar" />
            </div>
          </div>
        )}

        <div className="relative z-10 flex flex-col items-center">
          <button
            type="button"
            onClick={toggleRecording}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all transform active:scale-95 shadow-xl ${
              isRecording
                ? 'bg-red-600 text-white animate-pulse ring-8 ring-red-100'
                : 'bg-forest-800 hover:bg-forest-900 text-white hover:scale-105'
            }`}
          >
            {isRecording ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8 text-gold-300" />}
          </button>

          <p className="mt-4 font-bold text-sm text-forest-950">
            {isRecording ? ui.voice.listening : ui.voice.tapToRecord}
          </p>
          <p className="text-xs text-charcoal-500 max-w-sm mt-1">
            {ui.voice.speakHint}
          </p>
        </div>
      </div>

      {/* Preset Voice Note Simulators */}
      <div className="bg-white p-3.5 rounded-2xl border border-sand-200 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-charcoal-700">
          <span className="flex items-center gap-1.5 text-forest-900 font-bold">
            <Volume2 className="w-3.5 h-3.5 text-gold-500" />
            {ui.voice.quickTestTitle}
          </span>
          <span className="text-[10px] text-charcoal-400">{ui.voice.quickTestBadge}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {demoVoiceNotes.map(demo => (
            <button
              key={demo.id}
              type="button"
              onClick={() => simulateDemoVoice(demo.id)}
              className={`p-2.5 rounded-xl border text-left text-xs transition ${
                activePreset === demo.id
                  ? 'border-forest-600 bg-forest-50 font-bold text-forest-900 shadow-sm'
                  : 'border-sand-300 bg-sand-50/50 hover:bg-sand-100 text-charcoal-700'
              }`}
            >
              <div className="font-semibold truncate">{demo.title}</div>
              <div className="text-[10px] text-charcoal-400 mt-1 line-clamp-2">
                &ldquo;{demo.sampleText.slice(0, 60)}...&rdquo;
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Textarea & Live Saved Preview */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <label className="font-bold text-charcoal-800 flex items-center gap-2">
            <span>{ui.voice.transcriptLabel}</span>
            {value.trim().length > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-bold">
                <CheckCircle2 className="w-3 h-3" />
                <span>{ui.voice.savedInDraft}</span>
              </span>
            )}
          </label>
          {value && (
            <button
              type="button"
              onClick={() => {
                setActivePreset(null);
                interimRef.current = '';
                setInterimText('');
                committedBaseRef.current = '';
                onTranscriptChange('');
              }}
              className="text-xs text-charcoal-400 hover:text-red-600 flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> {ui.common.clear}
            </button>
          )}
        </div>
        <textarea
          rows={4}
          value={displayText}
          onChange={(e) => {
            interimRef.current = '';
            setInterimText('');
            committedBaseRef.current = e.target.value;
            onTranscriptChange(e.target.value);
          }}
          placeholder={placeholder || ui.voice.placeholder}
          className="w-full p-3.5 text-xs sm:text-sm bg-white rounded-2xl border border-sand-300 focus:outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-100 leading-relaxed text-charcoal-900"
        />
      </div>
    </div>
  );
};
