import json
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET, require_http_methods

from .models import ContactMessage


@require_GET
def health(request):
    return JsonResponse({'status': 'ok', 'backend': 'Django'})


@require_GET
def portfolio_summary(request):
    return JsonResponse(
        {
            'fullName': 'Morla Gopichand',
            'role': 'Python Developer & AI Enthusiast',
            'location': 'Hyderabad, India',
            'email': 'morlagopichand953@gmail.com',
            'phone': '+91 63042 53490',
            'resumeViewUrl': 'https://drive.google.com/file/d/1_nnmk_OyMu17Y5cffHeeql4s7pbZ_cPG/view?usp=drive_link',
            'skills': [
                'Python',
                'SQL',
                'HTML5',
                'CSS3',
                'JavaScript',
                'React.js',
                'Django',
                'Flask',
                'MySQL',
                'SQLite',
                'LangChain',
                'FAISS',
                'Hugging Face',
            ],
            'tools': ['Git', 'GitHub', 'VS Code'],
            'projectsCount': 4,
            'certificatesCount': 9,
        }
    )


@csrf_exempt
@require_http_methods(['POST', 'OPTIONS'])
def contact_submit(request):
    try:
        payload = json.loads(request.body.decode('utf-8') or '{}')
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON payload.'}, status=400)

    name = str(payload.get('name', '')).strip()
    email = str(payload.get('email', '')).strip()
    message = str(payload.get('message', '')).strip()

    errors = {}
    if not name:
        errors['name'] = 'Name is required.'
    if not email:
        errors['email'] = 'Email is required.'
    else:
        try:
            validate_email(email)
        except ValidationError:
            errors['email'] = 'Enter a valid email address.'
    if not message:
        errors['message'] = 'Message is required.'

    if errors:
        return JsonResponse({'errors': errors}, status=400)

    record = ContactMessage.objects.create(name=name, email=email, message=message)
    return JsonResponse(
        {
            'success': True,
            'id': record.id,
            'message': 'Thank you! Your message has been received.',
        },
        status=201,
    )
