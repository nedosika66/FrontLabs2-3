# music_app/urls_api.py
from django.urls import path
from rest_framework.routers import DefaultRouter

from .auth_api_views import auth_csrf, auth_login, auth_logout, auth_me
from .user_api_views import UserViewSet
from .views import (
    AlbumViewSet,
    ArtistViewSet,
    GenreViewSet,
    ProducerViewSet,
    SongViewSet,
    StreamingPlatformViewSet,
)

router = DefaultRouter()
router.register(r'artists', ArtistViewSet, basename='artist')
router.register(r'genres', GenreViewSet, basename='genre')
router.register(r'albums', AlbumViewSet, basename='album')
router.register(r'songs', SongViewSet, basename='song')
router.register(r'producers', ProducerViewSet, basename='producer')
router.register(r'platforms', StreamingPlatformViewSet, basename='platform')
router.register(r'users', UserViewSet, basename='user')

urlpatterns = [
    path('auth/csrf/', auth_csrf),
    path('auth/login/', auth_login),
    path('auth/logout/', auth_logout),
    path('auth/me/', auth_me),
]
urlpatterns += router.urls