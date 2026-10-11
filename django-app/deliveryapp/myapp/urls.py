from django.urls import path
from .views import login
from .views import register
from .views import productslist
from .views import productsall
from .views import address
from .views import profiledata
from .views import updateprofile
urlpatterns = [
    path("login/", login),
    path("register/",register),
    path("products/",productslist),
    path("productsall/",productsall),
    path("address/",address),
    path("profiledata/",profiledata),
    path("updateprofile/",updateprofile)
]