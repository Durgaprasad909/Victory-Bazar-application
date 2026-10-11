from django.contrib import admin
from .models import Login
from .models import Product
from .models import Adress
from .models import OrderdItems
from .models import Orders
from django.utils.html import format_html
# class LoginAdmin(admin.ModelAdmin):
#     list_display = ("email", "password")
# admin.site.register(Login,LoginAdmin)
# Register your models here.
@admin.register(Login)
class RegisterAdmin(admin.ModelAdmin):
    list_display=('name','email','password','phone_num')
@admin.register(Product)
class ProductsAdmin(admin.ModelAdmin):
    list_display=('product_name','product_type','quantity','price','image','count')
    def image(self, obj):
        if obj.image:
            return format_html(
                '<img src="{}" width="60" height="60">',
                obj.image.url
            )
        return "No Image"
    image.short_description = "Image"
@admin.register(Adress)
class AddressAdmin(admin.ModelAdmin):
    list_display=('user','village','street','door_no','landmark')
@admin.register(Orders)
class OrdersAdmin(admin.ModelAdmin):
    list_display=('user','order_id','date','total_amount','payment','status')
@admin.register(OrderdItems)
class OrderdItemsAdmin(admin.ModelAdmin): 
    list_display=('order','product','quantity','price')