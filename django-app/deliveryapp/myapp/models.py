from django.db import models
from datetime import date
class Login(models.Model):
    name=models.CharField(max_length=100)
    email=models.EmailField(max_length=100)
    password=models.CharField(max_length=100)
    phone_num=models.CharField()
    dateofbirth=models.DateField(default=date(2000, 1, 1))
    gender=models.CharField(max_length=100,default="undefined")
    def __str__(self):
            return f"{self.id}"
class Product(models.Model):
    product_name = models.CharField(max_length=200)
    product_type=models.CharField(max_length=100)
    quantity = models.CharField(max_length=50)
    price=models.IntegerField()
    image = models.ImageField(upload_to="products/")
    count=models.IntegerField()
    def __str__(self):
        return self.product_name
class Adress(models.Model):
    user=models.ForeignKey(
          Login,
          on_delete=models.CASCADE,
          related_name="addresses"
    )
    village=models.CharField(max_length=100)
    street=models.CharField(max_length=100)
    door_no=models.CharField(max_length=100)
    landmark=models.CharField(max_length=100)
    def __str__(self): 
        return f"{self.village} - {self.street}"
class Orders(models.Model):
    user=models.ForeignKey(
         Login,
         on_delete=models.CASCADE,
         related_name="OrderdItems"
    )
    order_id=models.CharField(max_length=100)
    date=models.DateTimeField(default=(2000,1,10,0))
    total_amount=models.FloatField()
    payment=models.CharField(max_length=100)
    status=models.CharField(max_length=100)
    def __str__(self):
         return f"{self.order_id}"
class OrderdItems(models.Model):
     order=models.ForeignKey(
          Orders,
          on_delete=models.CASCADE,
          related_name="YourOrder"
     )
     product=models.ForeignKey(
          Product,
          on_delete=models.CASCADE
     )
     quantity=models.IntegerField()
     price=models.IntegerField()
     count=models.IntegerField()
     def __str__(self):
          return f"{self.order_id}"
