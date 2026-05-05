from django.http import HttpResponse
from django.conf import settings
from pathlib import Path

def serve_spa(request, path=''):
    index_path = Path(settings.BASE_DIR) / 'frontend' / 'dist' / 'index.html'
    
    try:
        return HttpResponse(index_path.read_text(encoding='utf-8'))
    except FileNotFoundError:
        return HttpResponse(
            "<h3>Файл index.html не знайдено!</h3>"
            "<p>Будь ласка, зайди в папку <b>frontend</b> через термінал і виконай команду <b>npm run build</b>.</p>",
            status=404
        )