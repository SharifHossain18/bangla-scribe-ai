import numpy as np
import noisereduce as nr

class AudioProcessor:
    def __init__(self, sample_rate=16000):
        self.sample_rate = sample_rate

    def preprocess(self, raw_bytes: bytes):
        audio = np.frombuffer(raw_bytes, dtype=np.int16).astype(np.float32) / 32768.0
        reduced = nr.reduce_noise(y=audio, sr=self.sample_rate)
        max_amp = np.max(np.abs(reduced))
        if max_amp > 0:
            reduced = reduced * (0.9 / max_amp)
        processed = (reduced * 32767).astype(np.int16).tobytes()
        return True, processed
