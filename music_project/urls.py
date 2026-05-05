from django.conf import settings
from django.contrib import admin
from django.contrib.staticfiles.urls import staticfiles_urlpatterns
from django.urls import include, path, re_path

from music_project.spa_views import serve_spa

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('music_app.urls_api')),
    path('web/', include('web.urls')),
]

if settings.DEBUG:
    urlpatterns += staticfiles_urlpatterns()

urlpatterns += [
    re_path(r'^(?P<path>.*)$', serve_spa),
]
