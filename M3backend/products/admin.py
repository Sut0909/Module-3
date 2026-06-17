from django.contrib import admin
from .models import CategoryModel, Product, ProductVariant

admin.site.register(CategoryModel)
admin.site.register(Product)
admin.site.register(ProductVariant)