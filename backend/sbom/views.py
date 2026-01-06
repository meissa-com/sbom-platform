from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import SBOM

@api_view(['GET'])
def hello(request):
    return Response({"message": "Backend Django + React OK !"})
