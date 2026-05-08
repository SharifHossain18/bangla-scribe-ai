from faster_whisper import WhisperModel
from app.core.config import settings
import numpy as np
import torch

class WhisperService:
    def __init__(self):
        self._model = None
    
    def get_model(self):
        if self._model is None:
            device = "cuda" if torch.cuda.is_available() else "cpu"
            compute_type = "float16" if device == "cuda" else "int8"
            self._model = WhisperModel(
                settings.WHISPER_MODEL_SIZE,
                device=device,
                compute_type=compute_type
            )
        return self._model
    
    def transcribe_chunk(self, audio_bytes: bytes):
        audio = np.frombuffer(audio_bytes, dtype=np.int16).astype(np.float32) / 32768.0
        model = self.get_model()
        segments, _ = model.transcribe(
            audio,
            language="bn",
            beam_size=5,
            vad_filter=True,
            initial_prompt="বাংলা"
        )
        result = []
        for s in segments:
            result.append({
                "start": s.start,
                "end": s.end,
                "text": s.text.strip(),
                "is_final": True
            })
        return result

# Singleton instance - model won't load until get_model() is called
whisper_service = WhisperService()
