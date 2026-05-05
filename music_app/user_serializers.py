from django.contrib.auth.models import User
from rest_framework import serializers


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False, allow_blank=True)

    class Meta:
        model = User
        fields = (
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'is_staff',
            'is_superuser',
            'is_active',
            'password',
        )

    def validate(self, attrs):
        request = self.context.get('request')
        user = request.user if request else None
        if user and not user.is_superuser:
            attrs.pop('is_superuser', None)
        return attrs

    def create(self, validated_data):
        password = validated_data.pop('password', None)
        instance = User(**validated_data)
        if password:
            instance.set_password(password)
        else:
            instance.set_unusable_password()
        instance.save()
        return instance

    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        if password:
            instance.set_password(password)
        instance.save()
        return instance
