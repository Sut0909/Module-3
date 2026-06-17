from django.db import models
import uuid

# Create your models here.


class CategoryModel(models.Model):
    name = models.CharField(max_length=200)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class Product(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    no = models.IntegerField(unique=True, null=True, blank=True)
    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    category = models.ForeignKey(CategoryModel, on_delete=models.CASCADE, null=True, related_name='products')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

    
# Product ရဲ့ အရောင်ခွဲနဲ့ ပုံများ (Variants)
class ProductVariant(models.Model):
    # product တစ်ခုမှာ variant အများကြီးရှိနိုင်အောင် ချိတ်ဆက်တာပါ
    product = models.ForeignKey(Product, related_name='variants', on_delete=models.CASCADE)
    
    # အရောင် နာမည် (ဥပမာ- Red) နဲ့ အရောင် Code (ဥပမာ- #FF0000)
    color_name = models.CharField(max_length=50)
    color_code = models.CharField(max_length=20)
    
    # ဒီအရောင်အတွက် သီးသန့်ပုံ
    image = models.ImageField(upload_to='shoe_images/')

    def __str__(self):
        return f"{self.product.name} - {self.color_name}"

class HeroText(models.Model):
    greeting = models.CharField(max_length=200, blank=True, default="")
    subtitle = models.CharField(max_length=200, blank=True, default="")
    flip_words = models.CharField(max_length=500, blank=True, default="")
    footer_text = models.CharField(max_length=200, blank=True, default="")
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "Hero Text"
    
class HeroImage(models.Model):
    slot = models.IntegerField(unique=True)
    image = models.ImageField(upload_to='hero_images/')
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Slot {self.slot}"

class CubeImage(models.Model):
    slot = models.IntegerField(unique=True)  # 0-5 (6 faces)
    image = models.ImageField(upload_to='cube_images/')
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Cube Face {self.slot}"


class CubeScene(models.Model):
    slot = models.IntegerField(unique=True)  # 0-5 (6 scenes)
    tag = models.CharField(max_length=200, blank=True, default="")
    title = models.CharField(max_length=200, blank=True, default="")
    body = models.TextField(blank=True, default="")
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Scene {self.slot} - {self.tag}"

class Service(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, default="")
    alignClass = models.CharField(max_length=100, blank=True, default="lg:pr-40")
    origin = models.CharField(max_length=50, blank=True, default="100% 100%")
    image = models.ImageField(upload_to='service_images/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
    
class Contact(models.Model):
    address = models.CharField(max_length=300, blank=True, default="")
    phone = models.CharField(max_length=50, blank=True, default="")
    email = models.CharField(max_length=100, blank=True, default="")
    about = models.TextField(blank=True, default="")
    logo = models.ImageField(upload_to='contact/', blank=True, null=True)
    logo_url = models.CharField(max_length=500, blank=True, default="")
    facebook = models.CharField(max_length=300, blank=True, default="#")
    twitter = models.CharField(max_length=300, blank=True, default="#")
    google = models.CharField(max_length=300, blank=True, default="#")
    copyright_name = models.CharField(max_length=100, blank=True, default="")
    copyright_url = models.CharField(max_length=300, blank=True, default="")
    useful_links = models.TextField(blank=True, default="")
    footer_links = models.TextField(blank=True, default="")
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "Contact Info"