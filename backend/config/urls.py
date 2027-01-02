from django.http import JsonResponse
from django.urls import path


def ola(request):
    return JsonResponse({"mensagem": "Olá do Tom Litúrgico"})


urlpatterns = [path("api/ola/", ola)]
