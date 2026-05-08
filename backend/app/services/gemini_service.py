import google.generativeai as genai
from app.core.config import settings
import json

class GeminiService:
    def __init__(self):
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)
            self.model = genai.GenerativeModel('gemini-1.5-flash')
        else:
            self.model = None

    def generate_meeting_intelligence(self, transcript_text: str):
        if not self.model:
            return {
                "key_points": ["Gemini API Key missing"],
                "action_items": ["Add GEMINI_API_KEY to .env"],
                "ai_title": "Configuration Required",
                "tags": ["error"]
            }

        prompt = f"""
        Analyze the following Bengali meeting transcript and provide a professional summary in Bengali.
        Respond ONLY with a JSON object containing:
        - "ai_title": A concise catchy title for the meeting.
        - "key_points": A list of the main topics discussed.
        - "action_items": A list of tasks or next steps.
        - "tags": 3-5 relevant keywords.

        Transcript:
        {transcript_text}
        """

        try:
            response = self.model.generate_content(prompt)
            # Remove markdown code blocks if present
            clean_text = response.text.replace("```json", "").replace("```", "").strip()
            return json.loads(clean_text)
        except Exception as e:
            print(f"Gemini Intelligence Error: {e}")
            return {
                "key_points": ["Error processing transcript"],
                "action_items": [str(e)],
                "ai_title": "Intelligence Failed",
                "tags": ["error"]
            }

gemini_service = GeminiService()
