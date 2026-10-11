from django.shortcuts import render
from .models import Login
from .models import Product
from .models import Adress
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import ProductSerializer
from .serializers import AddressSerializer
from .serializers import LoginSerializer
from django.core.mail import send_mail
from django.conf import settings
from rest_framework_simplejwt.tokens import RefreshToken
# Create your views here.
@api_view(['POST'])
def login(request):
    email=request.data.get("email")
    password=request.data.get("password")
    print(email,password)
    print(email,password)
    user=Login.objects.filter(email=email,password=password).first()
    if user:
        refresh = RefreshToken()
        refresh["user_id"] = user.id
        return Response({
            "message": "success",
            "access": str(refresh.access_token),
            "refresh": str(refresh)
        })
    else:
        return Response({"message":"Fail"})
@api_view(["POST"])
def register(request):
    name=request.data.get("name")
    email=request.data.get("email")
    password=request.data.get("password")
    phone_num=request.data.get("phone_num")
    if Login.objects.filter(email=email).exists():
        return Response({'message':"email is already existed"})
    else:
        Login.objects.create(name=name,email=email,password=password,phone_num=phone_num)
        send_mail(
                    subject="Login Alert",
                    message="You have successfully logged into your Victory Bazar account.",
                    from_email=settings.EMAIL_HOST_USER,
                    recipient_list=[email],
                    fail_silently=False,
                )
        return Response({'message':"success"})
@api_view(['GET'])
def productslist(request):
    name=request.GET.get("name")
    data=Product.objects.filter(product_type=name)
    serializer = ProductSerializer(data, many=True)
    return Response(serializer.data)
@api_view(['GET'])
def productsall(request):
    data=Product.objects.all()
    serializer=ProductSerializer(data,many=True)
    return Response(serializer.data)
@api_view(["GET"])
def address(request):
    id=request.GET.get("id")
    data=Adress.objects.filter(user_id=id)
    serializer=AddressSerializer(data,many=True)
    return Response(serializer.data)
@api_view(['GET'])
def profiledata(request):
    id=request.GET.get("id")
    print(id)
    data=Login.objects.filter(id=id)
    print("id is ",id)
    serializer=LoginSerializer(data,many=True)
    return Response(serializer.data)
@api_view(['POST'])
def updateprofile(request):
    email=request.GET.get("email")
    name=request.data.get("name")
    gender=request.data.get("gender")
    dateofbirth=request.data.get("dob")
    user=Login.objects.get(email=email)
    user.name=name
    user.gender=gender
    user.dateofbirth=dateofbirth
    user.save()
    return Response({"message":"success"})