from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.services.audio_processor import AudioProcessor
from app.services.whisper_service import WhisperService

router = APIRouter()
audio_processor = AudioProcessor()
whisper = WhisperService()

@router.websocket("/ws/stt/{meeting_id}")
async def stt_websocket(websocket: WebSocket, meeting_id: str):
    await websocket.accept()
    try:
        while True:
            chunk = await websocket.receive_bytes()
            is_speech, processed = audio_processor.preprocess(chunk)
            if not is_speech:
                await websocket.send_json({"type": "silence"})
                continue
            segments = whisper.transcribe_chunk(processed)
            for seg in segments:
                await websocket.send_json({
                    "type": "transcript",
                    "speaker": "Speaker 1",
                    "start": seg["start"],
                    "end": seg["end"],
                    "text": seg["text"],
                    "is_final": seg["is_final"]
                })
    except WebSocketDisconnect:
        print(f"Client disconnected from meeting {meeting_id}")
