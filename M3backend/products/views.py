import os
from django.shortcuts import get_object_or_404
# 3. Django REST Framework (DRF) ရဲ့ Module များ
from rest_framework import status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
# 4. မိမိဆောက်ထားသော Local Models များ
from .models import Product, CategoryModel, ProductVariant, HeroText, HeroImage, CubeImage, CubeScene,  Service, Contact
from django.contrib.auth.models import User

@api_view(['POST'])
def register(request):
    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response({
            "message": "Fill username & password"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    #  User ၂ ယောက် ကျော်ရင် ပိတ်
    if User.objects.count() >= 2:
        return Response({
            "message": "only 2 account"
        }, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({
            "message": "already has Username "
        }, status=status.HTTP_400_BAD_REQUEST)

    User.objects.create_user(username=username, password=password)

    return Response({
        "message": "successfully"
    }, status=status.HTTP_201_CREATED)

@api_view(['GET'])
def product_list(request):
    products = Product.objects.all()
    data = []

    for p in products:
        data.append({
            "id": p.id,
            "no": p.no,
            "name": p.name,
            "price": p.price,
            "category": p.category.name,
            "category_id": p.category.id,
            "created_at": p.created_at.strftime("%Y-%m-%d"),
            "updated_at": p.updated_at.strftime("%Y-%m-%d"),
            "images": [                          
                {   
                    "id": v.id, 
                    "url": request.build_absolute_uri(v.image.url) if v.image else None,
                    "color": v.color_code
                }
                for v in p.variants.all()
            ]
        })

    return Response(data)


@api_view(['POST'])
def product_create(request):
    data = request.data

    try:
        category_id = data.get('category')
        category = CategoryModel.objects.get(id=category_id)

        product = Product.objects.create(
            no=data.get('no'),
            name=data.get('name'),
            price=data.get('price'),
            category=category 
            
        )

        files = request.FILES  
        index = 0

        while f'image_{index}' in files:
            ProductVariant.objects.create(
                product=product,
                color_code=data.get(f'color_code_{index}'),  
                image=files[f'image_{index}']  
            )
            index += 1

        return Response({
            "status": "success",
            "message": "Product and variants created successfully!"
        }, status=status.HTTP_201_CREATED)

    except CategoryModel.DoesNotExist:
        return Response({
            "status": "error",
            "message": "The submitted Category ID does not exist, so the product cannot be created." 
        }, status=status.HTTP_400_BAD_REQUEST)
        
    except Exception as e:
        return Response({
            "status": "error",
            "message": str(e)
        }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
@parser_classes([MultiPartParser, FormParser])
def product_update(request, pk):
    data = request.data

    try:
        # product
        product = get_object_or_404(Product, id=pk)

        # category
        category_id = data.get('category')
        category = CategoryModel.objects.get(id=category_id)

        # update product
        product.no = data.get('no')
        product.name = data.get('name')
        product.price = data.get('price')
        product.category = category
        product.save()

        # DELETE SELECTED IMAGES
        deleted_images = request.data.getlist('deleted_images')
        if deleted_images:
            product.variants.filter(id__in=deleted_images).delete()

        for image_index in range(4):
            color_code = data.get(f'color_code_{image_index}')
            image_file = request.FILES.get(f'image_{image_index}')
            image_id = data.get(f'image_id_{image_index}')

            if not color_code and not image_file and not image_id:
                continue

            if image_id:
                try:
                    variant = ProductVariant.objects.get(id=image_id, product=product)
                    if color_code:
                        variant.color_code = color_code
                    
                    if image_file:
                        if variant.image and os.path.exists(variant.image.path):
                            try:
                                os.remove(variant.image.path)
                            except Exception:
                                pass
                        variant.image = image_file
                        
                    variant.save()
                except ProductVariant.DoesNotExist:
                    pass
            else:
                if image_file:
                    ProductVariant.objects.create(
                        product=product,
                        image=image_file,
                        color_code=color_code if color_code else '#557daa'
                    )

        return Response({
            "status": "success",
            "message": "Product updated successfully!"
        }, status=status.HTTP_200_OK)

    except CategoryModel.DoesNotExist:
        return Response({
            "status": "error",
            "message": "Category မရှိပါ"
        }, status=status.HTTP_400_BAD_REQUEST)

    except Exception as e:
        return Response({
            "status": "error",
            "message": str(e)
        }, status=status.HTTP_400_BAD_REQUEST)
    

@api_view(['DELETE'])
def product_delete(request, pk):
    product = get_object_or_404(Product, id=pk)
    product.delete()

    return Response({
        "status": "success",
        "message": "Product deleted successfully!"
    }, status=status.HTTP_200_OK)



#  CATEGORY
#------------------

@api_view(['GET'])
def category_list(request):
    categories = CategoryModel.objects.all()
    data = []
    for c in categories:
        data.append({
            "id": c.id,
            "name": c.name
        })
    return Response(data)


@api_view(['POST'])
def category_create(request):
    name = request.data.get('name', '').strip()
    if not name:
        return Response({
            "message": "Category name ထည့်ပါ"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    if CategoryModel.objects.filter(name=name).exists():
        return Response({
            "message": "Category ရှိပြီးသားပါ"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    category = CategoryModel.objects.create(name=name)
    return Response({
        "id": category.id,
        "name": category.name
    }, status=status.HTTP_201_CREATED)


@api_view(['PUT'])
def category_update(request, pk):
    category = get_object_or_404(CategoryModel, id=pk)
    name = request.data.get('name', '').strip()
    if not name:
        return Response({
            "message": "Category name ထည့်ပါ"
        }, status=status.HTTP_400_BAD_REQUEST)
    
    category.name = name
    category.save()
    return Response({
        "id": category.id,
        "name": category.name
    }, status=status.HTTP_200_OK)


@api_view(['DELETE'])
def category_delete(request, pk):
    category = get_object_or_404(CategoryModel, id=pk)
    category.delete()
    return Response({
        "message": "Category deleted successfully!"
    }, status=status.HTTP_200_OK)

# HERO TEXT
#--------------

@api_view(['GET'])
def hero_text_detail(request):
    hero = HeroText.objects.first()
    if not hero:
        return Response({
            "greeting": "",
            "subtitle": "",
            "flip_words": "",
            "footer_text": "",
        })
    return Response({
        "id": hero.id,
        "greeting": hero.greeting,
        "subtitle": hero.subtitle,
        "flip_words": hero.flip_words,
        "footer_text": hero.footer_text,
    })


@api_view(['POST'])
def hero_text_update(request):
    hero = HeroText.objects.first()
    if not hero:
        hero = HeroText.objects.create()
    
    hero.greeting = request.data.get('greeting', hero.greeting)
    hero.subtitle = request.data.get('subtitle', hero.subtitle)
    hero.flip_words = request.data.get('flip_words', hero.flip_words)
    hero.footer_text = request.data.get('footer_text', hero.footer_text)
    hero.save()

    return Response({
        "message": "Hero text updated successfully!"
    }, status=status.HTTP_200_OK)


@api_view(['DELETE'])
def hero_text_delete(request):
    hero = HeroText.objects.first()
    if hero:
        hero.greeting = ""
        hero.subtitle = ""
        hero.flip_words = ""
        hero.footer_text = ""
        hero.save()
    return Response({
        "message": "Hero text cleared!"
    }, status=status.HTTP_200_OK)



# ── Hero Images ───────────────────────────────────────────────────────────────
@api_view(['GET'])
def hero_image_list(request):
    images = HeroImage.objects.all()
    data = []
    for img in images:
        data.append({
            "slot": img.slot,
            "image": request.build_absolute_uri(img.image.url) if img.image else None,
        })
    return Response(data)


@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def hero_image_upload(request):
    slot = request.data.get('slot')
    image_file = request.FILES.get('image')

    if slot is None or not image_file:
        return Response({
            "message": "slot နဲ့ image ထည့်ပါ"
        }, status=status.HTTP_400_BAD_REQUEST)

    try:
        hero_img = HeroImage.objects.filter(slot=slot).first()
        if hero_img:
            if hero_img.image and os.path.exists(hero_img.image.path):
                try:
                    os.remove(hero_img.image.path)
                except Exception:
                    pass
            hero_img.image = image_file
            hero_img.save()
        else:
            hero_img = HeroImage.objects.create(slot=slot, image=image_file)

        return Response({
            "slot": hero_img.slot,
            "image": request.build_absolute_uri(hero_img.image.url),
        }, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({
            "message": str(e)
        }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def hero_image_delete(request, slot):
    hero_img = get_object_or_404(HeroImage, slot=slot)
    if hero_img.image and os.path.exists(hero_img.image.path):
        try:
            os.remove(hero_img.image.path)
        except Exception:
            pass
    hero_img.delete()

    return Response({
        "message": f"Slot {slot} deleted!"
    }, status=status.HTTP_200_OK)
    


# ── Cube Images ───────────────────────────────────────────────────────────────
@api_view(['GET'])
def cube_image_list(request):
    images = CubeImage.objects.all()
    data = []
    for img in images:
        data.append({
            "slot": img.slot,
            "image": request.build_absolute_uri(img.image.url) if img.image else None,
        })
    return Response(data)


@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def cube_image_upload(request):
    slot = request.data.get('slot')
    image_file = request.FILES.get('image')

    if slot is None or not image_file:
        return Response({
            "message": "fill image & slot"
        }, status=status.HTTP_400_BAD_REQUEST)

    try:
        cube_img = CubeImage.objects.filter(slot=slot).first()
        if cube_img:
            if cube_img.image and os.path.exists(cube_img.image.path):
                try:
                    os.remove(cube_img.image.path)
                except Exception:
                    pass
            cube_img.image = image_file
            cube_img.save()
        else:
            cube_img = CubeImage.objects.create(slot=slot, image=image_file)

        return Response({
            "slot": cube_img.slot,
            "image": request.build_absolute_uri(cube_img.image.url),
        }, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({
            "message": str(e)
        }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def cube_image_delete(request, slot):
    cube_img = get_object_or_404(CubeImage, slot=slot)
    if cube_img.image and os.path.exists(cube_img.image.path):
        try:
            os.remove(cube_img.image.path)
        except Exception:
            pass
    cube_img.delete()

    return Response({
        "message": f"Cube face {slot} deleted!"
    }, status=status.HTTP_200_OK)


# ── Cube Scenes ───────────────────────────────────────────────────────────────
@api_view(['GET'])
def cube_scene_list(request):
    scenes = CubeScene.objects.all().order_by('slot')
    data = []
    for s in scenes:
        data.append({
            "slot": s.slot,
            "tag": s.tag,
            "title": s.title,
            "body": s.body,
        })
    return Response(data)


@api_view(['POST'])
def cube_scene_update(request):
    scenes = request.data.get('scenes', [])
    try:
        for scene in scenes:
            slot = scene.get('slot')
            if slot is None:
                continue
            obj, _ = CubeScene.objects.get_or_create(slot=slot)
            obj.tag = scene.get('tag', obj.tag)
            obj.title = scene.get('title', obj.title)
            obj.body = scene.get('body', obj.body)
            obj.save()

        return Response({
            "message": "Scenes updated successfully!"
        }, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({
            "message": str(e)
        }, status=status.HTTP_400_BAD_REQUEST)
    


# ── Services ──────────────────────────────────────────────────────────────────


@api_view(['GET'])
def service_list(request):
    services = Service.objects.all().order_by('created_at')
    data = []
    for s in services:
        data.append({
            "id": s.id,
            "title": s.title,
            "description": s.description,
            "alignClass": s.alignClass,
            "origin": s.origin,
            "image": request.build_absolute_uri(s.image.url) if s.image else None,
        })
    return Response(data)


@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def service_create(request):
    try:
        service = Service.objects.create(
            title=request.data.get('title', ''),
            description=request.data.get('description', ''),
            alignClass=request.data.get('alignClass', 'lg:pr-40'),
            origin=request.data.get('origin', '100% 100%'),
            image=request.FILES.get('image'),
        )
        return Response({
            "id": service.id,
            "title": service.title,
            "description": service.description,
            "alignClass": service.alignClass,
            "origin": service.origin,
            "image": request.build_absolute_uri(service.image.url) if service.image else None,
        }, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({"message": str(e)}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
@parser_classes([MultiPartParser, FormParser])
def service_update(request, pk):
    try:
        service = get_object_or_404(Service, id=pk)
        service.title = request.data.get('title', service.title)
        service.description = request.data.get('description', service.description)
        service.alignClass = request.data.get('alignClass', service.alignClass)
        service.origin = request.data.get('origin', service.origin)
        if request.FILES.get('image'):
            if service.image and os.path.exists(service.image.path):
                try:
                    os.remove(service.image.path)
                except Exception:
                    pass
            service.image = request.FILES.get('image')
        service.save()
        return Response({
            "id": service.id,
            "title": service.title,
            "description": service.description,
            "alignClass": service.alignClass,
            "origin": service.origin,
            "image": request.build_absolute_uri(service.image.url) if service.image else None,
        }, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({"message": str(e)}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
def service_delete(request, pk):
    service = get_object_or_404(Service, id=pk)
    if service.image and os.path.exists(service.image.path):
        try:
            os.remove(service.image.path)
        except Exception:
            pass
    service.delete()

    return Response({"message": "Service deleted!"}, status=status.HTTP_200_OK)
    


# ── Contact ───────────────────────────────────────────────────────────────────

@api_view(['GET'])
def contact_detail(request):
    contact = Contact.objects.first()
    if not contact:
        return Response({
            "address": "",
            "phone": "",
            "email": "",
            "about": "",
            "logo_url": "",
            "facebook": "#",
            "twitter": "#",
            "google": "#",
            "copyright_name": "",
            "copyright_url": "",
            "useful_links": "",
            "footer_links": "",
        })
    return Response({
        "address": contact.address,
        "phone": contact.phone,
        "email": contact.email,
        "about": contact.about,
        "logo_url": request.build_absolute_uri(contact.logo.url) if contact.logo else contact.logo_url,
        "facebook": contact.facebook,
        "twitter": contact.twitter,
        "google": contact.google,
        "copyright_name": contact.copyright_name,
        "copyright_url": contact.copyright_url,
        "useful_links": contact.useful_links,
        "footer_links": contact.footer_links,
    })


@api_view(['PUT'])
@parser_classes([MultiPartParser, FormParser])
def contact_update(request):
    contact = Contact.objects.first()
    if not contact:
        contact = Contact.objects.create()

    contact.address = request.data.get('address', contact.address)
    contact.phone = request.data.get('phone', contact.phone)
    contact.email = request.data.get('email', contact.email)
    contact.about = request.data.get('about', contact.about)
    contact.facebook = request.data.get('facebook', contact.facebook)
    contact.twitter = request.data.get('twitter', contact.twitter)
    contact.google = request.data.get('google', contact.google)
    contact.copyright_name = request.data.get('copyright_name', contact.copyright_name)
    contact.copyright_url = request.data.get('copyright_url', contact.copyright_url)
    contact.useful_links = request.data.get('useful_links', contact.useful_links)
    contact.footer_links = request.data.get('footer_links', contact.footer_links)

    if request.FILES.get('logo'):
        if contact.logo and os.path.exists(contact.logo.path):
            try:
                os.remove(contact.logo.path)
            except Exception:
                pass
        contact.logo = request.FILES.get('logo')

    contact.save()

    return Response({
        "address": contact.address,
        "phone": contact.phone,
        "email": contact.email,
        "about": contact.about,
        "logo_url": request.build_absolute_uri(contact.logo.url) if contact.logo else contact.logo_url,
        "facebook": contact.facebook,
        "twitter": contact.twitter,
        "google": contact.google,
        "copyright_name": contact.copyright_name,
        "copyright_url": contact.copyright_url,
        "useful_links": contact.useful_links,
        "footer_links": contact.footer_links,
    }, status=status.HTTP_200_OK)