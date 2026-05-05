from django.contrib.auth.models import User
from rest_framework import viewsets

from .staff_api_permission import StaffAdminPermission
from .user_serializers import UserSerializer


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('id')
    serializer_class = UserSerializer
    permission_classes = [StaffAdminPermission]

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context
