from rest_framework import serializers
from .models import Login
from .models import Product
from .models import Adress
class LoginSerializer(serializers.ModelSerializer):
    class Meta:
        model=Login
        fields=["name","email","phone_num","dateofbirth","gender"]

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"
class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model= Adress
        fields="__all__"
